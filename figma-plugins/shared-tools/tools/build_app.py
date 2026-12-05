#!/usr/bin/env python3
"""Build the Phase 2 copy of MSEApp from the untouched original source.
usage: build_app.py <original project dir> <out project dir> <logo-full blob url> <logo-symbol blob url>
Every patch asserts its anchor occurs exactly as expected, so a miss fails loudly.
"""
import sys, re, json, os

SRC, OUT, LOGO_FULL, LOGO_SYM = sys.argv[1:5]
s = open(os.path.join(SRC, 'MSEApp.dc.html'), encoding='utf-8').read()
cut = s.find('<script type="text/x-dc"')
T, J = s[:cut], s[cut:]


def rep(text, old, new, count=1, where=''):
    n = text.count(old)
    assert n == count, f'{where}: expected {count} of {old[:80]!r}, found {n}'
    return text.replace(old, new)


def button_span(text, handler, nth=0):
    """(start, end) of the nth <button ...onClick="{{ handler }}"...>...</button>."""
    key = 'onClick="{{ %s }}"' % handler
    pos = -1
    for _ in range(nth + 1):
        pos = text.find(key, pos + 1)
        assert pos >= 0, f'button {handler} #{nth} not found'
    a = text.rfind('<button', 0, pos)
    b = text.find('</button>', pos) + len('</button>')
    assert '<button' not in text[a + 7:pos]
    return a, b


def drop_button(text, handler, nth=0):
    a, b = button_span(text, handler, nth)
    return text[:a] + text[b:]

# ---------------------------------------------------------------- logos (new uploads, same files)
T = rep(T, '/_blob/fa47f0a3bff410443abf33b844e1d0b0', LOGO_FULL, 5, 'logo full')
T = rep(T, '/_blob/8dc8ee6790026aa8a79db1ab287d1a60', LOGO_SYM, 2, 'logo symbol')

# ---------------------------------------------------------------- root: element-level key handler (no global listener)
T = rep(T, '<div dir="{{ dir }}" lang="{{ lang }}" style="width: 390px;',
        '<div dir="{{ dir }}" lang="{{ lang }}" tabIndex="-1" onKeyDown="{{ onKey }}" style="outline: none; width: 390px;', 1, 'root')

# ---------------------------------------------------------------- D4: hide links to excluded screens
T = drop_button(T, 'nav.reset')                       # Log In: Forgot password?
# Settings: profile card becomes a static card (no Edit Profile screen)
a, b = button_span(T, 'nav.profile', 0)
card = T[a:b]
card = card.replace('<button type="button" class="mse-press" onClick="{{ nav.profile }}" style="', '<div style="box-sizing: border-box; ', 1)
card = card[:-len('</button>')] + '</div>'
T = T[:a] + card + T[b:]
for h in ['nav.profile', 'nav.prefs', 'nav.accountPw', 'nav.homeMgmt', 'nav.homePw', 'nav.about']:
    T = drop_button(T, h)
# Settings: "Visit Another Home" section (duplicate of Join as Guest)
i = T.find('<sc-if value="{{ u.canVisit }}"')
assert i > 0
j = T.find('</sc-if>', i) + len('</sc-if>')
assert 'nav.visit' in T[i:j]
T = T[:i] + T[j:]
# The Language row is now the only row of its group: drop its divider line
a, b = button_span(T, 'openLang', 3)   # 0 welcome, 1 signup, 2 login, 3 settings row
row = T[a:b]
assert 'border-bottom: 1px solid #E4EBE7' in row and '{{ L.k244 }}' in row
T = T[:a] + row.replace('border-bottom: 1px solid #E4EBE7', 'border-bottom: none', 1) + T[b:]
# Owner group: Manage Guest Access is now its only row
a, b = button_span(T, 'nav.guests', 0)
row = T[a:b]
T = T[:a] + row.replace('border-bottom: 1px solid #E4EBE7', 'border-bottom: none', 1) + T[b:]

# ---------------------------------------------------------------- D1: Fire Alert kept, shown as an overlay over the current screen
old_fa = '<sc-if value="{{ S.fireAlert }}" hint-placeholder-val="{{ false }}"><section style="flex: 1; min-height: 0; display: flex; flex-direction: column; background: #FFFFFF; animation: mseIn 260ms ease both">'
new_fa = '<sc-if value="{{ faOn }}" hint-placeholder-val="{{ false }}"><section role="alertdialog" aria-modal="true" aria-label="{{ L.k146 }}" style="position: absolute; inset: 0; z-index: 30; display: flex; flex-direction: column; background: #FFFFFF; animation: mseSheet 300ms cubic-bezier(.2,.8,.2,1) both; box-shadow: 0 -12px 40px rgba(8,24,16,0.22)">'
fa_start = T.find(old_fa)
assert fa_start > 0
fa_end = T.find('<sc-if value="{{ S.', fa_start + 10)
block = T[fa_start:fa_end]
T = T[:fa_start] + T[fa_end:]                      # take it out of the screen list ...
block = block.replace(old_fa, new_fa, 1)
# D2: no Back button in the emergency header; Home closes the alert onto the Fire Risk dashboard
a, b = button_span(block, 'back', 0)
block = block[:a] + block[b:]
block = rep(block, 'onClick="{{ nav.dashRoot }}" aria-label="{{ L.k148 }}"', 'onClick="{{ faHome }}" aria-label="{{ L.k148 }}"', 1, 'fa home')
# ... and re-insert it after the last screen, below dialogs (z 40), toast (50) and the system notification (60)
anchor = '<sc-if value="{{ showNav }}"'
assert T.count(anchor) == 1
T = T.replace(anchor, block + anchor)

