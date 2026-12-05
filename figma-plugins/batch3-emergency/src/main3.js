// MSE Builder — My Safe Exit · Batch 3 (v3.1: scrolling height + offline grey card fix): Fire Alert & Emergency Mode
// Builds 18 Fire Alert · 19 Emergency Mode · 20 Evacuation Route · 21 Call Civil Defense (EN + AR) from the embedded Claude data.
// Works only in the new graduation file. Batch 0, 1 and 2 are read, never changed. Academic simulation only.
const VERSION = 'MSE Builder — Batch 3 · v3.1';
const EXPECT_FILE_KEY = '3mBBe4ypBor3526W3hEiIU';
const FINAL_PAGE_ID = '30:2';
const LOGO_FULL_ID = '34:619', LOGO_SYMBOL_ID = '34:620';
const B1_SCR = 'Batch 1 · Auth & Home Setup', B1_CMP = 'Components · Screen States · Batch 1';
const B2_SCR = 'Batch 2 · Home & Monitoring', B2_PARTS = 'Components · Parts · Batch 2', B2_STATES = 'Components · Screen States · Batch 2';
const SEC = { scr: ['Batch 3 · Fire Alert & Emergency', 12600, 0, 1800, 1980], parts: ['Components · Parts · Batch 3', 12600, 2100, 4400, 9000], states: ['Components · Screen States · Batch 3', 17200, 2100, 2000, 6000] };
const TAG = 'b3', CONTENT = 'b3content', CONTENT_VER = 'v3.0', FIX_VER = 'v3.1';
const NEED_VARS = ['scenario', 'room', 'pendingRoom', 'offline', 'online', 'homeStatus', 'isFire'];

let errCount = 0;
function errText(e) { return (e && e.message) + (e && e.stack ? ' | stack: ' + String(e.stack).split('\n').slice(0, 4).join(' / ') : ''); }
function log(s) { if (/^ERROR/.test(s)) errCount++; figma.ui.postMessage({ type: 'log', text: s }); }

// converter hook (Batch 3+): layer name, visibility bound to a boolean variable, height that follows the content
function NODEHOOK(node, n) {
  if (n.nm) node.name = n.nm;
  if (n.vis) { const v = VARS[n.vis]; if (!v) throw new Error('Variable ' + n.vis + ' missing'); node.setBoundVariable('visible', v); }
  if (n.hugv && 'layoutMode' in node && node.layoutMode !== 'NONE') { if (node.layoutMode === 'VERTICAL') node.primaryAxisSizingMode = 'AUTO'; else node.counterAxisSizingMode = 'AUTO'; }
}
async function makeBuilder(SPEC_LANG, LOGO_SYMBOL, LOGO_FULL, INST) {
/*CONVERTER*/
  return build;
}

async function guard() {
  const key = figma.fileKey;
  if (!key) { log('STOP: the file key could not be read. Nothing was changed.'); return null; }
  if (key !== EXPECT_FILE_KEY) { log('STOP: this is not the new graduation file (' + key + '). Nothing was changed.'); return null; }
  const page = await figma.getNodeByIdAsync(FINAL_PAGE_ID);
  if (!page || page.type !== 'PAGE' || page.name !== 'Final Graduation Prototype') { log('STOP: page "Final Graduation Prototype" not found. Nothing was changed.'); return null; }
  return page;
}
const section = (page, name) => page.children.find(c => c.type === 'SECTION' && c.name === name);
function ensureSection(page, [name, x, y, w, h]) {
  let s = section(page, name);
  if (!s) { s = figma.createSection(); s.name = name; page.appendChild(s); s.x = x; s.y = y; s.resizeWithoutConstraints(w, h); s.setSharedPluginData('mse', TAG, 'section'); }
  return s;
}

