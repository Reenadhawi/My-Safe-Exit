import json,sys,re
def r(v): 
    return round(v,1) if isinstance(v,float) else v
def m(n):
    o={}
    for k in ['tag','x','y','w','h','label','svg','img','ta','lh','fs','fw','ls','ws','tt','role','field','inputId','ph']:
        if k in n and n[k] not in (None,'','normal') : o[k]=r(n[k])
    if o.get('tag') in ('div','span'): o.pop('tag')
    if o.get('ph')==0: o.pop('ph')
    if 'ls' in o and o['ls'] in ('0px','normal'): o.pop('ls')
    if o.get('ws')=='normal': o.pop('ws')
    if o.get('tt')=='none': o.pop('tt')
    if 'svg' in n:
        s=n['svg']; s=re.sub(r'\s(aria-hidden|class|focusable|role|data-dc-tpl)="[^"]*"','',s); s=re.sub(r'(\d+\.\d{2})\d+',r'\1',s); o['svg']=s
        if 'xmlns' not in s: o['svg']=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"',1)
    if 'img' in o: o['img']=1
    if 'text' in n:
        o['text']=[{k:v for k,v in {'t':x['t'],'c':x['c'],'fs':x['fs'],'fw':x['fw']}.items()} for x in n['text']]
    if 's' in n:
        s=dict(n['s'])
        if s.get('pad')==[0,0,0,0]: s.pop('pad')
        for k,dv in [('fg',0),('as','auto'),('dir','ltr'),('cgap',0),('gap',0)]:
            if s.get(k)==dv: s.pop(k)
        if s.get('d')=='block': s.pop('d')
        if s.get('jc')=='normal': s.pop('jc')
        if s.get('ai')=='normal': s.pop('ai')
        if s: o['s']=s
    if 'c' in n: o['c']=[m(c) for c in n['c']]
    return o
d=json.load(open(sys.argv[1])); out=json.dumps(m(d),separators=(',',':'),ensure_ascii=False)
open(sys.argv[2],'w').write(out); print(len(out.encode()))
