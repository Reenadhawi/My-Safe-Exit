// MSE Builder — My Safe Exit · Batch 4 (v4.1: invitation rows grow with their text): Members & Guest Access
// Builds 22 Members & Permissions … 28 Guest Access Ended (EN + AR) from the embedded Claude data.
// Works only in the new graduation file. Batch 0, 1 and 2 are read, never changed. Academic simulation only.
const VERSION = 'MSE Builder — Batch 4 · v4.1';
const EXPECT_FILE_KEY = '3mBBe4ypBor3526W3hEiIU';
const FINAL_PAGE_ID = '30:2';
const LOGO_FULL_ID = '34:619', LOGO_SYMBOL_ID = '34:620';
const B1_SCR = 'Batch 1 · Auth & Home Setup', B1_CMP = 'Components · Screen States · Batch 1';
const B2_SCR = 'Batch 2 · Home & Monitoring', B2_PARTS = 'Components · Parts · Batch 2', B2_STATES = 'Components · Screen States · Batch 2';
const B3_SCR = 'Batch 3 · Fire Alert & Emergency', B3_PARTS = 'Components · Parts · Batch 3', B3_STATES = 'Components · Screen States · Batch 3';
const SEC = { scr: ['Batch 4 · Members & Guest Access', 20000, 0, 3100, 1980], parts: ['Components · Parts · Batch 4', 20000, 2100, 4400, 9000], states: ['Components · Screen States · Batch 4', 24600, 2100, 2000, 6000] };
const TAG = 'b4', CONTENT = 'b4content', CONTENT_VER = 'v4.0', FIX_VER = 'v4.1';
const NEED_VARS = ['role', 'account', 'home', 'primaryHome', 'visiting', 'guestExpired', 'room', 'isFire', 'scenario'];

let errCount = 0;
function errText(e) { return (e && e.message) + (e && e.stack ? ' | stack: ' + String(e.stack).split('\n').slice(0, 4).join(' / ') : ''); }
function log(s) { if (/^ERROR/.test(s)) errCount++; figma.ui.postMessage({ type: 'log', text: s }); }

