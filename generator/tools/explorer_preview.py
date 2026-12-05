# Renders an explorer-like list with the REAL theme JSON in headless Chromium (same engine as VS Code), at 16px icons.
# usage: python3 -I explorer_preview.py <theme.json> <out_prefix>
import json, sys, os, base64
from playwright.sync_api import sync_playwright
from PIL import Image
theme_path, out = sys.argv[1], sys.argv[2]
T = json.load(open(theme_path)); base = os.path.dirname(theme_path)
folders = ['app','src','main','client','config','http','api','ui','components','widgets','react','variables','vars','var','shared','core','infrastructure','lib','hooks','utils','auth','database','redux','vue','routes','pages','node_modules','styles','services','models']
files = ['.env','.gitattributes','.gitignore','.oxlintrc.json','1.css','1.html','1.jsx','1.py','1.scss','1.tsx','generate-tree.js','LICENSE','oxfmt.config.ts','package-lock.json','package.json','PROJECT_REPORT.md','README.md','scanner.js','tsconfig.json','env.d.ts','app.ts','server.ts','user.module.ts','vite.config.ts','Dockerfile','main.go','data.sql','index.ts','styles.less','api.http','x.test.ts','schema.ts','data.json','a.yml','a.xml','a.java','a.rs','a.php','a.rb','a.vue']
def icon(id): return os.path.join(base, T['iconDefinitions'][id]['iconPath'])
def ffile(n):
    l = n.lower(); id = T['fileNames'].get(l)
    if not id:
        p = l.split('.')
        for k in range(1, len(p)):
            id = T['fileExtensions'].get('.'.join(p[k:]))
            if id: break
    return id or T['file']
def row(path, name, fg):
    b64 = base64.b64encode(open(path,'rb').read()).decode()
    return f'<div class=r><img src="data:image/svg+xml;base64,{b64}" width=16 height=16><span style="color:{fg}">{name}</span></div>'
def page(bg, fg, open_):
    d = ''.join(row(icon((T['folderNamesExpanded'] if open_ else T['folderNames']).get(n.lower(), T['folderExpanded'] if open_ else T['folder'])), n, fg) for n in folders)
    f = ''.join(row(icon(ffile(n)), n, fg) for n in files)
    return f'<html><body style="margin:0;background:{bg};font:13px Segoe UI,Inter,sans-serif"><style>.r{{display:flex;align-items:center;height:22px;padding-left:8px}}.r img{{margin-right:6px}}.c{{display:inline-block;vertical-align:top;width:210px}}</style><div class=c>{d}</div><div class=c>{f}</div></body></html>'
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, bg, fg, op in [('dark','#1e1e1e','#cccccc',False),('dark-open','#1e1e1e','#cccccc',True),('light','#ffffff','#333333',False)]:
        for dpr in (1, 2):
            pg = b.new_page(viewport={'width': 430, 'height': 40*22+10}, device_scale_factor=dpr)
            pg.set_content(page(bg, fg, op)); pg.screenshot(path=f'{out}-{name}-x{dpr}.png'); pg.close()
    b.close()
for n in ['dark-x1','dark-open-x1','light-x1']:
    im = Image.open(f'{out}-{n}.png'); im.resize((im.width*3, im.height*3), Image.NEAREST).save(f'{out}-{n}-zoom3.png')
