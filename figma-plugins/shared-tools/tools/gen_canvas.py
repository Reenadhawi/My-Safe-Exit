#!/usr/bin/env python3
"""Generate stage, scenario and screen artboards + canvas.json for the Phase 2 canvas.
usage: gen_canvas.py <original project dir> <out project dir>
"""
import sys, os, json, re, datetime

SRC, OUT = sys.argv[1:3]
ref = open(os.path.join(SRC, 'en-18-evacuation-route.dc.html'), encoding='utf-8').read()
HELMET = ref[ref.find('<helmet>'):ref.find('</helmet>') + len('</helmet>')]
assert '@keyframes mseSheet' in HELMET and HELMET.count('</style>') == 1
HELMET = HELMET.replace('</style>', '.mse-root * { scrollbar-width: none; }\n.mse-root *::-webkit-scrollbar { display: none; }\n</style>')


def page(title, lang, body, props='{"$preview": {"width": 390, "height": 844}}', logic='class Component extends DCLogic {\n  renderVals() { return {}; }\n}'):
    return (f'<!doctype html>\n<html lang="{lang}">\n<head>\n<meta charset="utf-8">\n<title>{title}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n'
            f'{HELMET}\n{body}\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{props}\'>\n{logic}\n</script>\n</body>\n</html>\n')


def screen_file(title, lang, attrs):
    a = ' '.join(f'{k}="{v}"' for k, v in attrs.items())
    body = (f'<div style="width: 390px; height: 844px; overflow: hidden; background: #FFFFFF">'
            f'<dc-import name="MSEApp" lang="{lang}" launch="{{{{ false }}}}" {a} hint-size="390px,844px"></dc-import></div>')
    return page(title, lang, body)

