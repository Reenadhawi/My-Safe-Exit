// MSE Builder — My Safe Exit · Batch 1 (v1.0)
// Builds the approved Batch 1 screens from the embedded Claude extraction data.
// Works only in the new graduation file; never touches test pages, Batch 0 work or the old file.
const VERSION = 'MSE Builder — Batch 1 · v1.2';
const EXPECT_FILE_KEY = '3mBBe4ypBor3526W3hEiIU';
const FINAL_PAGE_ID = '30:2';
const LOGO_FULL_ID = '34:619', LOGO_SYMBOL_ID = '34:620';
const SCR_NAME = 'Batch 1 · Auth & Home Setup', CMP_NAME = 'Components · Screen States · Batch 1';

const TAG = 'b1'; // shared tag (setSharedPluginData, namespace 'mse'): readable by every plugin version
const CONTENT = 'b1content', CONTENT_VER = 'v1.2';

// Screens (order = column). Multi-state screens are frames holding an instance of their state set.
const SCREENS = [
  ['00', 'Device Home', null], ['01', 'Splash', null], ['02', 'Welcome', null],
  ['03', 'Create Account', 'Create Account', 'signupState', 'empty'], ['04', 'Log In', 'Log In', 'loginState', 'empty'],
  ['05', 'Reset Password', 'Reset Password', 'resetState', 'empty'], ['06', 'Set Up Your Home', 'Set Up Your Home', 'setupState', 'new'],
  ['07', 'Create Home', 'Create Home', 'createHomeState', 'empty'], ['08', 'Home Ready', null],
  ['09', 'Join Existing Home', 'Join Existing Home', 'joinHomeState', 'empty'], ['10', 'Join as Guest', 'Join as Guest', 'guestScanState', 'ready'],
  ['11', 'Guest Joined', null]];
const SET_ORDER = ['Create Account', 'Log In', 'Reset Password', 'Set Up Your Home', 'Create Home', 'Join Existing Home', 'Join as Guest'];

let logLines = [];
function errText(e) { return (e && e.message) + (e && e.stack ? ' | stack: ' + String(e.stack).split('\n').slice(0, 4).join(' / ') : ''); }
let errCount = 0;
function log(s) { if (/^ERROR/.test(s)) errCount++; logLines.push(s); figma.ui.postMessage({ type: 'log', text: s }); }

