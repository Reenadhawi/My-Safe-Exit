// Strict local mock of the Figma Plugin API for Batch 6, built from the approved Batch 1–5 data (model.json),
// plus a Present-mode simulator that executes the stored reactions (clicks, keys, after-delay, variables, overlays).
const fs = require('fs'), crypto = require('crypto'), path = require('path');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'model.json'), 'utf8'));
const OPT = { aliasFail: !!process.env.ALIASFAIL, reactFail: +process.env.REACTFAIL || 0, scanFail: !!process.env.SCANFAIL, launcherFail: process.env.LAUNCHFAIL || '' };
let idc = 1000, reactCalls = 0;
const ALLN = new Map();
function mk(type, props = {}) {
  const spd = {};
  const n = Object.assign({ id: '9:' + (idc++), type, name: type, children: [], x: 0, y: 0, width: 100, height: 100, parent: null, visible: true, fills: [], _rx: [] }, props);
  n.appendChild = c => { if (c.parent) c.parent.children.splice(c.parent.children.indexOf(c), 1); c.parent = n; n.children.push(c); };
  n.insertChild = (i, c) => { if (c.parent) c.parent.children.splice(c.parent.children.indexOf(c), 1); c.parent = n; n.children.splice(i, 0, c); };
  n.remove = () => { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); n.parent = null; n.removed = true; };
  n.findAll = f => { const o = []; const w = x => { for (const k of x.children) { if (f(k)) o.push(k); w(k); } }; w(n); return o; };
  n.findOne = f => n.findAll(f)[0] || null;
  n.getSharedPluginData = (ns, k) => { if (ns !== 'mse') throw new Error('namespace'); return spd[k] || ''; };
  n.setSharedPluginData = (ns, k, v) => { if (ns !== 'mse') throw new Error('namespace'); spd[k] = v; };
  n._spd = spd;
  n.getPluginData = () => { throw new Error('getPluginData not allowed (shared data only)'); };
  n.setPluginData = () => { throw new Error('setPluginData not allowed (shared data only)'); };
  n.resize = (w, h) => { n.width = w; n.height = h; }; n.resizeWithoutConstraints = n.resize;
  n.clone = () => { const c = cloneDeep(n); n.parent.appendChild(c); return c; };
  Object.defineProperty(n, 'reactions', { get() { return JSON.parse(JSON.stringify(n._rx)).map(normalize); }, set() { throw new Error('reactions is read-only; use setReactionsAsync'); } });
  n.setReactionsAsync = async rx => { reactCalls++; if (OPT.reactFail && reactCalls === OPT.reactFail && global.__run === 1) throw new Error('simulated failure on reaction write #' + reactCalls); if (process.env.TRUNC && global.__run === 1) rx = figmaTruncate(rx); validateRx(rx, n); n._rx = JSON.parse(JSON.stringify(rx));
    // Figma: the first interactions written on a page without flows create "Flow 1", "Flow 2" … automatically (seen in the real file)
    if (rx.length && page.flowStartingPoints.length < 2) { let t = n; while (t.parent && t.parent.type !== 'SECTION') t = t.parent; if (t.type === 'FRAME' && !page.flowStartingPoints.some(f => f.nodeId === t.id)) page.flowStartingPoints = page.flowStartingPoints.concat([{ nodeId: t.id, name: 'Flow ' + (page.flowStartingPoints.length + 1) }]); } };
  Object.defineProperty(n, 'absoluteBoundingBox', { get() { let x = 0, y = 0, p = n; while (p && p.parent && !['COMPONENT_SET', 'SECTION', 'PAGE'].includes(p.parent.type)) { x += p.x || 0; y += p.y || 0; p = p.parent; } return { x, y, width: n.width, height: n.height }; } });
  if (type === 'COMPONENT') n.createInstance = () => { const i = mk('INSTANCE', { name: n.name, width: n.width, height: n.height }); i._main = n; return i; };
  ALLN.set(n.id, n);
  return n;
}
function cloneDeep(n) { const c = mk(n.type, { name: n.name, x: n.x, y: n.y, width: n.width, height: n.height, visible: n.visible, _ax: n._ax, _ay: n._ay }); for (const k of n.children) c.appendChild(cloneDeep(k)); return c; }
// Figma returns reactions with extra default fields; the plugin must not depend on exact equality with what it wrote
function normalize(r) { const w = acts => acts.forEach(a => { if (a.type === 'NODE' && a.preserveScrollPosition === undefined) a.preserveScrollPosition = false; if (a.type === 'CONDITIONAL') a.conditionalBlocks.forEach(b => w(b.actions)); }); w(r.actions || []); return r; }

