import os,io,json,base64,re,hashlib,sys
from playwright.sync_api import sync_playwright
from PIL import Image
R='/home/claude/work/ext2'
t=json.load(open(f'{R}/themes/weyland-glyph-icon-theme.json'))
defs=t['iconDefinitions']
used=set(t['folderNames'].values())|set(t['folderNamesExpanded'].values())|set(t['fileNames'].values())|set(t['fileExtensions'].values())|set(t['languageIds'].values())|{t[k] for k in ('file','folder','folderExpanded','rootFolder','rootFolderExpanded')}
print('defs',len(defs),'unused defs',[d for d in defs if d not in used][:10])
files=set()
for r,_,fs in os.walk(f'{R}/icons'):
    for f in fs: files.add(os.path.relpath(f'{r}/{f}',f'{R}/themes').replace('\\','/'))
refd={('./'+v['iconPath']).replace('./../','../') for v in defs.values()}
refd={v['iconPath'] for v in defs.values()}
print('orphan svgs',[f for f in files if f not in refd][:10],'missing',[p for p in refd if p not in files][:5])
# key hygiene
bad=[k for k in list(t['fileNames'])+list(t['fileExtensions'])+list(t['folderNames']) if k!=k.lower() or k.startswith('.') and k in t['fileExtensions'] or ' ' in k]
print('bad keys',bad[:10])
print('ext keys with leading dot',[k for k in t['fileExtensions'] if k.startswith('.')][:5])
# svg hygiene
bads=[]
for f in files:
    s=open(f'{R}/themes/{f}').read()
    if re.search(r'<script|<style|href=|xlink|<image|<foreignObject|font-family|<text',s): bads.append(f)
    if 'viewBox="0 0 16 16"' not in s: bads.append('vb:'+f)
print('svg hygiene issues',bads[:10],len(bads))
# duplicates by hash
h={}
for f in files: h.setdefault(hashlib.md5(open(f'{R}/themes/{f}','rb').read()).hexdigest(),[]).append(f)
print('identical-svg groups',sum(1 for v in h.values() if len(v)>1))
# contrast
lum=lambda r,g,b:(0.2126*r+0.7152*g+0.0722*b)/255
rows=[]
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':64,'height':64})
    for f in sorted(files):
        u=base64.b64encode(open(f'{R}/themes/{f}','rb').read()).decode()
        pg.set_content(f'<body style="margin:0;background:transparent"><img src="data:image/svg+xml;base64,{u}" width=64 height=64>')
        im=Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
        px=[q for q in im.getdata() if q[3]>200]
        if not px: rows.append((f,None,None)); continue
        L=[lum(*q[:3]) for q in px]
        rows.append((f,round(sum(L)/len(L),2),round(len(px)/4096,2)))
    br.close()
json.dump(rows,open('/home/claude/work/audit_rows.json','w'))
print('too light for light themes (mean lum>0.78):',[(r[0].split('/')[-1][:-4],r[1]) for r in rows if r[1] is not None and r[1]>0.78])
print('too dark for dark themes (mean lum<0.2):',[(r[0].split('/')[-1][:-4],r[1]) for r in rows if r[1] is not None and r[1]<0.2])
print('empty',[r[0] for r in rows if r[1] is None])
print('low ink (<0.12):',[(r[0].split('/')[-1][:-4],r[2]) for r in rows if r[2] is not None and r[2]<0.12])