# ---------------------------------------------------------------- D2: Route header in fire mode has no Back button
r0 = T.find('{{ S.route }}')
hdr_end = T.find('</header>', r0)
sub = T[r0:hdr_end]
a, b = button_span(sub, 'back', 0)
T = T[:r0] + sub[:a] + sub[b:] + T[hdr_end:]

# ---------------------------------------------------------------- D7: Home ID assigned automatically (read-only display)
inp_a = T.find('<input id="in-ch_id"')
inp_b = T.find('>', inp_a) + 1
T = T[:inp_a] + ('<div id="in-ch_id" aria-readonly="true" style="width: 100%; box-sizing: border-box; height: 54px; '
                 'border-radius: 16px; border: 1.5px solid #E4EBE7; background: #F5F8F6; padding-inline-start: 46px; padding-inline-end: 16px; '
                 'display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 15.5px; font-weight: 700; color: #102018">'
                 '<span dir="ltr">{{ f.ch_id }}</span><span style="display: inline-flex; align-items: center; height: 24px; padding: 0 9px; border-radius: 999px; '
                 'background: #ECF7EF; color: #0B5A1E; font-size: 11.5px; font-weight: 700">{{ L.k348 }}</span></div>') + T[inp_b:]

# ---------------------------------------------------------------- Final fixes (round 3)
# 1. Set Up Your Home: "Log In" below the three options (ends this session, opens the existing Log In screen)
s0 = T.find('{{ S.setup }}'); s1 = T.find('<sc-if value="{{ S.', s0 + 5)
tail = '</svg></button></div></section></sc-if>'
k = T.rfind(tail, s0, s1)
assert k > s0 and 'nav.joinGuest' in T[s0:k]
setup_login = ('<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 2px; padding-top: 2px; font-size: 14.5px; color: #5B6A62">'
               '{{ L.k349 }}<button type="button" class="mse-press" onClick="{{ switchLogin }}" style="border: none; background: none; padding: 0 4px; min-height: 44px; '
               'font-size: 14.5px; font-weight: 800; color: #0B5A1E">{{ L.k350 }}</button></div>')
T = T[:k] + '</svg></button>' + setup_login + T[k + len('</svg></button>'):]

# 3. Log Out asks for confirmation (Settings row and Guest Visit Expired screen)
T = rep(T, 'onClick="{{ doLogout }}"', 'onClick="{{ openLogout }}"', 2, 'logout buttons')
r0 = T.find('<sc-if value="{{ dlg.rm }}"'); r1 = T.find('<sc-if value="{{ dlg.revoke }}"', r0)
rm_block = T[r0:r1]
lo = rep(rm_block, '{{ dlg.rm }}', '{{ dlg.logout }}', 1, 'lo1')
lo = rep(lo, '{{ L.k317 }}', '{{ L.k351 }}', 1, 'lo2')
lo = rep(lo, '<b style="color: #102018">{{ dlgName }}</b> {{ L.k318 }}', '{{ L.k352 }}', 1, 'lo3')
lo = rep(lo, '{{ L.k319 }}', '{{ L.k353 }}', 1, 'lo4')
lo = rep(lo, 'onClick="{{ confirmRemove }}"', 'onClick="{{ confirmLogout }}"', 1, 'lo5')
lo = rep(lo, '{{ L.k320 }}', '{{ L.k354 }}', 1, 'lo6')
T = T[:r1] + lo + T[r1:]

# 4. Sensor Status: two classification cards only (Normal, Fire Risk), evenly sized
T = rep(T, 'grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px"><sc-for list="{{ sumTiles }}" as="z" hint-placeholder-count="4"><div style="padding: 10px 4px;',
        'grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px"><sc-for list="{{ sumTiles }}" as="z" hint-placeholder-count="2"><div style="padding: 12px 8px;', 1, 'tiles grid')
T = rep(T, 'font-size: 19px; line-height: 1.3; font-weight: 800; color: {{ z.fg }}">{{ z.n }}', 'font-size: 22px; line-height: 1.3; font-weight: 800; color: {{ z.fg }}">{{ z.n }}', 1, 'tile n')
T = rep(T, 'font-size: 10.5px; line-height: 1.3; font-weight: 700; color: {{ z.fg }}; text-align: center">{{ z.label }}',
        'font-size: 12.5px; line-height: 1.3; font-weight: 700; color: {{ z.fg }}; text-align: center">{{ z.label }}', 1, 'tile label')

# 5. Connection lost: one clear message in the existing screens (no new screen)
conn_banner = ('<sc-if value="{{ st.offline }}" hint-placeholder-val="{{ false }}"><div role="status" style="display: flex; align-items: flex-start; gap: 10px; '
               'padding: 12px 14px; border-radius: 16px; background: #F1F3F5; border: 1px solid #D0D5DD; color: #344054">'
               '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475467" stroke-width="1.9" stroke-linecap="round" '
               'stroke-linejoin="round" style="flex-shrink: 0; margin-top: 1px;"><path d="M2 9a15 15 0 0 1 5-3.3 M22 9a15 15 0 0 0-9-3.9 M5 12.5a10 10 0 0 1 3.5-2.1 '
               'M19 12.5a10 10 0 0 0-2.4-1.6 M8.5 16a5 5 0 0 1 5.5-1 M12 19.5h.01 M3 3l18 18"></path></svg>'
               '<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 13.5px; line-height: 19px; font-weight: 800">{{ st.offMsg }}</span>'
               '<span style="font-size: 12.5px; line-height: 17px; color: #475467">{{ st.offAt }}</span></div></div></sc-if>')
