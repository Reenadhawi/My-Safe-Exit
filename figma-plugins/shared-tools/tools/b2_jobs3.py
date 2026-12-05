import json, os, subprocess, sys
sys.path.insert(0,'/home/claude/tools')
from b2_jobs import board, JS, OUT
T='{{ true }}'
lab={'en':{'mark':'Mark all read','clear':'Clear history'},'ar':{'mark':'تعيين الكل كمقروء','clear':'مسح السجل'}}
def jobs(L):
    t=lab[L]; ck=lambda s:[['click',s]]
    return [
     ('dash_member_fireEnded_dismissed', dict(screen='dashboard',role='member',room='bed2',recovered=T), ck('div[role=status] button')),
     ('dash_guest_fireEnded_dismissed', dict(screen='dashboard',role='guest',room='bed2',recovered=T), ck('div[role=status] button')),
     ('sens_owner_fireHall', dict(screen='sensors',role='owner',scenario='fireHall'), []),
     ('sens_owner_collapsed_fire', dict(screen='sensors',role='owner',scenario='fire'), ck('button[aria-expanded]')),
     ('sens_owner_collapsed_fireHall', dict(screen='sensors',role='owner',scenario='fireHall'), ck('button[aria-expanded]')),
     ('sens_owner_collapsed_offline', dict(screen='sensors',role='owner',offline=T), ck('button[aria-expanded]')),
     ('sel_fireHall_bed2', dict(screen='selectRoom',role='owner',room='bed2',scenario='fireHall'), []),
     ('plan_member_normal_bed2', dict(screen='floorplan',role='member',room='bed2'), []),
     ('notif_owner_fireHall', dict(screen='notifs',role='owner',scenario='fireHall'), []),
     ('notif_member_fireHall', dict(screen='notifs',role='member',scenario='fireHall'), []),
     ('notif_guest_fireHall', dict(screen='notifs',role='guest',scenario='fireHall'), []),
     ('notif_member_allread', dict(screen='notifs',role='member'), ck('button:has-text("%s")'%t['mark'])),
     ('notif_guest_allread', dict(screen='notifs',role='guest'), ck('button:has-text("%s")'%t['mark'])),
     ('notif_member_cleared', dict(screen='notifs',role='member'), ck('button:has-text("%s")'%t['clear'])),
    ]
for L in sys.argv[1].split(','):
    for jid,attrs,steps in jobs(L):
        fn=board(jid,L,attrs); out=f'{OUT}/{L}/{jid}.json'
        st=[['wait',1800]]+steps+[['wait',600],['eval','()=>{if(document.activeElement)document.activeElement.blur();return null}'],['wait',400],['dumpjs',JS,out],['shot',jid]]
        r=subprocess.run(['/home/claude/tools/flowxx.sh',fn,json.dumps(st)],capture_output=True,text=True)
        d=sorted([os.path.join('/opt/frame-emulator/run',x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')],key=os.path.getmtime)[-1]
        for f in os.listdir(d):
            if f.endswith(jid+'.png'): os.replace(os.path.join(d,f),f'{OUT}/{L}/{jid}.png')
        print(L,jid,'ok' if os.path.exists(out) else 'MISSING',[x for x in r.stdout.splitlines() if 'NOT FOUND' in x],flush=True)
