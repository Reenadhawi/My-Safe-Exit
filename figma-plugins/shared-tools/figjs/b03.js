const page = await figma.getNodeByIdAsync('30:2'); if (!page || page.type !== 'PAGE') return { pageNotFound: true };
await figma.setCurrentPageAsync(page);
const sec = await figma.getNodeByIdAsync('31:5');
if (page.findOne(n => n.name === 'MSE / Floor Plan')) return { exists: true };
const W = 348, H = Math.round(784 * W / 1090 * 100) / 100;
const out = {};
// variables
const col = (await figma.variables.getLocalVariableCollectionsAsync()).find(c => c.name === 'MSE / Prototype State');
const vars = (await figma.variables.getLocalVariablesAsync()).filter(v => v.variableCollectionId === col.id);
const V = n => { const v = vars.find(x => x.name === n); if (!v) throw new Error('missing var ' + n); return v; };
const alias = n => figma.variables.createVariableAlias(V(n));
// text styles for plan labels
const fam = { EN: 'Plus Jakarta Sans', AR: 'Noto Sans Arabic' };
for (const f of Object.values(fam)) await figma.loadFontAsync({ family: f, style: 'ExtraBold' });
let styles = await figma.getLocalTextStylesAsync();
for (const [L, f] of Object.entries(fam)) for (const size of [7.5, 9.5]) { const n = `MSE / ${L} / ${size} ExtraBold`; if (!styles.find(s => s.name === n)) { const s = figma.createTextStyle(); s.name = n; s.fontName = { family: f, style: 'ExtraBold' }; s.fontSize = size; s.lineHeight = { unit: 'AUTO' }; } }
styles = await figma.getLocalTextStylesAsync(); const S = n => styles.find(s => s.name === n).id;
const colorVars = (await figma.variables.getLocalVariablesAsync('COLOR'));
const CV = n => colorVars.find(v => v.name === n);
const paintV = n => figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', CV(n));
const WHITE = { type: 'SOLID', color: { r: 1, g: 1, b: 1 } };
async function text(str, style, fill, align) { const t = figma.createText(); await t.setTextStyleIdAsync(S(style)); t.characters = str; t.fills = [fill]; t.textAlignHorizontal = align || 'CENTER'; return t; }
const at = (c, n, lx, ty) => { c.appendChild(n); n.x = Math.round((W * lx / 100 - n.width / 2) * 10) / 10; n.y = Math.round((H * ty / 100 - n.height / 2) * 10) / 10; };
const pill = (name, fillPaint, stroke) => { const p = figma.createAutoLayout('HORIZONTAL', { name, paddingLeft: 5, paddingRight: 5, paddingTop: 1, paddingBottom: 1, cornerRadius: 999 }); p.fills = [fillPaint]; if (stroke) { p.strokes = [WHITE]; p.strokeWeight = 2; p.strokeAlign = 'OUTSIDE'; } return p; };
// 1. labels (room names + exit pills) per language — positions from the Claude FloorPlan
const LBL = { bed1: [22.752, 32.398, 'Bedroom 1', 'غرفة نوم 1'], bath: [55.046, 14.031, 'Bathroom', 'دورة المياه'], bed2: [83.853, 32.398, 'Bedroom 2', 'غرفة نوم 2'], hall: [55.046, 35.714, 'Hallway', 'الممر'],
  majlis: [25.963, 80.867, 'Guest\nReception Room', 'مجلس الضيوف'], lounge: [50.642, 67.092, 'Family\nLiving Room', 'الصالة العائلية'], kitchen: [82.752, 81.633, 'Kitchen', 'المطبخ'] };
