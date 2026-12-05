import json, sys
L = sys.argv[1]; run = sys.argv[2]
ar = L == 'ar'
T = {k: (v[1] if ar else v[0]) for k, v in {
    'login': ('Log In', 'تسجيل الدخول'), 'cont': ('Continue to My Home', 'المتابعة إلى منزلي'),
    'guest': ('Join as a Temporary Guest', 'الانضمام كضيف مؤقت'), 'scan': ('Scan Invitation', 'مسح الدعوة'),
    'continue': ('Continue', 'متابعة'), 'settings': ('Settings', 'الإعدادات'), 'endvisit': ('End Guest Visit', 'إنهاء الزيارة'),
    'logout': ('Log Out', 'تسجيل الخروج'), 'cancel': ('Cancel', 'إلغاء'), 'manage': ('Manage Guest Access', 'إدارة وصول الضيوف'),
    'gen': ('Generate Guest QR Code', 'إنشاء رمز QR للضيف'), 'done': ('Done', 'تم'), 'revoke2': ('Revoke', 'إلغاء الوصول'),
    'myloc': ('My Current Location', 'موقعي الحالي'), 'lounge': ('Family Living Room', 'الصالة العائلية'), 'bed1': ('Bedroom 1', 'غرفة نوم 1'),
    'confloc': ('Confirm Location', 'تأكيد الموقع'), 'change': ('Change Location', 'تغيير الموقع'), 'openroute': ('Open Evacuation Route', 'فتح مسار الإخلاء'),
    'rec': ('Recommended Route', 'المسار الموصى به'), 'exit1': ('Exit 1', 'مخرج 1'), 'exit2': ('Exit 2', 'مخرج 2'),
    'noroute': ('No Route Available', 'لا يوجد مسار متاح'), 'createhome': ('Create a Home', 'إنشاء منزل'),
    'joinexist': ('Join an Existing Home', 'الانضمام إلى منزل قائم'), 'owner': ('Owner', 'المالك'), 'member': ('Member', 'عضو'),
    'guestrole': ('Guest', 'ضيف'), 'albogami': ('Albogami Residence', 'منزل البقمي'), 'alsafa': ('Al Safa House', 'منزل الصفا'),
    'lost': ('Connection Lost', 'فُقد الاتصال'), 'firerisk': ('Fire Risk', 'خطر حريق'), 'ended': ('Fire Alert Ended', 'انتهى تنبيه الحريق'),
    'normal': ('Normal', 'طبيعي'), 'expired': ('Guest visit expired', 'انتهت زيارة الضيف'), 'setuphome': ('Set Up Your Home', 'إعداد منزلك'),
    'welcome': ('Welcome back', 'مرحبًا بعودتك'), 'keep': ('Keep me signed in', 'تذكرني'), 'revoked': ('Revoked', 'ملغاة'),
    'em': ('Emergency Mode', 'وضع الطوارئ'), 'reena': ('Reena', 'رينا'), 'rolan': ('Rolan', 'رولان'), 'homestatus': ('Home Status', 'حالة المنزل'),
    'getstarted': ('Get Started', 'ابدأ الآن'), 'createacct': ('Create Account', 'إنشاء الحساب'), 'gotodash': ('Go to Home Dashboard', 'الذهاب إلى لوحة المنزل'),
    'joinhome': ('Join Home', 'الانضمام للمنزل'), 'selectloc': ('Select your location', 'حدد موقعك'),
}.items()}
SK = 'button[aria-label="Simulation D: connection lost"]'
B = lambda t, n=None: '.mse-root button:has-text("%s")' % t + (' >> nth=%d' % n if n is not None else '')
FA = "()=>{const s=document.querySelector('.mse-root section[role=alertdialog]'); return s ? 'FA-ON: '+s.innerText.replace(/\\s+/g,' ').slice(0,120) : 'FA-OFF'}"
DLG = "()=>{const d=[...document.querySelectorAll('.mse-root [role=dialog], .mse-root [role=alertdialog]')].map(x=>x.innerText.replace(/\\s+/g,' ').slice(0,60)); return 'DIALOGS: '+JSON.stringify(d)}"

