import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
for scr in ['route','fireAlert','floorplan','dashboard','guests','createHome','members']:
    i=s.find('{{ S.%s }}'%scr)
    j=s.find('<sc-if value="{{ S.',i+10)
    blk=s[i:j]
    print('==',scr,len(blk))
    print('  handlers:',sorted(set(re.findall(r'onClick="\{\{ ([^}]+) \}\}"',blk))))
    print('  sc-if:',sorted(set(re.findall(r'<sc-if value="\{\{ ([^}]+) \}\}"',blk)))[:60])