grid = '<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px"><sc-for list="{{ sumTiles }}"'
T = rep(T, grid, conn_banner + grid, 1, 'sensors banner')
# emergency card on Fire Alert and Route: the exact message, then the time of the last update
T = rep(T, '{{ st.offTitle }} · {{ st.offSub }}', '{{ st.offMsg }}', 2, 'off msg')
# route cards: the shown route rests on the last available readings
T = rep(T, '<span>{{ st.offSub }}</span>', '<span>{{ st.offRoute }}</span>', 2, 'off route')

# 10. no layout shift between screens with and without scrolling (scrollbars are hidden, as on a phone)
T = rep(T, 'tabIndex="-1" onKeyDown="{{ onKey }}"', 'class="mse-root" tabIndex="-1" onKeyDown="{{ onKey }}"', 1, 'root class')

# ---------------------------------------------------------------- D6: simulated phone home screen (not an app screen)
device = (
 '<sc-if value="{{ S.device }}" hint-placeholder-val="{{ false }}"><section aria-label="{{ L.k346 }}" style="flex: 1; min-height: 0; display: flex; '
 'flex-direction: column; align-items: center; background: linear-gradient(160deg, #13994D 0%, #0B5A1E 55%, #08391A 100%); color: #FFFFFF; '
 'padding: 96px 24px 28px; box-sizing: border-box; animation: mseFade 260ms ease both">'
 '<div dir="ltr" style="font-size: 72px; line-height: 1; font-weight: 300; letter-spacing: -0.03em; font-family: \'Plus Jakarta Sans\', sans-serif">{{ devTime }}</div>'
 '<div style="font-size: 16px; font-weight: 600; margin-top: 10px; opacity: 0.9">{{ devDate }}</div>'
 '<div style="flex: 1"></div>'
 '<button type="button" class="mse-press" onClick="{{ openApp }}" aria-label="{{ L.k345 }}" style="display: flex; flex-direction: column; '
 'align-items: center; gap: 8px; border: none; background: none; padding: 6px; color: #FFFFFF">'
 '<span style="width: 74px; height: 74px; border-radius: 20px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; '
 'box-shadow: 0 10px 24px rgba(0,0,0,0.25)"><img src="' + LOGO_SYM + '" alt="" aria-hidden="true" style="width: 56px; height: 56px; display: block; object-fit: contain; "></span>'
 '<span style="font-size: 13px; font-weight: 700">{{ L.k345 }}</span></button>'
 '<div style="flex: 1"></div>'
 '<div style="font-size: 11.5px; font-weight: 600; padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,0.14); color: rgba(255,255,255,0.92)">{{ L.k346 }}</div>'
 '</section></sc-if>')
sp = T.find('{{ S.splash }}')
sp_end = T.find('<sc-if value="{{ S.', sp + 10)
T = T[:sp_end] + device + T[sp_end:]

# system notification: shown on the phone screen during a fire as well
T = rep(T, '<sc-if value="{{ sysNotif }}" hint-placeholder-val="{{ false }}">', '<sc-if value="{{ notifOn }}" hint-placeholder-val="{{ false }}">', 1, 'sysnotif')

# Members: each remove button gets a readable label (was empty)
T = rep(T, 'aria-label="{{ L.k201 }} {{ m.name }}"', 'aria-label="{{ m.label }}"', 1, 'rm label')

# ================================================================ logic
J = rep(J, '"cmd": {"editor": null}', '"cmd": {"editor": null}, "device": {"editor": "boolean", "default": false}, "fa": {"editor": "boolean", "default": false}, '
        '"recovered": {"editor": "boolean", "default": false}', 1, 'props')
# dictionary: new strings + Home ID hint
add_en = {'k345': 'My Safe Exit', 'k346': 'Simulated phone screen · academic demo', 'k348': 'Auto',
          'k349': 'Have another account?', 'k350': 'Log In',
          'k351': 'Log Out?', 'k352': 'Are you sure you want to log out?', 'k353': 'Cancel', 'k354': 'Log Out', 'k355': 'Continue to My Home'}
add_ar = {'k345': 'مخرجي الآمن', 'k346': 'شاشة هاتف محاكاة · عرض أكاديمي', 'k348': 'تلقائي',
          'k349': 'لديك حساب آخر؟', 'k350': 'تسجيل الدخول',
          'k351': 'تسجيل الخروج؟', 'k352': 'هل أنت متأكد من رغبتك في تسجيل الخروج؟', 'k353': 'إلغاء', 'k354': 'تسجيل الخروج', 'k355': 'المتابعة إلى منزلي'}
# 8. Civil Defense: the dialog reads as a confirmation; the call stays simulated
J = rep(J, '"k313": "Civil Defense Call"', '"k313": "Call Civil Defense?"', 1, 'k313 en')
J = rep(J, '"k313": "الاتصال بالدفاع المدني"', '"k313": "الاتصال بالدفاع المدني؟"', 1, 'k313 ar')
J = rep(J, '"k314": "Simulated call — no actual call will be made"', '"k314": "Simulated call for the academic demo — no real call will be made"', 1, 'k314 en')
J = rep(J, '"k314": "اتصال تجريبي — لن يتم إجراء اتصال حقيقي"', '"k314": "اتصال تجريبي للعرض الأكاديمي — لن يتم إجراء اتصال حقيقي"', 1, 'k314 ar')
J = rep(J, '"k316": "Close"', '"k316": "Cancel"', 1, 'k316 en')
J = rep(J, '"k316": "إغلاق"', '"k316": "إلغاء"', 1, 'k316 ar')
J = rep(J, "confirmCall: () => { this.setState({ dlg: null }); this.flash(['Simulated call 998', 'اتصال تجريبي 998']); }",
        "confirmCall: () => { this.setState({ dlg: null }); this.flash(['Simulated call to 998 · no real call was made', 'اتصال تجريبي بالرقم 998 · لم يتم إجراء اتصال حقيقي']); }", 1, 'call toast')

