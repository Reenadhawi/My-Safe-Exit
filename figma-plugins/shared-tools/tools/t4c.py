import json, sys
L, run = sys.argv[1], sys.argv[2]; ar = L == 'ar'
icon = '.mse-root button[aria-label="%s"]' % ('مخرجي الآمن' if ar else 'My Safe Exit')
FA = "()=>{const s=document.querySelector('.mse-root section[role=alertdialog]'); return s ? 'FA-ON' : 'FA-OFF'}"
ex = lambda n, t, a=False: [["expect", n, t] + (["absent"] if a else [])]
SK = 'button[aria-label="Simulation D: connection lost"]'
k = lambda c: [["stagekey", SK, c], ["wait", 500]]
st = [["wait", 1500]]
if run == 'emerg':
    st += [["click", icon], ["wait", 600]] + ex('11 open app during fire -> Emergency Mode', 'وضع الطوارئ' if ar else 'Emergency Mode') + ex('11 route exit 1 from bedroom 2', 'مخرج 1' if ar else 'Exit 1') + [["eval", FA]]
    st += ex('11 Confirm shown for pre-fire location', 'تأكيد' if ar else 'Confirm') + [["click", '.mse-root button:has-text("%s") >> nth=0' % ('تأكيد' if ar else 'Confirm')], ["wait", 400], ["txt", "8 confirm"]]
elif run == 'unknown':
    st += [["click", icon], ["wait", 600]] + ex('13 location unknown card', 'حدد موقعك' if ar else 'Select your location') + ex('13 no route drawn', 'مخرج' if ar else 'Exit 1', True)
    st += [["click", '.mse-root button:has-text("%s")' % ('الصالة العائلية' if ar else 'Family Living Room')], ["wait", 500]] + ex('13 room chip -> route exit 2', 'مخرج 2' if ar else 'Exit 2')
elif run == 'returning':
    st += [["click", icon], ["wait", 600]] + ex('reopen saved session -> dashboard, no chooser', 'المتابعة إلى منزلي' if ar else 'Continue to My Home', True) + ex('reopen -> dashboard', 'حالة المنزل' if ar else 'Home Status')
    # switch language inside the app, then log out / log in: language stays
    to = 'English' if ar else 'العربية'
    st += [["click", '.mse-root button:has-text("%s")' % ('الإعدادات' if ar else 'Settings')], ["click", '.mse-root button:has-text("%s") >> nth=0' % ('اللغة' if ar else 'Language')], ["wait", 300], ["click", '.mse-root button:has-text("%s") >> nth=-1' % to], ["wait", 400]]
    o = not ar  # now the other language
    T = lambda en_, ar_: ar_ if o else en_
    st += ex('18 language switched', T('Settings', 'الإعدادات'))
    st += [["click", '.mse-root button:has-text("%s")' % T('Log Out', 'تسجيل الخروج')], ["click", '.mse-root button:has-text("%s") >> nth=-1' % T('Log Out', 'تسجيل الخروج')], ["wait", 400]]
    st += [["fill", "#in-li_email", "reena@example.com"], ["fill", "#in-li_pw", "Reena@123"], ["click", '.mse-root button:has-text("%s") >> nth=-1' % T('Log In', 'تسجيل الدخول')], ["wait", 700]]
    st += ex('18 language kept after logout/login', T('Continue to My Home', 'المتابعة إلى منزلي'))
    st += [["click", '.mse-root button:has-text("%s")' % T('Continue to My Home', 'المتابعة إلى منزلي')], ["wait", 400]]
    st += k('d') + ex('19 D', T('Connection Lost', 'فُقد الاتصال')) + k('n') + ex('19 N', T('Normal', 'طبيعي'))
    st += k('f') + [["wait", 1200], ["eval", FA]] + k('n') + [["eval", FA]] + ex('19 N ends fire', T('Fire Alert Ended', 'انتهى تنبيه الحريق'))
    st += k('h') + [["wait", 1200], ["eval", FA]] + k('n')
    st += k('e') + [["txt", "19 E (owner)"]] + k('x') + ex('19 X -> phone screen', T('Simulated phone screen', 'شاشة هاتف محاكاة')) + ex('18 language kept on phone screen', T('Simulated phone screen', 'شاشة هاتف محاكاة'))
print(json.dumps(st, ensure_ascii=False))
