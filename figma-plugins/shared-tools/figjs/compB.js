const page = await figma.getNodeByIdAsync('2:2'); await figma.setCurrentPageAsync(page);
for (const f of ['Plus Jakarta Sans','Noto Sans Arabic']) for (const w of ['ExtraBold','Bold','SemiBold','Medium']) await figma.loadFontAsync({family:f, style:w});
let styles = await figma.getLocalTextStylesAsync();
const fam = { EN:'Plus Jakarta Sans', AR:'Noto Sans Arabic' };
for (const L of ['EN','AR']) { const n = `MSE Test / ${L} / Device Clock`; if (!styles.find(s => s.name === n)) { await figma.loadFontAsync({family:fam[L], style:'Medium'}); const s = figma.createTextStyle(); s.name = n; s.fontName = {family:fam[L], style:'Medium'}; s.fontSize = 56; s.lineHeight = {unit:'PERCENT', value:110}; } }
styles = await figma.getLocalTextStylesAsync(); const S = n => styles.find(s => s.name === n).id;
const TV = {}; for (const [k,id] of Object.entries({ primary:'VariableID:4:11', primarySoft:'VariableID:4:12', success:'VariableID:4:13', text:'VariableID:4:14', muted:'VariableID:4:15', border:'VariableID:4:17', surface:'VariableID:4:19', danger:'VariableID:4:20', dangerSoft:'VariableID:4:21', info:'VariableID:4:22', infoSoft:'VariableID:4:23' })) TV[k] = await figma.variables.getVariableByIdAsync(id);
const paint = k => figma.variables.setBoundVariableForPaint({type:'SOLID', color:{r:0,g:0,b:0}}, 'color', TV[k]);
const white = (o) => ({ type:'SOLID', color:{r:1,g:1,b:1}, opacity: o === undefined ? 1 : o });
async function txt(str, style, color, L, width, align) { const t = figma.createText(); await t.setTextStyleIdAsync(S(`MSE Test / ${L} / ${style}`)); t.characters = str;
  t.fills = typeof color === 'string' ? [paint(color)] : [color]; t.textAlignHorizontal = align || (L === 'AR' ? 'RIGHT' : 'LEFT'); if (width) { t.resize(width, t.height); t.textAutoResize = 'HEIGHT'; } return t; }