# 4. Binary classification (Normal / Fire Risk): Warning is no longer a state anywhere
J = rep(J, '"options": ["normal", "warning", "fire", "fireHall"]', '"options": ["normal", "fire", "fireHall"]', 1, 'scenario prop')
J = rep(J, "  if (['warning', 'fire', 'fireHall'].indexOf(p.scenario) >= 0) sc.scenario = p.scenario;", "  if (['fire', 'fireHall'].indexOf(p.scenario) >= 0) sc.scenario = p.scenario;", 1, 'base scen')
J = rep(J, "  if (sc.scenario === 'warning') s.notifs.unshift(N(MAIN, 'warning', now - 4 * MIN, ['Warning · Kitchen', 'تنبيه · المطبخ'], ['Gas 480 ppm · Heat 41 °C', 'غاز 480 ppm · حرارة 41°م']));\n", "", 1, 'base warn notif')
J = rep(J, "N(MAIN, 'clear', now - 26 * HR, ['Warning ended · Kitchen', 'انتهى التنبيه · المطبخ'],", "N(MAIN, 'clear', now - 26 * HR, ['Fire Alert Ended · Kitchen', 'انتهى تنبيه الحريق · المطبخ'],", 1, 'seed notif')
J = rep(J, "    const ov = { warning: { gd1: [480, 'warning'], hd1: [41, 'warning'] }, fire: { hd1: [68, 'high'], gd1: [1850, 'high'], sd5: [34, 'warning'] },\n      fireHall: { sd3: [61, 'high'], sd1: [22, 'warning'], sd2: [18, 'warning'] } }[sc.scenario] || {};",
        "    const ov = { fire: { hd1: [68, 'high'], gd1: [1850, 'high'], sd5: [12, 'normal'] },\n      fireHall: { sd3: [61, 'high'], sd1: [9, 'normal'], sd2: [8, 'normal'] } }[sc.scenario] || {};", 1, 'ov')
J = rep(J, "offline: ['#F1F3F5', '#475467', '#98A2B3', ['Disconnected', 'غير متصل'], 'offline'] };", "offline: ['#F1F3F5', '#475467', '#98A2B3', ['Status Unknown', 'الحالة غير معروفة'], 'offline'] };", 1, 'STC offline')
J = rep(J, "[['normal', ['Normal', 'طبيعي']], ['warning', ['Warning', 'تنبيه']], ['high', ['Fire Risk', 'خطر حريق']], ['offline', ['Disconnected', 'غير متصل']]]",
        "[['normal', ['Normal', 'طبيعي']], ['high', ['Fire Risk', 'خطر حريق']]]", 1, 'sumTiles')
J = rep(J, "    const kind = fire ? 'fire' : sc.offline ? 'lost' : sc.scenario === 'warning' ? 'warning' : 'normal';", "    const kind = fire ? 'fire' : sc.offline ? 'lost' : 'normal';", 1, 'kind')
J = rep(J, "    const caution = sc.scenario === 'fire' ? 'lounge' : sc.scenario === 'warning' ? 'kitchen' : 'none';", "    const caution = sc.scenario === 'fire' ? 'lounge' : 'none';", 1, 'caution')
J = rep(J, "      if (t === 'warning') {", "      if (t === 'warning-removed') {", 1, 'warn cmd')

# 5. Connection lost = no current readings at all (a technical state, not a class)
J = rep(J, "    const smokeMax = smokeL.filter((x) => x.st !== 'offline').reduce(", "    const smokeMax = (sc.offline ? smokeL : smokeL.filter((x) => x.st !== 'offline')).reduce(", 1, 'smoke last')
J = rep(J, "      const off = sc.offline && b[0] === 'sd4';", "      const off = !!sc.offline;   // connection lost: every value shown is the last recorded one", 1, 'off all')
J = rep(J, "    const offl = sc.offline ? 'sd4' : 'none';", "    const offl = 'none';", 1, 'offl')
J = rep(J, "    const connLine = [offIds + ' Disconnected · ' + nConn + ' of 7 Sensors Connected', iso(offIds) + ' غير متصل · ' + nConn + ' من 7 حساسات متصلة'];",
        "    const connLine = ['Last update ' + this.clock(sc.offlineAt), 'آخر تحديث ' + this.clock(sc.offlineAt)];", 1, 'connLine')
J = rep(J, "      lost: [['Connection Lost', 'انقطاع الاتصال'], [offRoom + ' status is unknown', 'حالة ' + offRoom + ' غير معروفة'], connLine],",
        "      lost: [['Connection Lost', 'فُقد الاتصال'], ['Updated readings are unavailable.', 'القراءات المحدثة غير متوفرة.'], connLine],", 1, 'stt lost')
J = rep(J, "lost: ['#F1F3F5', '#475467', ['Connection Lost', 'انقطاع الاتصال'], 'offline']", "lost: ['#F1F3F5', '#475467', ['Connection Lost', 'فُقد الاتصال'], 'offline']", 1, 'chip lost')
J = rep(J, "      offTitle: tr(['Connection Lost', 'انقطاع الاتصال']), offSub: offRoom ? tr([offRoom + ' status is unknown', 'حالة ' + offRoom + ' غير معروفة']) : '', offLine: tr(connLine),",
        "      offTitle: tr(['Connection Lost', 'فُقد الاتصال']), offSub: tr(['Updated readings are unavailable.', 'القراءات المحدثة غير متوفرة.']), offLine: tr(connLine),\n"
        "      offMsg: tr(['Connection Lost — Updated readings are unavailable.', 'فُقد الاتصال — القراءات المحدثة غير متوفرة.']), offAt: tr(connLine),\n"
        "      offRoute: tr(['Route based on the last available readings (' + this.clock(sc.offlineAt) + ') · may be out of date', 'المسار مبني على آخر قراءات متاحة (' + this.clock(sc.offlineAt) + ') · قد لا يكون محدثًا']),", 1, 'off texts')