// converter hook (Batch 3+): layer name, visibility bound to a boolean variable, height that follows the content
function NODEHOOK(node, n) {
  if (n.nm) node.name = n.nm;
  if (n.vis) { const v = VARS[n.vis]; if (!v) throw new Error('Variable ' + n.vis + ' missing'); node.setBoundVariable('visible', v); }
  if (n.autoH && node.type === 'TEXT') { node.textAutoResize = 'HEIGHT'; node.resize(n.w, node.height); node.textAutoResize = 'HEIGHT'; if (node.parent && node.parent.layoutMode === 'VERTICAL') node.layoutAlign = 'STRETCH'; }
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
  const { col, vars } = await stateVars(); const mode = col.modes[0].modeId; let made = 0;
  const miss = NEED_VARS.filter(n => !vars[n]); if (miss.length) throw new Error('Variables missing: ' + miss.join(', '));
  for (const [n, d] of Object.entries(DATA.vars)) if (!vars[n]) { const v = figma.variables.createVariable(n, col, 'STRING'); v.setValueForMode(mode, d); vars[n] = v; made++; }
  log('Variables: ' + made + ' created, ' + (Object.keys(DATA.vars).length - made) + ' already present · existing ' + NEED_VARS.join(', ') + ' reused (Batch 0–3 variables unchanged).');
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
async function stepExistingSet(list, builders) {
  let built = 0, kept = 0;
  for (const it of list) {
    const set = setByName(it.set), key = it.set + '|' + it.name;
    const same = set.children.filter(c => c.name === it.name);
    if (same.length > 1) { log('WARNING ' + key + ': ' + same.length + ' copies — not changed, please report.'); continue; }
    if (same[0]) { kept++; continue; }
    let node = null;
    try {
      const before = set.children.map(c => c.id).join();
      node = await buildNode(builders, it, set.parent);
      const comp = figma.createComponentFromNode(node); node = comp;
      comp.name = it.name; comp.setSharedPluginData('mse', TAG, key); comp.setSharedPluginData('mse', CONTENT, CONTENT_VER);
      let bottom = 0; for (const c of set.children) bottom = Math.max(bottom, c.y + c.height);
      set.appendChild(comp); comp.x = 40; comp.y = bottom + 40; node = null;
      set.resizeWithoutConstraints(Math.max(set.width, comp.x + comp.width + 40), comp.y + comp.height + 40);
      if (set.children.slice(0, -1).map(c => c.id).join() !== before) throw new Error('existing variants changed');
      built++; log('Added ' + it.name + ' to ' + it.set + ' (' + comp.id + '); its ' + (set.children.length - 1) + ' existing variants are unchanged.');
    } catch (e) { if (node && !node.removed) try { node.remove(); } catch (_) {} log('ERROR on ' + key + ': ' + errText(e) + ' (nothing added; will be retried on the next run)'); }
  }
  log('Tab Bar · Members tab (existing Batch 2 sets): ' + built + ' added, ' + kept + ' already present.');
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
      comp.name = it.name; comp.setSharedPluginData('mse', TAG, key); comp.setSharedPluginData('mse', CONTENT, it.fix41 ? FIX_VER : CONTENT_VER);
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


// ---------- v4.1: rebuilds in place only the 78 Invitation List variants (same node ids, same instances and bindings) ----------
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
async function stepFix41(host, list, builders) {
  let done = 0, kept = 0;
  for (const it of list.filter(i => i.fix41)) {
    const key = it.set + '|' + it.name, found = findVariant(host, it.set, it.name);
    if (found.length !== 1) { log('WARNING ' + key + ': ' + found.length + ' copies — not changed.'); continue; }
    const comp = found[0];
    if (comp.getSharedPluginData('mse', CONTENT) === FIX_VER) { kept++; continue; }
    try {
      const id = comp.id; await refreshInPlace(builders, it, comp, host);
      if (comp.id !== id) throw new Error('id changed');
      comp.setSharedPluginData('mse', CONTENT, FIX_VER); done++;
    } catch (e) { log('ERROR on fix ' + key + ': ' + errText(e) + ' (kept unchanged; will be retried on the next run)'); }
  }
  log('Invitation List (fix v4.1): ' + done + ' rebuilt in place (same ids), ' + kept + ' already fixed.');
}
function fixStatus(page) {
  const want = DATA.parts.filter(i => i.fix41); let ok = 0; const sec = section(page, SEC.parts[0]);
  if (sec) for (const it of want) for (const c of findVariant(sec, it.set, it.name)) if (c.getSharedPluginData('mse', CONTENT) === FIX_VER) ok++;
  log('Batch 4 fix v4.1: ' + ok + ' / ' + want.length + ' Invitation List variants up to date');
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
  DATA.screens.forEach((s, i) => s.col = i % 7);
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
      log('Built ' + name + (Object.keys(s.bind).length ? ' · bound ' + Object.entries(s.bind).map(([p, v]) => p + '→' + v).join(', ') : '') + (s.mode === 'overlay' ? ' · overlay (dim background; Batch 6 opens it over its screen)' : ''));
      f.setSharedPluginData('mse', TAG, 'frame|' + name); built++;
    } catch (e) { log('ERROR on ' + name + ': ' + errText(e)); }
  }
  log('Batch 4 screens: ' + built + ' built, ' + kept + ' already present.');
}