T = '{{ true }}'
# (id, slug, EN title, AR title, attrs, group)
SCREENS = [
 ('01', 'splash', 'Splash', 'شاشة البداية', {'first-time': T}, 'auth'),
 ('02', 'welcome', 'Welcome', 'الترحيب', {'screen': 'welcome'}, 'auth'),
 ('03', 'create-account', 'Create Account', 'إنشاء حساب', {'screen': 'signup'}, 'auth'),
 ('04', 'log-in', 'Log In', 'تسجيل الدخول', {'screen': 'login'}, 'auth'),
 ('05', 'set-up-home', 'Set Up Your Home', 'إعداد منزلك', {'screen': 'setup'}, 'setup'),
 ('05b', 'set-up-home-has-home', 'Set Up Your Home — account with a home (variant)', 'إعداد منزلك — حساب لديه منزل (حالة)', {'screen': 'setup', 'chooser': True}, 'setup'),
 ('06', 'create-home', 'Create Home (Home ID assigned automatically)', 'إنشاء منزل (رقم المنزل تلقائي)', {'screen': 'createHome'}, 'setup'),
 ('07', 'home-ready', 'Home Ready (shows the new Home ID)', 'المنزل جاهز (رقم المنزل الجديد)', {'screen': 'homeReady'}, 'setup'),
 ('08', 'join-home', 'Join Existing Home', 'الانضمام إلى منزل', {'screen': 'joinHome'}, 'setup'),
 ('09', 'dashboard-owner', 'Dashboard — Home Safe (Owner)', 'اللوحة — المنزل آمن (المالك)', {'screen': 'dashboard'}, 'normal'),
 ('09b', 'dashboard-member', 'Dashboard — Member (variant)', 'اللوحة — عضو (حالة)', {'screen': 'dashboard', 'role': 'member'}, 'normal'),
 ('09c', 'dashboard-guest', 'Dashboard — Guest (variant)', 'اللوحة — ضيف (حالة)', {'screen': 'dashboard', 'role': 'guest'}, 'normal'),
 ('09d', 'dashboard-fire-ended', 'Dashboard — Fire Alert Ended (variant)', 'اللوحة — انتهى تنبيه الحريق (حالة)', {'screen': 'dashboard', 'recovered': T}, 'normal'),
 ('09e', 'dashboard-connection-lost', 'Dashboard — Connection Lost (variant)', 'اللوحة — فُقد الاتصال (حالة)', {'screen': 'dashboard', 'offline': T}, 'normal'),
 ('10', 'select-location', 'Select My Location', 'تحديد موقعي', {'screen': 'selectRoom'}, 'normal'),
 ('11', 'floor-plan', 'View Floor Plan', 'عرض المخطط', {'screen': 'floorplan'}, 'normal'),
 ('12', 'sensors', 'Sensor Status — simulated readings', 'حالة الحساسات — قراءات تجريبية', {'screen': 'sensors'}, 'normal'),
 ('12c', 'sensors-connection-lost', 'Sensor Status — Connection Lost (variant)', 'حالة الحساسات — فُقد الاتصال (حالة)', {'screen': 'sensors', 'offline': T}, 'normal'),
 ('12b', 'sensors-fire', 'Sensor Status — Fire Risk (variant)', 'حالة الحساسات — خطر حريق (حالة)', {'screen': 'sensors', 'scenario': 'fire'}, 'normal'),
 ('13', 'dashboard-fire-risk', 'Dashboard — Fire Risk (variant)', 'اللوحة — خطر حريق (حالة)', {'screen': 'dashboard', 'scenario': 'fire'}, 'fire'),
 ('13a', 'fire-alert', 'Fire Alert (overlay)', 'تنبيه حريق (نافذة)', {'screen': 'dashboard', 'scenario': 'fire', 'fa': T}, 'fire'),
 ('13b', 'evacuation-route', 'Safe Evacuation Route — Exit 1', 'مسار الإخلاء — مخرج 1', {'screen': 'route', 'scenario': 'fire', 'room': 'bed2'}, 'fire'),
 ('13c', 'route-updated', 'Route Updated — Exit 2 (variant)', 'تحديث المسار — مخرج 2 (حالة)', {'screen': 'route', 'scenario': 'fire', 'room': 'lounge'}, 'fire'),
 ('13d', 'location-unknown', 'Location Unknown (variant)', 'الموقع غير معروف (حالة)', {'screen': 'route', 'scenario': 'fire', 'room': 'none'}, 'fire'),
 ('13e', 'no-route', 'No Route Available (variant)', 'لا يوجد مسار متاح (حالة)', {'screen': 'route', 'scenario': 'fireHall', 'room': 'bed1'}, 'fire'),
 ('13f', 'civil-defense', 'Call Civil Defense 998 — confirmation, simulated (overlay)', 'الاتصال بالدفاع المدني 998 — تأكيد، تجريبي (نافذة)', {'screen': 'route', 'scenario': 'fire', 'room': 'bed2', 'dlg': 'call'}, 'fire'),
 ('00a', 'device-home', 'Simulated Phone Screen — app icon', 'شاشة الهاتف المحاكاة — أيقونة التطبيق', {'device': T}, 'fire'),
 ('00b', 'device-fire-notification', 'Simulated Phone Screen — fire notification', 'شاشة الهاتف المحاكاة — إشعار الحريق', {'device': T, 'scenario': 'fire'}, 'fire'),
 ('14', 'members', 'Members & Permissions', 'الأعضاء والصلاحيات', {'screen': 'members'}, 'members'),
 ('14b', 'remove-member', 'Remove Member (overlay)', 'إزالة عضو (نافذة)', {'screen': 'members', 'dlg': 'rm'}, 'members'),
 ('15', 'guest-access', 'Guest Access Management', 'إدارة وصول الضيوف', {'screen': 'guests'}, 'guest'),
 ('15b', 'custom-duration', 'Custom Duration (overlay)', 'مدة مخصصة (نافذة)', {'screen': 'guests', 'dlg': 'custom'}, 'guest'),
 ('15c', 'guest-qr', 'Guest QR Invitation (overlay)', 'دعوة QR للضيف (نافذة)', {'screen': 'guests', 'dlg': 'qr'}, 'guest'),
 ('15d', 'revoke-invitation', 'Revoke Invitation (overlay)', 'إلغاء الدعوة (نافذة)', {'screen': 'guests', 'dlg': 'revoke'}, 'guest'),
 ('16', 'join-as-guest', 'Join as Guest (QR)', 'الانضمام كضيف (QR)', {'screen': 'joinGuest'}, 'guest'),
 ('16b', 'guest-joined', 'Guest Joined (overlay)', 'تم انضمام الضيف (نافذة)', {'screen': 'joinGuest', 'dlg': 'joined'}, 'guest'),
 ('17', 'guest-access-ended', 'Guest Access Ended', 'انتهاء وصول الضيف', {'screen': 'guestEnded'}, 'guest'),
 ('18', 'settings-owner', 'Settings — Owner', 'الإعدادات — المالك', {'screen': 'settings'}, 'settings'),
 ('18b', 'settings-member', 'Settings — Member (variant)', 'الإعدادات — عضو (حالة)', {'screen': 'settings', 'role': 'member'}, 'settings'),
 ('18c', 'settings-guest', 'Settings — Guest (variant)', 'الإعدادات — ضيف (حالة)', {'screen': 'settings', 'role': 'guest'}, 'settings'),
 ('18d', 'language', 'Language (overlay)', 'اللغة (نافذة)', {'screen': 'settings', 'dlg': 'lang'}, 'settings'),
 ('18e', 'log-out-confirm', 'Log Out confirmation (overlay)', 'تأكيد تسجيل الخروج (نافذة)', {'screen': 'settings', 'dlg': 'logout'}, 'settings'),
 ('19', 'notifications', 'Notifications (supporting)', 'الإشعارات (مساندة)', {'screen': 'notifs'}, 'settings'),
]
GROUPS = [('auth', 'Authentication', 'المصادقة'), ('setup', 'Home Setup', 'إعداد المنزل'), ('normal', 'Normal Home State', 'الحالة الطبيعية'),
          ('fire', 'Fire Alert and Emergency Evacuation', 'تنبيه الحريق والإخلاء'), ('members', 'Home Members', 'أعضاء المنزل'),
          ('guest', 'Guest Access', 'وصول الضيوف'), ('settings', 'Settings and Language', 'الإعدادات واللغة')]