J = rep(J, "  if (p.offline) { sc.offline = true; sc.offlineAt = now - 7 * MIN; s.notifs.unshift(N(MAIN, 'conn', sc.offlineAt, ['Connection Lost · SD-04', 'انقطاع الاتصال · SD-04'], ['Guest Reception Room status unknown', 'حالة مجلس الضيوف غير معروفة'])); }",
        "  if (p.offline) { sc.offline = true; sc.offlineAt = now - 7 * MIN; s.notifs.unshift(N(MAIN, 'conn', sc.offlineAt, ['Connection Lost', 'فُقد الاتصال'], ['Updated readings are unavailable', 'القراءات المحدثة غير متوفرة'])); }", 1, 'base offline')
J = rep(J, '"k344": "Tap to open the recommended route"}', '"k344": "Tap to open the recommended route", ' + json.dumps(add_en, ensure_ascii=False)[1:], 1, 'dict en')
J = rep(J, '"k344": "اضغط لفتح المسار الموصى به"}', '"k344": "اضغط لفتح المسار الموصى به", ' + json.dumps(add_ar, ensure_ascii=False)[1:], 1, 'dict ar')
J = rep(J, '"k69": "4–16 letters, numbers or “-”. Members use it to join."', '"k69": "Assigned automatically (demo). Members use it to join."', 1, 'k69 en')
J = rep(J, '"k69": "4–16 حرفًا أو رقمًا أو «-». يستخدمه الأعضاء للانضمام."', '"k69": "يُنشأ تلقائيًا (تجريبي)، ويستخدمه الأعضاء للانضمام."', 1, 'k69 ar')

J = rep(J, "const ALL_SCREENS = ['splash',", "const ALL_SCREENS = ['device', 'splash',", 1, 'screens')
J = rep(J, "const MAIN = 'ALBOGAMI-01', HOST = 'ALSAFA-22';",
        "const MAIN = 'ALBOGAMI-01', HOST = 'ALSAFA-22';\n"
        "// Home ID is assigned by the prototype itself (simulation, no backend): next free MSE-#### number.\n"
        "function nextHomeId(s) { let k = 2614; while (s.homes['MSE-' + k] || s.reserved.indexOf('MSE-' + k) >= 0) k += 1; return 'MSE-' + k; }", 1, 'consts')

# baseState: new start states
J = rep(J, "    dur: '24h', custom: { n: 3, unit: 'days' }, unitPick: 'days', smokeOpen: true, scanResult: 'valid', sysNotif: false, viewSel: null, pending: null,\n  };",
        "    dur: '24h', custom: { n: 3, unit: 'days' }, unitPick: 'days', smokeOpen: true, scanResult: 'valid', sysNotif: false, viewSel: null, pending: null,\n"
        "    fa: false, rbHold: false,\n  };", 1, 'base fields')
J = rep(J, "  if (p.dlg === 'qr') { s.dlg = 'qr'; s.dlgData = 'inv1'; }\n  return s;",
        "  if (p.dlg === 'qr') { s.dlg = 'qr'; s.dlgData = 'inv1'; }\n"
        "  if (p.dlg === 'revoke') { s.dlg = 'revoke'; s.dlgData = 'inv1'; }\n"
        "  if (s.screen === 'createHome') s.f.ch_id = nextHomeId(s);\n"
        "  if (s.screen === 'homeReady') {   // the home just created in the main flow\n"
        "    const id = nextHomeId(s); s.accounts['demo.user@example.com'] = { name: 'Demo User', nameAr: 'مستخدم تجريبي', pw: 'Demo@2026', homeId: id, role: 'owner', visit: null };\n"
        "    s.homes[id] = { id, name: 'Demo Residence', nameAr: 'منزل تجريبي', pw: 'Home@2026', owner: 'demo.user@example.com', members: ['demo.user@example.com'], invites: [], sc: freshSc() };\n"
        "    s.email = 'demo.user@example.com'; s.loggedIn = true; }\n"
        "  if (p.device) { s.screen = 'device'; s.stack = []; s.loggedIn = !p.firstTime; }\n"
        "  if (p.fa && (sc.scenario === 'fire' || sc.scenario === 'fireHall')) s.fa = true;\n"
        "  if (p.recovered) { sc.recovered = true; sc.recoveredAt = now; s.rbHold = true; s.notifs.unshift(N(MAIN, 'clear', now, ['Fire Alert Ended', 'انتهى تنبيه الحريق'], ['Home status: Normal', 'حالة المنزل: طبيعي'])); }\n"
        "  return s;", 1, 'base end')

J = rep(J, "  componentWillUnmount() { clearTimeout(this._t); clearTimeout(this._sp);",
        "  componentWillUnmount() { clearTimeout(this._fa); clearTimeout(this._t); clearTimeout(this._sp);", 1, 'unmount')

# view(): the phone screen is outside the app's access rules
J = rep(J, "    let scr = s.screen;\n    if (AUTH.indexOf(scr) < 0",
        "    let scr = s.screen;\n    if (scr === 'device') return Object.assign({ scr }, c);\n    if (AUTH.indexOf(scr) < 0", 1, 'view')
# go(): leaving a screen closes the Fire Alert overlay; Create Home gets its Home ID
J = rep(J, "      n.screen = scr; n.dlg = null;\n      const cc = this.ctx(n);",
        "      n.screen = scr; n.dlg = null; n.fa = false;\n      const cc = this.ctx(n);\n"
        "      if (scr === 'createHome') { n.f.ch_id = nextHomeId(n); n.err.ch_id = null; }", 1, 'go')
