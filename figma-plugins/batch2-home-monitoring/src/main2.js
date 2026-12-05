// MSE Builder — My Safe Exit · Batch 2 (v2.3: Select My Location fix)
// Builds Batch 2 (Dashboard, Sensor Status, View Floor Plan, Select My Location, Notifications) from the embedded Claude data,
// and refreshes the two Home Ready frames of Batch 1 in place. Works only in the new graduation file.
const VERSION = 'MSE Builder — Batch 2 · v2.3';
const EXPECT_FILE_KEY = '3mBBe4ypBor3526W3hEiIU';
const FINAL_PAGE_ID = '30:2';
const LOGO_FULL_ID = '34:619', LOGO_SYMBOL_ID = '34:620';
const B1_SCR = 'Batch 1 · Auth & Home Setup', B1_CMP = 'Components · Screen States · Batch 1';
const SEC = { scr: ['Batch 2 · Home & Monitoring', 5600, 0, 2310, 1980], parts: ['Components · Parts · Batch 2', 8200, 0, 4200, 9000], states: ['Components · Screen States · Batch 2', 5600, 2300, 2700, 30000] };
const TAG = 'b2', CONTENT = 'b2content', CONTENT_VER = 'v2.0', FIX_VER = 'v2.3';
const NEW_VARS = { homeStatus: 'normal', notifList: 'default', smokeGroup: 'open', unread: '1',
  loc_reena: 'bed2', loc_rolan: 'none', loc_hanan: 'none', loc_haneen: 'none', loc_mashael: 'none', loc_guest1: 'none', loc_alsafa: 'none', loc_demo: 'none' };

