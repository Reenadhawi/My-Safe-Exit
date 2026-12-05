const page = await figma.getNodeByIdAsync('30:2'); if (!page || page.type !== 'PAGE') return { pageNotFound: true };
await figma.setCurrentPageAsync(page);
if (page.findOne(n => n.name === 'MSE / Floor Plan')) return { exists: true };
const W = 348, SC = W / 1090, H = Math.round(784 * SC * 100) / 100;
const out = { ids: {} };
// variables used by the plan
const col = (await figma.variables.getLocalVariableCollectionsAsync()).find(c => c.name === 'MSE / Prototype State');
const all = await figma.variables.getLocalVariablesAsync();
const V = n => all.find(v => v.name === n && v.variableCollectionId === col.id);
for (const [n, t, val, d] of [['pendingRoom','STRING','bed2','Select My Location: room picked on the plan before Confirm'], ['viewRoom','STRING','bed2','View Floor Plan: room tapped on the plan'], ['online','BOOLEAN',true,'inverse of offline']]) {
  if (!V(n)) { const v = figma.variables.createVariable(n, col, t); v.setValueForMode(col.defaultModeId, val); if (t === 'STRING') v.scopes = ['TEXT_CONTENT']; v.description = d; all.push(v); } }
const alias = n => figma.variables.createVariableAlias(V(n));
// section
const sec = figma.createSection(); sec.name = 'Components · Floor Plan'; sec.x = 0; sec.y = -4200; sec.resizeWithoutConstraints(4200, 3800);
out.ids.section = sec.id;
const put = (n, x, y) => { sec.appendChild(n); n.x = x; n.y = y; return n; };
const svgNode = (body, name) => { const n = figma.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="1090" height="784" viewBox="-52 42 1090 784">${body}</svg>`); n.fills = []; n.rescale(SC); n.name = name; return n; };
const comp = (name, body, layer) => { const c = figma.createComponent(); c.name = name; c.resize(W, H); c.fills = []; c.clipsContent = false; if (body) { const v = svgNode(body, layer || 'Vector'); c.appendChild(v); v.x = 0; v.y = 0; } return c; };
const setOf = (comps, name, x, y, desc, cols) => { const s = figma.combineAsVariants(comps, sec); s.name = name; s.layoutMode = 'HORIZONTAL'; s.layoutWrap = 'WRAP'; s.itemSpacing = 24; s.counterAxisSpacing = 24; s.paddingLeft = s.paddingRight = s.paddingTop = s.paddingBottom = 16; s.resize(16 * 2 + cols * W + (cols - 1) * 24, 100); s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'AUTO'; s.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; s.x = x; s.y = y; if (desc) s.description = desc; return s; };
// geometry from the Claude FloorPlan component
const ROOM = { bed1: 'M88 82H438V328H88Z', bath: 'M457 82H640V280H457Z', bed2: 'M657 82H985V328H657Z', hall: 'M88 342H457V294H640V342H985V427H88Z', majlis: 'M88 445H375V735H88Z', lounge: 'M390 445H695V735H390Z', kitchen: 'M710 445H985V735H710Z' };
const ROOMS = Object.keys(ROOM);
const A = { bed1: [300, 220], bath: [520, 230], bed2: [790, 220], hall: [250, 405], majlis: [220, 590], lounge: [630, 600], kitchen: [850, 600] };
const D = { bed1: 383, bath: 596, bed2: 713, majlis: 316, kitchen: 760 }; const Y = 405;
const routeFor = (s, r) => r === 'none' ? null : s === 'fire' ? (r === 'lounge' ? 'exit2' : 'exit1') : s === 'fireHall' ? (r === 'lounge' ? 'exit2' : null) : { bed1: 'exit1', bath: 'exit2', bed2: 'exit2', hall: 'exit1', majlis: 'exit1', lounge: 'exit2', kitchen: 'exit2' }[r];
const pts = (user, route) => { const a = A[user]; const P = [a];
  if (user === 'lounge') { if (route === 'exit2') P.push([630, 690], [551, 690], [551, 748]); else P.push([630, Y], [70, Y]); }
  else { if (D[user]) P.push([D[user], a[1]], [D[user], Y]); if (route === 'exit1') P.push([70, Y]); else P.push([630, Y], [630, 690], [551, 690], [551, 748]); }
  return P; };
// 1. base rooms + structure
const base = comp('MSE / Plan / Base Rooms', '<rect x="-52" y="42" width="1090" height="784" fill="#FFFFFF"></rect>' + Object.values(ROOM).map(d => `<path d="${d}" fill="#FAF7F1"></path>`).join(''), 'Rooms'); put(base, 0, 0);
const structure = comp('MSE / Plan / Structure', '<rect x="68" y="62" width="937" height="20" fill="#0B5A1E"></rect><rect x="985" y="62" width="20" height="693" fill="#0B5A1E"></rect><rect x="68" y="62" width="20" height="305" fill="#0B5A1E"></rect><rect x="68" y="425" width="20" height="330" fill="#0B5A1E"></rect><rect x="68" y="735" width="427" height="20" fill="#0B5A1E"></rect><rect x="608" y="735" width="397" height="20" fill="#0B5A1E"></rect><rect x="438" y="82" width="19" height="260" fill="#0B5A1E"></rect><rect x="640" y="82" width="17" height="260" fill="#0B5A1E"></rect><rect x="88" y="328" width="264" height="14" fill="#0B5A1E"></rect><rect x="415" y="328" width="23" height="14" fill="#0B5A1E"></rect><rect x="457" y="280" width="108" height="14" fill="#0B5A1E"></rect><rect x="628" y="280" width="12" height="14" fill="#0B5A1E"></rect><rect x="657" y="328" width="25" height="14" fill="#0B5A1E"></rect><rect x="745" y="328" width="240" height="14" fill="#0B5A1E"></rect><rect x="88" y="427" width="200" height="18" fill="#0B5A1E"></rect><rect x="345" y="427" width="80" height="18" fill="#0B5A1E"></rect><rect x="642" y="427" width="90" height="18" fill="#0B5A1E"></rect><rect x="790" y="427" width="195" height="18" fill="#0B5A1E"></rect><rect x="375" y="445" width="15" height="290" fill="#0B5A1E"></rect><rect x="695" y="445" width="15" height="290" fill="#0B5A1E"></rect><rect x="170" y="68" width="180" height="8" fill="#EEF4F1" stroke="#9FB8AC" stroke-width="1.5"></rect><rect x="515" y="68" width="70" height="8" fill="#EEF4F1" stroke="#9FB8AC" stroke-width="1.5"></rect><rect x="715" y="68" width="170" height="8" fill="#EEF4F1" stroke="#9FB8AC" stroke-width="1.5"></rect><rect x="160" y="741" width="175" height="8" fill="#EEF4F1" stroke="#9FB8AC" stroke-width="1.5"></rect><rect x="760" y="741" width="175" height="8" fill="#EEF4F1" stroke="#9FB8AC" stroke-width="1.5"></rect><path d="M415 328 L415 265 M352 328 A63 63 0 0 1 415 265" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M565 280 L565 217 M628 280 A63 63 0 0 0 565 217" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M682 328 L682 265 M745 328 A63 63 0 0 0 682 265" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M345 445 L345 502 M288 445 A57 57 0 0 0 345 502" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M732 445 L732 503 M790 445 A58 58 0 0 1 732 503" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M88 367 L146 367 M146 367 A58 58 0 0 1 88 425" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M495 735 L495 679 M551 735 A56 56 0 0 0 495 679" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path><path d="M608 735 L608 679 M552 735 A56 56 0 0 1 608 679" fill="none" stroke="#7C8C84" stroke-width="2.5" stroke-linecap="round"></path>', 'Walls, doors, windows'); put(structure, W + 24, 0);
// 2. hazard pulse (2 s loop: 1ms delay + 1 s smart animate each way, wired by the plugin)
const PS = 58; const pulse = [['1', 60 * SC, 0.35], ['2', 180 * SC, 0]].map(([ph, d, op]) => { const c = figma.createComponent(); c.name = 'phase=' + ph; c.resize(PS, PS); c.fills = []; c.clipsContent = false;
  const e = figma.createEllipse(); e.name = 'Pulse'; e.resize(d, d); e.fills = [{ type: 'SOLID', color: { r: 0xD9 / 255, g: 0x2D / 255, b: 0x20 / 255 } }]; e.opacity = op; c.appendChild(e); e.x = (PS - d) / 2; e.y = (PS - d) / 2; return c; });
const pulseSet = figma.combineAsVariants(pulse, sec); pulseSet.name = 'MSE / Plan / Hazard Pulse'; pulseSet.layoutMode = 'HORIZONTAL'; pulseSet.itemSpacing = 24; pulseSet.paddingLeft = pulseSet.paddingRight = pulseSet.paddingTop = pulseSet.paddingBottom = 16; pulseSet.x = 2 * (W + 24); pulseSet.y = 0;
pulseSet.description = 'Continuous hazard pulse (Claude: r 30→90→30, opacity 0.35→0→0.35, 2 s).';
const p1 = pulse[0];
// 3. hazard area (scenario)
const HZ = { fire: ['kitchen', [840, 570]], fireHall: ['hall', [560, 385]] };
const hz = ['normal', 'fire', 'fireHall'].map(s => { const c = comp('scenario=' + s, HZ[s] ? `<path d="${ROOM[HZ[s][0]]}" fill="#E5483F" fill-opacity="0.3"></path>` : '', 'Hazard area');
  if (HZ[s]) { const i = p1.createInstance(); i.name = 'Hazard pulse'; c.appendChild(i); i.x = (HZ[s][1][0] + 52) * SC - PS / 2; i.y = (HZ[s][1][1] - 42) * SC - PS / 2; } return c; });
const hzSet = setOf(hz, 'MSE / Plan / Hazard', 0, 380, 'Fire area + pulse. Normal shows nothing. No warning area (removed).', 3);
// 4. offline area (Connection Lost — neutral grey, technical state)
const offArea = comp('MSE / Plan / Offline Area', `<path d="${ROOM.majlis}" fill="#8A968F" fill-opacity="0.16"></path>`, 'Offline area'); put(offArea, 3 * (W + 24), 0);
// 5. room highlight (blue fill) and selection (blue outline)
const hl = ['none', ...ROOMS].map(r => comp('room=' + r, r === 'none' ? '' : `<path d="${ROOM[r]}" fill="#1F5FD6" fill-opacity="0.07"></path>`, 'Location area'));
const hlSet = setOf(hl, 'MSE / Plan / Room Highlight', 0, 760, 'Blue fill of the room in use (my location or the pending pick).', 4);
const sel = ['none', ...ROOMS].map(r => comp('room=' + r, r === 'none' ? '' : `<path d="${ROOM[r]}" fill="none" stroke="#1F5FD6" stroke-width="6"></path>`, 'Selection outline'));
const selSet = setOf(sel, 'MSE / Plan / Room Selection', 1500, 760, 'Blue outline of the selected room.', 4);
// 6. route (scenario × room) — Claude route rules; none/unknown draw nothing
const ICX = (x, y) => `<g transform="translate(${x} ${y}) scale(1.15)"><path d="M13 3H5v18h8 M10 12h11 M17 8l4 4-4 4" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></g>`;
const routes = [];
for (const s of ['normal', 'fire', 'fireHall']) for (const r of ['none', ...ROOMS]) {
  const rt = routeFor(s, r); let body = '';
  if (rt) { const P = pts(r, rt); const p = P.map(q => q.join(',')).join(' '); const e = P[P.length - 1];
    body = `<polyline points="${p}" fill="none" stroke="#16A34A" stroke-opacity="0.22" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"></polyline><polyline points="${p}" fill="none" stroke="#16A34A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 4"></polyline><circle cx="${e[0]}" cy="${e[1]}" r="13" fill="#16A34A" stroke="#FFFFFF" stroke-width="4"></circle>`
      + (rt === 'exit1' ? '<rect x="-44" y="373" width="116" height="64" rx="18" fill="none" stroke="#0E8A43" stroke-width="5"></rect>' : '<rect x="493" y="750" width="116" height="64" rx="18" fill="none" stroke="#0E8A43" stroke-width="5"></rect>'); }
  routes.push(comp(`scenario=${s}, room=${r}`, body, rt ? 'Route to ' + (rt === 'exit1' ? 'Exit 1' : 'Exit 2') : 'No route'));
}
const rtSet = setOf(routes, 'MSE / Plan / Route', 0, 1140, 'Recommended route per scenario and location (Claude rules). Fire in the hallway with any room but the living room: no route.', 8);
// 7. sensors (scenario × offline): Normal grey, Fire Risk red — no warning (amber) state
const G = '#7A8781', R = '#C8322B', OFF = '#A3AEA8';
const SP = { sd1: [265, 118], sd2: [808, 118], sd3: [470, 372], sd4: [240, 488], sd5: [543, 478], hd1: [800, 488], gd1: [887, 488] };
const wifi = (x, y, c, dash) => `<circle cx="${x}" cy="${y}" r="17" fill="#FFFFFF" stroke="${c}" stroke-width="2.4"${dash ? ' stroke-dasharray="4 4"' : ''}></circle><g transform="translate(${x - 17.4} ${y - 17.4}) scale(1.45)"><path d="M7.5 11a6 6 0 0 1 9 0 M9.5 13.2a3 3 0 0 1 5 0" stroke-width="1.8" fill="none" stroke-linecap="round" stroke="${c}"></path><circle cx="12" cy="15.6" r="1.3" fill="${c}"></circle></g>`;
const sensorBody = (dc, off) => ['sd1','sd2','sd3','sd4','sd5'].map(k => wifi(SP[k][0], SP[k][1], dc[k], off && k === 'sd4')).join('')
  + `<circle cx="800" cy="488" r="17" fill="#FFFFFF" stroke="${dc.hd1}" stroke-width="2.4"></circle><g transform="translate(782.6 470.6) scale(1.45)"><path d="M13.4 13.6V8a1.4 1.4 0 1 0-2.8 0v5.6a2.6 2.6 0 1 0 2.8 0z" stroke-width="1.6" fill="none" stroke="${dc.hd1}"></path></g>`
  + `<circle cx="887" cy="488" r="17" fill="#FFFFFF" stroke="${dc.gd1}" stroke-width="2.4"></circle><g transform="translate(869.6 470.6) scale(1.45)"><path d="M12 6.5c2 2.6 4 4.6 4 7.2a4 4 0 0 1-8 0c0-2.6 2-4.6 4-7.2z" stroke-width="1.6" fill="none" stroke="${dc.gd1}"></path></g>`;
