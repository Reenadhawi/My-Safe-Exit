import re,sys,json,html
d=sys.argv[1]
c=json.load(open(d+'/canvas.json'))
print(type(c), list(c.keys())[:10] if isinstance(c,dict) else len(c))
for f in ['export-figma.dc.html','flow-user-flows.dc.html']:
    s=open(d+'/'+f,encoding='utf-8').read()
    s=re.sub(r'<script.*?</script>','',s,flags=re.S); s=re.sub(r'<svg.*?</svg>','',s,flags=re.S)
    t=re.sub(r'<[^>]+>',' ',s); t=html.unescape(re.sub(r'\s+',' ',t))
    print('=====',f); print(t[:3500])