boards, order, notes = {}, [], {}
W, H, GAP, ROWGAP, TITLE = 390, 844, 80, 120, 240
STRIDE = H + ROWGAP + TITLE

for lang, pid in (('en', 'en'), ('ar', 'ar')):
    y = 0
    for gi, (g, gen, gar) in enumerate(GROUPS):
        items = [x for x in SCREENS if x[5] == g]
        rowW = len(items) * W + (len(items) - 1) * GAP
        notes[f'{pid}-t-{g}'] = {'x': 0, 'y': y - TITLE, 'text': gen if lang == 'en' else gar, 'kind': 'title1', 'maxW': max(rowW, 1250), 'page': pid}
        for i, (sid, slug, ten, tar, attrs, _) in enumerate(items):
            path = f'{lang}-{sid}-{slug}.dc.html'
            title = f'{sid} · ' + (ten if lang == 'en' else tar)
            open(os.path.join(OUT, path), 'w', encoding='utf-8').write(screen_file(title, lang, attrs))
            boards[path] = {'x': i * (W + GAP), 'y': y, 'w': W, 'h': H, 'title': title, 'page': pid, 'is_interactive': True}
            order.append(path)
        y += STRIDE

# ---------------------------------------------------------------- presentation stage (Main) and scenario stages
STAGE_LOGIC = r'''const STARTS = {
  first: { firstTime: true, label: ['Main demo · first-time user', 'العرض الرئيسي · مستخدم جديد'] },
  login: { screen: 'login', label: ['Log In · existing account', 'تسجيل الدخول · حساب موجود'] },
  returning: { device: true, label: ['Returning user · app closed', 'مستخدم حالي · التطبيق مغلق'] },
  emergency: { device: true, scenario: 'fire', room: 'bed2', label: ['Emergency-First · fire active, app closed', 'الطوارئ أولًا · حريق نشط والتطبيق مغلق'] },
  unknown: { device: true, scenario: 'fire', room: 'none', label: ['Emergency-First · location unknown', 'الطوارئ أولًا · الموقع غير معروف'] },
  noroute: { screen: 'route', scenario: 'fireHall', room: 'bed1', label: ['No Route Available · hallway fire', 'لا يوجد مسار · حريق في الممر'] },
  join: { screen: 'setup', label: ['Join Existing Home · new member', 'الانضمام إلى منزل · عضو جديد'] },
  guest: { screen: 'setup', label: ['Join as Guest · QR invitation', 'الانضمام كضيف · دعوة QR'] },
};
const LEG = {
  en: { title: 'Presentation controls', sub: 'Academic simulation only. These are not features of the app.', hint: 'Click the phone once, then press a key, or use the matching side button.',
    rows: [['F', 'Start fire simulation (Kitchen)', 'Left · top button'], ['H', 'Hallway fire · No Route Available', 'Left · middle button'], ['N', 'Normal state: end fire, restore connection', 'Left · lower button'],
           ['X', 'Close app → phone screen', 'Right · side button'], ['E', 'Expire guest access', 'Right · middle button'], ['D', 'Connection lost (no updated readings)', 'Right · lower button']],
    acctTitle: 'Demo accounts (type them in)', accts: [['Owner', 'reena@example.com', 'Reena@123'], ['Member', 'rolan@example.com', 'Rolan@123'], ['Guest', 'guest@example.com', 'Guest@123'], ['Join Home', 'ALBOGAMI-01', 'Home@2026']],
    start: 'Starts at', restart: 'The session is kept only within this demo run. To restart a scenario, stop Play and press Play again.' },
  ar: { title: 'أدوات العرض', sub: 'محاكاة أكاديمية فقط، وليست من وظائف التطبيق.', hint: 'انقري على الهاتف مرة، ثم اضغطي المفتاح أو الزر الجانبي المقابل.',
    rows: [['F', 'بدء محاكاة الحريق (المطبخ)', 'يسار · الزر العلوي'], ['H', 'حريق في الممر · لا يوجد مسار', 'يسار · الزر الأوسط'], ['N', 'الحالة الطبيعية: إنهاء الحريق واستعادة الاتصال', 'يسار · الزر السفلي'],
           ['X', 'إغلاق التطبيق ← شاشة الهاتف', 'يمين · الزر الجانبي'], ['E', 'إنهاء صلاحية الضيف', 'يمين · الزر الأوسط'], ['D', 'فقد الاتصال (لا قراءات محدثة)', 'يمين · الزر السفلي']],
    acctTitle: 'حسابات تجريبية (تُكتب يدويًا)', accts: [['المالك', 'reena@example.com', 'Reena@123'], ['عضو', 'rolan@example.com', 'Rolan@123'], ['ضيف', 'guest@example.com', 'Guest@123'], ['الانضمام لمنزل', 'ALBOGAMI-01', 'Home@2026']],
    start: 'نقطة البداية', restart: 'الجلسة محفوظة داخل جلسة العرض التجريبية فقط. لإعادة السيناريو، أوقفي Play ثم شغّليه من جديد.' },
};
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { cmd: null, n: 0 }; }
  componentDidMount() {   // keys pressed anywhere on the stage (side buttons, legend) reach the phone; keys inside the phone are handled by the app itself
    this._kd = (ev) => {
      const t = ev.target; const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (t && t.closest && t.closest('.mse-root')) return;
      const code = ev.code || ''; let k = /^Key[A-Z]$/.test(code) ? code.slice(3).toLowerCase() : (ev.key || '').toLowerCase();
      const AR = { 'ب': 'f', 'ا': 'h', 'ى': 'n', 'ء': 'x', 'ث': 'e', 'ي': 'd' }; if (AR[k]) k = AR[k];
      const map = { f: 'simFire', n: 'simEnd', h: 'simHall', x: 'simClose', e: 'simGuest', d: 'simLost' };
      if (map[k]) { ev.preventDefault(); this.send(map[k]); }
    };
    try { document.addEventListener('keydown', this._kd); } catch (e) { /* no document */ }
  }
  componentWillUnmount() { try { document.removeEventListener('keydown', this._kd); } catch (e) { /* ignore */ } }
  send(type) { this.setState({ cmd: { type, n: this.state.n + 1 }, n: this.state.n + 1 }); }
  renderVals() {
    const lang = this.props.lang === 'ar' ? 'ar' : 'en';
    const st = STARTS[this.props.start] || STARTS.first;
    const g = LEG[lang];
    return {
      lang, dir: lang === 'ar' ? 'rtl' : 'ltr',
      font: lang === 'ar' ? "'IBM Plex Sans Arabic', 'Plus Jakarta Sans', system-ui, sans-serif" : "'Plus Jakarta Sans', 'IBM Plex Sans Arabic', system-ui, sans-serif",
      firstTime: !!st.firstTime, screen: st.screen || null, scenario: st.scenario || 'normal', room: st.room || null, device: !!st.device,
      startLabel: st.label[lang === 'ar' ? 1 : 0], g, rows: g.rows.map((r) => ({ key: r[0], what: r[1], where: r[2] })), accts: g.accts.map((a) => ({ who: a[0], id: a[1], pw: a[2] })),
      cmd: this.state.cmd,
      fire: () => this.send('simFire'), hall: () => this.send('simHall'), end: () => this.send('simEnd'), close: () => this.send('simClose'), guest: () => this.send('simGuest'), lost: () => this.send('simLost'),
    };
  }
}'''

