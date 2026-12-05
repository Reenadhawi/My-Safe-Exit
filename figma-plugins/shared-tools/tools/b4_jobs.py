# Batch 4 extraction (Members & Guest Access) from the local copy of the final Claude design (version 1796181444-dd0d)
import json, os, subprocess, sys
sys.path.insert(0, '/home/claude/tools')
from b2_jobs import board, JS
OUT = '/home/claude/x/b4'
T = '{{ true }}'
TX = {'en': dict(d3='3 Days', w1='1 Week', gen='Generate Guest QR Code', revoke='Revoke', hours='Hours', rm='Remove '),
      'ar': dict(d3='3 أيام', w1='أسبوع', gen='إنشاء رمز QR للضيف', revoke='إلغاء', hours='ساعات', rm='إزالة ')}
M = '[aria-modal=true]'
def jobs(L):
    t = TX[L]; ck = lambda sel: ['click', sel]
    return [
        ('mem_owner', dict(screen='members', role='owner'), []),
        ('mem_rm', dict(screen='members', role='owner', dlg='rm'), []),
        ('mem_removed', dict(screen='members', role='owner', dlg='rm'), [ck(f'{M} button >> nth=-1')]),
        ('gst_default', dict(screen='guests', role='owner'), []),
        ('gst_3d', dict(screen='guests', role='owner'), [ck(f'button[aria-pressed]:has-text("{t["d3"]}")')]),
        ('gst_1w', dict(screen='guests', role='owner'), [ck(f'button[aria-pressed]:has-text("{t["w1"]}")')]),
        ('gst_custom_dlg', dict(screen='guests', role='owner', dlg='custom'), []),
        ('gst_custom_hours', dict(screen='guests', role='owner', dlg='custom'), [ck(f'{M} button:has-text("{t["hours"]}")')]),
        ('gst_custom_err', dict(screen='guests', role='owner', dlg='custom'), [['fill', '#in-cu_n', '0'], ck(f'{M} button >> nth=-1')]),
        ('gst_custom_set', dict(screen='guests', role='owner', dlg='custom'), [ck(f'{M} button >> nth=-1')]),
        ('gst_qr', dict(screen='guests', role='owner', dlg='qr'), []),
        ('gst_generated', dict(screen='guests', role='owner'), [ck(f'button:has-text("{t["gen"]}")')]),
        ('gst_generated_list', dict(screen='guests', role='owner'), [ck(f'button:has-text("{t["gen"]}")'), ['wait', 600], ck(f'{M} button >> nth=-1'), ['wait', 2900]]),
        ('gst_revoke_dlg', dict(screen='guests', role='owner', dlg='revoke'), []),
        ('gst_revoked', dict(screen='guests', role='owner', dlg='revoke'), [ck(f'{M} button >> nth=-1')]),
        ('gst_revoked_list', dict(screen='guests', role='owner', dlg='revoke'), [ck(f'{M} button >> nth=-1'), ['wait', 2900]]),
        ('ge_revoked', dict(screen='guestEnded'), []),
        ('ge_expired', dict(screen='dashboard', role='guest'), [['arkey', 'e', 'KeyE']]),
        ('ge_expired_clean', dict(screen='dashboard', role='guest'), [['arkey', 'e', 'KeyE'], ['wait', 3200]]),
        ('ret_primary', dict(screen='dashboard', role='owner', visit=T), [['arkey', 'e', 'KeyE']]),
        ('ret_primary_before', dict(screen='dashboard', role='owner', visit=T), []),
    ]
def jobs2(L):
    t = TX[L]; ck = lambda sel: ['click', sel]
    gen = ck(f'button:has-text("{t["gen"]}")'); done = [ck(f'{M} button >> nth=-1'), ['wait', 3000]]
    j = []
    for k, pre in (('3d', [ck(f'button[aria-pressed]:has-text("{t["d3"]}")')]), ('1w', [ck(f'button[aria-pressed]:has-text("{t["w1"]}")')])):
        j.append((f'gst_gen_{k}', dict(screen='guests', role='owner'), pre + [gen]))
        j.append((f'gst_gen_{k}_list', dict(screen='guests', role='owner'), pre + [gen, ['wait', 600]] + done))
    j.append(('gst_gen_custom', dict(screen='guests', role='owner', dlg='custom'), [ck(f'{M} button >> nth=-1'), ['wait', 600], gen]))
    j.append(('gst_gen_custom_list', dict(screen='guests', role='owner', dlg='custom'), [ck(f'{M} button >> nth=-1'), ['wait', 600], gen, ['wait', 600]] + done))
    j.append(('gst_gen_revoke1', dict(screen='guests', role='owner'), [gen, ['wait', 600]] + done + [ck(f'button:has-text("{t["revoke"]}") >> nth=1'), ['wait', 600], ck(f'{M} button >> nth=-1'), ['wait', 3000]]))
    for i, who in enumerate(['rolan', 'hanan', 'haneen', 'mashael']):
        rb = ck(f'button[aria-label^="{t["rm"]}"] >> nth={i}')
        j.append((f'mem_rm_{who}', dict(screen='members', role='owner'), [rb]))
        j.append((f'mem_removed_{who}', dict(screen='members', role='owner'), [rb, ['wait', 600], ck(f'{M} button >> nth=-1'), ['wait', 3000]]))
    return j
if __name__ == '__main__':
    only = sys.argv[2:]
    for L in sys.argv[1].split(','):
        os.makedirs(f'{OUT}/{L}', exist_ok=True)
        for jid, attrs, steps in jobs(L) + jobs2(L):
            if only and jid not in only: continue
            if os.path.exists(f'{OUT}/{L}/{jid}.json') and not only: continue
            fn = board(jid, L, attrs); out = f'{OUT}/{L}/{jid}.json'
            st = [['wait', 1800]] + steps + [['wait', 350 if steps else 500], ['eval', '()=>{if(document.activeElement)document.activeElement.blur();return null}'], ['wait', 150], ['dumpjs', JS, out], ['shot', jid]]
            r = subprocess.run(['/home/claude/tools/flowxx.sh', fn, json.dumps(st)], capture_output=True, text=True)
            d = sorted([os.path.join('/opt/frame-emulator/run', x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')], key=os.path.getmtime)[-1]
            for f in os.listdir(d):
                if f.endswith(jid + '.png'): os.replace(os.path.join(d, f), f'{OUT}/{L}/{jid}.png')
            print(L, jid, 'ok' if os.path.exists(out) else 'MISSING', [x for x in r.stdout.splitlines() if 'NOT FOUND' in x or 'rror' in x or 'FAIL' in x][:2], flush=True)