J = rep(J, "      n.screen = prev || (n.loggedIn ? (c.home ? 'dashboard' : 'setup') : 'welcome'); n.dlg = null;",
        "      n.screen = prev || (n.loggedIn ? (c.home ? 'dashboard' : 'setup') : 'welcome'); n.dlg = null; n.fa = false;", 1, 'back')

# simulation commands (keys F N H X E and the phone's side buttons)
J = rep(J, "  // ---------- evaluator commands (Demo Control Panel) — they act on the active home\n  apply(c) {",
"""  // ---------- presentation simulation (academic demo only): keys F N H X E D, or the phone's side buttons
  onKey(ev) {
    const t = ev && ev.target; const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const code = ev.code || (ev.nativeEvent && ev.nativeEvent.code) || '';
    let k = /^Key[A-Z]$/.test(code) ? code.slice(3).toLowerCase() : (ev.key || '').toLowerCase();   // physical key, so an Arabic keyboard layout works too
    const AR = { 'ب': 'f', 'ا': 'h', 'ى': 'n', 'ء': 'x', 'ث': 'e', 'ي': 'd' }; if (AR[k]) k = AR[k];
    const map = { f: 'simFire', n: 'simEnd', h: 'simHall', x: 'simClose', e: 'simGuest', d: 'simLost' };
    if (map[k]) { if (ev.preventDefault) ev.preventDefault(); this.apply({ type: map[k] }); }
  }
  simulate(t) {
    const now = Date.now(); const s0 = this.state; const c0 = this.ctx(s0);
    if (t === 'simGuest') {
      if (c0.visiting) { this.apply({ type: 'visitExpire' }); return; }
      if (c0.role === 'owner' && c0.home && c0.home.invites.some((i) => i.status === 'active' && i.expires > now)) { this.apply({ type: 'expireGuests' }); this.flash(['Guest invitations expired (simulation)', 'انتهت صلاحية دعوات الضيوف (محاكاة)']); return; }
      this.flash(['No active guest access to expire', 'لا يوجد وصول ضيف نشط لإنهائه']); return;
    }
    this.up((n) => {
      const cc = this.ctx(n);
      const hh = n.homes[(cc.home && cc.home.id) || (cc.primary && cc.primary.id) || MAIN]; const sc = hh.sc;
      const inApp = n.screen !== 'device' && n.loggedIn && !!cc.home && AUTH.indexOf(n.screen) < 0 && SETUP.indexOf(n.screen) < 0;
      const startFire = (kind) => { if (sc.scenario !== kind) { sc.scenario = kind; sc.fireAt = now; n.notifs.unshift(fireNotif(hh.id, kind, now)); } sc.recovered = false; };
      const reconnect = () => { if (sc.offline) { sc.offline = false; n.notifs.unshift(N(hh.id, 'connOk', now, ['Connection restored', 'عاد الاتصال'], ['Readings are current again', 'القراءات محدثة مجددًا'])); } };
      if (t === 'simFire') { reconnect(); startFire('fire'); n.sysNotif = false; }
      if (t === 'simHall') { reconnect(); startFire('fireHall'); n.sysNotif = false; n.fa = false; if (inApp) { n.screen = 'route'; n.stack = []; n.dlg = null; } }
      if (t === 'simLost') { if (!sc.offline) { sc.offline = true; sc.offlineAt = now; n.notifs.unshift(N(hh.id, 'conn', now, ['Connection Lost', 'فُقد الاتصال'], ['Updated readings are unavailable', 'القراءات المحدثة غير متوفرة'])); } }
      if (t === 'simEnd') {
        reconnect();
        if (sc.scenario === 'fire' || sc.scenario === 'fireHall') {
          sc.scenario = 'normal'; sc.recovered = true; sc.recoveredAt = now;
          n.notifs.unshift(N(hh.id, 'clear', now, ['Fire Alert Ended', 'انتهى تنبيه الحريق'], ['Home status: Normal', 'حالة المنزل: طبيعي']));
          n.notifs.forEach((x) => { if (x.type === 'fire' && x.home === hh.id && x.readBy.indexOf(n.email) < 0) x.readBy.push(n.email); });
        }
        n.fa = false; n.sysNotif = false;
        if (inApp) { n.screen = 'dashboard'; n.stack = []; n.dlg = null; }
      }
      if (t === 'simClose') { n.screen = 'device'; n.stack = []; n.dlg = null; n.fa = false; n.sysNotif = false; }
    });
    if (t === 'simFire') {   // the home turns red first, then the Fire Alert rises over the current screen
      clearTimeout(this._fa);
      this._fa = setTimeout(() => this.up((n) => { const cc = this.ctx(n); const ok = n.loggedIn && cc.home && this.fireOnHome(cc.home)
        && ['device', 'route'].indexOf(n.screen) < 0 && AUTH.indexOf(n.screen) < 0 && SETUP.indexOf(n.screen) < 0; if (ok) n.fa = true; }), 900);
    }
    const h0 = c0.home || c0.primary; const sc0 = h0 ? h0.sc : null;
    const wasFire = !!sc0 && (sc0.scenario === 'fire' || sc0.scenario === 'fireHall'); const wasOff = !!sc0 && !!sc0.offline;
    if (t === 'simEnd' && wasFire) this.flash(['Fire simulation ended', 'انتهت محاكاة الحريق']);
    else if (t === 'simEnd' && wasOff) this.flash(['Connection restored (simulation)', 'عاد الاتصال (محاكاة)']);
    if (t === 'simLost' && !wasOff) this.flash(['Connection lost (simulation)', 'فُقد الاتصال (محاكاة)']);
  }

  // ---------- evaluator commands — they act on the active home
  apply(c) {
    if (['simFire', 'simEnd', 'simHall', 'simClose', 'simGuest', 'simLost'].indexOf(c.type) >= 0) { this.simulate(c.type); return; }""", 1, 'simulate')

