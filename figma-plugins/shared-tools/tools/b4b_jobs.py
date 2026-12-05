# Batch 4 extraction, part 2: every reachable list / QR / members combination, from the local copy of the final Claude design
import json, os, subprocess, sys
sys.path.insert(0, '/home/claude/tools')
from b2_jobs import board, JS
OUT = '/home/claude/x/b4'
M = '[aria-modal=true]'
TX = {'en': dict(d3='3 Days', w1='1 Week', cu='Custom', gen='Generate Guest QR Code', revoke='Revoke', rm='Remove ', H='Hours', D='Days', W='Weeks', dash='Go to Home Dashboard', st='Settings', mg='Manage Guest Access'),
      'ar': dict(d3='3 أيام', w1='أسبوع', cu='مخصص', gen='إنشاء رمز QR للضيف', revoke='إلغاء', rm='إزالة ', H='ساعات', D='أيام', W='أسابيع', dash='الذهاب إلى لوحة المنزل', st='الإعدادات', mg='إدارة وصول الضيوف')}
NAMES = {'en': ['Rolan', 'Hanan', 'Haneen', 'Mashael'], 'ar': ['رولان', 'حنان', 'حنين', 'مشاعل']}
KEYS = ['rolan', 'hanan', 'haneen', 'mashael']
def jobs(L):
    t = TX[L]; ck = lambda sel: ['click', sel]; w = lambda ms: ['wait', ms]
    confirm = ck(f'{M} button >> nth=-1')
    gen = ck(f'button:has-text("{t["gen"]}")')
    done = [confirm, w(3000)]
    rev = lambda i: [ck(f'button:has-text("{t["revoke"]}") >> nth={i}'), w(600), confirm, w(3000)]
    pre = {'24h': [], '3d': [ck(f'button[aria-pressed]:has-text("{t["d3"]}")')], '1w': [ck(f'button[aria-pressed]:has-text("{t["w1"]}")')]}
    for u, k in (('H', 'c2h'), ('D', 'c2d'), ('W', 'c2w')):
        pre[k] = [ck(f'button[aria-pressed]:has-text("{t["cu"]}")'), w(600), ['fill', '#in-cu_n', '2'], ck(f'{M} button:has-text("{t[u]}")'), w(300), confirm, w(500)]
    toNew = [ck(f'button:has-text("{t["dash"]}")'), w(900), ck(f'nav button:has-text("{t["st"]}")'), w(900), ck(f'button:has-text("{t["mg"]}")'), w(900)]
    S = dict(screen='guests', role='owner'); N = dict(screen='homeReady')
    j = []
    for d in pre:
        j.append((f'ls_s_{d}_aa', S, pre[d] + [gen, w(600)] + done))
        j.append((f'ls_s_{d}_ar', S, pre[d] + [gen, w(600)] + done + rev(0)))            # new revoked, Guest 1 active
        j.append((f'ls_s_{d}_ra', S, pre[d] + [gen, w(600)] + done + rev(1)))            # Guest 1 revoked, new active
        j.append((f'ls_s_{d}_rr', S, pre[d] + [gen, w(600)] + done + rev(0) + rev(0)))   # both revoked
        if d in ('c2h', 'c2d'): j.append((f'qr_s_{d}', S, pre[d] + [gen]))
        j.append((f'ls_n_{d}_a', N, toNew + pre[d] + [gen, w(600)] + done))
        j.append((f'ls_n_{d}_r', N, toNew + pre[d] + [gen, w(600)] + done + rev(0)))
        j.append((f'qr_n_{d}', N, toNew + pre[d] + [gen]))
    j.append(('ls_n_empty', N, toNew))
    j.append(('cu_days', dict(screen='guests', role='owner', dlg='custom'), [ck(f'{M} button:has-text("{t["D"]}")')]))
    j.append(('rv_guest3', S, [gen, w(600)] + done + [ck(f'button:has-text("{t["revoke"]}") >> nth=0')]))
    for mask in range(1, 16):   # bit set = removed (rolan, hanan, haneen, mashael)
        steps = []
        for b in range(4):
            if mask >> b & 1: steps += [ck(f'button[aria-label="{t["rm"]}{NAMES[L][b]}"]'), w(600), confirm, w(700)]
        code = ''.join('0' if mask >> b & 1 else '1' for b in range(4))
        j.append((f'mem_set_{code}', dict(screen='members', role='owner'), steps + [w(2600)]))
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
