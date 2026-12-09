import os,io,json,base64,sys
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1]; pre=sys.argv[2] if len(sys.argv)>2 else ''
res=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':64,'height':64})
    for f in sorted(os.listdir(D)):
        if not f.endswith('.svg') or f.endswith('-open.svg') and not pre: continue
        u=base64.b64encode(open(f'{D}/{f}','rb').read()).decode()
        pg.set_content(f'<body style="margin:0;background:transparent"><img src="data:image/svg+xml;base64,{u}" width=64 height=64>')
        im=Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
        a=im.split()[3].point(lambda v:255 if v>40 else 0)
        bb=a.getbbox()
        if not bb: res.append((f[:-4],0,0,0)); continue
        res.append((f[:-4],round((bb[2]-bb[0])/64,2),round((bb[3]-bb[1])/64,2),round(sum(a.histogram()[255:])/4096,2)))
    b.close()
json.dump(res,open(sys.argv[3] if len(sys.argv)>3 else 'fill.json','w'))
bad=[r for r in res if max(r[1],r[2])<0.93 or min(r[1],r[2])<0.62 or r[3]<0.22]
print(len(res),len(bad))
for r in bad: print(r)