const EXL = [[6.055, 53.061, 'Exit 1', 'مخرج 1'], [66.789, 94.388, 'Exit 2', 'مخرج 2']];
const labelVariants = [];
for (const L of ['EN', 'AR']) {
  const c = figma.createComponent(); c.name = 'lang=' + L.toLowerCase(); c.resize(W, H); c.fills = []; c.clipsContent = false;
  for (const [k, [lx, ty, en, ar]] of Object.entries(LBL)) { const t = await text(L === 'EN' ? en : ar, `MSE / ${L} / 10 ExtraBold`, paintV('plan/label')); t.name = 'Label · ' + k; t.lineHeight = { unit: 'PERCENT', value: 115 };
    t.effects = [{ type: 'DROP_SHADOW', color: { r: 1, g: 1, b: 1, a: 1 }, offset: { x: 0, y: 0 }, radius: 3, spread: 0, visible: true, blendMode: 'NORMAL' }]; at(c, t, lx, ty); }
  for (const [lx, ty, en, ar] of EXL) { const p = pill('Exit label · ' + en, paintV('plan/exit'), true); const t = await text(L === 'EN' ? en : ar, `MSE / ${L} / 9.5 ExtraBold`, WHITE); t.lineHeight = { unit: 'PERCENT', value: 130 }; p.appendChild(t); at(c, p, lx, ty); }
  labelVariants.push(c);
}
const lblSet = figma.combineAsVariants(labelVariants, sec); lblSet.name = 'MSE / Plan / Labels'; lblSet.layoutMode = 'HORIZONTAL'; lblSet.itemSpacing = 24; lblSet.paddingLeft = lblSet.paddingRight = lblSet.paddingTop = lblSet.paddingBottom = 16; lblSet.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.97, b: 0.96 } }]; lblSet.x = 1500; lblSet.y = 380;
lblSet.description = 'Room names and exit labels as live text (EN / AR).';
// 2. sensor ID pills (View Floor Plan only) — green = Normal, red = Fire Risk, grey dashed = SD-04 when the connection is lost
const IDP = { sd1: [29.083, 14.031, 'SD-01'], sd2: [78.899, 14.031, 'SD-02'], sd3: [53.028, 42.092, 'SD-03'], sd4: [26.789, 61.224, 'SD-04'], sd5: [49.45, 55.612, 'SD-05'], hd1: [79.908, 61.224, 'HD-01'], gd1: [91.284, 56.888, 'GD-01'] };
const hex = h => ({ type: 'SOLID', color: { r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 } });
const idVariants = [];
for (const s of ['normal', 'fire', 'fireHall']) for (const off of [false, true]) {
  const c = figma.createComponent(); c.name = `scenario=${s}, offline=${off}`; c.resize(W, H); c.fills = []; c.clipsContent = false;
  for (const [k, [lx, ty, id]] of Object.entries(IDP)) {
    const red = (s === 'fire' && (k === 'hd1' || k === 'gd1')) || (s === 'fireHall' && k === 'sd3');
    const fill = off && k === 'sd4' ? hex('#A3AEA8') : red ? hex('#C8322B') : hex('#0A5A1E');
    const p = pill('ID · ' + id, fill, false); const t = await text(id, 'MSE / EN / 7.5 ExtraBold', WHITE); t.lineHeight = { unit: 'PERCENT', value: 130 }; p.appendChild(t); at(c, p, lx, ty);
  }
  idVariants.push(c);
}
const idSet = figma.combineAsVariants(idVariants, sec); idSet.name = 'MSE / Plan / Sensor IDs'; idSet.layoutMode = 'HORIZONTAL'; idSet.layoutWrap = 'WRAP'; idSet.itemSpacing = 24; idSet.counterAxisSpacing = 24; idSet.paddingLeft = idSet.paddingRight = idSet.paddingTop = idSet.paddingBottom = 16; idSet.resize(16 * 2 + 6 * W + 5 * 24, 100); idSet.primaryAxisSizingMode = 'FIXED'; idSet.counterAxisSizingMode = 'AUTO'; idSet.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.97, b: 0.96 } }]; idSet.x = 0; idSet.y = 2400;
idSet.description = 'Sensor ID labels shown on View Floor Plan.';
// 3. the composed floor plan: lang × view, all layers bound to variables inside the component
const get = async id => await figma.getNodeByIdAsync(id);
const L0 = { base: await get('31:6'), structure: await get('31:16'), hazard: await get('31:67'), offArea: await get('31:68'), hl: await get('31:93'), sel: await get('31:116'), route: await get('31:216'), sensors: await get('31:385'), exits: await get('31:386'), me: await get('31:430') };
const first = set => set.children[0];
const bindProps = (i, map) => { const p = {}; for (const [k, v] of Object.entries(map)) p[k] = alias(v); i.setProperties(p); };
const composed = [];
for (const lang of ['en', 'ar']) for (const view of ['route', 'select', 'view']) {
  const c = figma.createComponent(); c.name = `lang=${lang}, view=${view}`; c.resize(W, H); c.clipsContent = true; c.fills = [WHITE];
  const add = (node, name) => { const i = node.type === 'COMPONENT_SET' ? first(node).createInstance() : node.createInstance(); i.name = name; c.appendChild(i); i.x = 0; i.y = 0; return i; };
  const locVar = view === 'select' ? 'pendingRoom' : 'room';
  add(L0.base, 'Rooms');
  bindProps(add(L0.hazard, 'Hazard (scenario)'), { scenario: 'scenario' });
  const off = add(L0.offArea, 'Offline area (offline)'); off.setBoundVariable('visible', V('offline'));
  bindProps(add(L0.hl, `Location area (${locVar})`), { room: locVar });
  bindProps(add(L0.sel, `Selection (${view === 'view' ? 'viewRoom' : locVar})`), { room: view === 'view' ? 'viewRoom' : locVar });
  add(L0.structure, 'Walls, doors, windows');
  if (view === 'route') { const r = add(L0.route, 'Route (scenario + room) · hidden when offline'); bindProps(r, { scenario: 'scenario', room: 'room' }); r.setBoundVariable('visible', V('online')); }
  for (const offv of [false, true]) { const sv = L0.sensors.children.find(x => x.name === `scenario=normal, offline=${offv}`).createInstance(); sv.name = `Sensors (scenario) · ${offv ? 'offline' : 'online'}`; c.appendChild(sv); sv.x = 0; sv.y = 0; bindProps(sv, { scenario: 'scenario' }); sv.setBoundVariable('visible', V(offv ? 'offline' : 'online')); }
  add(L0.exits, 'Exits');
  bindProps(add(L0.me, `My location (${locVar})`), { room: locVar });
  if (view === 'view') for (const offv of [false, true]) { const iv = idSet.children.find(x => x.name === `scenario=normal, offline=${offv}`).createInstance(); iv.name = `Sensor IDs (scenario) · ${offv ? 'offline' : 'online'}`; c.appendChild(iv); iv.x = 0; iv.y = 0; bindProps(iv, { scenario: 'scenario' }); iv.setBoundVariable('visible', V(offv ? 'offline' : 'online')); }
  const lb = lblSet.children.find(x => x.name === 'lang=' + lang).createInstance(); lb.name = 'Labels'; c.appendChild(lb); lb.x = 0; lb.y = 0;
  composed.push(c);
}
const plan = figma.combineAsVariants(composed, sec); plan.name = 'MSE / Floor Plan'; plan.layoutMode = 'HORIZONTAL'; plan.layoutWrap = 'WRAP'; plan.itemSpacing = 24; plan.counterAxisSpacing = 24; plan.paddingLeft = plan.paddingRight = plan.paddingTop = plan.paddingBottom = 16; plan.resize(16 * 2 + 3 * W + 2 * 24, 100); plan.primaryAxisSizingMode = 'FIXED'; plan.counterAxisSizingMode = 'AUTO'; plan.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.97, b: 0.96 } }]; plan.x = 2900; plan.y = 2400;
plan.description = 'Final floor plan. view=route: Evacuation Route / Emergency (route hidden while the connection is lost). view=select: Select My Location (pendingRoom). view=view: View Floor Plan (sensor IDs, viewRoom). Every layer is bound to the prototype variables inside the component, so instances need no setup. Simulated routes for an academic prototype — not real evacuation guidance.';
out.labels = lblSet.id; out.sensorIds = idSet.id; out.plan = plan.id; out.variants = plan.children.map(v => v.name);
// verify bindings on one variant
const v0 = plan.children.find(v => v.name === 'lang=en, view=route');
out.check = v0.children.map(i => ({ n: i.name, props: i.type === 'INSTANCE' ? Object.entries(i.componentProperties).map(([k, p]) => k + (p.boundVariables && p.boundVariables.value ? '←' + vars.find(x => x.id === p.boundVariables.value.id).name : '=' + p.value)).join(',') : '', vis: i.boundVariables && i.boundVariables.visible ? vars.find(x => x.id === i.boundVariables.visible.id).name : null }));
return out;
