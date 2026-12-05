// ---- DOM spec → Figma converter (MSE extraction trial) ----
const fontsLoaded = new Set();
const allStyles = await figma.getLocalTextStylesAsync();
const colorVars = await figma.variables.getLocalVariablesAsync('COLOR');
const varByHex = {};
for (const v of colorVars) { if (!v.name.startsWith('plan/') && !v.name.startsWith('MSE') && !v.name.startsWith('alpha/')) { const c = Object.values(v.valuesByMode)[0]; if (c && 'r' in c) { const h = [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase(); if (!varByHex[h] && colorVars.find(x => x.id === v.id).variableCollectionId) varByHex[h] = v; } } }
const W8 = { 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' };
const parseColor = s => { const m = s && s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/); if (!m) return null; return { r: +m[1] / 255, g: +m[2] / 255, b: +m[3] / 255, a: m[4] === undefined ? 1 : +m[4] }; };
const hexOf = c => [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
// Translucent colours: one shared registry for every builder in the run (by name and by RGBA value),
// so an alpha variable created while building one language is reused by the other — never created twice.
const AREG = (typeof ALPHA !== 'undefined') ? ALPHA : { byName: {}, byVal: {} };
const alphaCache = AREG.byName, alphaByVal = AREG.byVal;
const rgbaKey = c => [c.r, c.g, c.b].map(x => Math.round(x * 255)).join(',') + ',' + Math.round(c.a * 100);
const colorColl = colorVars.length ? colorVars[0].variableCollectionId : null;
// incremental (dynamic-page) mode needs the collection NODE, not its id
const collNodes = {}; for (const id of new Set(colorVars.map(v => v.variableCollectionId))) collNodes[id] = await figma.variables.getVariableCollectionByIdAsync(id);
for (const v of colorVars) { const c = Object.values(v.valuesByMode)[0];
  if (v.name.startsWith('alpha/')) alphaCache[v.name] = v;
  if (c && 'a' in c && c.a < 1 && !alphaByVal[rgbaKey(c)]) alphaByVal[rgbaKey(c)] = v; }
function alphaVar(c, base) {
  const pct = Math.round(c.a * 100); const nm = 'alpha/' + (base ? base.name.split('/').pop() : hexOf(c).toLowerCase()) + '-' + pct;
  if (alphaCache[nm]) return alphaCache[nm];
  const k = rgbaKey(c); if (alphaByVal[k]) return alphaByVal[k];   // same colour already exists under another name
  const coll = base ? base.variableCollectionId : colorColl; if (!coll) return null;
  const collNode = collNodes[coll]; if (!collNode) return null;
  const v = figma.variables.createVariable(nm, collNode, 'COLOR'); const modeId = Object.keys((base || colorVars[0]).valuesByMode)[0];
  v.setValueForMode(modeId, { r: c.r, g: c.g, b: c.b, a: c.a }); alphaCache[nm] = v; alphaByVal[k] = v; return v; }
function solid(cstr) { const c = parseColor(cstr); if (!c) return null; if (c.a === 0) return null;
  const p = { type: 'SOLID', color: { r: c.r, g: c.g, b: c.b }, opacity: c.a };
  const base = varByHex[hexOf(c)];
  const v = c.a < 1 ? alphaVar(c, base) : base; if (!v) return p;
  return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: c.r, g: c.g, b: c.b } }, 'color', v); }
function gradient(s) { const m = s.match(/linear-gradient\((\d+)deg,\s*(.+)\)$/); if (!m) return null; const ang = +m[1];
  const stops = [...m[2].matchAll(/(rgba?\([^)]+\))\s*([\d.]+)%/g)].map(x => { const c = parseColor(x[1]); return { position: +x[2] / 100, color: { r: c.r, g: c.g, b: c.b, a: c.a } }; });
  const a = (ang - 90) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
  return { type: 'GRADIENT_LINEAR', gradientStops: stops, gradientTransform: [[cs, sn, 0.5 - cs / 2 - sn / 2], [-sn, cs, 0.5 + sn / 2 - cs / 2]] }; }
function radial(s, w, h) { const m = s.match(/^radial-gradient\((.*)\)$/); if (!m) return null; let body = m[1];
  const stops = [...body.matchAll(/(rgba?\([^)]+\))\s*([\d.]+)%/g)].map(x => { const c = parseColor(x[1]); return { position: +x[2] / 100, color: { r: c.r, g: c.g, b: c.b, a: c.a } }; });
  const head = body.split(/,\s*rgba?\(/)[0]; let rx = Math.hypot(0.5, 0.5 * h / w), ry = Math.hypot(0.5 * w / h, 0.5), cx = 0.5, cy = 0.5;
  const sz = head.match(/([\d.]+)%\s+([\d.]+)%(?=\s+at|\s*$)/); if (sz && !/^circle/.test(head)) { rx = +sz[1] / 100; ry = +sz[2] / 100; }
  const at = head.match(/at\s+([\d.]+)%\s+([\d.]+)%/); if (at) { cx = +at[1] / 100; cy = +at[2] / 100; }
  if (/circle/.test(head) && !sz) { const R = Math.hypot(w / 2, h / 2); rx = R / w; ry = R / h; }
  const a = 1 / (2 * rx), d = 1 / (2 * ry);
  return { type: 'GRADIENT_RADIAL', gradientStops: stops, gradientTransform: [[a, 0, 0.5 - cx * a], [0, d, 0.5 - cy * d]] }; }
