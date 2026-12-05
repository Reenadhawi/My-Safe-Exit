# Batch 4 extraction, part 2: every reachable list / QR / members combination, from the local copy of the final Claude design
import json, os, subprocess, sys
sys.path.insert(0, '/home/claude/tools')
from b2_jobs import board, JS
OUT = '/home/claude/x/b5'
M = '[aria-modal=true]'
TX = {'en': dict(d3='3 Days', w1='1 Week', cu='Custom', gen='Generate Guest QR Code', revoke='Revoke', rm='Remove ', H='Hours', D='Days', W='Weeks', dash='Go to Home Dashboard', st='Settings', mg='Manage Guest Access'),
      'ar': dict(d3='3 أيام', w1='أسبوع', cu='مخصص', gen='إنشاء رمز QR للضيف', revoke='إلغاء', rm='إزالة ', H='ساعات', D='أيام', W='أسابيع', dash='الذهاب إلى لوحة المنزل', st='الإعدادات', mg='إدارة وصول الضيوف')}
NAMES = {'en': ['Rolan', 'Hanan', 'Haneen', 'Mashael'], 'ar': ['رولان', 'حنان', 'حنين', 'مشاعل']}
KEYS = ['rolan', 'hanan', 'haneen', 'mashael']
def jobs(L):
    j = []
    for r in ('owner', 'member', 'guest'): j.append((f'set_{r}', dict(screen='settings', role=r), []))
    j.append(('set_lang', dict(screen='settings', role='owner', dlg='lang'), []))
    j.append(('set_logout', dict(screen='settings', role='owner', dlg='logout'), []))
    for scr in ('homeMgmt', 'homePw', 'profile', 'accountPw', 'prefs', 'about'): j.append((f'x_{scr}', dict(screen=scr, role='owner'), []))
    ev = {'en': 'End Guest Visit', 'ar': 'إنهاء الزيارة'}[L]
    j.append(('end_noprimary', dict(screen='settings', role='guest'), [['click', f'button:has-text("{ev}")'], ['wait', 400]]))
    j.append(('end_primary', dict(screen='settings', role='owner', visit='{{ true }}'), [['click', f'button:has-text("{ev}")'], ['wait', 400]]))
    return j
if __name__ == '__main__':
    only = sys.argv[2:]
    for L in sys.argv[1].split(','):
        os.makedirs(f'{OUT}/{L}', exist_ok=True)
        for jid, attrs, steps in jobs(L):
            if only and jid not in only: continue
            if os.path.exists(f'{OUT}/{L}/{jid}.json') and not only: continue
            fn = board(jid, L, attrs); out = f'{OUT}/{L}/{jid}.json'
            st = [['wait', 1800]] + steps + [['wait', 350 if steps else 500], ['eval', '()=>{if(document.activeElement)document.activeElement.blur();return null}'], ['wait', 150], ['dumpjs', JS, out], ['shot', jid]]
            r = subprocess.run(['/home/claude/tools/flowxx.sh', fn, json.dumps(st)], capture_output=True, text=True)
            d = sorted([os.path.join('/opt/frame-emulator/run', x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')], key=os.path.getmtime)[-1]
            for f in os.listdir(d):
                if f.endswith(jid + '.png'): os.replace(os.path.join(d, f), f'{OUT}/{L}/{jid}.png')
            os.remove(f'/home/claude/xproj/project/{fn}')
            print(L, jid, 'ok' if os.path.exists(out) else 'MISSING', [x for x in r.stdout.splitlines() if 'NOT FOUND' in x or 'rror' in x or 'FAIL' in x][:2], flush=True)
