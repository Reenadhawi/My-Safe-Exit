import json, subprocess, sys, os
OUT = '/home/claude/x/specs'
JS = open('/home/claude/tools/extract_dom2.js').read()
T = {  # button labels per language
  'su': ('Create Account', 'إنشاء الحساب'), 'li': ('Log In', 'تسجيل الدخول'), 'fp': ('Forgot password?', 'نسيت كلمة المرور؟'),
  'rp': ('Send Reset Link', 'إرسال رابط إعادة التعيين'), 'ch': ('Create Home', 'إنشاء المنزل'), 'jh': ('Join Home', 'الانضمام للمنزل'), 'sc': ('Scan Invitation', 'مسح الدعوة') }
def btn(k, L): return 'button.mse-press:has-text("%s")' % T[k][0 if L == 'en' else 1]
def fill(i, v): return ['fill', '#in-' + i, v]
def jobs(L):
    b = lambda k: ['click', btn(k, L)]
    return [
      ('device_normal', '00a-device-home', []), ('device_fire', '00b-device-fire-notification', []),
      ('splash', '01-splash', []), ('welcome', '02-welcome', []),
      ('signup_empty', '03-create-account', []), ('signup_req', '03-create-account', [b('su')]),
      ('signup_bad', '03-create-account', [fill('su_name', 'Demo User'), fill('su_email', 'name@example'), fill('su_pw', 'abc'), fill('su_pw2', 'abd'), b('su')]),
      ('signup_filled', '03-create-account', [fill('su_name', 'Demo User'), fill('su_email', 'demo.user@example.com'), fill('su_pw', 'Demo@1234'), fill('su_pw2', 'Demo@1234')]),
      ('signup_exists', '03-create-account', [fill('su_name', 'Demo User'), fill('su_email', 'reena@example.com'), fill('su_pw', 'Demo@1234'), fill('su_pw2', 'Demo@1234'), b('su')]),
      ('login_empty', '04-log-in', []), ('login_req', '04-log-in', [b('li')]),
      ('login_bademail', '04-log-in', [fill('li_email', 'reena@example'), fill('li_pw', 'Reena@123'), b('li')]),
      ('login_wrong', '04-log-in', [fill('li_email', 'reena@example.com'), fill('li_pw', 'Wrong@123'), b('li')]),
      ('login_filled', '04-log-in', [fill('li_email', 'reena@example.com'), fill('li_pw', 'Reena@123')]),
      ('reset_empty', '04-log-in', [['click', 'button:has-text("%s")' % T['fp'][0 if L == 'en' else 1]]]),
      ('reset_req', '04-log-in', [['click', 'button:has-text("%s")' % T['fp'][0 if L == 'en' else 1]], b('rp')]),
      ('reset_bad', '04-log-in', [['click', 'button:has-text("%s")' % T['fp'][0 if L == 'en' else 1]], fill('rp_email', 'name@example'), b('rp')]),
      ('reset_sent', '04-log-in', [['click', 'button:has-text("%s")' % T['fp'][0 if L == 'en' else 1]], fill('rp_email', 'reena@example.com'), b('rp')]),
      ('setup_new', '05-set-up-home', []), ('setup_has', '05b-set-up-home-has-home', []),
      ('ch_empty', '06-create-home', []), ('ch_req', '06-create-home', [b('ch')]),
      ('ch_bad', '06-create-home', [fill('ch_name', 'Demo Residence'), fill('ch_pw', 'abc'), fill('ch_pw2', 'abd'), b('ch')]),
      ('ch_filled', '06-create-home', [fill('ch_name', 'Demo Residence'), fill('ch_pw', 'Home@2026'), fill('ch_pw2', 'Home@2026')]),
      ('ready', '07-home-ready', []),
      ('jh_empty', '08-join-home', []), ('jh_req', '08-join-home', [b('jh')]),
      ('jh_wrong', '08-join-home', [fill('jh_id', 'HOME-9999'), fill('jh_pw', 'Wrong@123'), b('jh')]),
      ('jh_filled', '08-join-home', [fill('jh_id', 'ALBOGAMI-01'), fill('jh_pw', 'Home@2026')]),
      ('jg', '16-join-as-guest', []),
      ('jg_expired', '16-join-as-guest', [['eval', '()=>{window.__SCAN="expired"}'], b('sc')]),
      ('jg_revoked', '16-join-as-guest', [['eval', '()=>{window.__SCAN="revoked"}'], b('sc')]),
      ('jg_invalid', '16-join-as-guest', [['eval', '()=>{window.__SCAN="invalid"}'], b('sc')]),
      ('joined', '16b-guest-joined', []),
    ]
only = sys.argv[2:] if len(sys.argv) > 2 else None
for L in sys.argv[1].split(','):
    os.makedirs(f'{OUT}/{L}', exist_ok=True)
    for (jid, ab, steps) in jobs(L):
        if only and jid not in only: continue
        out = f'{OUT}/{L}/{jid}.json'
        st = [['wait', 1800]] + [s if s[0] != 'click' else s for s in steps] + [['eval', '()=>{if(document.activeElement)document.activeElement.blur();return null}'], ['wait', 500], ['dumpjs', JS, out], ['shot', jid]]
        r = subprocess.run(['/home/claude/tools/flowxx.sh', f'{L}-{ab}.dc.html', json.dumps(st)], capture_output=True, text=True)
        ok = os.path.exists(out) and os.path.getmtime(out) > 0
        log = [x for x in r.stdout.splitlines() if 'NOT FOUND' in x or 'DUMPJS' in x]
        # keep the screenshot
        d = sorted([os.path.join('/opt/frame-emulator/run', x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')], key=os.path.getmtime)[-1]
        for f in os.listdir(d):
            if f.endswith(jid + '.png'): os.replace(os.path.join(d, f), f'{OUT}/{L}/{jid}.png')
        print(L, jid, 'ok' if ok else 'MISSING', ' | '.join(log)[:200], flush=True)
