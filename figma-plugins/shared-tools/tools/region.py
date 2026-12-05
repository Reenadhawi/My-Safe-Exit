import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
a,b=int(sys.argv[2]),int(sys.argv[3]); t=s[a:b]
t=re.sub(r'<svg.*?</svg>','<svg/>',t,flags=re.S); t=re.sub(r' style="[^"]*"','',t); t=re.sub(r' (aria-hidden|hint-placeholder-val|class|type)="[^"]*"','',t)
print(t)
