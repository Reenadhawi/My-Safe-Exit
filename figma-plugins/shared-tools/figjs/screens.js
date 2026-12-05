const page = await figma.getNodeByIdAsync('2:2'); await figma.setCurrentPageAsync(page);
for (const f of ['Plus Jakarta Sans','Noto Sans Arabic']) for (const w of ['ExtraBold','Bold','SemiBold','Medium']) await figma.loadFontAsync({family:f, style:w});
const styles = await figma.getLocalTextStylesAsync(); const S = n => styles.find(s => s.name === n).id;
const TV = {}; for (const [k,id] of Object.entries({ primary:'VariableID:4:11', primarySoft:'VariableID:4:12', success:'VariableID:4:13', text:'VariableID:4:14', muted:'VariableID:4:15', faint:'VariableID:4:16', border:'VariableID:4:17', bg:'VariableID:4:18', surface:'VariableID:4:19', danger:'VariableID:4:20', dangerSoft:'VariableID:4:21', info:'VariableID:4:22', infoSoft:'VariableID:4:23', warning:'VariableID:4:24', warningSoft:'VariableID:4:25' })) TV[k] = await figma.variables.getVariableByIdAsync(id);
const VAR = {}; for (const [k,id] of Object.entries({ scenario:'VariableID:4:3', room:'VariableID:4:4', route:'VariableID:4:5', isFire:'VariableID:4:6', notFire:'VariableID:4:7', offline:'VariableID:4:8', planKey:'VariableID:10:558' })) VAR[k] = await figma.variables.getVariableByIdAsync(id);
const alias = k => figma.variables.createVariableAlias(VAR[k]);
const paint = k => figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', TV[k]);
const white = o => ({ type:'SOLID', color:{r:1,g:1,b:1}, opacity: o === undefined ? 1 : o });
async function txt(str, style, color, L, width, align) { const t = figma.createText(); await t.setTextStyleIdAsync(S(`MSE Test / ${L} / ${style}`)); t.characters = str;
  t.fills = typeof color === 'string' ? [paint(color)] : [color]; t.textAlignHorizontal = align || (L === 'AR' ? 'RIGHT' : 'LEFT'); if (width) { t.resize(width, t.height); t.textAutoResize = 'HEIGHT'; } return t; }
