import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
for scr in ['route','fireAlert']:
    i=s.find('{{ S.%s }}'%scr); j=s.find('<sc-if value="{{ S.',i+10); blk=s[i:j]
    # strip styles and svgs
    b=re.sub(r'<svg.*?</svg>','',blk,flags=re.S); b=re.sub(r' style="[^"]*"','',b)
    print('=====',scr); print(b[:3500])
m=re.search(r'launchTarget\s*\([^)]*\)\s*\{',s); print(s[m.start():m.start()+900] if m else 'no LT')
for k in ['ch_id','genHomeId','suggestId']:
    for mm in list(re.finditer(k,s))[:0]: pass
print(re.findall(r'.{120}reserved.{200}',s)[:3])