def key(k): return [["stagekey", SK, k], ["wait", 400]]
def login(e, p): return [["fill", "#in-li_email", e], ["fill", "#in-li_pw", p], ["click", B(T['login'], -1)], ["wait", 900]]
def ex(name, txt, absent=False): return [["expect", name, txt] + (["absent"] if absent else [])]
def logout_confirm(): return [["click", B(T['settings'])], ["click", B(T['logout'])], ["click", B(T['logout'], -1)], ["wait", 500]]

st = []
if run == 'A':
    st += login('reena@example.com', 'Reena@123')
    st += ex('2 owner login -> chooser', T['cont']) + ex('2 chooser hides Create a Home', T['createhome'], True) + ex('2 chooser offers guest visit', T['guest'])
    st += ex('3 keep-me-signed-in removed (checked on login screen earlier)', T['cont'])
    st += [["click", '.mse-root button[aria-label="%s"]' % ('رجوع' if ar else 'Back')], ["eval", DLG]]  # Back -> logout confirm?
    st += [["click", B(T['cancel'], -1)], ["wait", 400]] + ex('17 cancel keeps chooser', T['cont'])
    st += [["click", B(T['cont'])]] + ex('2 owner dashboard', T['owner']) + ex('2 owner home', T['albogami'])
    # guest invitations: generate, done, revoke
    st += [["click", B(T['settings'])], ["click", B(T['manage'])], ["click", B(T['gen'])], ["eval", DLG], ["click", B(T['done'])], ["wait", 400]]
    st += [["click", B('إلغاء' if ar else 'Revoke', 0)], ["eval", DLG], ["click", B(T['revoke2'], -1)], ["wait", 500]] + ex('7 invitation revoked', T['revoked'])
    st += key('e') + [["txt", "7 E owner expires"], ["click", '.mse-root button[aria-label="%s"]' % ('رجوع' if ar else 'Back')], ["wait", 400]]
    st += logout_confirm() + ex('17 logout -> login', T['welcome']) + ex('3 keep-me-signed-in removed', T['keep'], True)
    # member visits another home as guest, then ends the visit
    st += login('rolan@example.com', 'Rolan@123') + ex('3 member login -> chooser', T['cont'])
    st += [["click", B(T['guest'])], ["click", B(T['scan'])], ["eval", DLG], ["click", B(T['continue'], -1)], ["wait", 600]]
    st += ex('5 visiting Al Safa', T['alsafa']) + ex('5 role guest', T['guestrole'])
    st += [["click", B(T['settings'])], ["click", B(T['endvisit'])], ["wait", 600]]
    st += ex('6 back home after End Guest Visit', T['albogami']) + ex('6 member role restored', T['member'])
    # visit again, then expire with E
    st += logout_confirm() + login('rolan@example.com', 'Rolan@123') + [["click", B(T['guest'])], ["click", B(T['scan'])], ["click", B(T['continue'], -1)], ["wait", 600]]
    st += ex('5 visiting again', T['alsafa']) + key('e') + ex('6 E expiry -> primary home', T['albogami']) + ex('6 member restored after E', T['member'])
    # location
    st += [["click", B(T['myloc'])], ["click", B(T['lounge'])], ["click", B(T['confloc'])], ["wait", 500]] + ex('8 location set on dashboard', T['lounge'])
    # F: short alert -> Emergency Mode, change location stays in Emergency Mode
    st += key('f') + [["wait", 1300], ["eval", FA]]
    st += [["click", 'section[role=alertdialog] button:has-text("%s")' % T['openroute']], ["wait", 600], ["eval", FA]]
    st += ex('10 emergency mode route exit 2', T['exit2']) + ex('10 emergency shows rec route', T['rec'])
    st += [["click", B(T['change'])], ["click", B(T['bed1'])], ["click", B(T['confloc'])], ["wait", 600]]
    st += ex('8 change location stays in Emergency Mode', T['em']) + ex('8 route updated exit 1', T['exit1'])
    st += key('d') + ex('15 lost during fire stays fire', T['firerisk']) + ex('15 lost message shown', T['lost'])
    st += key('n') + ex('16 fire ended banner', T['ended'])
    st += key('d') + ex('15 lost in normal not Normal', T['lost']) + key('n') + ex('15 restored', T['normal'])
    # H unified with F: alert first, then No Route from Bedroom 1
    st += key('h') + [["wait", 1300], ["eval", FA]]
    st += [["click", 'section[role=alertdialog] button:has-text("%s")' % T['openroute']], ["wait", 600]] + ex('14 no route from bedroom 1', T['noroute'])
    # manual login during an active fire goes straight to Emergency Mode
    st += key('x') + [["click", '.mse-root button[aria-label="%s"]' % ('مخرجي الآمن' if ar else 'My Safe Exit')], ["wait", 600]] + ex('11 reopen during fire -> Emergency Mode', T['noroute'])
    st += key('x') + [["shot", "device-fire"], ["click", '.mse-root button:has-text("%s")' % ('اضغط لفتح' if ar else 'Tap to open')], ["wait", 600]] + ex('12 notification -> Emergency Mode', T['noroute'])
    st += [["click", '.mse-root button[aria-label="%s"]' % ('الرئيسية' if ar else 'Home')], ["wait", 500]]
    st += logout_confirm() + login('reena@example.com', 'Reena@123') + ex('2 manual login during fire -> Emergency Mode (not chooser)', T['cont'], True) + ex('2 login fire -> EM', T['em'])
    st += key('n')
