const page = await figma.getNodeByIdAsync('2:2'); if (!page || page.type !== 'PAGE') return { pageNotFound: true };
await figma.setCurrentPageAsync(page);
const SC = 348/1090;
function vec(svg, name) { const n = figma.createNodeFromSvg(svg); n.fills = []; n.rescale(SC); n.name = name; return n; }
const find = name => page.findOne(n => n.type === 'COMPONENT' && n.name === name);
const ids = {};
// base layers
let under = find('MSE Test / Floor Plan / Base (rooms)'), walls = find('MSE Test / Floor Plan / Base (walls, doors, windows)');
if (!under) { under = figma.createComponent(); under.name = 'MSE Test / Floor Plan / Base (rooms)'; under.resize(348, 250); under.fills = []; under.clipsContent = true; const v = vec("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1090\" height=\"784\" viewBox=\"-52 42 1090 784\"><rect x=\"-52\" y=\"42\" width=\"1090\" height=\"784\" fill=\"#FFFFFF\"></rect><path d=\"M88 82H438V328H88Z\" fill=\"#FAF7F1\"></path><path d=\"M457 82H640V280H457Z\" fill=\"#FAF7F1\"></path><path d=\"M657 82H985V328H657Z\" fill=\"#FAF7F1\"></path><path d=\"M88 342H457V294H640V342H985V427H88Z\" fill=\"#FAF7F1\"></path><path d=\"M88 445H375V735H88Z\" fill=\"#FAF7F1\"></path><path d=\"M390 445H695V735H390Z\" fill=\"#FAF7F1\"></path><path d=\"M710 445H985V735H710Z\" fill=\"#FAF7F1\"></path></svg>", 'Rooms'); under.appendChild(v); v.x = 0; v.y = 0; under.x = 0; under.y = 1000; }
if (!walls) { walls = figma.createComponent(); walls.name = 'MSE Test / Floor Plan / Base (walls, doors, windows)'; walls.resize(348, 250); walls.fills = []; walls.clipsContent = true; const v = vec("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1090\" height=\"784\" viewBox=\"-52 42 1090 784\"><rect x=\"68\" y=\"62\" width=\"937\" height=\"20\" fill=\"#0B5A1E\"></rect><rect x=\"985\" y=\"62\" width=\"20\" height=\"693\" fill=\"#0B5A1E\"></rect><rect x=\"68\" y=\"62\" width=\"20\" height=\"305\" fill=\"#0B5A1E\"></rect><rect x=\"68\" y=\"425\" width=\"20\" height=\"330\" fill=\"#0B5A1E\"></rect><rect x=\"68\" y=\"735\" width=\"427\" height=\"20\" fill=\"#0B5A1E\"></rect><rect x=\"608\" y=\"735\" width=\"397\" height=\"20\" fill=\"#0B5A1E\"></rect><rect x=\"438\" y=\"82\" width=\"19\" height=\"260\" fill=\"#0B5A1E\"></rect><rect x=\"640\" y=\"82\" width=\"17\" height=\"260\" fill=\"#0B5A1E\"></rect><rect x=\"88\" y=\"328\" width=\"264\" height=\"14\" fill=\"#0B5A1E\"></rect><rect x=\"415\" y=\"328\" width=\"23\" height=\"14\" fill=\"#0B5A1E\"></rect><rect x=\"457\" y=\"280\" width=\"108\" height=\"14\" fill=\"#0B5A1E\"></rect><rect x=\"628\" y=\"280\" width=\"12\" height=\"14\" fill=\"#0B5A1E\"></rect><rect x=\"657\" y=\"328\" width=\"25\" height=\"14\" fill=\"#0B5A1E\"></rect><rect x=\"745\" y=\"328\" width=\"240\" height=\"14\" fill=\"#0B5A1E\"></rect><rect x=\"88\" y=\"427\" width=\"200\" height=\"18\" fill=\"#0B5A1E\"></rect><rect x=\"345\" y=\"427\" width=\"80\" height=\"18\" fill=\"#0B5A1E\"></rect><rect x=\"642\" y=\"427\" width=\"90\" height=\"18\" fill=\"#0B5A1E\"></rect><rect x=\"790\" y=\"427\" width=\"195\" height=\"18\" fill=\"#0B5A1E\"></rect><rect x=\"375\" y=\"445\" width=\"15\" height=\"290\" fill=\"#0B5A1E\"></rect><rect x=\"695\" y=\"445\" width=\"15\" height=\"290\" fill=\"#0B5A1E\"></rect><rect x=\"170\" y=\"68\" width=\"180\" height=\"8\" fill=\"#EEF4F1\" stroke=\"#9FB8AC\" stroke-width=\"1.5\"></rect><rect x=\"515\" y=\"68\" width=\"70\" height=\"8\" fill=\"#EEF4F1\" stroke=\"#9FB8AC\" stroke-width=\"1.5\"></rect><rect x=\"715\" y=\"68\" width=\"170\" height=\"8\" fill=\"#EEF4F1\" stroke=\"#9FB8AC\" stroke-width=\"1.5\"></rect><rect x=\"160\" y=\"741\" width=\"175\" height=\"8\" fill=\"#EEF4F1\" stroke=\"#9FB8AC\" stroke-width=\"1.5\"></rect><rect x=\"760\" y=\"741\" width=\"175\" height=\"8\" fill=\"#EEF4F1\" stroke=\"#9FB8AC\" stroke-width=\"1.5\"></rect><path d=\"M415 328 L415 265 M352 328 A63 63 0 0 1 415 265\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M565 280 L565 217 M628 280 A63 63 0 0 0 565 217\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M682 328 L682 265 M745 328 A63 63 0 0 0 682 265\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M345 445 L345 502 M288 445 A57 57 0 0 0 345 502\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M732 445 L732 503 M790 445 A58 58 0 0 1 732 503\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M88 367 L146 367 M146 367 A58 58 0 0 1 88 425\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M495 735 L495 679 M551 735 A56 56 0 0 0 495 679\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M608 735 L608 679 M552 735 A56 56 0 0 1 608 679\" fill=\"none\" stroke=\"#7C8C84\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path></svg>", 'Walls, doors, windows'); walls.appendChild(v); v.x = 0; v.y = 0; walls.x = 372; walls.y = 1000; }
ids.under = under.id; ids.walls = walls.id;
// plan label text styles
const fam = { EN: 'Plus Jakarta Sans', AR: 'Noto Sans Arabic' };
const styles = await figma.getLocalTextStylesAsync();
for (const [lang, f] of Object.entries(fam)) { await figma.loadFontAsync({ family: f, style: 'ExtraBold' });
  for (const [n, size] of [['Plan Label', 10], ['Plan Exit', 9.5]]) { const name = `MSE Test / ${lang} / ${n}`;
    if (!styles.find(s => s.name === name)) { const s = figma.createTextStyle(); s.name = name; s.fontName = { family: f, style: 'ExtraBold' }; s.fontSize = size; s.lineHeight = { unit: 'PERCENT', value: 115 }; ids[name] = s.id; } } }