# renderVals additions
J = rep(J, "        canRemove: role === 'owner' && !isO, remove:", "        label: tr(['Remove ', 'إزالة ']) + nm, canRemove: role === 'owner' && !isO, remove:", 1, 'rm label js')
J = rep(J, "      recovered: scr === 'dashboard' && this.recoveryLeft(s) > 0,",
        "      recovered: scr === 'dashboard' && (this.recoveryLeft(s) > 0 || (!!s.rbHold && sc.recovered && !fire)),", 1, 'recovered')
J = rep(J, "dismissRecovered: () => this.up((n) => { const c2 = this.ctx(n); if (c2.home) n.homes[c2.home.id].sc.recovered = false; }),",
        "dismissRecovered: () => this.up((n) => { const c2 = this.ctx(n); n.rbHold = false; if (c2.home) n.homes[c2.home.id].sc.recovered = false; }),", 1, 'dismiss')
J = rep(J, "      emBar: fire && ['dashboard', 'route', 'fireAlert'].indexOf(scr) < 0",
        "      emBar: fire && ['device', 'dashboard', 'route', 'fireAlert'].indexOf(scr) < 0", 1, 'embar')
J = rep(J, "      sensorsSub: tr(['Updated ', 'تحديث ']) + this.clock(now)",
        "      sensorsSub: tr(['Simulated readings · ', 'قراءات تجريبية · ']) + (sc.offline ? tr(['Last update ', 'آخر تحديث ']) + this.clock(sc.offlineAt) : tr(['Updated ', 'تحديث ']) + this.clock(now))", 1, 'sensors')
J = rep(J, "      dlg: { lang: s.dlg === 'lang',", "      dlg: { logout: s.dlg === 'logout', lang: s.dlg === 'lang',", 1, 'dlg logout')
J = rep(J, "  if (p.dlg === 'call') s.dlg = 'call';", "  if (p.dlg === 'call') s.dlg = 'call';\n  if (p.dlg === 'logout') s.dlg = 'logout';", 1, 'base logout')
J = rep(J, "      sysNotif: !!s.sysNotif, openSysNotif:",
        "      onKey: (ev) => this.onKey(ev),\n"
        "      switchLogin: () => this.up((n) => { n.loggedIn = false; n.screen = 'login'; n.stack = []; n.dlg = null; n.fa = false; n.f = {}; n.err = {}; n.loginErr = false; }),\n"
        "      openLogout: () => this.setState({ dlg: 'logout' }), confirmLogout: () => this.doLogout(),\n"
        "      faOn: !!s.fa && fire && scr !== 'device' && !!home && !!s.loggedIn,\n"
        "      faHome: () => this.up((n) => { n.fa = false; n.screen = 'dashboard'; n.stack = []; n.dlg = null; }),\n"
        "      notifOn: !!s.sysNotif || (scr === 'device' && fire && !!s.loggedIn && !!home),\n"
        "      devTime: this.clock(now), devDate: (() => { try { return new Date(now).toLocaleDateString(ar ? 'ar-SA-u-nu-latn-ca-gregory' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return ''; } })(),\n"
        "      openApp: () => this.up((n) => { n.sysNotif = false; n.dlg = null; n.fa = false; n.screen = this.launchTarget(n); n.stack = []; }),\n"
        "      sysNotif: !!s.sysNotif, openSysNotif:", 1, 'render extras')

# Fire Alert: drop the sensor readings list (they stay on Sensor Status) and move Open Evacuation Route
# up to sit right under the Civil Defense call button, before the suggested-route card.
fa0 = T.index('value="{{ faOn }}"')
SENS = '<div style="background: #FFFFFF; border: 1px solid #E4EBE7; border-radius: 22px; padding: 2px 14px; box-sizing: border-box; box-shadow: 0 1px 2px rgba(16,32,24,0.05), 0 6px 20px rgba(16,32,24,0.06); "><sc-for list="{{ alertSensors }}"'
a = T.index(SENS, fa0); assert T.count(SENS) == 1
b = T.index('<button type="button" class="mse-press" onClick="{{ nav.route }}"', a); assert b - a < 1500
c = T.index('</button>', b) + len('</button>')
route_btn = T[b:c]; assert '{{ L.k170 }}' in route_btn
assert T[c:c + 16] == '</div></section>'
T = T[:a] + T[c:]
CALL_END = '<span style="font-size: 16.5px; font-weight: 800">{{ L.k154 }}</span></button>'
k = T.index(CALL_END, fa0) + len(CALL_END); assert k < a
route_btn = route_btn.replace('min-height: 52px;', 'min-height: 52px; flex-shrink: 0;', 1)
T = T[:k] + route_btn + T[k:]
J = rep(J, "      alertSensors: sens.filter((x) => x.st === 'high' || x.st === 'warning'),\n", "", 1, 'alertSensors')

