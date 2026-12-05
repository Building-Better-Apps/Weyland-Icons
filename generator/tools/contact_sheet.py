# Contact sheets of every icon in the theme, rendered in Chromium at 16px then zoomed (nearest) 4x.
import json, sys, os, base64
from playwright.sync_api import sync_playwright
from PIL import Image
theme_path, out = sys.argv[1], sys.argv[2]
T = json.load(open(theme_path)); base = os.path.dirname(theme_path)
folders = [k for k in T['iconDefinitions'] if k.startswith('_folder_') and not k.endswith('_open')]
files = [k for k in T['iconDefinitions'] if k.startswith('_file_') or (not k.startswith('_folder_') and not k.startswith('_'))]
files = [k for k in T['iconDefinitions'] if not k.startswith('_folder_')]
def cell(k, bg, fg):
    p = os.path.join(base, T['iconDefinitions'][k]['iconPath']); b = base64.b64encode(open(p,'rb').read()).decode()
    return f'<div class=c><img src="data:image/svg+xml;base64,{b}" width=16 height=16><span style="color:{fg}">{k.replace("_folder_","").replace("_file_","")}</span></div>'
def page(keys, bg, fg, cols):
    return f'<html><body style="margin:0;background:{bg};font:10px Segoe UI,Inter,sans-serif"><style>.c{{display:inline-flex;align-items:center;width:{1200//cols}px;height:20px;padding-left:4px;box-sizing:border-box;overflow:hidden;white-space:nowrap}}.c img{{margin-right:4px;flex:none}}</style>{"".join(cell(k,bg,fg) for k in keys)}</body></html>'
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, keys, cols in [('folders', folders, 8), ('files', files, 8)]:
        n = 0
        for i in range(0, len(keys), 8*20):
            chunk = keys[i:i+8*20]
            pg = b.new_page(viewport={'width': 1200, 'height': 20*((len(chunk)+7)//8)+4})
            pg.set_content(page(chunk, '#1e1e1e', '#cccccc', cols)); pg.screenshot(path=f'{out}-{name}-{n}.png'); pg.close()
            im = Image.open(f'{out}-{name}-{n}.png'); im.resize((im.width*2, im.height*2), Image.NEAREST).save(f'{out}-{name}-{n}.png'); n += 1
    b.close()