// what Figma actually did with v6.0/v6.1 (read back from the file on 3 Dec): keep IF, turn the 2nd branch into ELSE, drop the rest
function figmaTruncate(rx) { const t = acts => acts.map(a => a.type !== 'CONDITIONAL' ? a : Object.assign({}, a, { conditionalBlocks: a.conditionalBlocks.slice(0, 2).map((b, i) => ({ condition: i === 0 ? b.condition : undefined, actions: t(b.actions) })).map(b => b.condition ? b : { actions: b.actions }) }));
  return rx.map(r => ({ trigger: r.trigger, actions: t(r.actions) })); }
// ---------- strict reaction schema (as documented for setReactionsAsync) ----------
const TRIG = { ON_CLICK: [], AFTER_TIMEOUT: ['timeout'], ON_KEY_DOWN: ['device', 'keyCodes'] };
const TRANS = ['DISSOLVE', 'SMART_ANIMATE', 'MOVE_IN', 'MOVE_OUT', 'PUSH', 'SLIDE_IN', 'SLIDE_OUT', 'SCROLL_ANIMATE'];
function validateRx(rx, node) {
  if (!Array.isArray(rx)) throw new Error('reactions must be an array');
  for (const r of rx) {
    const ks = Object.keys(r).sort().join(); if (ks !== 'actions,trigger') throw new Error('reaction keys ' + ks);
    const t = r.trigger; if (!t || !(t.type in TRIG)) throw new Error('trigger ' + (t && t.type));
    for (const k of Object.keys(t)) if (k !== 'type' && !TRIG[t.type].includes(k)) throw new Error('trigger field ' + k);
    if (t.type === 'AFTER_TIMEOUT' && !(typeof t.timeout === 'number' && t.timeout > 0 && t.timeout <= 10)) throw new Error('timeout ' + t.timeout);
    if (t.type === 'ON_KEY_DOWN' && (t.device !== 'KEYBOARD' || !Array.isArray(t.keyCodes) || !t.keyCodes.length)) throw new Error('key trigger');
    if (!Array.isArray(r.actions) || !r.actions.length) throw new Error('empty actions');
    vActs(r.actions, 0);
  }
}
function vVal(v, where) {
  if (!v || !v.type || !v.resolvedType) throw new Error('variable data ' + where);
  if (v.type === 'VARIABLE_ALIAS') { if (OPT.aliasFail && where === 'set') throw new Error('in setReactionsAsync: Set variable to a variable is not supported'); if (!VARS_BY_ID[v.value && v.value.id]) throw new Error('alias to unknown variable'); return; }
  if (v.type === 'EXPRESSION') { const e = v.value; if (!['EQUALS', 'NOT_EQUAL', 'AND', 'OR'].includes(e.expressionFunction)) throw new Error('expression ' + e.expressionFunction);
    if (e.expressionArguments.length !== 2) throw new Error('expression arity ' + e.expressionArguments.length); e.expressionArguments.forEach(a => vVal(a, 'expr')); return; }
  if (v.type !== v.resolvedType) throw new Error('literal type mismatch');
  if (v.type === 'BOOLEAN' && typeof v.value !== 'boolean') throw new Error('boolean literal'); if (v.type === 'STRING' && typeof v.value !== 'string') throw new Error('string literal');
}
function vActs(acts, depth) {
  for (const a of acts) {
    if (a.type === 'NODE') {
      const allowed = ['type', 'destinationId', 'navigation', 'transition', 'resetScrollPosition', 'preserveScrollPosition'];
      for (const k of Object.keys(a)) if (!allowed.includes(k)) throw new Error('NODE field ' + k);
      if (!['NAVIGATE', 'OVERLAY', 'SWAP', 'CHANGE_TO', 'SCROLL_TO'].includes(a.navigation)) throw new Error('navigation ' + a.navigation);
      const d = ALLN.get(a.destinationId); if (!d || d.removed) throw new Error('destination not found ' + a.destinationId);
      if (a.navigation === 'OVERLAY' && a.transition && a.transition.type === 'SMART_ANIMATE') throw undefined;   // Figma refuses this pair (error without a message, as in the real Build log)
      if (a.transition) { if (!TRANS.includes(a.transition.type) || typeof a.transition.duration !== 'number' || !a.transition.easing || !a.transition.easing.type) throw new Error('transition'); }
    } else if (a.type === 'SET_VARIABLE') {
      const v = VARS_BY_ID[a.variableId]; if (!v) throw new Error('unknown variable ' + a.variableId);
      vVal(a.variableValue, 'set');
      if (a.variableValue.resolvedType !== v.resolvedType) throw new Error('set type mismatch for ' + v.name);
    } else if (a.type === 'CONDITIONAL') {
      if (depth > 0) throw new Error('nested conditional (not used by Batch 6)');
      // Figma keeps only IF or IF / ELSE (verified in the real file): reject anything else instead of silently truncating
      if (a.conditionalBlocks.length > 2 || (a.conditionalBlocks.length === 2 && a.conditionalBlocks[1].condition)) throw new Error('conditional with ' + a.conditionalBlocks.length + ' branches (Figma keeps only IF / ELSE)');
      if (!a.conditionalBlocks.length) throw new Error('no blocks');
      a.conditionalBlocks.forEach((b, i) => { if (!b.condition && i !== a.conditionalBlocks.length - 1) throw new Error('else not last'); if (b.condition) { if (b.condition.resolvedType !== 'BOOLEAN') throw new Error('condition type'); vVal(b.condition, 'cond'); } vActs(b.actions, depth + 1); });
    } else if (a.type === 'BACK' || a.type === 'CLOSE') { if (Object.keys(a).length !== 1) throw new Error(a.type + ' has extra fields'); }
    else throw new Error('action type ' + a.type);
  }
}