async function stateVars() {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const col = cols.find(c => c.name === 'MSE / Prototype State'); if (!col) throw new Error('Collection "MSE / Prototype State" not found');
  const vars = {}; for (const id of col.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); vars[v.name] = v; }
  return { col, vars };
}
async function stepVariables() {
  const { vars } = await stateVars();
  const miss = NEED_VARS.filter(n => !vars[n]); if (miss.length) throw new Error('Variables missing: ' + miss.join(', '));
  log('Variables: 0 created · uses existing ' + NEED_VARS.join(', ') + ' (Batch 0/1/2 variables unchanged).');
  return vars;
}
// ---------- component sets lookup (any section on the page) ----------
let SETS = {};
function indexSets(page) { SETS = {}; for (const sec of page.children) for (const n of (sec.children || [])) if (n.type === 'COMPONENT_SET') (SETS[n.name] = SETS[n.name] || []).push(n); }
function setByName(name) { const a = SETS[name] || []; if (a.length !== 1) throw new Error('Component set "' + name + '" found ' + a.length + ' times'); return a[0]; }
let VARS = {};
async function INST(n) {
  const set = setByName(n.inst);
  const inst = set.defaultVariant.createInstance();
  const props = Object.assign({}, n.props || {});
  for (const [p, v] of Object.entries(n.bind || {})) props[p] = figma.variables.createVariableAlias(VARS[v]);
  if (Object.keys(props).length) {
    try { inst.setProperties(props); }
    catch (e) { // e.g. the variable's current value is not one of this set's options: set the fixed props, bind one by one, report
      if (n.props && Object.keys(n.props).length) inst.setProperties(n.props);
      for (const [p, v] of Object.entries(n.bind || {})) { try { inst.setProperties({ [p]: figma.variables.createVariableAlias(VARS[v]) }); } catch (e2) { log('WARNING binding ' + n.inst + ' · ' + p + '→' + v + ' not applied: ' + (e2 && e2.message)); } }
    }
  }
  inst.name = n.inst.split(' / ').pop();
  return inst;
}

// shared translucent-colour registry, refreshed from the file before every item (picks up variables created by any builder or earlier run)
const ALPHA = { byName: {}, byVal: {} };
async function refreshAlpha() {
  const vs = await figma.variables.getLocalVariablesAsync('COLOR');
  for (const v of vs) { const c = Object.values(v.valuesByMode)[0];
    if (v.name.startsWith('alpha/')) ALPHA.byName[v.name] = v;
    if (c && 'a' in c && c.a < 1) { const k = [c.r, c.g, c.b].map(x => Math.round(x * 255)).join(',') + ',' + Math.round(c.a * 100); if (!ALPHA.byVal[k]) ALPHA.byVal[k] = v; } }
}
async function buildNode(builders, it, host) {
  await refreshAlpha();
  const L = it.L; if (!builders[L]) builders[L] = await makeBuilder(L, await figma.getNodeByIdAsync(LOGO_SYMBOL_ID), await figma.getNodeByIdAsync(LOGO_FULL_ID), INST);
  const page = figma.currentPage, before = new Set(page.children.map(c => c.id));
  let node;
  try { node = await builders[L](it.spec, host, null); }
  catch (e) { for (const c of page.children.slice()) if (!before.has(c.id)) c.remove(); throw e; }
  node.clipsContent = true;
  return node;
}
function findVariant(host, setName, vname) {
  const set = host.children.find(c => c.type === 'COMPONENT_SET' && c.name === setName);
  const inSet = set ? set.children.filter(c => c.name === vname) : [];
  const loose = host.children.filter(c => c.type === 'COMPONENT' && c.getSharedPluginData('mse', TAG) === setName + '|' + vname);
  return inSet.concat(loose);
}
async function stepVariants(host, list, label, builders) {
  let built = 0, kept = 0;
  for (const it of list) {
    const key = it.set + '|' + it.name; const found = findVariant(host, it.set, it.name);
    if (found.length > 1) { log('WARNING ' + key + ': ' + found.length + ' copies — not changed, please report.'); continue; }
    if (found[0]) { kept++; continue; }
    let node = null;
    try {
      node = await buildNode(builders, it, host);
      const comp = figma.createComponentFromNode(node); node = comp;
      comp.name = it.name; comp.setSharedPluginData('mse', TAG, key); comp.setSharedPluginData('mse', CONTENT, it.fix31 ? FIX_VER : CONTENT_VER);
      node = null; built++;
    } catch (e) { if (node && !node.removed) try { node.remove(); } catch (_) {} log('ERROR on ' + label + ' ' + key + ': ' + errText(e) + ' (partial result removed; will be rebuilt on the next run)'); }
  }
  log(label + ': ' + built + ' built, ' + kept + ' already present.');
}
function stepSets(host, list, cols, origin) {
  const names = [...new Set(list.map(i => i.set))]; let ready = 0, y = origin;
  for (const setName of names) {
    const order = list.filter(i => i.set === setName).map(i => i.name);
    const same = host.children.filter(c => c.type === 'COMPONENT_SET' && c.name === setName);
    if (same.length > 1) { log('WARNING ' + setName + ': ' + same.length + ' sets — not changed, please report.'); continue; }
    let set = same[0];
    const loose = host.children.filter(c => c.type === 'COMPONENT' && order.some(n => c.getSharedPluginData('mse', TAG) === setName + '|' + n));
    if (!set) {
      if (loose.length !== order.length) { log('Set ' + setName + ' incomplete (' + loose.length + '/' + order.length + '); will finish on the next run.'); continue; }
      set = figma.combineAsVariants(loose, host);
    } else for (const c of loose) set.appendChild(c);
    set.name = setName; set.setSharedPluginData('mse', TAG, 'set|' + setName);
    const kids = order.map(n => set.children.find(c => c.name === n)).filter(Boolean);
    let cw = 0, ch = 0; for (const k of kids) { cw = Math.max(cw, k.width); ch = Math.max(ch, k.height); }
    kids.forEach((c, i) => { set.insertChild(i, c); c.x = 40 + (i % cols) * (cw + 40); c.y = 40 + Math.floor(i / cols) * (ch + 40); });
    const rows = Math.ceil(kids.length / cols);
    set.resizeWithoutConstraints(40 + Math.min(cols, kids.length) * (cw + 40), 40 + rows * (ch + 40));
    set.x = 40; set.y = y; y += set.height + 80; ready++;
    if (kids.length !== order.length) log('WARNING ' + setName + ': ' + kids.length + '/' + order.length + ' variants');
  }
  host.resizeWithoutConstraints(Math.max(host.width, ...host.children.map(c => c.x + c.width + 40)), Math.max(host.height, y + 40));
  return ready;
}