const all = await figma.getLocalTextStylesAsync(); const S = n => all.find(s => s.name === n).id;
// labels (EN/AR)
const LB = {"en": [[22.752, 32.398, "Bedroom 1", 0], [55.046, 14.031, "Bathroom", 0], [83.853, 32.398, "Bedroom 2", 0], [55.046, 35.714, "Hallway", 0], [25.963, 80.867, "Guest\nReception Room", 0], [50.642, 67.092, "Family\nLiving Room", 0], [82.752, 81.633, "Kitchen", 0], [6.055, 53.061, "Exit 1", 1], [66.789, 94.388, "Exit 2", 1]], "ar": [[22.752, 32.398, "غرفة نوم 1", 0], [55.046, 14.031, "دورة المياه", 0], [83.853, 32.398, "غرفة نوم 2", 0], [55.046, 35.714, "الممر", 0], [25.963, 80.867, "مجلس الضيوف", 0], [50.642, 67.092, "الصالة العائلية", 0], [82.752, 81.633, "المطبخ", 0], [6.055, 53.061, "مخرج 1", 1], [66.789, 94.388, "مخرج 2", 1]]};
const tok = async id => await figma.variables.getVariableByIdAsync(id);
const tText = await tok('VariableID:4:14'), tPrim = await tok('VariableID:4:11');
const vlist = [];
for (const lang of ['en', 'ar']) {
  const name = 'lang=' + lang; const L = lang.toUpperCase();
  const c = figma.createComponent(); c.name = name; c.resize(348, 250); c.fills = []; c.clipsContent = false;
  for (const [lx, ty, text, isExit] of LB[lang]) {
    const t = figma.createText(); await t.setTextStyleIdAsync(S(`MSE Test / ${L} / ${isExit ? 'Plan Exit' : 'Plan Label'}`));
    t.characters = text; t.textAlignHorizontal = 'CENTER'; t.name = text.replace('\n', ' ');
    if (isExit) {
      t.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      const pill = figma.createAutoLayout('HORIZONTAL', { name: 'Exit label · ' + t.name, paddingLeft: 5, paddingRight: 5, paddingTop: 1, paddingBottom: 1, cornerRadius: 999 });
      pill.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', tPrim)];
      pill.appendChild(t); c.appendChild(pill); pill.x = Math.round(348 * lx / 100 - pill.width / 2); pill.y = Math.round(250 * ty / 100 - pill.height / 2);
    } else {
      t.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', tText)];
      t.effects = [{ type: 'DROP_SHADOW', color: { r: 1, g: 1, b: 1, a: 1 }, offset: { x: 0, y: 0 }, radius: 3, spread: 0, visible: true, blendMode: 'NORMAL' }];
      c.appendChild(t); t.x = Math.round(348 * lx / 100 - t.width / 2); t.y = Math.round(250 * ty / 100 - t.height / 2);
    }
  }
  vlist.push(c);
}
const lset = figma.combineAsVariants(vlist, page); lset.name = 'MSE Test / Floor Plan / Labels'; lset.x = 744; lset.y = 1000;
lset.layoutMode = 'HORIZONTAL'; lset.itemSpacing = 24; lset.paddingLeft = lset.paddingRight = lset.paddingTop = lset.paddingBottom = 16;
lset.description = 'Room and exit labels as live text. Arabic uses the AR text styles (temporary Noto Sans Arabic).';
ids.labels = lset.id;
return ids;