async function makeBuilder(SPEC_LANG, LOGO_SYMBOL, LOGO_FULL) {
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

function section(page, name) { return page.children.find(c => c.type === 'SECTION' && c.name === name); }

async function stateVars() {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  const col = cols.find(c => c.name === 'MSE / Prototype State');
  if (!col) throw new Error('Collection "MSE / Prototype State" not found');
  const vars = {};
  for (const id of col.variableIds) { const v = await figma.variables.getVariableByIdAsync(id); vars[v.name] = v; }
  return { col, vars };
}

async function stepVariables() {
  const { col, vars } = await stateVars();
  const mode = col.modes[0].modeId; let made = 0;
  for (const s of SCREENS) if (s[2] && !vars[s[3]]) { const v = figma.variables.createVariable(s[3], col, 'STRING'); v.setValueForMode(mode, s[4]); vars[s[3]] = v; made++; }
  log('Variables: ' + made + ' created, ' + (SCREENS.filter(s => s[2]).length - made) + ' already present.');
  return vars;
}

async function stepLogos() {
  for (const [id, b64, nm] of [[LOGO_FULL_ID, LOGO_FULL_B64, 'full'], [LOGO_SYMBOL_ID, LOGO_SYMBOL_B64, 'symbol']]) {
    const c = await figma.getNodeByIdAsync(id);
    if (!c || c.type !== 'COMPONENT') throw new Error('Logo component ' + id + ' not found');
    if (c.getSharedPluginData('mse', 'logo') === 'original-v1' || (Array.isArray(c.fills) && c.fills.some(f => f.type === 'IMAGE'))) { log('Logo ' + nm + ': already embedded.'); continue; }
    const img = figma.createImage(figma.base64Decode(b64));
    c.fills = [{ type: 'IMAGE', imageHash: img.hash, scaleMode: 'FIT' }];
    c.setSharedPluginData('mse', 'logo', 'original-v1');
    log('Logo ' + nm + ': original PNG embedded (' + (await img.getSizeAsync()).width + ' px wide).');
  }
}

async function buildNode(builders, it, host) {
  const L = it.L; if (!builders[L]) builders[L] = await makeBuilder(L, await figma.getNodeByIdAsync(LOGO_SYMBOL_ID), await figma.getNodeByIdAsync(LOGO_FULL_ID));
  const page = figma.currentPage, before = new Set(page.children.map(c => c.id));
  let node;
  try { node = await builders[L](it.spec, host, null); }
  catch (e) { for (const c of page.children.slice()) if (!before.has(c.id)) c.remove(); throw e; } // remove only nodes created by this failed item
  node.clipsContent = true;
  return node;
}

const ROOT_PROPS = ['layoutMode', 'layoutWrap', 'primaryAxisSizingMode', 'counterAxisSizingMode', 'primaryAxisAlignItems', 'counterAxisAlignItems', 'itemSpacing', 'counterAxisSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fills', 'strokes', 'strokeWeight', 'effects', 'cornerRadius', 'clipsContent', 'opacity'];
// Refresh content in place: the target node (frame or component) keeps its id, name, position, instances and bindings.
async function refreshInPlace(builders, it, target, host) {
  const fresh = await buildNode(builders, it, host);
  try {
    for (const k of ROOT_PROPS) { try { if (k in fresh && fresh[k] !== figma.mixed) target[k] = fresh[k]; } catch (_) {} }
    const old = target.children.slice();
    for (const c of fresh.children.slice()) target.appendChild(c);
    for (const c of old) c.remove();
    target.resizeWithoutConstraints ? target.resizeWithoutConstraints(fresh.width, fresh.height) : target.resize(fresh.width, fresh.height);
  } finally { fresh.remove(); }
  target.setSharedPluginData('mse', CONTENT, CONTENT_VER);
}

function findFrame(SCR, name) { return SCR.children.filter(c => c.name === name); }

async function stepFrames(page, builders) {
  const SCR = section(page, SCR_NAME); let built = 0, refreshed = 0, kept = 0;
  for (const it of DATA.filter(d => d.kind === 'frame')) {
    const existing = findFrame(SCR, it.name);
    if (existing.length > 1) { log('WARNING ' + it.name + ': ' + existing.length + ' frames with this name — not changed, please report.'); continue; }
    const target = existing[0];
    try {
      if (target) {
        if (target.getSharedPluginData('mse', CONTENT) === CONTENT_VER) { kept++; continue; }
        await refreshInPlace(builders, it, target, SCR);
        target.setSharedPluginData('mse', TAG, 'frame|' + it.name);
        refreshed++; log('Refreshed frame ' + it.name + ' (' + target.id + ', same node)');
      } else {
        const node = await buildNode(builders, it, SCR);
        node.name = it.name; node.x = it.x; node.y = it.y; node.setSharedPluginData('mse', TAG, 'frame|' + it.name); node.setSharedPluginData('mse', CONTENT, CONTENT_VER);
        built++; log('Built frame ' + it.name);
      }
    } catch (e) { log('ERROR on ' + it.name + ': ' + errText(e) + ' (existing frame kept unchanged)'); }
  }
  log('Frames: ' + refreshed + ' refreshed in place, ' + built + ' built, ' + kept + ' already up to date.');
}

function findState(CMP, setKey, vname) {
  const set = CMP.children.find(c => c.type === 'COMPONENT_SET' && c.name === 'MSE / Screen / ' + setKey);
  const inSet = set ? set.children.filter(c => c.name === vname) : [];
  const loose = CMP.children.filter(c => c.type === 'COMPONENT' && c.getSharedPluginData('mse', TAG) === setKey + '|' + vname);
  return inSet.concat(loose);
}

async function stepVariants(page, builders) {
  const CMP = section(page, CMP_NAME); let built = 0, refreshed = 0, kept = 0;
  for (const it of DATA.filter(d => d.kind === 'variant')) {
    const key = it.set + '|' + it.name; const found = findState(CMP, it.set, it.name);
    if (found.length > 1) { log('WARNING ' + key + ': ' + found.length + ' copies — not changed, please report.'); continue; }
    let node = null;
    try {
      if (found[0]) {
        if (found[0].getSharedPluginData('mse', CONTENT) === CONTENT_VER) { kept++; continue; }
        await refreshInPlace(builders, it, found[0], CMP);
        found[0].setSharedPluginData('mse', TAG, key);
        refreshed++; log('Refreshed state ' + it.set + ' · ' + it.name + ' (' + found[0].id + ', same component)');
      } else {
        node = await buildNode(builders, it, CMP);
        const comp = figma.createComponentFromNode(node); node = comp;
        comp.name = it.name; comp.x = it.x; comp.y = it.y; comp.setSharedPluginData('mse', TAG, key); comp.setSharedPluginData('mse', CONTENT, CONTENT_VER); node = null;
        built++; log('Built state ' + it.set + ' · ' + it.name);
      }
    } catch (e) { if (node && !node.removed) try { node.remove(); } catch (_) {} log('ERROR on state ' + key + ': ' + errText(e) + ' (existing component kept unchanged)'); }
  }
  log('States: ' + refreshed + ' refreshed in place, ' + built + ' built, ' + kept + ' already up to date.');
}

async function stepSets(page) {
  const CMP = section(page, CMP_NAME); const sets = {};
  let row = 0;
  for (const L of ['EN', 'AR']) for (const sn of SET_ORDER) {
    const setKey = L + ' / ' + sn; row = SET_ORDER.indexOf(sn) * 2 + (L === 'AR' ? 1 : 0);
    const order = DATA.filter(d => d.kind === 'variant' && d.set === setKey).map(d => d.set + '|' + d.name);
    const sameName = CMP.children.filter(c => c.type === 'COMPONENT_SET' && c.name === 'MSE / Screen / ' + setKey);
    if (sameName.length > 1) { log('WARNING ' + setKey + ': ' + sameName.length + ' sets with this name — not changed, please report.'); continue; }
    let set = sameName[0];
    const loose = CMP.children.filter(c => c.type === 'COMPONENT' && order.includes(c.getSharedPluginData('mse', TAG)));
    if (!set) {
      if (loose.length !== order.length) { log('Set ' + setKey + ' incomplete (' + loose.length + '/' + order.length + '); will finish on the next run.'); continue; }
      set = figma.combineAsVariants(loose, CMP);
    } else for (const c of loose) set.appendChild(c);
    set.name = 'MSE / Screen / ' + setKey; set.setSharedPluginData('mse', TAG, 'set|' + setKey);
    const kids = order.map(k => set.children.find(c => c.name === k.split('|')[1])).filter(Boolean);
    kids.forEach((c, i) => { set.insertChild(i, c); c.x = 40 + i * 430; c.y = 40; });
    set.resizeWithoutConstraints(40 + kids.length * 430, 924);
    set.x = 40; set.y = 80 + row * 1000;
    sets[setKey] = set;
    if (kids.length !== order.length) log('WARNING ' + setKey + ': ' + kids.length + '/' + order.length + ' states');
  }
  CMP.resizeWithoutConstraints(Math.max(CMP.width, 40 + 5 * 430 + 80), Math.max(CMP.height, 80 + 14 * 1000));
  log('State sets ready: ' + Object.keys(sets).length + ' of 14.');
  return sets;
}

async function stepScreenFrames(page, sets, vars) {
  const SCR = section(page, SCR_NAME); let built = 0, kept = 0;
  for (const L of ['EN', 'AR']) for (let i = 0; i < SCREENS.length; i++) {
    const [num, title, setName, varName] = SCREENS[i]; if (!setName) continue;
    const name = L + ' / ' + num + ' ' + title; const set = sets[L + ' / ' + setName];
    if (SCR.children.some(c => c.name === name && c.findOne(k => k.type === 'INSTANCE'))) { kept++; continue; }
    if (!set) { log('Skipped ' + name + ': its state set is not ready.'); continue; }
    try {
      for (const old of SCR.children.filter(c => c.name === name)) old.remove();
      const f = figma.createFrame(); SCR.appendChild(f);
      f.name = name; f.resize(390, 844); f.x = 40 + i * 430; f.y = L === 'EN' ? 80 : 1060; f.clipsContent = true; f.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      const inst = set.defaultVariant.createInstance(); f.appendChild(inst); inst.x = 0; inst.y = 0; inst.name = setName + ' (state)';
      const v = vars[varName];
      try { inst.setProperties({ state: figma.variables.createVariableAlias(v) }); log('Built ' + name + ' · state bound to ' + varName); }
      catch (e) { log('Built ' + name + ' · WARNING binding state to ' + varName + ' failed: ' + errText(e)); }
      f.setSharedPluginData('mse', TAG, 'frame|' + name); built++;
    } catch (e) { log('ERROR building ' + name + ': ' + errText(e)); }
  }
  log('State screens: ' + built + ' built, ' + kept + ' already present.');
}

async function stepDeviceBinding(page, vars) {
  const SCR = section(page, SCR_NAME); const isFire = vars['isFire'];
  for (const name of ['EN / 00 Device Home', 'AR / 00 Device Home']) {
    const f = SCR.children.find(c => c.name === name); if (!f) { log('Device frame missing: ' + name); continue; }
    const n = f.findOne(k => k.name === 'Fire Notification') || f.findOne(k => k.layoutPositioning === 'ABSOLUTE' && Math.round(k.width) === 370);
    if (!n) { log('Fire notification not found in ' + name); continue; }
    n.name = 'Fire Notification'; n.setBoundVariable('visible', isFire);
    log(name + ': fire notification visibility bound to isFire (normal device state when isFire = false).');
  }
}

async function validate(page) {
  const SCR = section(page, SCR_NAME), CMP = section(page, CMP_NAME);
  const frames = SCR.children.filter(c => /^(EN|AR) \/ \d\d /.test(c.name));
  const names = new Set(frames.map(f => f.name));
  const missing = [];
  for (const L of ['EN', 'AR']) for (const s of SCREENS) { const n = L + ' / ' + s[0] + ' ' + s[1]; if (!names.has(n)) missing.push(n); }
  const sets = CMP.children.filter(c => c.type === 'COMPONENT_SET');
  const states = sets.reduce((a, s) => a + s.children.length, 0);
  const dups = frames.length - names.size;
  let unused = 0; for (const st of sets) { let n = 0; for (const v of st.children) n += (await v.getInstancesAsync()).length; if (!n) unused++; }
  const setDups = sets.length - new Set(sets.map(x => x.name)).size;
  log('— Check —');
  log('Main frames: ' + names.size + ' / 24' + (dups ? ' · DUPLICATES: ' + dups : '') + (missing.length ? ' · missing: ' + missing.join(', ') : ''));
  log('State sets: ' + sets.length + ' / 14 · states inside them: ' + states + ' / 56' + (setDups ? ' · DUPLICATE SETS: ' + setDups : '') + ' · sets without a screen using them: ' + unused);
  const single = [...names].filter(n => SCREENS.some(s => !s[2] && n.endsWith(s[0] + ' ' + s[1]))).length;
  const dev = [...names].filter(n => /00 Device Home$/.test(n)).length;
  log('Single-state frames: ' + single + ' / 10 · extracted states covered: ' + (states + single + dev) + ' / 68 (device normal + fire = one frame per language, switched by isFire)');
  return { ok: names.size === 24 && !missing.length && !dups && !setDups && !unused && sets.length === 14 && states === 56 };
}

async function runBuild() {
  logLines = []; errCount = 0; log(VERSION);
  const page = await guard(); if (!page) return figma.ui.postMessage({ type: 'done', ok: false });
  await figma.setCurrentPageAsync(page);
  if (!section(page, SCR_NAME) || !section(page, CMP_NAME)) { log('STOP: Batch 1 sections not found.'); return figma.ui.postMessage({ type: 'done', ok: false }); }
  const builders = {};
  try {
    const vars = await stepVariables();
    await stepLogos();
    await stepFrames(page, builders);
    await stepVariants(page, builders);
    const sets = await stepSets(page);
    await stepScreenFrames(page, sets, vars);
    await stepDeviceBinding(page, vars);
    const r = await validate(page); if (errCount) { r.ok = false; log(errCount + ' item(s) could not be refreshed and were kept unchanged.'); }
    figma.root.setPluginData('mseB1Result', r.ok ? 'ok' : 'incomplete');
    log(r.ok ? 'Batch 1 complete.' : 'Batch 1 not complete yet — run "Build Batch 1" again; finished parts are kept and not duplicated.');
    figma.ui.postMessage({ type: 'done', ok: r.ok });
  } catch (e) { log('ERROR: ' + errText(e) + ' — finished parts are kept; run again to continue.'); figma.ui.postMessage({ type: 'done', ok: false }); }
}

async function runCheck() {
  logLines = []; log(VERSION + ' · read-only check');
  const page = await guard(); if (!page) return;
  log('File: OK (new graduation file). Page: OK.');
  await validate(page);
  const keys = figma.root.getSharedPluginDataKeys('mse').filter(k => /^b1c\d+$/.test(k));
  log('Temporary compressed data parts present: ' + keys.length);
}

async function runCleanup() {
  logLines = [];
  const page = await guard(); if (!page) return;
  const r = await validate(page);
  if (!r.ok) { log('Not removed: Batch 1 is not complete yet.'); return; }
  const keys = figma.root.getSharedPluginDataKeys('mse').filter(k => /^b1c\d+$/.test(k));
  for (const k of keys) figma.root.setSharedPluginData('mse', k, '');
  log('Removed ' + keys.length + ' temporary compressed data parts (' + keys.join(', ') + '). Nothing else was changed.');
}

figma.showUI(__html__, { width: 460, height: 560 });
figma.ui.postMessage({ type: 'version', text: VERSION });
figma.ui.onmessage = async m => {
  if (m.type === 'build') await runBuild();
  else if (m.type === 'check') await runCheck();
  else if (m.type === 'cleanup') await runCleanup();
  else if (m.type === 'close') figma.closePlugin();
};
