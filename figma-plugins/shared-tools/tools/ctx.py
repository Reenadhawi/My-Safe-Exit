import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
s=s[:s.find('<script type="text/x-dc"')]
for pat in sys.argv[2:]:
    for m in re.finditer(re.escape(pat),s):
        a=max(0,m.start()-260); b=min(len(s),m.end()+200)
        t=s[a:b]; t=re.sub(r'<svg.*?</svg>','<svg/>',t,flags=re.S); t=re.sub(r' style="[^"]{60,}"',' style="…"',t)
        print('==',pat,m.start()); print(t); print()