function shadows(s) { const out = []; for (const m of s.matchAll(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px(?:\s+(-?[\d.]+)px)?(\s+inset)?/g)) { const c = parseColor(m[1]);
  out.push({ type: m[6] ? 'INNER_SHADOW' : 'DROP_SHADOW', color: { r: c.r, g: c.g, b: c.b, a: c.a }, offset: { x: +m[2], y: +m[3] }, radius: +m[4], spread: +(m[5] || 0), visible: true, blendMode: 'NORMAL' }); } return out; }
async function styleFor(L, fs, fw) { const W = W8[fw] || 'Regular'; let st = allStyles.find(s => s.name === `MSE / ${L} / ${fs} ${W}`);
  if (!st) { const c = allStyles.filter(s => s.name.startsWith(`MSE / ${L} / `) && s.name.endsWith(' ' + W)); c.sort((a, b) => Math.abs(a.fontSize - fs) - Math.abs(b.fontSize - fs)); st = c[0]; }
  if (st && !fontsLoaded.has(st.id)) { await figma.loadFontAsync(st.fontName); fontsLoaded.add(st.id); } return st; }
const LANG = SPEC_LANG;
const txtOf = n => (n.text ? n.text.map(r => r.t).join('') : (n.c || []).map(txtOf).join(' ')).replace(/\s+/g, ' ').trim();
function nm(n) { if (n.field) return 'Field · ' + n.field; if (n.inputId) return 'Input · ' + n.inputId.replace(/^in-/, '');
  if (n.role === 'status') return 'Banner'; if (n.role === 'alert') return 'Field Error';
  if (n.tag === 'button') return '↪ ' + (n.label || txtOf(n).slice(0, 32) || 'Button');
  return n.label || n.tag || 'div'; } // 'EN' | 'AR'