// ---------- v3.1: fixes only the 20 approved items, in place (same node ids, same links) ----------
const ROOT_PROPS = ['layoutMode', 'layoutWrap', 'primaryAxisSizingMode', 'counterAxisSizingMode', 'primaryAxisAlignItems', 'counterAxisAlignItems', 'itemSpacing', 'counterAxisSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fills', 'strokes', 'strokeWeight', 'effects', 'cornerRadius', 'clipsContent', 'opacity'];
async function refreshInPlace(builders, it, target, host) {
  const fresh = await buildNode(builders, it, host);
  try {
    for (const k of ROOT_PROPS) { try { if (k in fresh && fresh[k] !== figma.mixed) target[k] = fresh[k]; } catch (_) {} }
    const old = target.children.slice();
    for (const c of fresh.children.slice()) target.appendChild(c);
    for (const c of old) c.remove();
    target.resizeWithoutConstraints(fresh.width, fresh.height);
    if (fresh.primaryAxisSizingMode) target.primaryAxisSizingMode = fresh.primaryAxisSizingMode;
  } finally { fresh.remove(); }
}
function hugState(comp) { // Bug 1: section and scroll area follow their content; the 390×844 frame keeps scrolling with a fixed header
  const sec = comp.children.find(c => c.type === 'FRAME' && c.layoutMode === 'VERTICAL');
  if (!sec) throw new Error('section not found');
  const area = sec.children.find(c => c.type === 'FRAME' && c.layoutMode === 'VERTICAL' && c.name !== 'Header space');
  if (!area) throw new Error('content area not found');
  for (const n of [area, sec]) { n.layoutGrow = 0; n.primaryAxisSizingMode = 'AUTO'; }
  comp.primaryAxisSizingMode = 'AUTO';
}
async function stepFix31(host, list, label, builders) {
  let done = 0, kept = 0;
  for (const it of list.filter(i => i.fix31)) {
    const key = it.set + '|' + it.name, found = findVariant(host, it.set, it.name);
    if (found.length !== 1) { log('WARNING ' + key + ': ' + found.length + ' copies — not changed.'); continue; }
    const comp = found[0];
    if (comp.getSharedPluginData('mse', CONTENT) === FIX_VER) { kept++; continue; }
    try {
      const id = comp.id;
      if (it.fix31 === 'refresh') await refreshInPlace(builders, it, comp, host); else hugState(comp);
      if (comp.id !== id) throw new Error('id changed');
      comp.setSharedPluginData('mse', CONTENT, FIX_VER); done++;
      log('Fixed ' + key + ' (' + id + ', same node' + (it.fix31 === 'hug' ? ', height ' + Math.round(comp.height) : '') + ')');
    } catch (e) { log('ERROR on ' + label + ' fix ' + key + ': ' + errText(e) + ' (kept unchanged; will be retried on the next run)'); }
  }
  log(label + ' (fix v3.1): ' + done + ' fixed in place, ' + kept + ' already fixed.');
}
function fixStatus(page) {
  const want = DATA.parts.concat(DATA.states).filter(i => i.fix31); let ok = 0;
  for (const sec of [section(page, SEC.parts[0]), section(page, SEC.states[0])]) if (sec)
    for (const it of want) for (const c of findVariant(sec, it.set, it.name)) if (c.getSharedPluginData('mse', CONTENT) === FIX_VER) ok++;
  log('Batch 3 fix v3.1: ' + ok + ' / ' + want.length + ' items up to date');
  return ok === want.length;
}