elif run == 'B':   # new account: create home; second new account: join home; then a no-home guest
    st += [["click", B(T['getstarted'])], ["fill", "#in-su_name", "Sara"], ["fill", "#in-su_email", "sara@example.com"], ["fill", "#in-su_pw", "Sara@2026"], ["fill", "#in-su_pw2", "Sara@2026"], ["click", B(T['createacct'])], ["wait", 600]]
    st += ex('1 new account -> setup 3 options', T['createhome']) + ex('1 setup has join existing', T['joinexist']) + ex('1 no continue for new account', T['cont'], True)
    st += [["click", B(T['createhome'])], ["fill", "#in-ch_name", "Sara Home"], ["fill", "#in-ch_pw", "Home@123"], ["fill", "#in-ch_pw2", "Home@123"], ["click", B('إنشاء المنزل' if ar else 'Create Home', -1)], ["wait", 600], ["txt", "4 home ready"], ["click", B(T['gotodash'])], ["wait", 400]]
    st += ex('4 new owner dashboard', T['owner'])
    st += logout_confirm() + [["click", '.mse-root button:has-text("%s") >> nth=-1' % ('Create Account' if not ar else 'إنشاء حساب')], ["fill", "#in-su_name", "Omar"], ["fill", "#in-su_email", "omar@example.com"], ["fill", "#in-su_pw", "Omar@2026"], ["fill", "#in-su_pw2", "Omar@2026"], ["click", B(T['createacct'])], ["wait", 600]]
    st += [["click", B(T['joinexist'])], ["fill", "#in-jh_id", "ALBOGAMI-01"], ["fill", "#in-jh_pw", "Home@2026"], ["click", B(T['joinhome'])], ["wait", 600]]
    st += ex('4 joined as member', T['member']) + ex('4 joined Albogami', T['albogami'])
    st += logout_confirm() + login('sara@example.com', 'Sara@2026') + ex('2 new owner login -> chooser', T['cont'])
    st += [["click", B(T['cont'])]] + ex('4 new owner keeps her home', 'Sara Home')
    st += logout_confirm() + login('guest@example.com', 'Guest@123') + ex('guest with no home -> guest dashboard', T['guestrole'])
    st += key('e') + ex('6 no primary -> Guest Access Ended', T['expired'])
    st += [["click", B(T['setuphome'])], ["wait", 400]] + ex('setup 3 options for guest', T['createhome'])
    st += [["click", B(T['login'], -1)], ["eval", DLG], ["click", B(T['logout'], -1)], ["wait", 500]] + ex('17 setup login link -> confirm -> login', T['welcome'])
print(json.dumps(st, ensure_ascii=False))