const dcFor = (s, off) => { const dc = { sd1: G, sd2: G, sd3: G, sd4: G, sd5: G, hd1: G, gd1: G }; if (s === 'fire') { dc.hd1 = R; dc.gd1 = R; } if (s === 'fireHall') dc.sd3 = R; if (off) dc.sd4 = OFF; return dc; };
const sens = []; for (const s of ['normal','fire','fireHall']) for (const off of [false, true]) sens.push(comp(`scenario=${s}, offline=${off}`, sensorBody(dcFor(s, off), off), 'Sensors'));
const snSet = setOf(sens, 'MSE / Plan / Sensors', 0, 2800, 'Sensor icons. Normal = grey, Fire Risk = red. Connection Lost = SD-04 dashed grey.', 6);
// 8. exits (static)
const exits = comp('MSE / Plan / Exits', `<rect x="-36" y="381" width="100" height="48" rx="12" fill="#0A5A1E"></rect>${ICX(0, 391)}<rect x="501" y="758" width="100" height="48" rx="12" fill="#0A5A1E"></rect>${ICX(537, 768)}`, 'Exits'); put(exits, 4 * (W + 24), 0);
// 9. my location marker
const me = ['none', ...ROOMS].map(r => comp('room=' + r, r === 'none' ? '' : `<g><circle cx="${A[r][0]}" cy="${A[r][1]}" r="34" fill="#1D5FD3" opacity="0.16"></circle><circle cx="${A[r][0]}" cy="${A[r][1]}" r="15" fill="#1D5FD3" stroke="#FFFFFF" stroke-width="5"></circle></g>`, 'My location'));
const meSet = setOf(me, 'MSE / Plan / My Location', 0, 3200, 'Blue location marker.', 8);
out.ids = Object.assign(out.ids, { base: base.id, structure: structure.id, pulse: pulseSet.id, hazard: hzSet.id, offlineArea: offArea.id, highlight: hlSet.id, selection: selSet.id, route: rtSet.id, sensors: snSet.id, exits: exits.id, me: meSet.id });
out.counts = { hazard: hzSet.children.length, highlight: hlSet.children.length, selection: selSet.children.length, route: rtSet.children.length, sensors: snSet.children.length, me: meSet.children.length };
return out;