// ---------- build the page from the model ----------
const page = mk('PAGE', { id: '30:2', name: 'Final Graduation Prototype' }); let _fsp = [];
Object.defineProperty(page, 'flowStartingPoints', { get() { return _fsp.slice(); }, set(v) { const ids = v.map(x => x.nodeId); if (new Set(ids).size !== ids.length) throw new Error('in set_flowStartingPoints: Found duplicate input nodeIds'); _fsp = v.slice(); } });
const SEC = {};
function sec(name, x, y) { const s = mk('SECTION', { name, x, y }); page.appendChild(s); SEC[name] = s; return s; }
const VARS = {}, VARS_BY_ID = {};
const OLD = JSON.parse(fs.readFileSync(path.join(__dirname, 'vars48.json'), 'utf8'));
const col = { name: 'MSE / Prototype State', id: 'VC:state', modes: [{ modeId: 'm' }], get variableIds() { return Object.values(VARS).map(v => v.id); } };
function mkVar(name, type, val) { const v = { id: 'V:' + name, name, resolvedType: type, valuesByMode: { m: val }, setValueForMode(m, x) { v.valuesByMode[m] = x; } }; VARS[name] = v; VARS_BY_ID[v.id] = v; return v; }
for (const [k, s] of Object.entries(OLD)) mkVar(k, s[0] === 'B' ? 'BOOLEAN' : 'STRING', s[0] === 'B' ? s.slice(2) === 'true' : s.slice(2));
const SETS = {};
function buildTree(t, parent, ox, oy) {
  for (const n of t) {
    if (n.t === 'T') { const t = mk('TEXT', { name: n.ch.slice(0, 30), x: n.x - ox, y: n.y - oy, width: n.w || 50, height: n.h || 16 }); t.characters = n.ch; t.fontName = { family: 'Plus Jakarta Sans', style: 'Bold' }; t.boundVariables = {};
      t.getRangeAllFontNames = () => [t.fontName]; t.setBoundVariable = (f, v) => { if (f !== 'characters' || !VARS_BY_ID[v.id]) throw new Error('bind'); t.boundVariables = { characters: { type: 'VARIABLE_ALIAS', id: v.id } }; t.characters = v.valuesByMode.m; }; parent.appendChild(t); continue; }
    if (n.t === 'I') { const i = mk('INSTANCE', { name: n.nm || n.set.split(' / ').pop(), x: n.x - ox, y: n.y - oy, width: n.w, height: n.h, _ax: n.x, _ay: n.y }); i._set = n.set; i._props = n.props || {}; i._bind = n.bind || {}; i._vis = n.vis; parent.appendChild(i); continue; }
    const node = mk('FRAME', { name: n.n, x: n.x - ox, y: n.y - oy, width: n.w, height: n.h, _ax: n.x, _ay: n.y }); node._vis = n.vis; parent.appendChild(node);
    if (n.c) buildTree(n.c, node, n.x, n.y);
  }
}
function addSet(secNode, name, variants) {
  const s = mk('COMPONENT_SET', { name }); secNode.appendChild(s); SETS[name] = s;
  // as in Figma: the root layer of each state becomes the component itself (renamed to the variant name)
  for (const [vn, tree] of Object.entries(variants)) { const c = mk('COMPONENT', { name: vn }); s.appendChild(c); const r = tree[0];
    if (r && r.t !== 'I') { c.width = r.w; c.height = r.h; c.x = 0; c.y = 0; if (r.t === 'B') c._hotName = r.n; if (r.c) buildTree(r.c, c, r.x, r.y); } else if (r) { c.width = r.w; c.height = r.h; buildTree(tree, c, r.x, r.y); } }
  Object.defineProperty(s, 'defaultVariant', { get() { return s.children[0]; } });
  return s;
}
// sections in the real order and names
const fp = sec('Components · Floor Plan', 0, -4200); sec('Components · Brand', 4400, -4200);
const B = { 1: sec('Batch 1 · Auth & Home Setup', 0, 0), c1: sec('Components · Screen States · Batch 1', 0, 2300), p2: sec('Components · Parts · Batch 2', 8200, 0), s2: sec('Components · Screen States · Batch 2', 5600, 2300), 2: sec('Batch 2 · Home & Monitoring', 5600, 0),
  p3: sec('Components · Parts · Batch 3', 12600, 2100), s3: sec('Components · Screen States · Batch 3', 17200, 2100), 3: sec('Batch 3 · Fire Alert & Emergency', 12600, 0), p4: sec('Components · Parts · Batch 4', 20000, 2100), s4: sec('Components · Screen States · Batch 4', 24600, 2100), 4: sec('Batch 4 · Members & Guest Access', 20000, 0),
  p5: sec('Components · Parts · Batch 5', 27000, 2100), s5: sec('Components · Screen States · Batch 5', 28200, 2100), 5: sec('Batch 5 · Settings', 27000, 0) };