const AL = (dir, props) => { const f = figma.createAutoLayout(dir, props || {}); f.fills = []; return f; };
const row = (L, kids, props) => { const r = AL('HORIZONTAL', props); const k = L === 'AR' ? [...kids].reverse() : kids; for (const c of k) r.appendChild(c); return r; };
const ICON = { flame:'M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-2.6 1.2-4.4 2.6-6 .3 2 1.2 3 2.4 3.4C11 8.5 11 6 12 3z', pin:'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', check:'M5 12.5l4.5 4.5L19 7.5', pulse:'M3 12h4l2-5 4 10 2-5h6' };
const icon = (d, color, size) => { const n = figma.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="${d}" stroke="${color}" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`); n.fills = []; if (size) n.rescale(size / 24); n.name = 'Icon'; return n; };
const out = {};
// ---- 1. Restyle Status Card to the Claude home-status card (filled green / red, white text)
const C = { EN: { hs:'Home Status', demo:'DEMO', sensors:'7 of 7 Sensors Connected' }, AR: { hs:'حالة المنزل', demo:'تجريبي', sensors:'7 من 7 حساسات متصلة' } };
const sc = await figma.getNodeByIdAsync('6:22');
for (const v of sc.children) {
  const m = v.name.match(/lang=(\w+), state=(\w+)/); const L = m[1].toUpperCase(); const fire = m[2] !== 'normal';
  const [t1, t2] = v.findAll(n => n.type === 'TEXT'); const title = t1.characters, sub = t2.characters; t1.remove(); t2.remove();
  v.fills = [paint(fire ? 'danger' : 'primary')]; v.strokes = []; v.cornerRadius = 22; v.itemSpacing = 14; v.paddingTop = v.paddingBottom = 16; v.paddingLeft = v.paddingRight = 14;
  v.counterAxisAlignItems = 'MIN';
  const pill = AL('HORIZONTAL', { name:'DEMO', paddingLeft:6, paddingRight:6, paddingTop:2, paddingBottom:2, cornerRadius:6 }); pill.fills = [white(0.18)]; pill.appendChild(await txt(C[L].demo, 'Micro', white(), L));
  const head = row(L, [await txt(C[L].hs, 'Caption', white(), L), pill], { name:'Header', itemSpacing:8, counterAxisAlignItems:'CENTER' });
  const badge = AL('HORIZONTAL', { name:'Status icon', cornerRadius:14, primaryAxisAlignItems:'CENTER', counterAxisAlignItems:'CENTER' }); badge.resize(48,48); badge.primaryAxisSizingMode = badge.counterAxisSizingMode = 'FIXED'; badge.fills = [white(0.18)];
  badge.appendChild(icon(fire ? ICON.flame : ICON.check, '#FFFFFF', 24));
  const col = AL('VERTICAL', { name:'Status text', itemSpacing:2 }); col.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN';
  col.appendChild(await txt(title, 'Display', white(), L)); col.appendChild(await txt(sub, 'Body Small', white(0.88), L));
  const main = row(L, [badge, col], { name:'Status', itemSpacing:12, counterAxisAlignItems:'CENTER' });
  const sens = row(L, [icon(ICON.pulse, '#FFFFFF', 14), await txt(C[L].sensors, 'Caption', white(), L)], { name:'Sensors', itemSpacing:8, counterAxisAlignItems:'CENTER', paddingLeft:12, paddingRight:12, paddingTop:9, paddingBottom:9, cornerRadius:12 }); sens.fills = [white(0.14)];
  for (const n of [head, main, sens]) v.appendChild(n);
  if (L === 'AR') { head.layoutAlign = 'STRETCH'; head.primaryAxisAlignItems = 'MAX'; main.layoutAlign = 'STRETCH'; main.primaryAxisAlignItems = 'MAX'; }
  sens.layoutAlign = 'STRETCH'; if (L === 'AR') sens.primaryAxisAlignItems = 'MAX';
}
out.statusRestyled = sc.children.length;
// ---- 2. Emergency Card (red card used on Fire Alert and Emergency Mode)
const E = { EN: { em:'Emergency Mode', demo:'DEMO', fr:'Fire Risk', since:'Since 05:01', note:'Simulated guidance — not validated for real emergencies', where:{ fire:'Kitchen · HD-01, GD-01', fireHall:'Hallway · SD-03' } },
            AR: { em:'وضع الطوارئ', demo:'تجريبي', fr:'خطر حريق', since:'منذ 05:01 ص', note:'إرشاد تجريبي — غير معتمد للطوارئ الحقيقية', where:{ fire:'المطبخ · HD-01، GD-01', fireHall:'الممر · SD-03' } } };
const evs = [];
for (const L of ['EN','AR']) for (const st of ['normal','fire','fireHall']) {
  const w = st === 'fireHall' ? 'fireHall' : 'fire'; const T = E[L];
  const c = figma.createComponent(); c.name = `lang=${L.toLowerCase()}, state=${st}`; c.layoutMode = 'VERTICAL'; c.itemSpacing = 12; c.paddingTop = c.paddingBottom = 16; c.paddingLeft = c.paddingRight = 14; c.cornerRadius = 22;
  c.resize(358, 100); c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'FIXED'; c.fills = [paint('danger')];
  if (st === 'normal') c.description = 'Not shown in normal state; mirrors the kitchen fire so a bound instance never shows an empty card.';
  const ic = AL('HORIZONTAL', { name:'Flame', cornerRadius:14, primaryAxisAlignItems:'CENTER', counterAxisAlignItems:'CENTER' }); ic.resize(44,44); ic.primaryAxisSizingMode = ic.counterAxisSizingMode = 'FIXED'; ic.fills = [white(0.16)]; ic.appendChild(icon(ICON.flame, '#FFFFFF', 22));
  const pill = AL('HORIZONTAL', { name:'DEMO', paddingLeft:6, paddingRight:6, paddingTop:2, paddingBottom:2, cornerRadius:6 }); pill.fills = [white(0.2)]; pill.appendChild(await txt(T.demo, 'Micro', white(), L));
  const top = row(L, [await txt(T.em, 'Caption', white(0.85), L), pill], { name:'Mode', itemSpacing:6, counterAxisAlignItems:'CENTER' });
  const col = AL('VERTICAL', { name:'Title', itemSpacing:2 }); col.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN'; col.appendChild(top); col.appendChild(await txt(T.fr, 'Title', white(), L));
  const head = row(L, [ic, col], { name:'Header', itemSpacing:12, counterAxisAlignItems:'CENTER' });
  const where = row(L, [icon(ICON.pin, '#FFFFFF', 14), await txt(T.where[w], 'Caption', white(), L)], { name:'Where', itemSpacing:6, counterAxisAlignItems:'CENTER' });
  const loc = row(L, [where, await txt(T.since, 'Micro', white(0.85), L)], { name:'Location', primaryAxisAlignItems:'SPACE_BETWEEN', counterAxisAlignItems:'CENTER', paddingLeft:12, paddingRight:12, paddingTop:9, paddingBottom:9, cornerRadius:12 }); loc.fills = [white(0.14)];
  const note = await txt(T.note, 'Micro', white(0.8), L, 330, 'CENTER');
  for (const n of [head, loc, note]) c.appendChild(n);
  head.layoutAlign = 'STRETCH'; if (L === 'AR') head.primaryAxisAlignItems = 'MAX'; loc.layoutAlign = 'STRETCH'; loc.primaryAxisSizingMode = 'FIXED';
  evs.push(c);
}
const eset = figma.combineAsVariants(evs, page); eset.name = 'MSE Test / Emergency Card'; eset.x = 1500; eset.y = 1000;
eset.layoutMode = 'HORIZONTAL'; eset.layoutWrap = 'WRAP'; eset.itemSpacing = 16; eset.counterAxisSpacing = 16; eset.paddingLeft = eset.paddingRight = eset.paddingTop = eset.paddingBottom = 16;
eset.resize(1170, 100); eset.primaryAxisSizingMode = 'FIXED'; eset.counterAxisSizingMode = 'AUTO';
eset.description = 'Fire risk card on Fire Alert and Emergency Mode. state is bound to the prototype variable "scenario".'; out.emergencyCard = eset.id;
// ---- 3. Fire Notification (device lock-screen banner)
const N = { EN: { app:'My Safe Exit', now:'now', t:{ fire:'Fire Risk · Kitchen', fireHall:'Fire Risk · Hallway' }, b:'Tap to open the recommended route' },
            AR: { app:'مخرجي الآمن', now:'الآن', t:{ fire:'خطر حريق · المطبخ', fireHall:'خطر حريق · الممر' }, b:'اضغط لفتح المسار الموصى به' } };
const sym = await figma.getNodeByIdAsync('6:3'); const nvs = [];
for (const L of ['EN','AR']) for (const st of ['normal','fire','fireHall']) {
  const w = st === 'fireHall' ? 'fireHall' : 'fire'; const T = N[L];
  const c = figma.createComponent(); c.name = `lang=${L.toLowerCase()}, state=${st}`; c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 10; c.paddingTop = c.paddingBottom = 12; c.paddingLeft = c.paddingRight = 14; c.cornerRadius = 20;
  c.resize(366, 70); c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO'; c.fills = [paint('surface')];
  c.effects = [{ type:'DROP_SHADOW', color:{r:0,g:0,b:0,a:0.18}, offset:{x:0,y:8}, radius:24, spread:0, visible:true, blendMode:'NORMAL' }];
  const lg = sym.createInstance(); lg.rescale(32 / 56);
  const col = AL('VERTICAL', { name:'Text', itemSpacing:1 }); col.counterAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN';
  const top = row(L, [await txt(T.app, 'Micro', 'text', L), await txt(T.now, 'Micro', 'muted', L)], { name:'Top', primaryAxisAlignItems:'SPACE_BETWEEN' });
  col.appendChild(top); col.appendChild(await txt(T.t[w], 'Body Small', 'danger', L)); col.appendChild(await txt(T.b, 'Caption', 'muted', L));
  const kids = L === 'AR' ? [col, lg] : [lg, col]; for (const k of kids) c.appendChild(k); col.layoutSizingHorizontal = 'FILL'; top.layoutAlign = 'STRETCH'; top.primaryAxisSizingMode = 'FIXED';
  nvs.push(c);
}
const nset = figma.combineAsVariants(nvs, page); nset.name = 'MSE Test / Fire Notification'; nset.x = 1500; nset.y = 1500;
nset.layoutMode = 'HORIZONTAL'; nset.layoutWrap = 'WRAP'; nset.itemSpacing = 16; nset.counterAxisSpacing = 16; nset.paddingLeft = nset.paddingRight = nset.paddingTop = nset.paddingBottom = 16;
nset.resize(1180, 100); nset.primaryAxisSizingMode = 'FIXED'; nset.counterAxisSizingMode = 'AUTO';
nset.description = 'Device notification while the app is closed. state bound to "scenario"; the banner itself is visible only when "isFire" is true.'; out.notification = nset.id;
// ---- 4. Route Value (dashboard tile value)
const RVt = { EN: { exit1:'Exit 1', exit2:'Exit 2', none:'No Route Available', unknown:'Select Location' }, AR: { exit1:'مخرج 1', exit2:'مخرج 2', none:'لا يوجد مسار متاح', unknown:'حدد موقعك' } };
const rv = [];
for (const L of ['EN','AR']) for (const [k, s] of Object.entries(RVt[L])) { const c = figma.createComponent(); c.name = `lang=${L.toLowerCase()}, route=${k}`; c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO'; c.resize(130, 18); c.fills = [];
  c.primaryAxisAlignItems = L === 'AR' ? 'MAX' : 'MIN'; c.appendChild(await txt(s, 'Body Small', 'text', L)); rv.push(c); }
const rvs = figma.combineAsVariants(rv, page); rvs.name = 'MSE Test / Route Value'; rvs.x = 1500; rvs.y = 1800; rvs.layoutMode = 'HORIZONTAL'; rvs.layoutWrap = 'WRAP'; rvs.itemSpacing = 12; rvs.counterAxisSpacing = 12; rvs.paddingLeft = rvs.paddingRight = rvs.paddingTop = rvs.paddingBottom = 16; rvs.resize(640, 80); rvs.primaryAxisSizingMode = 'FIXED'; rvs.counterAxisSizingMode = 'AUTO';
rvs.description = 'Dashboard route tile value. route bound to the prototype variable "route".'; out.routeValue = rvs.id;
await sc.screenshot(); await eset.screenshot();
return out;
