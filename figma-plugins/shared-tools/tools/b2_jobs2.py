import json, os, subprocess, sys
sys.path.insert(0,'/home/claude/tools')
from b2_jobs import board, JS, OUT
T='{{ true }}'
lab={'en':{'mark':'Mark all read','clear':'Clear history','kitchen':'Kitchen'},'ar':{'mark':'تعيين الكل كمقروء','clear':'مسح السجل','kitchen':'المطبخ'}}
def jobs(L):
    t=lab[L]
    return [
     ('notif_owner_allread', dict(screen='notifs',role='owner'), [['click','button:has-text("%s")'%t['mark']]]),
     ('notif_owner_cleared', dict(screen='notifs',role='owner'), [['click','button:has-text("%s")'%t['clear']]]),
     ('notif_guest_cleared', dict(screen='notifs',role='guest'), [['click','button:has-text("%s")'%t['clear']]]),
     ('sens_owner_collapsed', dict(screen='sensors',role='owner'), [['click','button[aria-expanded]']]),
     ('sel_normal_pendingKitchen', dict(screen='selectRoom',role='owner',room='bed2'), [['click','button:has-text("%s")'%t['kitchen']]]),
     ('sel_normal_pendingKitchen_fromNone', dict(screen='selectRoom',role='owner',room='none'), [['click','button:has-text("%s")'%t['kitchen']]]),
     ('dash_owner_fireEnded_dismissed', dict(screen='dashboard',role='owner',room='bed2',recovered=T), [['click','div[role=status] button']]),
    ]
for L in sys.argv[1].split(','):
    for jid,attrs,steps in jobs(L):
        fn=board(jid,L,attrs); out=f'{OUT}/{L}/{jid}.json'
        st=[['wait',1800]]+steps+[['wait',600],['eval','()=>{if(document.activeElement)document.activeElement.blur();return null}'],['wait',400],['dumpjs',JS,out],['shot',jid]]
        r=subprocess.run(['/home/claude/tools/flowxx.sh',fn,json.dumps(st)],capture_output=True,text=True)
        d=sorted([os.path.join('/opt/frame-emulator/run',x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')],key=os.path.getmtime)[-1]
        for f in os.listdir(d):
            if f.endswith(jid+'.png'): os.replace(os.path.join(d,f),f'{OUT}/{L}/{jid}.png')
        nf=[x for x in r.stdout.splitlines() if 'NOT FOUND' in x]
        print(L,jid,'ok' if os.path.exists(out) else 'MISSING',nf,flush=True)