const AL = (dir, props) => { const f = figma.createAutoLayout(dir, props || {}); f.fills = []; return f; };
const row = (L, kids, props) => { const r = AL('HORIZONTAL', props); for (const c of (L === 'AR' ? [...kids].reverse() : kids)) r.appendChild(c); return r; };
const col = (L, kids, props) => { const c = AL('VERTICAL', props); c.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN'; for (const k of kids) c.appendChild(k); return c; };
const P = { home:'M4 11l8-7 8 7v9h-5v-6h-6v6H4z', bell:'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z M10 21h4', pulse:'M3 12h4l2-5 4 10 2-5h6', map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14', users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21c0-4 3-6 7-6s7 2 7 6 M17 11a3 3 0 1 0 0-6 M22 21c0-3-2-5-5-5.5', gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z', pin:'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', route:'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7', phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', back:'M15 5l-7 7 7 7', clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2', check:'M5 12.5l4.5 4.5L19 7.5' };
const icon = (d, color, size) => { const n = figma.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="${d}" stroke="${color}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`); n.fills = []; if (size) n.rescale(size / 24); n.name = 'Icon'; return n; };
const HEX = { primary:'#0B5A1E', info:'#1D5FD3', danger:'#B42318', text:'#102018', muted:'#5B6A62', white:'#FFFFFF', success:'#0E8A43' };
const tile = (d, color, bg, size, r) => { const t = AL('HORIZONTAL', { name:'Icon tile', cornerRadius: r || 12, primaryAxisAlignItems:'CENTER', counterAxisAlignItems:'CENTER' }); t.resize(size, size); t.primaryAxisSizingMode = t.counterAxisSizingMode = 'FIXED'; t.fills = typeof bg === 'string' ? [paint(bg)] : [bg]; t.appendChild(icon(d, HEX[color], Math.round(size * 0.5))); return t; };
const get = async id => await figma.getNodeByIdAsync(id);
const SET = { status: await get('6:22'), button: await get('14:405'), roomName: await get('14:438'), routeCard: await get('14:483'), map: await get('10:557'), labels: await get('7:77'), emergency: await get('15:597'), notif: await get('15:646'), routeValue: await get('15:663') };
const symbol = await get('6:3');
function inst(set, props) { const v = set.children.find(c => Object.entries(props).every(([k,val]) => c.name.split(', ').includes(`${k}=${val}`))); if (!v) throw new Error('variant ' + set.name + JSON.stringify(props)); return v.createInstance(); }
function bindVariant(i, prop, v) { i.setProperties({ [prop]: alias(v) }); }
async function button(kind, label, L, name) { const i = inst(SET.button, { kind }); const key = Object.keys(i.componentProperties).find(k => k.startsWith('Label')); i.setProperties({ [key]: label });
  if (L === 'AR') { const t = i.findOne(n => n.type === 'TEXT'); await t.setTextStyleIdAsync(S('MSE Test / AR / Button')); }
  i.name = '↪ ' + name; return i; }
const T = { EN: { app:'My Safe Exit', res:'Albogami Residence', owner:'Owner', offline:'Connection Lost — Updated readings are unavailable.', plan:'Floor Plan', planSub:'7 rooms · 2 exits', myLoc:'My Current Location', rec:'Recommended Route', open:'Open Evacuation Route', call:'Call Civil Defense · 998', fa:'Fire Alert', em:'Emergency Mode', change:'Change Location', select:'Select My Location', confirm:'Confirm', nav:['Home','Sensors','Floor Plan','Members','Settings'], callQ:'Call Civil Defense?', callB:'Simulated call for the academic demo — no real call will be made', sim:'Simulate Call 998', cancel:'Cancel', ended:'Guest access has ended', cont:'Continue to My Home', lang:'Language', clock:'05:04', date:'Wednesday 2 December', demoChip:'Simulated phone screen · academic demo', legend:['Recommended Route','Selected Location','Hazard Area','Warning Area'], rooms:{ bed2:'Bedroom 2', lounge:'Family Living Room' } },
  AR: { app:'مخرجي الآمن', res:'منزل البقمي', owner:'المالك', offline:'فُقد الاتصال — القراءات المحدثة غير متوفرة.', plan:'المخطط', planSub:'7 غرف · مخرجان', myLoc:'موقعي الحالي', rec:'المسار الموصى به', open:'فتح مسار الإخلاء', call:'الاتصال بالدفاع المدني · 998', fa:'تنبيه حريق', em:'وضع الطوارئ', change:'تغيير الموقع', select:'تحديد موقعي', confirm:'تأكيد', nav:['الرئيسية','الحساسات','المخطط','الأعضاء','الإعدادات'], callQ:'الاتصال بالدفاع المدني؟', callB:'اتصال تجريبي للعرض الأكاديمي — لن يتم إجراء اتصال حقيقي', sim:'محاكاة الاتصال 998', cancel:'إلغاء', ended:'انتهى وصول الضيوف', cont:'المتابعة إلى منزلي', lang:'اللغة', clock:'05:04', date:'الأربعاء 2 ديسمبر', demoChip:'شاشة هاتف تجريبية · عرض أكاديمي', legend:['المسار الموصى به','موقعك المحدد','منطقة خطر','منطقة تحذير'], rooms:{ bed2:'غرفة نوم 2', lounge:'الصالة العائلية' } } };
const created = {};
function screen(L, name, x, y, bg) { const f = figma.createFrame(); f.name = `MSE Test / ${L} / ${name}`; f.resize(390, 844); f.x = x; f.y = y; f.clipsContent = true; f.fills = bg === undefined ? [paint('bg')] : bg; created[f.name] = f.id; return f; }
function content(f, props) { const c = AL('VERTICAL', Object.assign({ name:'Content', itemSpacing:12, paddingLeft:16, paddingRight:16, paddingTop:16, paddingBottom:24 }, props || {})); f.appendChild(c); c.x = 0; c.y = 0; c.resize(390, c.height); c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'FIXED'; return c; }
const stretch = n => { n.layoutAlign = 'STRETCH'; return n; };
async function header(L, title, dotColor, rightIcon, rightName) {
  const dot = figma.createEllipse(); dot.resize(8, 8); dot.fills = [paint(dotColor)]; dot.name = 'Dot';
  const left = row(L, [dot, await txt(title, 'Heading', 'text', L)], { name:'Title', itemSpacing:8, counterAxisAlignItems:'CENTER' });
  const btn = tile(rightIcon, 'text', 'surface', 42, 14); btn.strokes = [paint('border')]; btn.strokeWeight = 1; btn.name = '↪ ' + rightName;
  const isBack = rightIcon === P.back; if (isBack && L === 'AR') btn.children[0].rotation = 180;
  const h = row(L, isBack ? [btn, left] : [left, btn], { name:'Header', itemSpacing:12, primaryAxisAlignItems: isBack ? (L === 'AR' ? 'MAX' : 'MIN') : 'SPACE_BETWEEN', counterAxisAlignItems:'CENTER', paddingLeft:16, paddingRight:16, paddingTop:14, paddingBottom:10 });
  h.fills = [paint('surface')]; return h; }
async function planCard(L) { const card = AL('VERTICAL', { name:'Floor plan', paddingLeft:5, paddingRight:5, paddingTop:5, paddingBottom:5, cornerRadius:18 }); card.fills = [paint('surface')]; card.strokes = [paint('border')]; card.strokeWeight = 1;
  const wrap = figma.createFrame(); wrap.name = 'Plan'; wrap.resize(348, 250); wrap.fills = []; wrap.clipsContent = false;
  const m = inst(SET.map, { state:'normal-none' }); m.name = 'Map (planKey)'; wrap.appendChild(m); bindVariant(m, 'state', 'planKey');
  const lb = inst(SET.labels, { lang: L.toLowerCase() }); lb.name = 'Labels'; wrap.appendChild(lb); card.appendChild(wrap); return card; }
async function locationCard(L, withChange) { const c = AL('VERTICAL', { name:'My Current Location', itemSpacing:8, paddingLeft:16, paddingRight:16, paddingTop:16, paddingBottom:16, cornerRadius:18 }); c.fills = [paint('infoSoft')]; c.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN';
  const rn = inst(SET.roomName, { lang: L.toLowerCase(), room:'none' }); rn.name = 'Room (room)'; bindVariant(rn, 'room', 'room');
  const tx = col(L, [await txt(T[L].myLoc, 'Heading', 'text', L), rn], { name:'Text', itemSpacing:2 });
  const top = row(L, [tile(P.pin, 'info', 'surface', 42, 12), tx], { name:'Row', itemSpacing:12, counterAxisAlignItems:'CENTER' }); c.appendChild(top);
  if (withChange) { const b = await button('outline', T[L].change, L, 'Change Location'); c.appendChild(b); stretch(b); }
  return c; }
async function legend(L) { const sw = [['#16A34A','line'],['#1D5FD3','dot'],['#E5483F','box'],['#F59E0B','box']]; const g = AL('VERTICAL', { name:'Legend', itemSpacing:8, paddingLeft:14, paddingRight:14, paddingTop:12, paddingBottom:12, cornerRadius:14 }); g.fills = [paint('bg')];
  for (let r = 0; r < 2; r++) { const items = []; for (let k = r * 2; k < r * 2 + 2; k++) { const [hex, kind] = sw[k]; const s = kind === 'dot' ? figma.createEllipse() : figma.createRectangle(); s.resize(kind === 'line' ? 18 : 12, kind === 'line' ? 4 : 12); if (kind === 'box') s.cornerRadius = 3;
      s.fills = [{ type:'SOLID', color: figma.util.rgb(hex), opacity: kind === 'box' ? 0.45 : 1 }]; const it = row(L, [s, await txt(T[L].legend[k], 'Caption', 'text', L)], { name:'Item', itemSpacing:8, counterAxisAlignItems:'CENTER' }); items.push(it); }
    const rr = row(L, items, { name:'Row', itemSpacing:12 }); g.appendChild(rr); stretch(rr); for (const it of items) it.layoutGrow = 1; }
  return g; }
const Y = { EN: 2400, AR: 3400 };
for (const L of ['EN','AR']) {
  const lang = L.toLowerCase(); let x = 0; const y = Y[L]; const X = () => { const v = x; x += 450; return v; };
  // 1 Device Home
  { const f = screen(L, 'Device Home', X(), y, [{ type:'GRADIENT_LINEAR', gradientTransform:[[0,1,0],[-1,0,1]], gradientStops:[{position:0,color:{r:0.055,g:0.541,b:0.263,a:1}},{position:1,color:{r:0.043,g:0.353,b:0.118,a:1}}] }]);
    const c = AL('VERTICAL', { name:'Lock screen', itemSpacing:4, counterAxisAlignItems:'CENTER' }); f.appendChild(c); c.appendChild(await txt(T[L].clock, 'Device Clock', white(), L, null, 'CENTER')); c.appendChild(await txt(T[L].date, 'Heading', white(0.92), L, null, 'CENTER')); c.x = (390 - c.width) / 2; c.y = 92;
    const ic = figma.createFrame(); ic.name = '↪ App Icon'; ic.resize(56, 56); ic.cornerRadius = 14; ic.clipsContent = true; ic.fills = [white()]; const s = symbol.createInstance(); ic.appendChild(s); s.x = 0; s.y = 0;
    const app = AL('VERTICAL', { name:'App', itemSpacing:8, counterAxisAlignItems:'CENTER' }); app.appendChild(ic); app.appendChild(await txt(T[L].app, 'Caption', white(), L, null, 'CENTER')); f.appendChild(app); app.x = (390 - app.width) / 2; app.y = 400;
    const chip = AL('HORIZONTAL', { name:'Demo note', paddingLeft:12, paddingRight:12, paddingTop:6, paddingBottom:6, cornerRadius:999 }); chip.fills = [white(0.14)]; chip.appendChild(await txt(T[L].demoChip, 'Micro', white(), L, null, 'CENTER')); f.appendChild(chip); chip.x = (390 - chip.width) / 2; chip.y = 790;
    const n = inst(SET.notif, { lang, state:'fire' }); n.name = '↪ Fire Notification'; bindVariant(n, 'state', 'scenario'); f.appendChild(n); n.x = 12; n.y = 14; n.setBoundVariable('visible', VAR.isFire); }
  // 2 Dashboard
  { const f = screen(L, 'Dashboard', X(), y); const c = content(f, { paddingBottom: 96 });
    const lg = symbol.createInstance(); lg.rescale(34 / 56); const lgT = AL('HORIZONTAL', { name:'Logo', cornerRadius:12, paddingLeft:4, paddingRight:4, paddingTop:4, paddingBottom:4 }); lgT.fills = [paint('surface')]; lgT.appendChild(lg);
    const names = col(L, [await txt(T[L].app, 'Micro', 'success', L), await txt(T[L].res, 'Heading', 'text', L)], { name:'Home', itemSpacing:0 });
    const pill = AL('HORIZONTAL', { name:'Role', paddingLeft:10, paddingRight:10, paddingTop:4, paddingBottom:4, cornerRadius:999 }); pill.fills = [paint('primarySoft')]; pill.appendChild(await txt(T[L].owner, 'Micro', 'primary', L));
    const bell = tile(P.bell, 'text', 'surface', 40, 12); bell.name = 'Notifications'; bell.strokes = [paint('border')]; bell.strokeWeight = 1;
    const left = row(L, [lgT, names], { name:'Brand', itemSpacing:10, counterAxisAlignItems:'CENTER' }); const right = row(L, [pill, bell], { name:'Actions', itemSpacing:8, counterAxisAlignItems:'CENTER' });
    const hd = row(L, [left, right], { name:'Header', primaryAxisAlignItems:'SPACE_BETWEEN', counterAxisAlignItems:'CENTER' }); c.appendChild(hd); stretch(hd); hd.primaryAxisSizingMode = 'FIXED';
    const off = row(L, [await txt(T[L].offline, 'Caption', 'warning', L)], { name:'Connection Lost banner', paddingLeft:12, paddingRight:12, paddingTop:10, paddingBottom:10, cornerRadius:12 }); off.fills = [paint('warningSoft')]; c.appendChild(off); stretch(off); off.setBoundVariable('visible', VAR.offline);
    const st = inst(SET.status, { lang, state:'normal' }); st.name = 'Home Status (scenario)'; bindVariant(st, 'state', 'scenario'); c.appendChild(st); stretch(st);
    const ob = await button('primary', T[L].open, L, 'Open Evacuation Route'); c.appendChild(ob); stretch(ob); ob.setBoundVariable('visible', VAR.isFire);
    async function tileCard(name, iconD, iconColor, iconBg, label, valueNode) { const t = AL('VERTICAL', { name, itemSpacing:10, paddingLeft:14, paddingRight:14, paddingTop:14, paddingBottom:14, cornerRadius:18 }); t.fills = [paint('surface')]; t.strokes = [paint('border')]; t.strokeWeight = 1; t.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN';
      t.appendChild(tile(iconD, iconColor, iconBg, 34, 10)); t.appendChild(await txt(label, 'Caption', 'muted', L)); t.appendChild(valueNode); return t; }
    const t1 = await tileCard('Floor Plan', P.map, 'primary', 'primarySoft', T[L].plan, await txt(T[L].planSub, 'Body Small', 'text', L));
    const rn = inst(SET.roomName, { lang, room:'none' }); bindVariant(rn, 'room', 'room'); rn.name = 'Room (room)'; rn.rescale(0.8);
    const t2 = await tileCard('↪ My Current Location', P.pin, 'info', 'infoSoft', T[L].myLoc, rn);
    const rv = inst(SET.routeValue, { lang, route:'unknown' }); bindVariant(rv, 'route', 'route'); rv.name = 'Route (route)';
    const t3 = await tileCard('↪ Recommended Route', P.route, 'primary', 'primarySoft', T[L].rec, rv); t3.setBoundVariable('visible', VAR.notFire);
    const r1 = row(L, [t1, t2], { name:'Tiles 1', itemSpacing:12 }); const r2 = row(L, [t3], { name:'Tiles 2', itemSpacing:12 });
    for (const r of [r1, r2]) { c.appendChild(r); stretch(r); r.primaryAxisSizingMode = 'FIXED'; for (const k of r.children) { k.layoutGrow = 1; } }
    t3.layoutGrow = 0; t3.resize(173, t3.height);
    const nav = AL('HORIZONTAL', { name:'Bottom nav', primaryAxisAlignItems:'SPACE_BETWEEN', paddingLeft:18, paddingRight:18, paddingTop:10, paddingBottom:22 }); nav.fills = [paint('surface')]; nav.strokes = [paint('border')]; nav.strokeWeight = 1; nav.strokeTopWeight = 1; nav.strokeBottomWeight = 0; nav.strokeLeftWeight = 0; nav.strokeRightWeight = 0;
    const navIcons = [P.home, P.pulse, P.map, P.users, P.gear]; const items = [];
    for (let k = 0; k < 5; k++) { const on = k === 0; const it = AL('VERTICAL', { name: k === 4 ? '↪ Settings' : T.EN.nav[k], itemSpacing:3, counterAxisAlignItems:'CENTER' }); it.appendChild(icon(navIcons[k], on ? HEX.primary : HEX.muted, 20)); it.appendChild(await txt(T[L].nav[k], 'Micro', on ? 'primary' : 'muted', L, null, 'CENTER')); items.push(it); }
    for (const it of (L === 'AR' ? items.reverse() : items)) nav.appendChild(it);
    f.appendChild(nav); nav.resize(390, nav.height); nav.primaryAxisSizingMode = 'FIXED'; nav.x = 0; nav.y = 844 - nav.height;
    f.numberOfFixedChildren = 1; f.overflowDirection = 'VERTICAL'; }
  // 3 Fire Alert + 4 Fire Alert (pending)
  let faX = X();
  { const f = screen(L, 'Fire Alert', faX, y, [paint('surface')]);
    const body = AL('VERTICAL', { name:'Alert', itemSpacing:12, paddingLeft:16, paddingRight:16, primaryAxisAlignItems:'CENTER' }); f.appendChild(body); body.resize(390, 844); body.primaryAxisSizingMode = 'FIXED'; body.counterAxisSizingMode = 'FIXED'; body.x = 0; body.y = 0; body.paddingBottom = 72;
    const ec = inst(SET.emergency, { lang, state:'fire' }); ec.name = 'Emergency card (scenario)'; bindVariant(ec, 'state', 'scenario'); body.appendChild(ec); stretch(ec);
    const cb = await button('danger', T[L].call, L, 'Call Civil Defense · 998'); body.appendChild(cb); stretch(cb);
    const ob = await button('primary', T[L].open, L, 'Open Evacuation Route'); body.appendChild(ob); stretch(ob);
    const h = await header(L, T[L].fa, 'danger', P.home, 'Home'); f.appendChild(h); h.resize(390, h.height); h.primaryAxisSizingMode = 'FIXED'; h.x = 0; h.y = 0; h.fills = [];
    const pend = f.clone(); pend.name = `MSE Test / ${L} / Fire Alert (pending)`; pend.x = faX; pend.y = y + 900; pend.fills = [];
    for (const k of pend.children) { k.opacity = 0; } const pb = pend.findOne(n => n.name === 'Alert'); pb.y = 40; created[pend.name] = pend.id; }
  // 5 Civil Defense dialog (overlay)
  { const f = screen(L, 'Civil Defense (overlay)', X(), y, [{ type:'SOLID', color:{r:0.031,g:0.094,b:0.063}, opacity:0.5 }]);
    const card = AL('VERTICAL', { name:'Dialog', itemSpacing:10, paddingLeft:16, paddingRight:16, paddingTop:22, paddingBottom:16, cornerRadius:24, counterAxisAlignItems:'CENTER' }); card.fills = [paint('surface')];
    card.appendChild(tile(P.phone, 'danger', 'dangerSoft', 52, 16)); card.appendChild(await txt(T[L].callQ, 'Title', 'text', L, null, 'CENTER'));
    const n998 = await txt('998', 'Display', 'danger', L, null, 'CENTER'); n998.fontSize = 34; card.appendChild(n998);
    card.appendChild(await txt(T[L].callB, 'Body Small', 'muted', L, 300, 'CENTER'));
    const b1 = await button('danger', T[L].sim, L, 'Simulate Call 998'); const b2 = await button('outline', T[L].cancel, L, 'Cancel'); card.appendChild(b1); card.appendChild(b2); stretch(b1); stretch(b2);
    f.appendChild(card); card.resize(362, card.height); card.counterAxisSizingMode = 'FIXED'; card.x = 14; card.y = (844 - card.height) / 2; }
  // 6 Emergency Mode
  { const f = screen(L, 'Emergency Mode', X(), y, [paint('surface')]); const c = content(f, { paddingTop: 76 });
    const ec = inst(SET.emergency, { lang, state:'fire' }); ec.name = 'Emergency card (scenario)'; bindVariant(ec, 'state', 'scenario'); c.appendChild(ec); stretch(ec);
    const cb = await button('danger', T[L].call, L, 'Call Civil Defense · 998'); c.appendChild(cb); stretch(cb);
    const rc = inst(SET.routeCard, { lang, route:'unknown' }); rc.name = 'Route card (route)'; bindVariant(rc, 'route', 'route'); c.appendChild(rc); stretch(rc);
    const pc = await planCard(L); c.appendChild(pc); stretch(pc); const lgd = await legend(L); c.appendChild(lgd); stretch(lgd);
    const lc = await locationCard(L, true); c.appendChild(lc); stretch(lc);
    const h = await header(L, T[L].em, 'danger', P.home, 'Home'); f.appendChild(h); h.resize(390, h.height); h.primaryAxisSizingMode = 'FIXED'; h.x = 0; h.y = 0;
    f.numberOfFixedChildren = 1; f.overflowDirection = 'VERTICAL'; }
  // 7 Select My Location
  { const f = screen(L, 'Select My Location', X(), y); const c = content(f, { paddingTop: 76 });
    const pc = await planCard(L); c.appendChild(pc); stretch(pc);
    const chips = []; for (const r of ['bed2','lounge']) { const ch = row(L, [await txt(T[L].rooms[r], 'Body Small', 'text', L, null, 'CENTER')], { name:'↪ Room · ' + r, paddingLeft:14, paddingRight:14, paddingTop:10, paddingBottom:10, cornerRadius:999, primaryAxisAlignItems:'CENTER' }); ch.fills = [paint('surface')]; ch.strokes = [paint('border')]; ch.strokeWeight = 1; chips.push(ch); }
    const cr = row(L, chips, { name:'Rooms', itemSpacing:8 }); c.appendChild(cr); stretch(cr); cr.primaryAxisSizingMode = 'FIXED'; if (L === 'AR') cr.primaryAxisAlignItems = 'MAX';
    const lc = await locationCard(L, false); c.appendChild(lc); stretch(lc);
    const b = await button('info', T[L].confirm, L, 'Confirm'); c.appendChild(b); stretch(b);
    const h = await header(L, T[L].select, 'info', P.back, 'Back'); f.appendChild(h); h.resize(390, h.height); h.primaryAxisSizingMode = 'FIXED'; h.x = 0; h.y = 0;
    f.numberOfFixedChildren = 1; f.overflowDirection = 'VERTICAL'; }
  // 8 Guest Access Ended
  { const f = screen(L, 'Guest Access Ended', X(), y, [paint('surface')]);
    const b = AL('VERTICAL', { name:'Body', itemSpacing:16, counterAxisAlignItems:'CENTER', paddingLeft:24, paddingRight:24 }); b.appendChild(tile(P.clock, 'text', 'bg', 64, 20)); b.appendChild(await txt(T[L].ended, 'Title', 'text', L, null, 'CENTER'));
    const cbtn = await button('primary', T[L].cont, L, 'Continue to My Home'); b.appendChild(cbtn); stretch(cbtn); f.appendChild(b); b.resize(390, b.height); b.counterAxisSizingMode = 'FIXED'; b.x = 0; b.y = 300; }
  // 9 Language
  { const f = screen(L, 'Language', X(), y); const c = content(f, { paddingTop: 76 });
    for (const [code, label, sub] of [['en','English', L === 'EN' ? 'LTR' : 'من اليسار لليمين'], ['ar','العربية', L === 'EN' ? 'RTL' : 'من اليمين لليسار']]) {
      const on = code === lang; const o = AL('VERTICAL', { name:'↪ Language · ' + code, itemSpacing:2, paddingLeft:16, paddingRight:16, paddingTop:14, paddingBottom:14, cornerRadius:16 }); o.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN';
      o.fills = [paint(on ? 'primarySoft' : 'surface')]; o.strokes = [paint(on ? 'primary' : 'border')]; o.strokeWeight = on ? 2 : 1;
      o.appendChild(await txt(label, 'Heading', 'text', code === 'ar' ? 'AR' : 'EN')); o.appendChild(await txt(sub, 'Caption', 'muted', L)); c.appendChild(o); stretch(o); }
    const h = await header(L, T[L].lang, 'primary', P.back, 'Back'); f.appendChild(h); h.resize(390, h.height); h.primaryAxisSizingMode = 'FIXED'; h.x = 0; h.y = 0; f.numberOfFixedChildren = 1; }
}
return created;