addSet(fp, 'MSE / Plan / Hazard Pulse', { 'phase=1': [], 'phase=2': [] });
addSet(fp, 'MSE / Floor Plan', { 'lang=en, view=route': [], 'lang=en, view=select': [], 'lang=en, view=view': [], 'lang=ar, view=route': [], 'lang=ar, view=select': [], 'lang=ar, view=view': [] });
const batchOf = set => { const b1 = ['Create Account', 'Log In', 'Reset Password', 'Set Up Your Home', 'Create Home', 'Join Existing Home', 'Join as Guest'];
  const b3 = ['Alert Dot', 'Alert Icon', 'Emergency Header', 'Route Header', 'Emergency Route', 'Evacuation Route Body', 'Fire Alert', 'Emergency Mode', 'Evacuation Route', 'Call Civil Defense'];
  const b4 = ['Members Body', 'Duration Chips', 'Invitation List', 'Members & Permissions', 'Remove Member', 'Guest Access', 'Custom Duration', 'Guest QR Invitation', 'Revoke Invitation', 'Guest Access Ended'];
  const b5 = ['Visit Ended Toast', 'Settings', 'Language', 'Log Out']; const t = set.split(' / ').pop(), part = set.includes('/ Part /');
  if (b1.includes(t)) return B.c1; if (b3.includes(t)) return part ? B.p3 : B.s3; if (b4.includes(t)) return part ? B.p4 : B.s4; if (b5.includes(t)) return part ? B.p5 : B.s5; return part ? B.p2 : B.s2; };