async function makeText(n) {
  let pos0 = 0; const t = figma.createText(); const run0 = n.text[0];
  const st = await styleFor(LANG, n.fs || run0.fs, n.fw || run0.fw); if (st) await t.setTextStyleIdAsync(st.id);
  const parts = n.text.map(r => Object.assign({}, r, { t: r.t.replace(/\s+/g, ' ') }));
  let joined = parts.map(r => r.t).join(''); const lead = joined.length - joined.replace(/^ +/, '').length; const full = joined.trim();
  const rlm = LANG === 'AR' && full && !/[A-Za-z\u0600-\u06FF]/.test(full) && /[^\d\s]/.test(full) ? '\u200F' : '';
  t.characters = (rlm + full) || ' '; pos0 = rlm.length;
  let pos = -lead + pos0;
  for (const r of parts) { const start = Math.max(pos0, pos), end = Math.min(full.length + pos0, pos + r.t.length); pos += r.t.length; if (end <= start) continue;
    const rs = await styleFor(LANG, r.fs, r.fw); if (rs && (!st || rs.id !== st.id)) await t.setRangeTextStyleIdAsync(start, end, rs.id);
    const p = solid(r.c); if (p) t.setRangeFills(start, end, [p]); }
  const lh = parseFloat(n.lh); const fs0 = n.fs || run0.fs; if (!isNaN(lh)) t.lineHeight = { unit: 'PIXELS', value: lh }; else if (n.h > 0 && n.h < fs0 * 1.9) t.lineHeight = { unit: 'PIXELS', value: n.h }; // 'normal': keep the measured single-line height
  const ls = parseFloat(n.ls); if (!isNaN(ls) && ls) t.letterSpacing = { unit: 'PIXELS', value: ls };
  const RT = n.s ? n.s.dir === 'rtl' : LANG === 'AR';
  const TA = { center: 'CENTER', right: 'RIGHT', left: 'LEFT', start: RT ? 'RIGHT' : 'LEFT', end: RT ? 'LEFT' : 'RIGHT', justify: 'JUSTIFIED' };
  t.textAlignHorizontal = TA[n.ta] || (RT ? 'RIGHT' : 'LEFT');
  if (n.tt === 'uppercase') t.textCase = 'UPPER';
  t.name = full.slice(0, 40);
  return t;
}
function styleFrame(f, s) {
  const fills = []; if (s.bg) fills.push(solid(s.bg)); if (s.bgi) { const g = gradient(s.bgi) || radial(s.bgi, f.width, f.height); if (g) fills.push(g); } f.fills = fills.filter(Boolean);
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
  if (n.inst) { node = await INST(n); }
  else if (n.svg) { try { node = figma.createNodeFromSvg(n.svg); } catch (e) { node = figma.createFrame(); node.resize(Math.max(1, n.w), Math.max(1, n.h)); } node.name = n.label || 'Icon'; node.fills = []; }
  else if (n.img) { const full = Math.abs(n.w / n.h - 1) > 0.05; node = (full ? LOGO_FULL : LOGO_SYMBOL).createInstance(); node.resize(n.w, n.h); node.name = full ? 'Logo (full)' : 'Logo (symbol)'; }
  else if (n.tag === '#text' || (n.text && !n.c)) {
    const t = await makeText(n);
    if (n.tag === '#text' || !n.s || (!n.s.bg && !n.s.bw && !n.s.r && (n.s.pad || [0,0,0,0]).every(p => !p))) node = t;
    else { node = figma.createFrame(); node.layoutMode = 'HORIZONTAL'; node.name = (n.tag === 'button' || n.inputId) ? nm(n) : t.name; styleFrame(node, n.s); const [pt, pr, pb, pl] = n.s.pad || [0, 0, 0, 0]; node.paddingTop = pt; node.paddingRight = pr; node.paddingBottom = pb; node.paddingLeft = pl;
      node.primaryAxisAlignItems = n.ta === 'center' || (n.s.jc === 'center') ? 'CENTER' : 'MIN'; node.counterAxisAlignItems = 'CENTER'; node.appendChild(t); node.resize(n.w, n.h); node.counterAxisSizingMode = 'FIXED'; if (n.inputId || n.w >= 240) { t.layoutGrow = 1; t.textAutoResize = 'HEIGHT'; node.primaryAxisSizingMode = 'FIXED'; } else { t.textAutoResize = 'WIDTH_AND_HEIGHT'; node.primaryAxisSizingMode = 'AUTO'; } }
    if (node.type === 'TEXT') { const singleLine = n.h <= (parseFloat(n.lh) || n.fs * 1.4) * 1.5 || n.ws === 'nowrap'; if (singleLine) node.textAutoResize = 'WIDTH_AND_HEIGHT'; else { node.resize(Math.max(1, n.w + 1), node.height); node.textAutoResize = 'HEIGHT'; } }
  }
  else {
    const s = Object.assign({ pad: [0, 0, 0, 0], d: 'block' }, n.s || {});
    const flex = s.d.includes('flex'), grid = s.d.includes('grid');
    if (flex || grid) {
      node = figma.createFrame(); node.name = nm(n);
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
      const dom = n.c || []; let kids = dom.slice(); if (grid || s.wrap) kids.sort((a, b) => ((a.y < b.y + b.h && b.y < a.y + a.h) ? a.x - b.x : a.y - b.y)); else if (horiz) kids.sort((a, b) => a.x - b.x); else kids.sort((a, b) => a.y - b.y);
      const flow = kids.filter(k => !(k.s && k.s.abs)), abs = kids.filter(k => k.s && k.s.abs);
      for (const k of flow) { const c = await build(k, node, n); if (!c) continue;
        if (s.ai === 'stretch' && !(k.s && k.s.as && k.s.as !== 'auto' && k.s.as !== 'stretch') && 'layoutAlign' in c) c.layoutAlign = 'STRETCH';
        if (k.s && k.s.fg > 0 && 'layoutGrow' in c) { const maxFg = Math.max(...flow.map(q => (q.s && q.s.fg) || 0)); c.layoutGrow = k.s.fg === maxFg ? 1 : 0; } } // Figma grows 0/1 only: smaller flex-grow keeps its measured size
      for (const k of abs) { const c = await build(k, node, n); if (!c) continue; c.layoutPositioning = 'ABSOLUTE'; c.x = k.x - n.x + (c.type === 'TEXT' && c.textAutoResize === 'WIDTH_AND_HEIGHT' ? (c.textAlignHorizontal === 'RIGHT' ? k.w - c.width : c.textAlignHorizontal === 'CENTER' ? (k.w - c.width) / 2 : 0) : 0); c.y = k.y - n.y; const firstFlow = dom.findIndex(q => !(q.s && q.s.abs)); if (dom.indexOf(k) < firstFlow) node.insertChild(0, c); }
      if (s.clip && !horiz && (n.c || []).some(k => k.y + k.h > n.y + n.h + 1)) { node.overflowDirection = 'VERTICAL'; }
    } else {
      node = figma.createFrame(); node.name = nm(n); node.resize(Math.max(1, n.w), Math.max(1, n.h)); styleFrame(node, s);
      const kk = n.c || []; for (const k of kk.filter(k => !(k.s && k.s.abs))) await build(k, node, n); for (const k of kk.filter(k => k.s && k.s.abs)) await build(k, node, n); // positioned elements paint above
    }
  }
  parent.appendChild(node);
  if (typeof NODEHOOK === 'function') NODEHOOK(node, n); // Batch 3+: name, visibility bound to a variable, hug height
  if (parent.type !== 'PAGE' && (!('layoutMode' in parent) || parent.layoutMode === 'NONE')) { node.x = relX; node.y = relY;
    if (node.type === 'TEXT' && node.textAutoResize === 'WIDTH_AND_HEIGHT') { if (node.textAlignHorizontal === 'RIGHT') node.x = relX + n.w - node.width; else if (node.textAlignHorizontal === 'CENTER') node.x = relX + (n.w - node.width) / 2; } }
  return node;
}