side = 'position: absolute; width: 10px; border: none; padding: 0; background: #2B3832; cursor: pointer'
STAGE_BODY = (
 '<div dir="{{ dir }}" lang="{{ lang }}" style="width: 900px; height: 980px; box-sizing: border-box; background: #EEF3EF; display: flex; align-items: center; '
 'justify-content: center; gap: 44px; padding: 40px; font-family: {{ font }}; color: #102018">'
 '<div style="position: relative; width: 430px; height: 884px; flex-shrink: 0; direction: ltr">'
 f'<button type="button" onClick="{{{{ fire }}}}" title="Simulation F: start fire" aria-label="Simulation F: start fire" style="{side}; left: -7px; top: 170px; height: 36px; border-radius: 4px 0 0 4px"></button>'
 f'<button type="button" onClick="{{{{ hall }}}}" title="Simulation H: hallway fire, no route" aria-label="Simulation H: hallway fire, no route" style="{side}; left: -7px; top: 236px; height: 62px; border-radius: 4px 0 0 4px"></button>'
 f'<button type="button" onClick="{{{{ end }}}}" title="Simulation N: end fire" aria-label="Simulation N: end fire" style="{side}; left: -7px; top: 314px; height: 62px; border-radius: 4px 0 0 4px"></button>'
 f'<button type="button" onClick="{{{{ close }}}}" title="Simulation X: close app" aria-label="Simulation X: close app" style="{side}; right: -7px; top: 250px; height: 96px; border-radius: 0 4px 4px 0"></button>'
 f'<button type="button" onClick="{{{{ guest }}}}" title="Simulation E: expire guest access" aria-label="Simulation E: expire guest access" style="{side}; right: -7px; top: 370px; height: 46px; border-radius: 0 4px 4px 0"></button>'
 f'<button type="button" onClick="{{{{ lost }}}}" title="Simulation D: connection lost" aria-label="Simulation D: connection lost" style="{side}; right: -7px; top: 430px; height: 46px; border-radius: 0 4px 4px 0"></button>'
 '<div style="position: absolute; inset: 0; border-radius: 62px; background: #121C17; box-shadow: 0 30px 70px rgba(16,32,24,0.28), inset 0 0 0 2px #2B3832"></div>'
 '<div style="position: absolute; left: 20px; top: 20px; width: 390px; height: 844px; border-radius: 44px; overflow: hidden; background: #FFFFFF">'
 '<dc-import name="MSEApp" lang="{{ lang }}" launch="{{ false }}" auto-splash="{{ true }}" first-time="{{ firstTime }}" screen="{{ screen }}" '
 'scenario="{{ scenario }}" room="{{ room }}" device="{{ device }}" cmd="{{ cmd }}" hint-size="390px,844px"></dc-import></div></div>'
 '<div style="width: 330px; display: flex; flex-direction: column; gap: 16px">'
 '<div style="display: flex; flex-direction: column; gap: 4px"><div style="font-size: 12px; font-weight: 700; color: #5B6A62; letter-spacing: 0.04em; text-transform: uppercase">{{ g.start }}</div>'
 '<div style="font-size: 18px; line-height: 1.35; font-weight: 800">{{ startLabel }}</div></div>'
 '<div style="background: #FFFFFF; border: 1px solid #E4EBE7; border-radius: 20px; padding: 18px; display: flex; flex-direction: column; gap: 12px; '
 'box-shadow: 0 1px 2px rgba(16,32,24,0.05), 0 6px 20px rgba(16,32,24,0.06)">'
 '<div style="font-size: 15px; font-weight: 800">{{ g.title }}</div><div style="font-size: 12.5px; line-height: 18px; color: #5B6A62; margin-top: -6px">{{ g.sub }}</div>'
 '<sc-for list="{{ rows }}" as="r" hint-placeholder-count="6"><div style="display: flex; align-items: center; gap: 12px">'
 '<span style="width: 34px; height: 34px; border-radius: 10px; border: 1.5px solid #E4EBE7; background: #F5F8F6; display: flex; align-items: center; justify-content: center; '
 'font-size: 15px; font-weight: 800; color: #0B5A1E; flex-shrink: 0; font-family: \'Plus Jakarta Sans\', sans-serif">{{ r.key }}</span>'
 '<div style="display: flex; flex-direction: column; gap: 1px; min-width: 0"><span style="font-size: 13.5px; font-weight: 700; line-height: 1.35">{{ r.what }}</span>'
 '<span style="font-size: 12px; color: #5B6A62">{{ r.where }}</span></div></div></sc-for>'
 '<div style="font-size: 12px; line-height: 17px; color: #5B6A62; padding-top: 10px; border-top: 1px solid #E4EBE7">{{ g.hint }}</div></div>'
 '<div style="background: #FFFFFF; border: 1px solid #E4EBE7; border-radius: 20px; padding: 14px 18px; display: flex; flex-direction: column; gap: 8px">'
 '<div style="font-size: 13.5px; font-weight: 800">{{ g.acctTitle }}</div>'
 '<sc-for list="{{ accts }}" as="a" hint-placeholder-count="4"><div style="display: flex; flex-direction: column; gap: 1px">'
 '<span style="font-size: 12px; font-weight: 700; color: #5B6A62">{{ a.who }}</span>'
 '<span dir="ltr" style="font-size: 12.5px; color: #102018; font-family: \'Plus Jakarta Sans\', sans-serif; text-align: start">{{ a.id }} · {{ a.pw }}</span></div></sc-for></div>'
 '<div style="font-size: 12px; line-height: 17px; color: #5B6A62">{{ g.restart }}</div></div></div>')