for (const [name, vs] of Object.entries(M.sets)) addSet(batchOf(name), name, vs);
const L1 = n => n;
function frameSec(name) { const num = +name.slice(5, 7); return num <= 11 ? B[1] : num <= 17 ? B[2] : num <= 21 ? B[3] : num <= 28 ? B[4] : B[5]; }
for (const [name, f] of Object.entries(M.frames)) {
  const fr = mk('FRAME', { name, width: 390, height: 844 }); frameSec(name).appendChild(fr);
  if (f.plain) { buildTree(f.plain, fr, 0, 0); const root = fr.children[0]; if (root && root.width === 390) { /* keep */ } }
  else { const i = mk('INSTANCE', { name: name.slice(8) + ' (state)', width: 390, height: 844 }); i._set = f.set; i._props = {}; i._bind = f.bind || {}; fr.appendChild(i);
    if (f.header) { const h = mk('INSTANCE', { name: 'Header (fixed)' }); h._set = f.header; h._props = {}; h._bind = f.header.includes('Route Header') ? { status: 'homeStatus' } : {}; fr.appendChild(h); fr.overflowDirection = 'VERTICAL'; fr.numberOfFixedChildren = 1; } }
}
// Figma reality: the Device Home notification layer is called "Fire Notification" (bound to isFire)
for (const L of ['EN', 'AR']) { const fr = B[1].children.find(c => c.name === L + ' / 00 Device Home'); const n = fr.findOne(k => /^↪ My Safe Exit (now|الآن)/.test(k.name)); n.name = 'Fire Notification'; n._vis = 'isFire'; }
const TS = ['MSE / EN / 18 ExtraBold', 'MSE / AR / 18 ExtraBold', 'MSE / EN / 14 Bold', 'MSE / AR / 14 Bold', 'MSE / AR / 12 Regular', 'MSE / EN / 12 ExtraBold', 'MSE / EN / 22 ExtraBold', 'MSE / AR / 16 ExtraBold', 'MSE / EN / 14 Regular', 'MSE / EN / 12 Regular', 'MSE / EN / 15 Bold', 'MSE / AR / 15 Bold'].map((n, i) => ({ id: 'TS' + i, name: n, fontName: { family: n.includes('/ AR /') ? 'Noto Sans Arabic' : 'Plus Jakarta Sans', style: 'Bold' } }));
global.__html__ = '';
global.figma = {
  fileKey: process.env.FK === 'UNDEF' ? undefined : (process.env.FK || '3mBBe4ypBor3526W3hEiIU'), currentPage: page,
  getNodeByIdAsync: async id => id === '30:2' ? page : (ALLN.get(id) || null), setCurrentPageAsync: async p => { if (p !== page) throw new Error('page'); },
  createFrame: () => { const n = mk('FRAME'); page.appendChild(n); return n; }, createSection: () => { const n = mk('SECTION'); page.appendChild(n); return n; },
  createComponent: () => { if (OPT.scanFail && global.__run === 1) throw new Error('simulated createComponent failure'); const n = mk('COMPONENT'); page.appendChild(n); return n; },
  createText: () => { const n = mk('TEXT'); n.characters = ''; n.textAutoResize = 'WIDTH_AND_HEIGHT'; n.setTextStyleIdAsync = async id => { if (!TS.some(t => t.id === id)) throw new Error('style'); n._style = id; };
    if (OPT.launcherFail && global.__run === 1 && global.__textCount++ === +OPT.launcherFail) throw new Error('simulated text failure'); page.appendChild(n); return n; },
  combineAsVariants: (cs, p) => { const s = mk('COMPONENT_SET'); p.appendChild(s); cs.forEach(c => s.appendChild(c)); Object.defineProperty(s, 'defaultVariant', { get() { return s.children[0]; } }); return s; },
  getLocalTextStylesAsync: async () => TS, loadFontAsync: async () => {},
  variables: { getLocalVariableCollectionsAsync: async () => [col], getVariableByIdAsync: async id => VARS_BY_ID[id] || null,
    createVariable: (n, c, t) => { if (c !== col) throw new Error('in createVariable: pass the collection node'); if (VARS[n]) throw new Error('duplicate variable name ' + n); if (!['STRING', 'BOOLEAN'].includes(t)) throw new Error('type'); return mkVar(n, t, t === 'BOOLEAN' ? false : ''); },
    createVariableAlias: v => ({ type: 'VARIABLE_ALIAS', id: v.id }) },
  showUI() {}, closePlugin() {}, ui: { postMessage: m => { if (m.type === 'log') { LOG.push(m.text); if (!process.env.QUIET) console.log(m.text); } if (m.type === 'done') { DONE.push(m.ok); if (!process.env.QUIET) console.log('DONE', m.ok); } }, onmessage: null },
};
const LOG = [], DONE = [];
global.__textCount = 0;
// ---------- snapshot of everything that existed before Batch 6 ----------
function snapshot() {
  const out = []; for (const s of page.children) { if (s.name === 'Presentation · Flow Launchers') continue;
    const w = n => { out.push(n.id + '|' + n.type + '|' + n.name + '|' + (n.parent ? n.parent.id : '') + '|' + (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET' || (n.type === 'FRAME' && n.parent && n.parent.type === 'SECTION') ? 'k' : '')); for (const c of n.children) if (!/^(scanline|launcher|set\||scan\|)/.test(c._spd.b6 || '')) w(c); }; w(s); }
  return crypto.createHash('md5').update(out.join('\n')).digest('hex') + ' (' + out.length + ' nodes)';
}
module.exports = { page, VARS, VARS_BY_ID, SETS, ALLN, LOG, DONE, snapshot, OPT, reactCount: () => reactCalls };