function countSets(sec) { const sets = sec ? sec.children.filter(c => c.type === 'COMPONENT_SET') : []; return { sets: sets.length, vars: sets.reduce((a, s) => a + s.children.length, 0), dup: sets.length - new Set(sets.map(s => s.name)).size, list: sets }; }
async function validate(page) {
  log('— Check —');
  const b1s = section(page, B1_SCR), b1c = countSets(section(page, B1_CMP));
  log('Batch 1 (unchanged): frames ' + (b1s ? b1s.children.length : 0) + ' / 24 · sets ' + b1c.sets + ' / 14 · states ' + b1c.vars + ' / 56');
  const b2s = section(page, B2_SCR), b2p = countSets(section(page, B2_PARTS)), b2st = countSets(section(page, B2_STATES));
  const tabNew = DATA.parts.filter(i => i.existingSet).length;
  const b2own = b2p.list.reduce((a, set) => a + set.children.filter(c => c.getSharedPluginData('mse', TAG) === '').length, 0);
  log('Batch 2 (unchanged): frames ' + (b2s ? b2s.children.length : 0) + ' / 10 · state sets ' + b2st.sets + ' / 10 · states ' + b2st.vars + ' / 132 · part sets ' + b2p.sets + ' / 18 · original parts ' + b2own + ' / 132 (+ ' + (b2p.vars - b2own) + ' / ' + tabNew + ' Members-tab variants added by Batch 4)');
  const b3s = section(page, B3_SCR), b3p = countSets(section(page, B3_PARTS)), b3st = countSets(section(page, B3_STATES));
  log('Batch 3 (unchanged): frames ' + (b3s ? b3s.children.length : 0) + ' / 8 · state sets ' + b3st.sets + ' / 8 · states ' + b3st.vars + ' / 14 · part sets ' + b3p.sets + ' / 12 · parts ' + b3p.vars + ' / 66');
  const scr = section(page, SEC.scr[0]), P = countSets(section(page, SEC.parts[0])), ST = countSets(section(page, SEC.states[0]));
  const names = scr ? scr.children.map(c => c.name) : []; const uniq = new Set(names);
  const missing = DATA.screens.map(s => s.L + ' / ' + s.num + ' ' + s.title).filter(n => !uniq.has(n));
  let unused = 0; for (const s of ST.list) { let n = 0; for (const v of s.children) n += (await v.getInstancesAsync()).length; if (!n) unused++; }
  const own = DATA.parts.filter(i => !i.existingSet);
  const ePS = new Set(own.map(i => i.set)).size, eSS = new Set(DATA.states.map(i => i.set)).size;
  log('Batch 4 main frames: ' + uniq.size + ' / ' + DATA.screens.length + (names.length !== uniq.size ? ' · DUPLICATES' : '') + (missing.length ? ' · missing: ' + missing.join(', ') : ''));
  log('Batch 4 screen state sets: ' + ST.sets + ' / ' + eSS + ' · states ' + ST.vars + ' / ' + DATA.states.length + ' · sets without a screen: ' + unused);
  log('Batch 4 shared parts: ' + P.sets + ' / ' + ePS + ' sets · ' + P.vars + ' / ' + own.length + ' variants' + (P.dup + ST.dup ? ' · DUPLICATE SETS: ' + (P.dup + ST.dup) : ''));
  const { vars } = await stateVars(); const vmiss = Object.keys(DATA.vars).filter(n => !vars[n]);
  log('Batch 4 variables: ' + (Object.keys(DATA.vars).length - vmiss.length) + ' / ' + Object.keys(DATA.vars).length + (vmiss.length ? ' · missing: ' + vmiss.join(', ') : ''));
  return uniq.size === DATA.screens.length && !missing.length && names.length === uniq.size && ST.sets === eSS && ST.vars === DATA.states.length && P.sets === ePS && P.vars === own.length && !P.dup && !ST.dup && !unused && !vmiss.length
    && b1s && b1s.children.length === 24 && b1c.sets === 14 && b2s && b2s.children.length === 10 && b2st.vars === 132 && b2own === 132 && b2p.vars === 132 + tabNew
    && b3s && b3s.children.length === 8 && b3st.vars === 14 && b3p.vars === 66;
}

async function runBuild() {
  errCount = 0; log(VERSION);
  const page = await guard(); if (!page) return figma.ui.postMessage({ type: 'done', ok: false });
  await figma.setCurrentPageAsync(page);
  if (!section(page, B1_SCR) || !section(page, B2_SCR) || !section(page, B2_PARTS) || !section(page, B3_SCR)) { log('STOP: Batch 1 / 2 / 3 sections not found. Nothing was changed.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
  const builders = {};
  try {
    VARS = await stepVariables();
    indexSets(page);
    await stepExistingSet(DATA.parts.filter(i => i.existingSet), builders);
    const PARTS = ensureSection(page, SEC.parts), STATES = ensureSection(page, SEC.states);
    const own = DATA.parts.filter(i => !i.existingSet), want = new Set(own.map(i => i.set)).size;
    await stepVariants(PARTS, own, 'Shared parts', builders);
    await stepFix41(PARTS, own, builders);
    const ready = stepSets(PARTS, own, 6, 80);
    log('Shared part sets ready: ' + ready + ' / ' + want);
    const tabOk = DATA.parts.filter(i => i.existingSet).every(i => { try { return setByName(i.set).children.filter(c => c.name === i.name).length === 1; } catch (e) { return false; } });
    if (ready !== want || !tabOk) { log('ERROR: shared parts are not complete — screen states were not started. Run "Build Batch 4" again.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
    indexSets(page);
    await stepVariants(STATES, DATA.states, 'Screen states', builders);
    log('Screen state sets ready: ' + stepSets(STATES, DATA.states, 5, 80) + ' / ' + new Set(DATA.states.map(i => i.set)).size);
    indexSets(page);
    await stepScreens(page);
    let ok = await validate(page);
    if (!fixStatus(page)) ok = false;
    if (errCount) { ok = false; log(errCount + ' item(s) failed and will be completed on the next run.'); }
    log(ok ? 'Batch 4 complete.' : 'Batch 4 not complete yet — run "Build Batch 4" again; finished parts are kept and not duplicated.');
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
