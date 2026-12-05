// ---- DOM spec → Figma converter (MSE extraction trial) ----
const fontsLoaded = new Set();
const allStyles = await figma.getLocalTextStylesAsync();
const colorVars = await figma.variables.getLocalVariablesAsync('COLOR');
const varByHex = {};
for (const v of colorVars) { if (!v.name.startsWith('plan/') && !v.name.startsWith('MSE')) { const c = Object.values(v.valuesByMode)[0]; if (c && 'r' in c) { const h = [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase(); if (!varByHex[h] && colorVars.find(x => x.id === v.id).variableCollectionId) varByHex[h] = v; } } }
const W8 = { 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' };
const parseColor = s => { const m = s && s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/); if (!m) return null; return { r: +m[1] / 255, g: +m[2] / 255, b: +m[3] / 255, a: m[4] === undefined ? 1 : +m[4] }; };
const hexOf = c => [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
function solid(cstr) { const c = parseColor(cstr); if (!c) return null; const p = { type: 'SOLID', color: { r: c.r, g: c.g, b: c.b }, opacity: c.a };
  const v = varByHex[hexOf(c)]; if (!v) return p; const b = figma.variables.setBoundVariableForPaint(p, 'color', v); return Object.assign({}, b, { opacity: c.a }); }
function gradient(s) { const m = s.match(/linear-gradient\((\d+)deg,\s*(.+)\)$/); if (!m) return null; const ang = +m[1];
  const stops = [...m[2].matchAll(/(rgba?\([^)]+\))\s*([\d.]+)%/g)].map(x => { const c = parseColor(x[1]); return { position: +x[2] / 100, color: { r: c.r, g: c.g, b: c.b, a: c.a } }; });
  const a = (ang - 90) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
  return { type: 'GRADIENT_LINEAR', gradientStops: stops, gradientTransform: [[cs, sn, 0.5 - cs / 2 - sn / 2], [-sn, cs, 0.5 + sn / 2 - cs / 2]] }; }
function shadows(s) { const out = []; for (const m of s.matchAll(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px(?:\s+(-?[\d.]+)px)?(\s+inset)?/g)) { const c = parseColor(m[1]);
  out.push({ type: m[6] ? 'INNER_SHADOW' : 'DROP_SHADOW', color: { r: c.r, g: c.g, b: c.b, a: c.a }, offset: { x: +m[2], y: +m[3] }, radius: +m[4], spread: +(m[5] || 0), visible: true, blendMode: 'NORMAL' }); } return out; }
async function styleFor(L, fs, fw) { const W = W8[fw] || 'Regular'; let st = allStyles.find(s => s.name === `MSE / ${L} / ${fs} ${W}`);
  if (!st) { const c = allStyles.filter(s => s.name.startsWith(`MSE / ${L} / `) && s.name.endsWith(' ' + W)); c.sort((a, b) => Math.abs(a.fontSize - fs) - Math.abs(b.fontSize - fs)); st = c[0]; }
  if (st && !fontsLoaded.has(st.id)) { await figma.loadFontAsync(st.fontName); fontsLoaded.add(st.id); } return st; }
const LANG = SPEC_LANG; // 'EN' | 'AR'
async function makeText(n) {
  const t = figma.createText(); const run0 = n.text[0];
  const st = await styleFor(LANG, n.fs || run0.fs, n.fw || run0.fw); if (st) await t.setTextStyleIdAsync(st.id);
  const parts = n.text.map(r => Object.assign({}, r, { t: r.t.replace(/\s+/g, ' ') }));
  let joined = parts.map(r => r.t).join(''); const lead = joined.length - joined.replace(/^ +/, '').length; const full = joined.trim();
  t.characters = full || ' ';
  let pos = -lead;
  for (const r of parts) { const start = Math.max(0, pos), end = Math.min(full.length, pos + r.t.length); pos += r.t.length; if (end <= start) continue;
    const rs = await styleFor(LANG, r.fs, r.fw); if (rs && (!st || rs.id !== st.id)) await t.setRangeTextStyleIdAsync(start, end, rs.id);
    const p = solid(r.c); if (p) t.setRangeFills(start, end, [p]); }
  const lh = parseFloat(n.lh); if (!isNaN(lh)) t.lineHeight = { unit: 'PIXELS', value: lh };
  const ls = parseFloat(n.ls); if (!isNaN(ls) && ls) t.letterSpacing = { unit: 'PIXELS', value: ls };
  const TA = { center: 'CENTER', right: 'RIGHT', left: 'LEFT', start: LANG === 'AR' ? 'RIGHT' : 'LEFT', end: LANG === 'AR' ? 'LEFT' : 'RIGHT', justify: 'JUSTIFIED' };
  t.textAlignHorizontal = TA[n.ta] || (LANG === 'AR' ? 'RIGHT' : 'LEFT');
  if (n.tt === 'uppercase') t.textCase = 'UPPER';
  t.name = full.slice(0, 40);
  return t;
}
function styleFrame(f, s) {
  const fills = []; if (s.bg) fills.push(solid(s.bg)); if (s.bgi) { const g = gradient(s.bgi); if (g) fills.push(g); } f.fills = fills.filter(Boolean);
  if (s.bw) { const p = solid(s.bc); if (p) { f.strokes = [p]; f.strokeAlign = 'INSIDE'; const [t, r, b, l] = s.bw; if (t === r && r === b && b === l) f.strokeWeight = t; else { f.strokeTopWeight = t; f.strokeRightWeight = r; f.strokeBottomWeight = b; f.strokeLeftWeight = l; } if (s.bd) f.dashPattern = [4, 4]; } }
  if (s.r) { const [a, b, c, d] = s.r.map(v => v === 50 && f.width >= 100 ? Math.min(f.width, f.height) / 2 : v); if (a === b && b === c && c === d) f.cornerRadius = Math.min(a, 999); else { f.topLeftRadius = a; f.topRightRadius = b; f.bottomRightRadius = c; f.bottomLeftRadius = d; } }
  if (s.sh) f.effects = shadows(s.sh);
  if (s.op !== undefined) f.opacity = s.op;
  f.clipsContent = !!s.clip;
}
const AX = { 'flex-start': 'MIN', start: 'MIN', normal: 'MIN', 'flex-end': 'MAX', end: 'MAX', center: 'CENTER', 'space-between': 'SPACE_BETWEEN', 'space-around': 'SPACE_BETWEEN', 'space-evenly': 'SPACE_BETWEEN', stretch: 'MIN', baseline: 'BASELINE', 'flow-start': 'MIN', 'flow-end': 'MAX' };
async function build(n, parent, pnode) {
  let node;
  const relX = n.x - (pnode ? pnode.x : 0), relY = n.y - (pnode ? pnode.y : 0);
  if (n.svg) { try { node = figma.createNodeFromSvg(n.svg); } catch (e) { node = figma.createFrame(); node.resize(Math.max(1, n.w), Math.max(1, n.h)); } node.name = n.label || 'Icon'; node.fills = []; }
  else if (n.img) { node = LOGO_SYMBOL.createInstance(); node.resize(n.w, n.h); node.name = 'Logo (symbol)'; }
  else if (n.tag === '#text' || (n.text && !n.c)) {
    const t = await makeText(n);
    if (n.tag === '#text' || !n.s || (!n.s.bg && !n.s.bw && !n.s.r && (n.s.pad || [0,0,0,0]).every(p => !p))) node = t;
    else { node = figma.createAutoLayout('HORIZONTAL'); node.name = t.name; styleFrame(node, n.s); const [pt, pr, pb, pl] = n.s.pad || [0, 0, 0, 0]; node.paddingTop = pt; node.paddingRight = pr; node.paddingBottom = pb; node.paddingLeft = pl;
      node.primaryAxisAlignItems = n.ta === 'center' || (n.s.jc === 'center') ? 'CENTER' : 'MIN'; node.counterAxisAlignItems = 'CENTER'; node.appendChild(t); node.resize(n.w, n.h); node.primaryAxisSizingMode = 'FIXED'; node.counterAxisSizingMode = 'FIXED'; }
    if (node.type === 'TEXT') { const singleLine = n.h <= (parseFloat(n.lh) || n.fs * 1.4) * 1.5 || n.ws === 'nowrap'; if (singleLine) node.textAutoResize = 'WIDTH_AND_HEIGHT'; else { node.resize(Math.max(1, n.w + 1), node.height); node.textAutoResize = 'HEIGHT'; } }
  }
  else {
    const s = Object.assign({ pad: [0, 0, 0, 0], d: 'block' }, n.s || {});
    const flex = s.d.includes('flex'), grid = s.d.includes('grid');
    if (flex || grid) {
      node = figma.createFrame(); node.name = n.label || n.tag || 'div';
      const horiz = grid || (s.fd || 'row').startsWith('row');
      node.layoutMode = horiz ? 'HORIZONTAL' : 'VERTICAL';
      if (grid) { node.layoutWrap = 'WRAP'; node.itemSpacing = s.cgap || 0; node.counterAxisSpacing = s.gap || 0; }
      else { node.itemSpacing = horiz ? (s.cgap || 0) : (s.gap || 0); if (s.wrap) { node.layoutWrap = 'WRAP'; node.counterAxisSpacing = s.gap || 0; } }
      const rtl = horiz && s.dir === 'rtl';
      let jc = AX[s.jc] || 'MIN'; if (rtl && jc === 'MIN') jc = 'MAX'; else if (rtl && jc === 'MAX') jc = 'MIN';
      node.primaryAxisAlignItems = jc === 'BASELINE' ? 'MIN' : jc;
      let ai = AX[s.ai] || 'MIN'; if (!horiz && s.dir === 'rtl' && ai === 'MIN' && s.ai !== 'stretch') ai = 'MAX'; node.counterAxisAlignItems = ai === 'SPACE_BETWEEN' ? 'MIN' : ai;
      const [pt, pr, pb, pl] = s.pad; node.paddingTop = pt; node.paddingRight = pr; node.paddingBottom = pb; node.paddingLeft = pl;
      node.resize(Math.max(1, n.w), Math.max(1, n.h)); styleFrame(node, s); node.primaryAxisSizingMode = 'FIXED'; node.counterAxisSizingMode = 'FIXED';
      const dom = n.c || []; let kids = dom.slice(); if (grid || s.wrap) kids.sort((a, b) => (Math.abs(a.y - b.y) > 2 ? a.y - b.y : a.x - b.x)); else if (horiz) kids.sort((a, b) => a.x - b.x); else kids.sort((a, b) => a.y - b.y);
      const flow = kids.filter(k => !(k.s && k.s.abs)), abs = kids.filter(k => k.s && k.s.abs);
      for (const k of flow) { const c = await build(k, node, n); if (!c) continue;
        if (s.ai === 'stretch' && !(k.s && k.s.as && k.s.as !== 'auto' && k.s.as !== 'stretch') && 'layoutAlign' in c) c.layoutAlign = 'STRETCH';
        if (k.s && k.s.fg > 0 && 'layoutGrow' in c) c.layoutGrow = 1; }
      for (const k of abs) { const c = await build(k, node, n); if (!c) continue; c.layoutPositioning = 'ABSOLUTE'; c.x = k.x - n.x; c.y = k.y - n.y; const firstFlow = dom.findIndex(q => !(q.s && q.s.abs)); if (dom.indexOf(k) < firstFlow) node.insertChild(0, c); }
      if (s.clip && !horiz && (n.c || []).some(k => k.y + k.h > n.y + n.h + 1)) { node.overflowDirection = 'VERTICAL'; }
    } else {
      node = figma.createFrame(); node.name = n.label || n.tag || 'div'; node.resize(Math.max(1, n.w), Math.max(1, n.h)); styleFrame(node, s);
      for (const k of (n.c || [])) { const c = await build(k, node, n); if (!c) continue; c.x = k.x - n.x; c.y = k.y - n.y; }
    }
  }
  parent.appendChild(node);
  if (parent.type !== 'PAGE' && (!('layoutMode' in parent) || parent.layoutMode === 'NONE')) { node.x = relX; node.y = relY; }
  return node;
}
