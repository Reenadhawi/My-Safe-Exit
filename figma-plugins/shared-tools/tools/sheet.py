import sys,os,glob
from PIL import Image, ImageDraw
d=sys.argv[1]; fs=sorted(glob.glob(d+'/*.png')); per=int(sys.argv[2]) if len(sys.argv)>2 else 6
for k in range(0,len(fs),per):
    imgs=[Image.open(f).crop((240,150,632,940)) for f in fs[k:k+per]]
    W=sum(i.width for i in imgs)+10*(len(imgs)-1); S=Image.new('RGB',(W,820),'white'); x=0
    for f,i in zip(fs[k:k+per],imgs):
        S.paste(i,(x,28)); ImageDraw.Draw(S).text((x+4,6),os.path.basename(f)[:40],fill='black'); x+=i.width+10
    S.save(f'{d}/sheet-{k//per}.jpg',quality=80); print(f'{d}/sheet-{k//per}.jpg')