STAGE_PROPS = ('{"lang": {"editor": "enum", "options": ["en", "ar"], "default": "en"}, "start": {"editor": "enum", "options": ["first", "login", "returning", '
               '"emergency", "unknown", "noroute", "join", "guest"], "default": "first"}, "$preview": {"width": 900, "height": 980}}')
open(os.path.join(OUT, 'Main.dc.html'), 'w', encoding='utf-8').write(page('My Safe Exit — interactive prototype', 'en', STAGE_BODY, STAGE_PROPS, STAGE_LOGIC))

STAGES = [
 ('Main.dc.html', None, None, 'Flow 01 · Main demo (English) — start here'),
 ('flow-01-main-ar.dc.html', 'first', 'ar', 'Flow 01 AR · العرض الرئيسي بالعربية'),
 ('flow-02-returning.dc.html', 'returning', 'en', 'Flow 02 · Returning user (app closed, signed in)'),
 ('flow-03-emergency-first.dc.html', 'emergency', 'en', 'Flow 03 · Emergency-First (fire active, app closed)'),
 ('flow-03b-location-unknown.dc.html', 'unknown', 'en', 'Flow 03b · Emergency-First with unknown location'),
 ('flow-04-no-route.dc.html', 'noroute', 'en', 'Flow 04 · No Route Available'),
 ('flow-05-log-in.dc.html', 'login', 'en', 'Flow 05 · Log In (existing owner)'),
 ('flow-06-join-home.dc.html', 'join', 'en', 'Flow 06 · Join Existing Home (member)'),
 ('flow-07-join-as-guest.dc.html', 'guest', 'en', 'Flow 07 · Join as Guest → Guest Access Ended'),
]
SW, SH = 900, 980
for i, (path, start, lang, title) in enumerate(STAGES):
    if start:
        body = f'<div style="width: 900px; height: 980px"><dc-import name="Main" start="{start}" lang="{lang}" hint-size="900px,980px"></dc-import></div>'
        open(os.path.join(OUT, path), 'w', encoding='utf-8').write(page(title, lang, body, '{"$preview": {"width": 900, "height": 980}}'))
    col, row = i % 3, i // 3
    boards[path] = {'x': col * (SW + GAP), 'y': row * (SH + ROWGAP + TITLE), 'w': SW, 'h': SH, 'title': title, 'page': 'proto', 'is_interactive': True}
    order.insert(i, path)
