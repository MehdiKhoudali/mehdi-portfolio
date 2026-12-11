import json, os, sys, subprocess, urllib.request, concurrent.futures as cf
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
PUB=os.path.join(D,'../../public/ugc-hooks/covers')
def fetch(item):
    i=item['id']; raw=os.path.join(D,'covers_raw',i)
    jpg=raw+'.jpg'
    if os.path.exists(jpg): return i,True
    try:
        req=urllib.request.Request(item['cover'],headers={'User-Agent':'Mozilla/5.0','Referer':'https://www.tiktok.com/'})
        data=urllib.request.urlopen(req,timeout=20).read()
        open(raw,'wb').write(data)
        subprocess.run(['sips','-s','format','jpeg',raw,'--out',jpg],capture_output=True)
        os.remove(raw)
        im=Image.open(jpg).convert('RGB')
        w=360; h=int(im.height*w/im.width)
        im.resize((w,h),Image.LANCZOS).save(os.path.join(PUB,i+'.jpg'),quality=74,optimize=True)
        return i,True
    except Exception as e:
        return i,str(e)[:80]
if __name__=='__main__':
    items=json.load(open(sys.argv[1]))
    with cf.ThreadPoolExecutor(8) as ex:
        res=list(ex.map(fetch,items))
    bad=[r for r in res if r[1] is not True]
    print('ok',len(res)-len(bad),'bad',len(bad),bad[:5])