# ================================================================ Phase 4 (final fixes before Figma)
# Fire Alert = short interrupt: status, 998, Open Evacuation Route. Route card, plan, legend and location stay in Emergency Mode only.
k2 = k + len(route_btn)
fa_end = T.index('</div></section>', k2)
seg = T[k2:fa_end]; assert 'name="FloorPlan"' in seg and 'hasRoom' in seg and '{{ S.' not in seg and seg.endswith('</sc-if>'), 'fa cut'
T = T[:k2] + T[fa_end:]
fs = T.index('<div style="flex: 1; min-height: 0; overflow-y: auto; padding: 4px 20px 18px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px">', fa0)
assert fs < k2
T = T[:fs] + T[fs:].replace('flex-direction: column; gap: 12px">', 'flex-direction: column; justify-content: center; gap: 12px; padding-bottom: 72px">', 1)
# Dashboard during fire: no plan / location / route tiles (they live in Emergency Mode); Notifications tile stays
d0 = T.index('<sc-if value="{{ S.dashboard }}"')
p0 = T.index('<button type="button" class="mse-press" onClick="{{ nav.planTab }}"', d0)
p1 = T.index('<button type="button" class="mse-press" onClick="{{ nav.notifs }}"', p0)
seg = T[p0:p1]; assert seg.count('<button ') == 3 and 'nav.selectRoom' in seg and 'nav.route' in seg, 'dash tiles'
T = T[:p0] + '<sc-if value="{{ st.notFire }}" hint-placeholder-val="{{ true }}">' + seg + '</sc-if>' + T[p1:]
# Set Up Your Home: an account that already has a home sees Continue to My Home + Join as a Temporary Guest
s0 = T.index('<sc-if value="{{ S.setup }}"')
c0 = T.index('<button type="button" class="mse-press" onClick="{{ nav.createHome }}"', s0)
g0 = T.index('<button type="button" class="mse-press" onClick="{{ nav.joinGuest }}"', c0)
create_btn = T[c0:T.index('</button>', c0) + len('</button>')]
cont = create_btn.replace('onClick="{{ nav.createHome }}"', 'onClick="{{ continueHome }}"', 1)
lab = re.findall(r'\{\{ L\.(k\d+) \}\}', create_btn); assert len(lab) == 2, lab
cont = cont.replace('{{ L.%s }}' % lab[0], '{{ L.k355 }}', 1).replace('{{ L.%s }}' % lab[1], '{{ setupHomeSub }}', 1)
T = T[:c0] + '<sc-if value="{{ setupNew }}" hint-placeholder-val="{{ true }}">' + T[c0:g0] + '</sc-if><sc-if value="{{ setupHas }}" hint-placeholder-val="{{ false }}">' + cont + '</sc-if>' + T[g0:]
# any action that ends the session asks first: Set Up's Back and its Log In link open the Log Out confirmation
T = rep(T, 'onClick="{{ doLogoutQuiet }}"', 'onClick="{{ openLogout }}"', 1, 'setup back')
T = rep(T, 'onClick="{{ switchLogin }}"', 'onClick="{{ openLogout }}"', 1, 'setup login link')
# Log In: Keep me signed in removed (the session is always kept within the demo run)
q0 = T.index('<div style="display: flex; align-items: center; justify-content: space-between"><button type="button" role="checkbox" aria-checked="{{ keepStr }}"')
q1 = T.index('</button></div>', q0) + len('</button></div>')
T = T[:q0] + T[q1:]

# H behaves like F: the home turns red, then the Fire Alert rises over the current screen
J = rep(J, "      if (t === 'simHall') { reconnect(); startFire('fireHall'); n.sysNotif = false; n.fa = false; if (inApp) { n.screen = 'route'; n.stack = []; n.dlg = null; } }",
        "      if (t === 'simHall') { reconnect(); startFire('fireHall'); n.sysNotif = false; }", 1, 'simHall')
J = rep(J, "    if (t === 'simFire') {   // the home turns red first", "    if (t === 'simFire' || t === 'simHall') {   // the home turns red first", 1, 'fa timer')
J = rep(J, "if (c0.visiting) { this.apply({ type: 'visitExpire' }); return; }",
        "if (c0.visiting) { this.apply({ type: 'visitExpire' }); this.flash(c0.primary ? ['Guest visit expired · back to your home', 'انتهت الزيارة · عدت إلى منزلك'] : ['Guest visit expired (simulation)', 'انتهت زيارة الضيف (محاكاة)']); return; }", 1, 'simGuest flash')
# manual log in vs reopening a kept session
J = rep(J, "n.loginErr = false; n.stack = []; n.screen = this.launchTarget(n); });", "n.loginErr = false; n.stack = []; n.screen = this.loginTarget(n); });", 1, 'doLogin')
J = rep(J, "  view(s) {\n", "  loginTarget(s) {   // manual log in: an active emergency comes first; an account with a home chooses Continue or a guest visit\n"
        "    const c = this.ctx(s);\n    if (c.home && this.fireOnHome(c.home)) return 'route';\n    if (c.primary && !c.visiting) return 'setup';\n    return this.launchTarget(s);\n  }\n  view(s) {\n", 1, 'loginTarget')
J = rep(J, "      onKey: (ev) => this.onKey(ev),\n",
        "      setupHas: !!v.primary && !v.visiting, setupNew: !(v.primary && !v.visiting), setupHomeSub: v.primary ? this.hn(v.primary) + ' · ' + u.roleLabel : '',\n"
        "      continueHome: () => this.up((n) => { n.screen = this.launchTarget(n); n.stack = []; n.dlg = null; }),\n"
        "      onKey: (ev) => this.onKey(ev),\n", 1, 'setup vals')
J = rep(J, "  if (['setup', 'createHome', 'joinHome'].indexOf(s.screen) >= 0 || (s.screen === 'joinGuest' && p.dlg !== 'joined' && !p.visit)) {",
        "  if (!p.chooser && (['setup', 'createHome', 'joinHome'].indexOf(s.screen) >= 0 || (s.screen === 'joinGuest' && p.dlg !== 'joined' && !p.visit))) {", 1, 'chooser base')
J = rep(J, '"recovered": {"editor": "boolean", "default": false}', '"recovered": {"editor": "boolean", "default": false}, "chooser": {"editor": "boolean", "default": false}', 1, 'chooser prop')

open(os.path.join(OUT, 'MSEApp.dc.html'), 'w', encoding='utf-8').write(T + J)
print('ok', len(T + J))