let errCount = 0;
function errText(e) { return (e && e.message) + (e && e.stack ? ' | stack: ' + String(e.stack).split('\n').slice(0, 4).join(' / ') : ''); }
function log(s) { if (/^ERROR/.test(s)) errCount++; figma.ui.postMessage({ type: 'log', text: s }); }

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
  for (const [n, d] of Object.entries(NEW_VARS)) if (!vars[n]) { const v = figma.variables.createVariable(n, col, 'STRING'); v.setValueForMode(mode, d); vars[n] = v; made++; }
  for (const n of ['role', 'room', 'pendingRoom', 'isFire', 'scenario']) if (!vars[n]) throw new Error('Variable ' + n + ' missing');
  log('Variables: ' + made + ' created, ' + (Object.keys(NEW_VARS).length - made) + ' already present (Batch 0/1 variables unchanged).');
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
  if (Object.keys(props).length) inst.setProperties(props);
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
const ROOT_PROPS = ['layoutMode', 'layoutWrap', 'primaryAxisSizingMode', 'counterAxisSizingMode', 'primaryAxisAlignItems', 'counterAxisAlignItems', 'itemSpacing', 'counterAxisSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fills', 'strokes', 'strokeWeight', 'effects', 'cornerRadius', 'clipsContent', 'opacity'];
async function refreshInPlace(builders, it, target, host) {
  const fresh = await buildNode(builders, it, host);
  try {
    for (const k of ROOT_PROPS) { try { if (k in fresh && fresh[k] !== figma.mixed) target[k] = fresh[k]; } catch (_) {} }
    const old = target.children.slice();
    for (const c of fresh.children.slice()) target.appendChild(c);
    for (const c of old) c.remove();
    target.resizeWithoutConstraints(fresh.width, fresh.height);
  } finally { fresh.remove(); }
}
function hugPart(comp) { // value parts: fixed width, height follows the text (long room names wrap instead of being cut)
  comp.counterAxisSizingMode = 'AUTO';
  const t = comp.findOne(k => k.type === 'TEXT'); if (t) { t.layoutGrow = 1; t.textAutoResize = 'HEIGHT'; }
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
      comp.name = it.name; comp.setSharedPluginData('mse', TAG, key); comp.setSharedPluginData('mse', CONTENT, it.v23 ? FIX_VER : CONTENT_VER);
      if (it.hug) hugPart(comp);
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


// v2.3: Select My Location fix only — rebuilds in place (same node ids, same instance links) the Last Selected and Confirm Label
// part variants and the 12 Select My Location states. Every other variant is left untouched.
async function stepSelectFix(host, list, label, builders) {
  let done = 0, kept = 0;
  for (const it of list.filter(i => i.v23)) {
    const key = it.set + '|' + it.name, found = findVariant(host, it.set, it.name);
    if (found.length !== 1) { log('WARNING ' + key + ': ' + found.length + ' copies — not changed.'); continue; }
    const comp = found[0];
    if (comp.getSharedPluginData('mse', CONTENT) === FIX_VER) { kept++; continue; }
    try {
      const id = comp.id; await refreshInPlace(builders, it, comp, host);
      if (it.hug) hugPart(comp);
      comp.setSharedPluginData('mse', CONTENT, FIX_VER); done++;
      if (comp.id !== id) throw new Error('id changed');
    } catch (e) { log('ERROR on ' + label + ' fix ' + key + ': ' + errText(e) + ' (variant kept; will be retried on the next run)'); }
  }
  log(label + ' (Select My Location fix v2.3): ' + done + ' rebuilt in place, ' + kept + ' already fixed.');
}
function fixStatus(page) {
  const want = DATA.parts.concat(DATA.states).filter(i => i.v23); let ok = 0;
  for (const sec of [section(page, SEC.parts[0]), section(page, SEC.states[0])]) if (sec)
    for (const it of want) for (const c of findVariant(sec, it.set, it.name)) if (c.getSharedPluginData('mse', CONTENT) === FIX_VER) ok++;
  log('Select My Location fix v2.3: ' + ok + ' / ' + want.length + ' variants up to date');
  return ok === want.length;
}

async function stepScreens(page) {
  const SCR = ensureSection(page, SEC.scr); let built = 0, kept = 0;
  DATA.screens.forEach((s, i) => s.col = i % 5);
  for (const s of DATA.screens) {
    const name = s.L + ' / ' + s.num + ' ' + s.title;
    const same = SCR.children.filter(c => c.name === name);
    if (same.length > 1) { log('WARNING ' + name + ': ' + same.length + ' frames — not changed, please report.'); continue; }
    if (same[0] && same[0].findOne(k => k.type === 'INSTANCE')) { kept++; continue; }
    try {
      const set = setByName(s.set);
      for (const old of same) old.remove();
      const f = figma.createFrame(); SCR.appendChild(f);
      f.name = name; f.resize(390, 844); f.x = 40 + s.col * 430; f.y = s.L === 'EN' ? 80 : 1060; f.clipsContent = true; f.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      const inst = set.defaultVariant.createInstance(); f.appendChild(inst); inst.x = 0; inst.y = 0; inst.name = s.title + ' (state)';
      const props = {}; for (const [p, v] of Object.entries(s.bind)) props[p] = figma.variables.createVariableAlias(VARS[v]);
      try { inst.setProperties(props); log('Built ' + name + ' · bound ' + Object.entries(s.bind).map(([p, v]) => p + '→' + v).join(', ')); }
      catch (e) { log('Built ' + name + ' · WARNING binding failed: ' + errText(e)); }
      f.setSharedPluginData('mse', TAG, 'frame|' + name); built++;
    } catch (e) { log('ERROR on ' + name + ': ' + errText(e)); }
  }
  log('Batch 2 screens: ' + built + ' built, ' + kept + ' already present.');
}

async function stepHomeReady(page, builders) {
  const SCR = section(page, B1_SCR); let done = 0, kept = 0;
  for (const it of DATA.refresh) {
    const f = SCR.children.filter(c => c.name === it.name);
    if (f.length !== 1) { log('WARNING ' + it.name + ': ' + f.length + ' frames — not changed.'); continue; }
    if (f[0].getSharedPluginData('mse', 'b1content') === 'v2.0') { kept++; continue; }
    try { const id = f[0].id; await refreshInPlace(builders, it, f[0], SCR); f[0].setSharedPluginData('mse', 'b1content', 'v2.0'); done++; log('Refreshed ' + it.name + ' (' + id + ', same node) — spacing fixed'); }
    catch (e) { log('ERROR on ' + it.name + ': ' + errText(e) + ' (frame kept unchanged)'); }
  }
  log('Home Ready: ' + done + ' refreshed in place, ' + kept + ' already up to date.');
}

async function validate(page) {
  log('— Check —');
  const b1s = section(page, B1_SCR), b1c = section(page, B1_CMP);
  const b1sets = b1c.children.filter(c => c.type === 'COMPONENT_SET');
  log('Batch 1 (unchanged): frames ' + b1s.children.length + ' / 24 · sets ' + b1sets.length + ' / 14 · states ' + b1sets.reduce((a, s) => a + s.children.length, 0) + ' / 56');
  const scr = section(page, SEC.scr[0]), parts = section(page, SEC.parts[0]), st = section(page, SEC.states[0]);
  const names = scr ? scr.children.map(c => c.name) : [];
  const uniq = new Set(names);
  const missing = DATA.screens.map(s => s.L + ' / ' + s.num + ' ' + s.title).filter(n => !uniq.has(n));
  const pSets = parts ? parts.children.filter(c => c.type === 'COMPONENT_SET') : [], sSets = st ? st.children.filter(c => c.type === 'COMPONENT_SET') : [];
  const pv = pSets.reduce((a, s) => a + s.children.length, 0), sv = sSets.reduce((a, s) => a + s.children.length, 0);
  const dupSets = (pSets.length - new Set(pSets.map(s => s.name)).size) + (sSets.length - new Set(sSets.map(s => s.name)).size);
  let unused = 0; for (const s of sSets) { let n = 0; for (const v of s.children) n += (await v.getInstancesAsync()).length; if (!n) unused++; }
  const ePS = new Set(DATA.parts.map(i => i.set)).size, eSS = new Set(DATA.states.map(i => i.set)).size;
  log('Batch 2 main frames: ' + uniq.size + ' / 10' + (names.length !== uniq.size ? ' · DUPLICATES' : '') + (missing.length ? ' · missing: ' + missing.join(', ') : ''));
  log('Batch 2 screen state sets: ' + sSets.length + ' / ' + eSS + ' · states ' + sv + ' / ' + DATA.states.length + ' · sets without a screen: ' + unused);
  log('Batch 2 shared parts: ' + pSets.length + ' / ' + ePS + ' sets · ' + pv + ' / ' + DATA.parts.length + ' variants' + (dupSets ? ' · DUPLICATE SETS: ' + dupSets : ''));
  return uniq.size === 10 && !missing.length && names.length === uniq.size && sSets.length === eSS && sv === DATA.states.length && pSets.length === ePS && pv === DATA.parts.length && !dupSets && !unused
    && b1s.children.length === 24 && b1sets.length === 14;
}

async function runBuild() {
  errCount = 0; log(VERSION);
  const page = await guard(); if (!page) return figma.ui.postMessage({ type: 'done', ok: false });
  await figma.setCurrentPageAsync(page);
  if (!section(page, B1_SCR) || !section(page, B1_CMP)) { log('STOP: Batch 1 sections not found.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
  const builders = {};
  try {
    VARS = await stepVariables();
    const PARTS = ensureSection(page, SEC.parts), STATES = ensureSection(page, SEC.states);
    indexSets(page);
    await stepVariants(PARTS, DATA.parts, 'Shared parts', builders);
    await stepSelectFix(PARTS, DATA.parts, 'Shared parts', builders);
    const partSets = new Set(DATA.parts.map(i => i.set)).size, partsReady = stepSets(PARTS, DATA.parts, 4, 80);
    log('Shared part sets ready: ' + partsReady + ' / ' + partSets);
    if (partsReady !== partSets) { log('ERROR: shared parts are not complete — screen states were not started. Run "Build Batch 2" again.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
    indexSets(page);
    await stepVariants(STATES, DATA.states, 'Screen states', builders);
    await stepSelectFix(STATES, DATA.states, 'Screen states', builders);
    log('Screen state sets ready: ' + stepSets(STATES, DATA.states, 6, 80) + ' / ' + new Set(DATA.states.map(i => i.set)).size);
    indexSets(page);
    await stepScreens(page);
    await stepHomeReady(page, builders);
    let ok = await validate(page);
    if (!fixStatus(page)) ok = false;
    if (errCount) { ok = false; log(errCount + ' item(s) failed and will be completed on the next run.'); }
    log(ok ? 'Batch 2 complete.' : 'Batch 2 not complete yet — run "Build Batch 2" again; finished parts are kept and not duplicated.');
    figma.ui.postMessage({ type: 'done', ok });
  } catch (e) { log('ERROR: ' + errText(e) + ' — finished parts are kept; run again to continue.'); figma.ui.postMessage({ type: 'done', ok: false }); }
}
async function runCheck() {
  log(VERSION + ' · read-only check'); const page = await guard(); if (!page) return;
  log('File: OK (new graduation file). Page: OK.');
  if (section(page, B1_SCR) && section(page, B1_CMP)) { await validate(page); fixStatus(page); } else log('Batch 1 sections not found.');
}

figma.showUI(__html__, { width: 460, height: 560 });
figma.ui.postMessage({ type: 'version', text: VERSION });
figma.ui.onmessage = async m => {
  if (m.type === 'build') await runBuild();
  else if (m.type === 'check') await runCheck();
  else if (m.type === 'close') figma.closePlugin();
};
