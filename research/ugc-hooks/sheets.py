import json, os, sys
from PIL import Image, ImageDraw, ImageFont
D=os.path.dirname(os.path.abspath(__file__))
items=json.load(open(sys.argv[1])); prefix=sys.argv[2]
W,H,C,R=400,711,4,2
font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',44)
n=0
for s in range(0,len(items),C*R):
    chunk=items[s:s+C*R]
    sheet=Image.new('RGB',(W*C,H*R),'white'); dr=ImageDraw.Draw(sheet)
    meta=[]
    for k,it in enumerate(chunk):
        p=os.path.join(D,'covers_raw',it['id']+'.jpg')
        x,y=(k%C)*W,(k//C)*H
        if os.path.exists(p):
            im=Image.open(p).convert('RGB'); im.thumbnail((W-6,H-6)); sheet.paste(im,(x+3,y+3))
        dr.rectangle([x+3,y+3,x+70,y+58],fill='red'); dr.text((x+12,y+6),str(k+1),font=font,fill='white')
        meta.append({'n':k+1,'id':it['id'],'handle':it['handle'],'app':it['app'],'views':it['views'],'slides':it['imgs'],'caption':it['desc'][:160],'spoken':it['spoken'][:200]})
    name=f'{prefix}-{n:03d}'
    sheet.save(os.path.join(D,'sheets',name+'.jpg'),quality=80)
    json.dump(meta,open(os.path.join(D,'sheets',name+'.json'),'w'),indent=1)
    n+=1
print('sheets',n)
