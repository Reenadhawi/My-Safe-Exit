() => {
  const root = document.querySelector('.mse-root');
  if (!root) return null;
  // the phone screen: the first element of .mse-root that is 390 wide
  let scr = root; const rb = root.getBoundingClientRect();
  const R0 = scr.getBoundingClientRect();
  const px = v => { const n = parseFloat(v); return isNaN(n) ? 0 : Math.round(n * 100) / 100; };
  const col = c => { if (!c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)') return null; return c; };
  function textRuns(el) {
    // text of an element whose children are only inline text/spans
    const runs = [];
    const walk = (n, cs) => {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) { const t = c.textContent; if (t) runs.push({ t, c: cs.color, fs: px(cs.fontSize), fw: cs.fontWeight, ls: cs.letterSpacing, dir: cs.direction }); }
        else if (c.nodeType === 1 && getComputedStyle(c).display.startsWith('inline') && c.tagName !== 'svg' && c.tagName !== 'IMG' && c.tagName !== 'BUTTON') walk(c, getComputedStyle(c));
      }
    };
    walk(el, getComputedStyle(el));
    return runs;
  }
  const isInlineOnly = el => [...el.childNodes].every(c => c.nodeType === 3 || (c.nodeType === 1 && c.tagName !== 'svg' && c.tagName !== 'IMG' && getComputedStyle(c).display.startsWith('inline') && !['inline-flex', 'inline-block', 'inline-grid'].includes(getComputedStyle(c).display) && isInlineOnly(c)));
  function node(el) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return null;
    const b = el.getBoundingClientRect();
    if (b.width === 0 && b.height === 0 && el.tagName !== 'svg') return null;
    const o = { tag: el.tagName.toLowerCase(), x: px(b.left - R0.left), y: px(b.top - R0.top), w: px(b.width), h: px(b.height) };
    const lbl = el.getAttribute('aria-label'); if (lbl) o.label = lbl;
    const role = el.getAttribute('role'); if (role) o.role = role;
    const lab = [...el.children].find(c => c.tagName === 'LABEL' && (c.getAttribute('for') || '').startsWith('in-')); if (lab) o.field = lab.getAttribute('for').slice(3);
    if (el.tagName === 'svg' || el.tagName === 'SVG') { const c = el.cloneNode(true); c.setAttribute('width', b.width); c.setAttribute('height', b.height); c.removeAttribute('style'); c.querySelectorAll('[style]').forEach(x => x.removeAttribute('style'));
      // resolve currentColor
      o.svg = c.outerHTML.replace(/currentColor/g, cs.color); return o; }
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      const ph = !el.value; let t = ph ? (el.getAttribute('placeholder') || '') : el.value; if (!ph && el.type === 'password') t = '•'.repeat(el.value.length);
      const pc = ph ? getComputedStyle(el, '::placeholder').color : cs.color;
      o.tag = 'input'; o.inputId = el.id || ''; o.ph = ph ? 1 : 0;
      o.text = [{ t: t || ' ', c: pc, fs: px(cs.fontSize), fw: cs.fontWeight }]; o.ta = cs.textAlign; o.lh = cs.lineHeight; o.fs = px(cs.fontSize); o.fw = cs.fontWeight; o.color = pc;
      o.s = { pad: [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)], d: 'block', dir: cs.direction };
      const bg = col(cs.backgroundColor); if (bg) o.s.bg = bg; const bw = px(cs.borderTopWidth); if (bw && cs.borderTopStyle !== 'none') { o.s.bw = [bw, px(cs.borderRightWidth), px(cs.borderBottomWidth), px(cs.borderLeftWidth)]; o.s.bc = cs.borderTopColor; }
      const r = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px); if (r.some(v => v)) o.s.r = r;
      return o; }
    if (el.tagName === 'IMG') { o.img = el.getAttribute('src').slice(0, 80); o.alt = el.getAttribute('alt') || ''; o.fit = cs.objectFit; o.r = px(cs.borderTopLeftRadius); return o; }
    const st = {};
    const bg = col(cs.backgroundColor); if (bg) st.bg = bg;
    if (cs.backgroundImage && cs.backgroundImage !== 'none') st.bgi = cs.backgroundImage;
    const bw = px(cs.borderTopWidth); if (bw && cs.borderTopStyle !== 'none') { st.bw = [px(cs.borderTopWidth), px(cs.borderRightWidth), px(cs.borderBottomWidth), px(cs.borderLeftWidth)]; st.bc = cs.borderTopColor; if (cs.borderTopStyle === 'dashed') st.bd = 1; }
    else { const sd = ['Top','Right','Bottom','Left'].map(k => cs['border' + k + 'Style'] !== 'none' ? px(cs['border' + k + 'Width']) : 0); const fi = sd.findIndex(v => v > 0); if (fi >= 0) { st.bw = sd; st.bc = cs['border' + ['Top','Right','Bottom','Left'][fi] + 'Color']; } }
    const r = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px); if (r.some(v => v)) st.r = r;
    if (cs.boxShadow && cs.boxShadow !== 'none') st.sh = cs.boxShadow;
    if (cs.opacity !== '1') st.op = px(cs.opacity);
    if (cs.overflow !== 'visible') st.clip = 1;
    st.pad = [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)];
    if (cs.position === 'absolute' || cs.position === 'fixed') st.abs = 1;
    st.d = cs.display;
    if (cs.display.includes('flex')) { st.fd = cs.flexDirection; st.gap = px(cs.rowGap === 'normal' ? 0 : cs.rowGap); st.cgap = px(cs.columnGap === 'normal' ? 0 : cs.columnGap); st.jc = cs.justifyContent; st.ai = cs.alignItems; if (cs.flexWrap !== 'nowrap') st.wrap = 1; }
    if (cs.display.includes('grid')) { st.gtc = cs.gridTemplateColumns; st.gap = px(cs.rowGap === 'normal' ? 0 : cs.rowGap); st.cgap = px(cs.columnGap === 'normal' ? 0 : cs.columnGap); }
    st.fg = px(cs.flexGrow); st.as = cs.alignSelf; st.dir = cs.direction;
    o.s = st;
    if (isInlineOnly(el) && el.textContent.trim()) {
      o.text = textRuns(el); o.ta = cs.textAlign; o.lh = cs.lineHeight; o.fs = px(cs.fontSize); o.fw = cs.fontWeight; o.color = cs.color; o.ls = cs.letterSpacing; o.ws = cs.whiteSpace; o.tt = cs.textTransform;
      return o;
    }
    const kids = [];
    for (const c of el.childNodes) {
      if (c.nodeType === 3) { if (c.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(c); const bb = rg.getBoundingClientRect();
        kids.push({ tag: '#text', x: px(bb.left - R0.left), y: px(bb.top - R0.top), w: px(bb.width), h: px(bb.height), text: [{ t: c.textContent, c: cs.color, fs: px(cs.fontSize), fw: cs.fontWeight }], ta: cs.textAlign, lh: cs.lineHeight, fs: px(cs.fontSize), fw: cs.fontWeight, color: cs.color }); } }
      else if (c.nodeType === 1) { const k = node(c); if (k) kids.push(k); }
    }
    if (kids.length) o.c = kids;
    return o;
  }
  // phone screen = deepest single child container of root that is ~390 wide
  return JSON.stringify(node(scr));
}
