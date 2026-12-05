# Batch 2 extraction: generate local artboards (xproj copy only) for state combinations, then dump specs.
import json, os, re, subprocess, sys, itertools
P='/home/claude/xproj/project'; OUT='/home/claude/x/b2'
JS=open('/home/claude/tools/extract_dom2.js').read()
TPL=open(f'{P}/en-09-dashboard-owner.dc.html').read()
def board(name, L, attrs):
    a=' '.join(f'{k}="{v}"' for k,v in attrs.items())
    html=re.sub(r'<dc-import name="MSEApp"[^>]*>', f'<dc-import name="MSEApp" lang="{L}" launch="{{{{ false }}}}" {a} hint-size="390px,844px">', TPL)
    html=html.replace('<html lang="en">',f'<html lang="{L}">')
    fn=f'zz-{L}-{name}.dc.html'; open(f'{P}/{fn}','w').write(html); return fn
T=lambda: '{{ true }}'
jobs=[]
for role in ['owner','member','guest']:
    for mode,extra in [('normal',{}),('fireEnded',{'recovered':T()}),('offline',{'offline':T()}),('fire',{'scenario':'fire'}),('fireHall',{'scenario':'fireHall'})]:
        for room in ['bed2','none']:
            jobs.append((f'dash_{role}_{mode}_{room}', dict(screen='dashboard', role=role, room=room, **extra)))
for room in ['bed1','bath','hall','majlis','lounge','kitchen']:
    for mode,extra in [('normal',{}),('fire',{'scenario':'fire'}),('fireHall',{'scenario':'fireHall'})]:
        jobs.append((f'dash_owner_{mode}_{room}', dict(screen='dashboard', role='owner', room=room, **extra)))
for role in ['owner','member','guest']:
    for mode,extra in [('normal',{}),('fire',{'scenario':'fire'}),('offline',{'offline':T()}),('fireEnded',{'recovered':T()})]:
        jobs.append((f'sens_{role}_{mode}', dict(screen='sensors', role=role, **extra)))
for mode,extra in [('normal',{}),('fire',{'scenario':'fire'}),('fireHall',{'scenario':'fireHall'}),('offline',{'offline':T()})]:
    for room in ['bed2','none']:
        jobs.append((f'plan_{mode}_{room}', dict(screen='floorplan', role='owner', room=room, **extra)))
jobs.append(('plan_guest_normal_bed2', dict(screen='floorplan', role='guest', room='bed2')))
for mode,extra in [('normal',{}),('fire',{'scenario':'fire'}),('offline',{'offline':T()})]:
    for room in ['bed2','none']:
        jobs.append((f'sel_{mode}_{room}', dict(screen='selectRoom', role='owner', room=room, **extra)))
for role in ['owner','member','guest']:
    for mode,extra in [('normal',{}),('fireEnded',{'recovered':T()}),('fire',{'scenario':'fire'}),('offline',{'offline':T()})]:
        jobs.append((f'notif_{role}_{mode}', dict(screen='notifs', role=role, **extra)))
if __name__=='__main__':
    langs=sys.argv[1].split(','); only=sys.argv[2:]
    for L in langs:
        os.makedirs(f'{OUT}/{L}',exist_ok=True)
        for jid,attrs in jobs:
            if only and jid not in only: continue
            if os.path.exists(f'{OUT}/{L}/{jid}.json') and not only: continue
            fn=board(jid,L,attrs); out=f'{OUT}/{L}/{jid}.json'
            st=[['wait',1800],['eval','()=>{if(document.activeElement)document.activeElement.blur();return null}'],['wait',500],['dumpjs',JS,out],['shot',jid]]
            r=subprocess.run(['/home/claude/tools/flowxx.sh',fn,json.dumps(st)],capture_output=True,text=True)
            d=sorted([os.path.join('/opt/frame-emulator/run',x) for x in os.listdir('/opt/frame-emulator/run') if x.startswith('look-')],key=os.path.getmtime)[-1]
            for f in os.listdir(d):
                if f.endswith(jid+'.png'): os.replace(os.path.join(d,f),f'{OUT}/{L}/{jid}.png')
            print(L,jid,'ok' if os.path.exists(out) else 'MISSING',flush=True)