notes['proto-t-1'] = {'x': 0, 'y': -TITLE, 'text': 'Interactive prototype — press Play on a flow', 'kind': 'title1', 'maxW': 3 * SW + 2 * GAP, 'page': 'proto'}
notes['proto-t-2'] = {'x': 0, 'y': (SH + ROWGAP + TITLE) - TITLE, 'text': 'Emergency scenarios', 'kind': 'title1', 'maxW': 3 * SW + 2 * GAP, 'page': 'proto'}
notes['proto-t-3'] = {'x': 0, 'y': 2 * (SH + ROWGAP + TITLE) - TITLE, 'text': 'Account, member and guest scenarios', 'kind': 'title1', 'maxW': 3 * SW + 2 * GAP, 'page': 'proto'}
notes['proto-sticky'] = {'x': 3 * (SW + GAP) + 40, 'y': 0, 'w': 360, 'color': 'green',
  'text': 'Simulation keys (academic demo only):\nF  start fire (Kitchen)\nH  hallway fire, No Route Available\nN  normal state: end fire, restore connection\nX  close app, phone screen\nE  expire guest access\nD  connection lost\n\nClick the phone once before using keys, or use the phone side buttons. All sensor readings, routes, calls, QR codes and Home IDs are simulated.',
  'page': 'proto'}

