import json,sys,glob,os
def texts(n,out,depth=0):
    t=''.join(r['t'] for r in n.get('text',[])).strip()
    if t: out.append(t)
    for c in n.get('c',[]): texts(c,out,depth+1)
    return out
def load(L,j): return json.load(open(f'/home/claude/x/b2/{L}/{j}.json'))
if __name__=='__main__':
    L=sys.argv[1]; base=sys.argv[2]
    bt=texts(load(L,base),[])
    for j in sys.argv[3:]:
        if not os.path.exists(f'/home/claude/x/b2/{L}/{j}.json'): print(j,'(missing)'); continue
        jt=texts(load(L,j),[])
        add=[t for t in jt if t not in bt]; rem=[t for t in bt if t not in jt]
        print(f'== {j}: +{add[:14]}  -{rem[:14]}')
