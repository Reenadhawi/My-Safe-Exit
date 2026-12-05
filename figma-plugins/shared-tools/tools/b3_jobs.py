# Batch 3 extraction (Fire Alert, Emergency Mode, Evacuation Route, Civil Defense call) from local artboards of the final Claude design
import json, os, subprocess, sys
sys.path.insert(0,'/home/claude/tools')
import b2_jobs
from b2_jobs import board, JS
OUT='/home/claude/x/b3'
T='{{ true }}'
ROOMS=['bed1','bath','bed2','hall','majlis','lounge','kitchen','none']
def jobs(L):
    j=[]
    for sc in ['fire','fireHall']:
        for off in [False,True]:
            j.append((f'fa_{sc}_{"off" if off else "on"}', dict(screen='dashboard',role='owner',room='bed2',scenario=sc,fa=T,**({'offline':T} if off else {})), []))
    j.append(('fa_guest_fire_on', dict(screen='dashboard',role='guest',room='bed2',scenario='fire',fa=T), []))
    for sc in ['fire','fireHall']:
        for r in ROOMS: j.append((f'em_{sc}_{r}', dict(screen='route',role='owner',room=r,scenario=sc), []))
    for sc,r in [('fire','bed2'),('fire','lounge'),('fire','none'),('fireHall','bed1'),('fireHall','lounge'),('fireHall','none')]:
        j.append((f'em_{sc}_{r}_off', dict(screen='route',role='owner',room=r,scenario=sc,offline=T), []))
    j.append(('em_guest_fire_bed2', dict(screen='route',role='guest',room='bed2',scenario='fire'), []))
    j.append(('em_member_fireHall_bed1', dict(screen='route',role='member',room='bed1',scenario='fireHall'), []))
    for r in ROOMS: j.append((f'rt_normal_{r}', dict(screen='route',role='owner',room=r), []))
    j.append(('rt_offline_bed2', dict(screen='route',role='owner',room='bed2',offline=T), []))
    j.append(('rt_offline_none', dict(screen='route',role='owner',room='none',offline=T), []))
    j.append(('rt_recovered_bed2', dict(screen='route',role='owner',room='bed2',recovered=T), []))
    j.append(('rt_guest_normal_bed2', dict(screen='route',role='guest',room='bed2'), []))
    j.append(('call_em', dict(screen='route',role='owner',room='bed2',scenario='fire',dlg='call'), []))
    j.append(('call_fa', dict(screen='dashboard',role='owner',room='bed2',scenario='fire',fa=T,dlg='call'), []))
    j.append(('call_done_em', dict(screen='route',role='owner',room='bed2',scenario='fire',dlg='call'), [['click','[aria-modal=true] button >> nth=0']]))
    return j
if __name__=='__main__':
    only=sys.argv[2:]
    for L in sys.argv[1].split(','):
        os.makedirs(f'{OUT}/{L}',exist_ok=True)
        for jid,attrs,steps in jobs(L):
            if only and jid not in only: continue
            if os.path.exists(f'{OUT}/{L}/{jid}.json') and not only: continue
            fn=board(jid,L,attrs); out=f'{OUT}/{L}/{jid}.json'
            st=[['wait',1800]]+steps+[['wait',350 if steps else 500],['eval','()=>{if(document.activeElement)document.activeElement.blur();return null}'],['wait',150],['dumpjs',JS,out],['shot',jid]]
            r=subprocess.run(['/home/claude/tools/flowxx.sh',fn,json.dumps(st)],capture_output=True,text=True)
            d=sorted([os.path.join('/opt/frame-emulator/run',x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')],key=os.path.getmtime)[-1]
            for f in os.listdir(d):
                if f.endswith(jid+'.png'): os.replace(os.path.join(d,f),f'{OUT}/{L}/{jid}.png')
            print(L,jid,'ok' if os.path.exists(out) else 'MISSING',[x for x in r.stdout.splitlines() if 'NOT FOUND' in x or 'rror' in x][:2],flush=True)