# components page
boards['MSEApp.dc.html'] = {'x': 0, 'y': 0, 'w': 390, 'h': 844, 'title': 'MSEApp — shared app component (all screens, Phase 2 copy)', 'page': 'system', 'is_interactive': True}
boards['FloorPlan.dc.html'] = {'x': 470, 'y': 0, 'w': 1090, 'h': 784, 'title': 'Floor Plan component (approved, unchanged)', 'page': 'system'}
order += ['MSEApp.dc.html', 'FloorPlan.dc.html']

canvas = {'v': 3, 'createdOnFiles': {'v': 1, 'at': datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')},
          'title': 'My Safe Exit — Final Graduation Prototype', 'launch': {'view': 'canvas', 'page': 'proto'},
          'pages': [{'id': 'proto', 'name': '00 · Interactive prototype'}, {'id': 'en', 'name': '01 · English screens (LTR)'},
                    {'id': 'ar', 'name': '02 · Arabic screens (RTL)'}, {'id': 'system', 'name': '03 · Components'}],
          'boards': boards, 'order': order, 'notes': notes, 'designSystems': []}
json.dump(canvas, open(os.path.join(OUT, 'canvas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(boards), 'boards;', sum(1 for b in boards.values() if b['page'] in ('en', 'ar')), 'screen artboards')