async function bindInst(inst, bind) {
  for (const [p, v] of Object.entries(bind || {})) {
    try { inst.setProperties({ [p]: figma.variables.createVariableAlias(VARS[v]) }); }
    catch (e) { log('WARNING binding ' + inst.name + ' · ' + p + '→' + v + ' not applied: ' + (e && e.message)); }
  }
}
async function stepScreens(page) {
  const SCR = ensureSection(page, SEC.scr); let built = 0, kept = 0;
  DATA.screens.forEach((s, i) => s.col = i % 4);
  for (const s of DATA.screens) {
    const name = s.L + ' / ' + s.num + ' ' + s.title;
    const same = SCR.children.filter(c => c.name === name);
    if (same.length > 1) { log('WARNING ' + name + ': ' + same.length + ' frames — not changed, please report.'); continue; }
    if (same[0] && same[0].getSharedPluginData('mse', TAG) === 'frame|' + name && same[0].findOne(k => k.type === 'INSTANCE')) { kept++; continue; }
    try {
      const set = setByName(s.set);
      for (const old of same) old.remove();
      const f = figma.createFrame(); SCR.appendChild(f);
      f.name = name; f.resize(390, 844); f.x = 40 + s.col * 430; f.y = s.L === 'EN' ? 80 : 1060; f.clipsContent = true;
      f.fills = s.mode === 'overlay' ? [] : [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      const inst = set.defaultVariant.createInstance(); f.appendChild(inst); inst.x = 0; inst.y = 0; inst.name = s.title + ' (state)';
      await bindInst(inst, s.bind);
      if (s.mode === 'scroll') {
        f.overflowDirection = 'VERTICAL';
        const h = setByName(s.header).defaultVariant.createInstance(); f.appendChild(h); h.x = 0; h.y = 0; h.name = 'Header (fixed)';
        await bindInst(h, s.headerBind);
        f.numberOfFixedChildren = 1;
      }
      log('Built ' + name + (Object.keys(s.bind).length ? ' · bound ' + Object.entries(s.bind).map(([p, v]) => p + '→' + v).join(', ') : '') + (s.mode === 'scroll' ? ' · vertical scroll, fixed header' : '') + (s.mode === 'overlay' ? ' · overlay (Batch 6 opens it over Fire Alert / Emergency Mode)' : ''));
      f.setSharedPluginData('mse', TAG, 'frame|' + name); built++;
    } catch (e) { log('ERROR on ' + name + ': ' + errText(e)); }
  }
  log('Batch 3 screens: ' + built + ' built, ' + kept + ' already present.');
}

function countSets(sec) { const sets = sec ? sec.children.filter(c => c.type === 'COMPONENT_SET') : []; return { sets: sets.length, vars: sets.reduce((a, s) => a + s.children.length, 0), dup: sets.length - new Set(sets.map(s => s.name)).size, list: sets }; }
async function validate(page) {
  log('— Check —');
  const b1s = section(page, B1_SCR), b1c = countSets(section(page, B1_CMP));
  log('Batch 1 (unchanged): frames ' + (b1s ? b1s.children.length : 0) + ' / 24 · sets ' + b1c.sets + ' / 14 · states ' + b1c.vars + ' / 56');
  const b2s = section(page, B2_SCR), b2p = countSets(section(page, B2_PARTS)), b2st = countSets(section(page, B2_STATES));
  log('Batch 2 (unchanged): frames ' + (b2s ? b2s.children.length : 0) + ' / 10 · state sets ' + b2st.sets + ' / 10 · states ' + b2st.vars + ' / 132 · part sets ' + b2p.sets + ' / 18 · parts ' + b2p.vars + ' / 132');
  const scr = section(page, SEC.scr[0]), P = countSets(section(page, SEC.parts[0])), ST = countSets(section(page, SEC.states[0]));
  const names = scr ? scr.children.map(c => c.name) : []; const uniq = new Set(names);
  const missing = DATA.screens.map(s => s.L + ' / ' + s.num + ' ' + s.title).filter(n => !uniq.has(n));
  let unused = 0; for (const s of ST.list) { let n = 0; for (const v of s.children) n += (await v.getInstancesAsync()).length; if (!n) unused++; }
  const ePS = new Set(DATA.parts.map(i => i.set)).size, eSS = new Set(DATA.states.map(i => i.set)).size;
  log('Batch 3 main frames: ' + uniq.size + ' / ' + DATA.screens.length + (names.length !== uniq.size ? ' · DUPLICATES' : '') + (missing.length ? ' · missing: ' + missing.join(', ') : ''));
  log('Batch 3 screen state sets: ' + ST.sets + ' / ' + eSS + ' · states ' + ST.vars + ' / ' + DATA.states.length + ' · sets without a screen: ' + unused);
  log('Batch 3 shared parts: ' + P.sets + ' / ' + ePS + ' sets · ' + P.vars + ' / ' + DATA.parts.length + ' variants' + (P.dup + ST.dup ? ' · DUPLICATE SETS: ' + (P.dup + ST.dup) : ''));
  return uniq.size === DATA.screens.length && !missing.length && names.length === uniq.size && ST.sets === eSS && ST.vars === DATA.states.length && P.sets === ePS && P.vars === DATA.parts.length && !P.dup && !ST.dup && !unused
    && b1s && b1s.children.length === 24 && b1c.sets === 14 && b2s && b2s.children.length === 10 && b2st.vars === 132 && b2p.vars === 132;
}

async function runBuild() {
  errCount = 0; log(VERSION);
  const page = await guard(); if (!page) return figma.ui.postMessage({ type: 'done', ok: false });
  await figma.setCurrentPageAsync(page);
  if (!section(page, B1_SCR) || !section(page, B2_SCR) || !section(page, B2_PARTS)) { log('STOP: Batch 1 / Batch 2 sections not found. Nothing was changed.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
  const builders = {};
  try {
    VARS = await stepVariables();
    const PARTS = ensureSection(page, SEC.parts), STATES = ensureSection(page, SEC.states);
    for (const ph of [1, 2]) {
      indexSets(page);
      const list = DATA.parts.filter(i => i.phase === ph), want = new Set(list.map(i => i.set)).size;
      await stepVariants(PARTS, list, 'Shared parts (step ' + ph + ')', builders);
      if (ph === 2) await stepFix31(PARTS, list, 'Shared parts', builders);
      const ready = stepSets(PARTS, DATA.parts.filter(i => i.phase <= ph), 4, 80) - (ph === 2 ? new Set(DATA.parts.filter(i => i.phase === 1).map(i => i.set)).size : 0);
      log('Shared part sets ready (step ' + ph + '): ' + ready + ' / ' + want);
      if (ready !== want) { log('ERROR: shared parts are not complete — the next step was not started. Run "Build Batch 3" again.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
    }
    indexSets(page);
    await stepVariants(STATES, DATA.states, 'Screen states', builders);
    await stepFix31(STATES, DATA.states, 'Screen states', builders);
    log('Screen state sets ready: ' + stepSets(STATES, DATA.states, 4, 80) + ' / ' + new Set(DATA.states.map(i => i.set)).size);
    indexSets(page);
    await stepScreens(page);
    let ok = await validate(page);
    if (!fixStatus(page)) ok = false;
    if (errCount) { ok = false; log(errCount + ' item(s) failed and will be completed on the next run.'); }
    log(ok ? 'Batch 3 complete.' : 'Batch 3 not complete yet — run "Build Batch 3" again; finished parts are kept and not duplicated.');
    figma.ui.postMessage({ type: 'done', ok });
  } catch (e) { log('ERROR: ' + errText(e) + ' — finished parts are kept; run again to continue.'); figma.ui.postMessage({ type: 'done', ok: false }); }
}
async function runCheck() {
  log(VERSION + ' · read-only check'); const page = await guard(); if (!page) return;
  log('File: OK (new graduation file). Page: OK.');
  await validate(page); fixStatus(page);
}

figma.showUI(__html__, { width: 460, height: 560 });
figma.ui.postMessage({ type: 'version', text: VERSION });
figma.ui.onmessage = async m => {
  if (m.type === 'build') await runBuild();
  else if (m.type === 'check') await runCheck();
  else if (m.type === 'close') figma.closePlugin();
};
