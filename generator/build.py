import json, re, os, sys, shutil
sys.path.insert(0, '/home/claude/work/theme')
from maps import *
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
ROOT = '/home/claude/work/pkgs/node_modules/@iconify-json'
LOGOS = json.load(open(f'{ROOT}/logos/icons.json'))
LUC = json.load(open(f'{ROOT}/lucide/icons.json'))
DEV = json.load(open(f'{ROOT}/devicon/icons.json'))
SI = json.load(open('/home/claude/work/si_all.json'))
FILES = json.load(open('/home/claude/work/icons_in/files.json'))['fileCategories']
FOLDERS = json.load(open('/home/claude/work/icons_in/folders.json'))['folderCategories']
import itertools
WEB = ['ts','tsx','js','jsx','vue','svelte','astro','html']
LP = 'main app base default root auth admin dashboard public private page shared user guest blog site home'.split()
def combos(word, prefixes):
    out = {word}
    for p in prefixes:
        for s in ('-', '_', ''):
            out.add(f'{p}{s}{word}')
    return sorted(out)
def file_cat(cid, words, prefixes, extra_ext=()):
    names, exts = [], []
    for w in words:
        for v in combos(w, prefixes):
            for e in WEB: names.append(f'{v}.{e}')
        for e in WEB: exts.append(f'{w}.{e}')
    return {'id': cid, 'description': cid, 'extensions': sorted(set(exts)), 'fileNames': sorted(set(names)), 'languageIds': []}
for _c in FILES:
    if _c['id'] == 'k_app':
        _c['extensions'] = [x for x in _c.get('extensions', []) if not x.startswith('layout.')]
        _c['fileNames'] = [x for x in _c.get('fileNames', []) if not x.startswith('layout.')]
FILES.append(file_cat('k_layout', ['layout'], LP)); FILES[-1]['fileNames'] += [f'layouts.{e}' for e in WEB]
FILES.append(file_cat('k_favorite', ['favorite', 'favorites', 'wishlist', 'bookmarks'], []))
FILES.append(file_cat('k_card', ['card'], ['user', 'product', 'post', 'profile', 'info', 'stat', 'pricing', 'feature', 'blog', 'item']))
_taken = {'layouts': {'layout', 'layouts', 'wrappers-layout'}, 'cards': {'card', 'cards', 'card-ui'}}
for _c in FOLDERS:
    _c['names'] = [n for n in _c['names'] if n not in ('card-ui', 'cards', 'card', 'favorites', 'favorite', 'wishlist', 'bookmarks', 'bookmark')]
FOLDERS.append({'id': 'layout', 'names': ['layout', 'layouts', 'wrappers-layout'] + [n for w in ('layout',) for n in combos(w, LP)][2:]})
FOLDERS.append({'id': 'cards', 'names': ['card', 'cards', 'card-ui'] + [n for w in ('card',) for n in combos(w, ['user', 'product', 'post', 'profile', 'info', 'stat', 'pricing', 'feature', 'blog', 'item'])]})
FOLDERS.append({'id': 'favorites', 'names': ['favorites', 'favorite', 'favourites', 'favourite', 'wishlist', 'wishlists', 'bookmarks', 'bookmark', 'saved', 'liked', 'likes']})
_kc = next(c for c in FILES if c['id'] == 'k_controller')
_ke = {'id': 'k_endpoint', 'description': 'endpoints'}
for _k in ('extensions', 'fileNames', 'languageIds'):
    _all = _kc.get(_k, [])
    _ke[_k] = [x for x in _all if x.startswith('endpoint')]
    _kc[_k] = [x for x in _all if not x.startswith('endpoint')]
FILES.append(_ke)
FOLDERS.append({'id': 'endpoints', 'names': ['endpoints', 'endpoint', 'api-endpoints']})
for _c in FOLDERS:
    if _c['id'] != 'endpoints': _c['names'] = [n for n in _c['names'] if n not in ('endpoints', 'endpoint', 'api-endpoints')]
FOLDERS.append({'id': 'folders', 'names': ['folder', 'folders', 'dir', 'dirs', 'directory', 'directories', 'subfolder', 'subfolders', 'misc', 'other', 'others', 'various', 'stuff']})

BR = {k: ((lg if lg and (lg in LOGOS['icons'] or lg in LOGOS.get('aliases', {})) else None), (si if si and si in SI else None)) for k, (lg, si) in BR.items()}
print('BR without any source (glyph fallback):', [k for k, v in BR.items() if not v[0] and not v[1]])

def iconify(d, i):
    ic = d['icons'].get(i)
    if ic is None:
        ic = d['icons'][d['aliases'][i]['parent']]
    return ic['body'], ic.get('width', d.get('width', 16)), ic.get('height', d.get('height', 16))

def mix(hexc, t, to=(255, 255, 255)):
    h = hexc.lstrip('#'); r, g, b = [int(h[i:i+2], 16) for i in (0, 2, 4)]
    return '#%02X%02X%02X' % (round(r+(to[0]-r)*t), round(g+(to[1]-g)*t), round(b+(to[2]-b)*t))
BLACK = (0, 0, 0)
def lum(hexc):
    h = hexc.lstrip('#'); r, g, b = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return .2126*r + .7152*g + .0722*b

# ---- logos used (colour original from `logos`, single-colour mark from Simple Icons) ----
FOLDER_LOGOS = dict(angular='angular-icon', cpp='c-plusplus', dart='dart', git='git-icon', go='go', graphql='graphql', java='java',
                    javascript='javascript', kotlin='kotlin-icon', lua='lua', node='nodejs-icon', php='php', python='python',
                    react='react', ruby='ruby', storybook='storybook-icon', svelte='svelte-icon', swift='swift',
                    typescript='typescript-icon', vue='vue', csharp='dotnet')
NEUTRAL_LOGO = '#9AA5B8'

def logo_is_dark(lg):
    body, w, h = iconify(LOGOS, lg)
    cols = re.findall(r'(?:fill|stop-color)="(#[0-9a-fA-F]{6})"', body)
    cols += ['#' + ''.join(c*2 for c in m) for m in re.findall(r'(?:fill|stop-color)="#([0-9a-fA-F]{3})"', body)]
    if not cols:
        return True
    return sum(lum(c) for c in cols)/len(cols) < .3
def logo_is_wordmark(lg):
    return CROP[f'L:{lg}'][2] > 1.45

items = {}
for fid, (lg, si) in BR.items():
    if lg: items[f'L:{lg}'] = iconify(LOGOS, lg)
    if si: items[f'S:{si}'] = (f'<path d="{SI[si]["path"]}"/>', 24, 24)
for _s in ['astro','less','cmake','prisma','solidity','firebase','postcss','turborepo','editorconfig','handlebarsdotjs','css', 'sass', 'nextdotjs']:
    if _s in SI: items[f'S:{_s}'] = (f'<path d="{SI[_s]["path"]}"/>', 24, 24)
items['L:dv-html5'] = iconify(DEV, 'html5'); items['L:dv-css3'] = iconify(DEV, 'css3')
for cat, si in FB.items():
    items[f'S:{si}'] = (f'<path d="{SI[si]["path"]}"/>', 24, 24)
for cat, lg in FOLDER_LOGOS.items():
    items[f'L:{lg}'] = iconify(LOGOS, lg)

def measure(items):
    res = {}
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page()
        for k, (b, w, h) in items.items():
            pg.set_content(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><g id="g">{b}</g></svg>')
            x, y, bw, bh = pg.evaluate('(()=>{const b=document.getElementById("g").getBBox();return [b.x,b.y,b.width,b.height]})()')
            size = max(bw, bh) or 1; pad = size*0.02
            cx, cy = x+bw/2, y+bh/2
            res[k] = (b, f'{cx-size/2-pad:.3f} {cy-size/2-pad:.3f} {size+2*pad:.3f} {size+2*pad:.3f}', max(bw, bh)/(min(bw, bh) or 1))
        br.close()
    return res
CROP = measure(items)
FONT = json.load(open('/home/claude/work/theme/font.json'))
_ids = set(v[0] for v in G.values()) | set(FG.values()) | {'file'}
_ids |= {'folder', 'folder-open', 'moon', 'coffee'}
_ids = {i for i in _ids if not i.startswith('@')}
LB = {}
with sync_playwright() as _p:
    _br = _p.chromium.launch(); _pg = _br.new_page()
    for i in sorted(_ids):
        bd, w, h = iconify(LUC, i)
        _pg.set_content(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><g id="g">{bd}</g></svg>')
        LB[i] = _pg.evaluate('(()=>{const b=document.getElementById("g").getBBox();return [b.x,b.y,b.width,b.height]})()')
    _br.close()

def logo_color(lg, x, y, size):
    b, vb, _ = CROP[f'L:{lg}']
    return f'<svg x="{x}" y="{y}" width="{size}" height="{size}" viewBox="{vb}">{b}</svg>'
def logo_si(si, color, x, y, size):
    b, vb, _ = CROP[f'S:{si}']
    return f'<svg x="{x}" y="{y}" width="{size}" height="{size}" viewBox="{vb}"><path d="{SI[si]["path"]}" fill="{color}"/></svg>'
def text_label(t, color, x, y, w, h, stretch=1.0):
    adv = 0; d = ''
    for ch in t:
        g = FONT[ch]; d += f'<path transform="translate({adv:.4f} 0)" d="{g["d"]}"/>'; adv += g['w'] - .04
    W = adv; H = 1.03
    s = min(w / W, h / (H*stretch)); sy = s*stretch
    tx = x + (w - W*s)/2; ty = y + (h - H*sy)/2 + sy*0.99
    return f'<g transform="translate({tx:.3f} {ty:.3f}) scale({s:.3f} {sy:.3f})" fill="{color}" stroke="{color}" stroke-width=".03" stroke-linejoin="round">{d}</g>'
def bang(color, x, y, size):
    s = size / 16
    return (f'<g transform="translate({x} {y}) scale({s:.4f})" fill="{color}"><rect x="5.6" y="0.4" width="4.8" height="9.6" rx="2.4"/>'
            f'<circle cx="8" cy="13.6" r="2.4"/></g>')
def lucide(i, color, x, y, size, sw):
    if i == '@bang': return bang(color, x, y, size)
    if i == '@go': return text_label('GO', color, x, y, size, size*.66, 1.3)
    b, w, h = iconify(LUC, i)
    bx, by, bw, bh = LB[i]
    side = max(bw, bh) + sw
    vb = f'{bx+bw/2-side/2:.3f} {by+bh/2-side/2:.3f} {side:.3f} {side:.3f}'
    b = b.replace('currentColor', color)
    b = re.sub(r'stroke-width="[\d.]+"', f'stroke-width="{sw}"', b)
    if 'stroke-width' not in b:
        b = f'<g stroke-width="{sw}">{b}</g>'
    return f'<svg x="{x}" y="{y}" width="{size}" height="{size}" viewBox="{vb}">{b}</svg>'
def svg(body, defs='', opacity=None):
    o = f' opacity="{opacity}"' if opacity else ''
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">'
            + (f'<defs>{defs}</defs>' if defs else '') + (f'<g{o}>' if o else '') + body + ('</g>' if o else '') + '</svg>')

# ---------------- files ----------------
SIFORCE = {'astro': ('astro', '#BC52EE'), 'make': ('cmake', '#4F9DFF'), 'prisma': ('prisma', '#8FA3C8'),
           'sol': ('solidity', '#9AA5B8'), 'firebase': ('firebase', '#FFA000'), 'postcss': ('postcss', '#DD3A0A'), 'turbo': ('turborepo', '#FF1E56'),
           'hbs': ('handlebarsdotjs', '#F0772B'), 'scss': ('sass', '#CC6699')}
def file_svg(fid):
    if fid == 'html': return svg(logo_color('dv-html5', 0, 0, 16))
    if fid == 'css': return svg(logo_color('dv-css3', 0, 0, 16))
    if fid in SIFORCE and SIFORCE[fid][0] in SI:
        s, col = SIFORCE[fid]
        items_ok = f'S:{s}' in CROP
        if items_ok: return svg(logo_si(s, col, 0, 0, 16))
    lg, si = BR.get(fid, (None, None))
    muted = fid in ('muted',)
    if fid == 'md' and si:
        return svg(logo_si(si, NEUTRAL_LOGO, 0, 0, 16))
    if lg and not logo_is_dark(lg) and not (logo_is_wordmark(lg) and si):
        return svg(logo_color(lg, 0, 0, 16))
    if si:
        hexc = '#' + SI[si]['hex']
        if lum(hexc) < .2: hexc = NEUTRAL_LOGO
        return svg(logo_si(si, hexc, 0, 0, 16))
    if lg:  # dark logo with no single-colour version: keep original
        return svg(logo_color(lg, 0, 0, 16))
    gid, col = G[fid]
    return svg(lucide(gid, C[col], 0, 0, 16, 2.3), opacity=.55 if muted else None)

# ---------------- folders ----------------
S1 = 'M1 0H5.4L6.8 2H15A1 1 0 0 1 16 3V15A1 1 0 0 1 15 16H1A1 1 0 0 1 0 15V1A1 1 0 0 1 1 0Z'
S2 = 'M3.5 0H6Q6.7 0 7.2 .6L8 1.8H12.5A3.5 3.5 0 0 1 16 5.3V12.5A3.5 3.5 0 0 1 12.5 16H3.5A3.5 3.5 0 0 1 0 12.5V3.5A3.5 3.5 0 0 1 3.5 0Z'
S3 = 'M1 2.4H8.6L9.9 0H15A1 1 0 0 1 16 1V15A1 1 0 0 1 15 16H1A1 1 0 0 1 0 15V3.4A1 1 0 0 1 1 2.4Z'
S4B = 'M0 1A1 1 0 0 1 1 0H5.4L7 1.8H14A1 1 0 0 1 15 2.8V14H0Z'
S4F = 'M3.4 4.6H16L14.2 15A1 1 0 0 1 13.2 16H1.2A1 1 0 0 1 .2 14.8Z'
S5B = 'M2 0H14A1 1 0 0 1 15 1V6H1V1A1 1 0 0 1 2 0Z'
S5F = 'M1 2.8H6L7.5 4.3H15A1 1 0 0 1 16 5.3V15A1 1 0 0 1 15 16H1A1 1 0 0 1 0 15V3.8A1 1 0 0 1 1 2.8Z'
S6 = 'M1 0H5.6L7.2 2.4H15A1 1 0 0 1 16 3.4V11.2L11.2 16H1A1 1 0 0 1 0 15V1A1 1 0 0 1 1 0Z'
FLAP = 'M2.4 4.6H15.2A.8.8 0 0 1 16 5.4V15A1 1 0 0 1 15 16H1A1 1 0 0 1 0 15Z'
LFRONT = 'M0 4.6H16V15A1 1 0 0 1 15 16H1A1 1 0 0 1 0 15Z'

GRP = {}
for g, s in FGROUP.items():
    for i in s.split(): GRP.setdefault(i, g)

def colors(cat):
    if cat in FB: return BRAND_BASE[cat], BRAND_ACC[cat], False
    if cat.startswith('muted'): return '#5B6578', '#8A94A8', True
    if cat == 'default': return '#6B7FA3', '#9AA9C4', False
    g = GRP[cat]; return GROUP_COLOR[g], FGROUP_ACC[g], False

def inner(cat, color, x, y, size, sw=2.4):
    if cat == 'default': return ''
    if cat == 'go': return text_label('GO', color, 0.2, 3.2, 15.6, 12.4, 1.3)
    if cat == 'csharp': return text_label('C#', color, x, y + size*.12, size, size*.76)
    if cat == 'lua': return lucide('moon', color, x, y, size, sw)
    if cat == 'java': return lucide('coffee', color, x, y, size, sw)
    if cat in FB: return logo_si(FB[cat], color, x, y, size)
    return lucide(FG[cat], color, x, y, size, sw)

def folder_svg(style, cat, opened=False):
    base, acc, muted = colors(cat)
    op = .6 if muted else None
    if style == 'W':
        if cat == 'default':
            return svg(lucide('folder-open' if opened else 'folder', '#3F4F73' if opened else '#6B7FA3', 0, 0, 16, 2.4))
        col = BRAND_BASE[cat] if cat in FB else ('#5B6578' if cat.startswith('muted') else GROUP_COLOR[GRP[cat]])
        if opened: col = mix(col, .34, BLACK)
        return svg(inner(cat, col, 0, 0, 16, 2.6), opacity=op)
    if style == 'G':
        col = BRAND_ACC[cat] if cat in FB else (FGROUP_ACC[GRP[cat]] if cat in GRP else '#9AA9C4')
        if cat.startswith('muted'): col = '#8A94A8'
        if opened: col = mix(col, .55)
        if cat == 'default':
            return svg(lucide('folder-open' if opened else 'folder', '#B4C0DA' if opened else '#7C8DB5', 0, 0, 16, 2.4))
        return svg(inner(cat, col, 0, 0, 16, 2.6), opacity=op)
    if style == 'K' and opened:
        return svg(f'<path d="{S1}" fill="{mix(base, .38, BLACK)}"/><path d="{FLAP}" fill="{base}"/>' + inner(cat, '#fff', 3.3, 5.0, 10.8, 2.7), opacity=op)
    if opened:
        base = mix(base, .24)
    if style == 'K':
        return svg(f'<path d="{S1}" fill="{base}"/>' + inner(cat, '#fff', 1.9, 2.9, 12.4, 2.7), opacity=op)
    if style == 'L':
        m = f'<mask id="m"><rect width="16" height="16" fill="#fff"/>{inner(cat, "#000", 2.7, 3.6, 10.6, 2.6)}</mask>'
        return svg(f'<path d="{S2}" fill="{base}" mask="url(#m)"/>', m, op)
    if style == 'N':
        neutral = '#58627A' if opened else '#465068'
        clip = f'<clipPath id="c"><path d="{S3}"/></clipPath>'
        return svg(f'<path d="{S3}" fill="{neutral}"/><g clip-path="url(#c)"><rect x="0" y="0" width="16" height="3.8" fill="{acc}"/></g>'
                   + inner(cat, '#fff', 2.9, 5.3, 10.2, 2.4), clip, op)
    if style == 'O':
        return svg(f'<path d="{S4B}" fill="{mix(base, .45, BLACK)}"/><path d="{S4F}" fill="{base}"/>' + inner(cat, '#fff', 4.4, 5.8, 9.2, 2.4), opacity=op)
    if style == 'P':
        return svg(f'<path d="{S5B}" fill="{mix(base, .6)}"/><path d="{S5F}" fill="{base}"/>' + inner(cat, '#fff', 3.1, 5.4, 9.8, 2.4), opacity=op)
    if style == 'Q':
        front = '#DCE2EC' if opened else '#EEF1F6'
        gcol = base if not opened else mix(base, .1, BLACK)
        if cat in FB: gcol = BRAND_BASE[cat]
        return svg(f'<path d="{S1}" fill="#A9B3C6"/><path d="{LFRONT}" fill="{front}"/>' + inner(cat, gcol, 3, 5.4, 10, 2.5), opacity=op)
    if style == 'R':
        plate = '#38425B' if opened else '#2A3042'
        if cat in ('go', 'csharp', 'lua', 'java'):
            g = inner(cat, acc, 2.3, 3.4, 11.4, 2.3)
        elif cat in FB:
            lg = FOLDER_LOGOS.get(cat)
            if lg and not logo_is_dark(lg): g = logo_color(lg, 2.3, 3.4, 11.4)
            else: g = logo_si(FB[cat], acc, 2.3, 3.4, 11.4)
        else:
            g = inner(cat, acc, 2.3, 3.4, 11.4, 2.3)
        return svg(f'<path d="{S2}" fill="{plate}"/>' + g, opacity=op)
    if style == 'S':
        clip = f'<clipPath id="c"><path d="{S1}"/></clipPath>'
        return svg(f'<path d="{S1}" fill="{mix(base, .4, BLACK)}"/><g clip-path="url(#c)"><polygon points="0,16 16,2 16,16" fill="{base}"/></g>'
                   + inner(cat, '#fff', 2.5, 3.7, 11, 2.4), clip, op)
    if style == 'T':
        return svg(f'<path d="{S6}" fill="{base}"/>' + inner(cat, '#0E1424', 2.4, 3.9, 10, 2.5), opacity=op)

STYLES = {'G': 'Glyph', 'K': 'Solid'}
LIGHT_FILES = ['babel', 'editorconfig', 'x_db_duckdb', 'x_diagram_tldraw', 'x_ml_safetensors', 'x_nim', 'next']

# ---------------- write assets ----------------
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(f'{OUT}/icons/files'); os.makedirs(f'{OUT}/themes')
file_ids = [c['id'] for c in FILES]
for fid in file_ids:
    open(f'{OUT}/icons/files/{fid}.svg', 'w').write(file_svg(fid))
open(f'{OUT}/icons/files/_default.svg', 'w').write(svg(lucide('file', '#8A94A8', .8, .4, 14.4, 2.0)))
folder_ids = [c['id'] for c in FOLDERS] + ['default']
for st in STYLES:
    os.makedirs(f'{OUT}/icons/folders-{st}')
    for cat in folder_ids:
        open(f'{OUT}/icons/folders-{st}/{cat}.svg', 'w').write(folder_svg(st, cat, False))
        open(f'{OUT}/icons/folders-{st}/{cat}-open.svg', 'w').write(folder_svg(st, cat, True))

os.makedirs(f'{OUT}/icons/folders-W'); os.makedirs(f'{OUT}/icons/files-light')
for cat in folder_ids:
    open(f'{OUT}/icons/folders-W/{cat}.svg', 'w').write(folder_svg('W', cat, False))
    open(f'{OUT}/icons/folders-W/{cat}-open.svg', 'w').write(folder_svg('W', cat, True))
def darken(s, a=.4):
    return re.sub(r'#([0-9a-fA-F]{6})', lambda m: mix('#' + m.group(1), a, BLACK), s)
for fid in LIGHT_FILES:
    s = open(f'{OUT}/icons/files/{fid}.svg').read()
    if fid == 'next': s = svg(logo_si('nextdotjs', '#14171C', 0, 0, 16))
    else: s = darken(s)
    open(f'{OUT}/icons/files-light/{fid}.svg', 'w').write(s)
# dark theme: next as light mark
open(f'{OUT}/icons/files/next.svg', 'w').write(svg(logo_si('nextdotjs', '#E6EDF3', 0, 0, 16)))

# ---------------- theme json ----------------
dups = {'ext': [], 'name': [], 'lang': [], 'folder': []}
fext, fname, flang = {}, {}, {}
for c in FILES:
    k = 'f_' + c['id']
    for e in c['extensions']:
        if e in fext and fext[e] != k: dups['ext'].append((e, fext[e], k))
        else: fext[e] = k
    for n in c['fileNames']:
        if n in fname and fname[n] != k: dups['name'].append((n, fname[n], k))
        else: fname[n] = k
    for l in c['languageIds']:
        if l in flang and flang[l] != k: dups['lang'].append((l, flang[l], k))
        else: flang[l] = k

LANGK = {'f_py','f_rb','f_php','f_go','f_rs','f_java','f_kt','f_cs','f_swift','f_dart','f_lua','f_scala'}
for n in [n for n, k in fname.items() if k.startswith('f_k_') and n.count('.') == 1 and fext.get(n.rsplit('.', 1)[1]) in LANGK]:
    del fname[n]
variants = lambda n: [n] + [f'{i:02d}{s}{n}' for i in range(1, 5) for s in '-_'] + [f'_{n}']
fn_closed, fn_open = {}, {}
for c in FOLDERS:
    for ni, n in enumerate(c['names']):
        for v in (variants(n) if ni < 1 else [n, f"_{n}"]):
            if v in fn_closed and fn_closed[v] != 'd_' + c['id']:
                dups['folder'].append((v, fn_closed[v], c['id'])); continue
            fn_closed[v] = 'd_' + c['id']; fn_open[v] = 'd_' + c['id'] + '_o'

for st, label in STYLES.items():
    defs = {'f__default': {'iconPath': '../icons/files/_default.svg'}}
    for fid in file_ids: defs['f_' + fid] = {'iconPath': f'../icons/files/{fid}.svg'}
    for cat in folder_ids:
        defs['d_' + cat] = {'iconPath': f'../icons/folders-{st}/{cat}.svg'}
        defs['d_' + cat + '_o'] = {'iconPath': f'../icons/folders-{st}/{cat}-open.svg'}
    theme = {'iconDefinitions': defs, 'file': 'f__default', 'folder': 'd_default', 'folderExpanded': 'd_default_o',
             'rootFolder': 'd_default', 'rootFolderExpanded': 'd_default_o',
             'fileExtensions': fext, 'fileNames': fname, 'languageIds': flang,
             'folderNames': fn_closed, 'folderNamesExpanded': fn_open}
    light = {'fileNames': {}, 'fileExtensions': {}, 'languageIds': {}}
    if st == 'G':
        light.update({'file': 'f__default', 'folder': 'd_default_l', 'folderExpanded': 'd_default_o_l', 'rootFolder': 'd_default_l', 'rootFolderExpanded': 'd_default_o_l',
                      'folderNames': {k: v + '_l' for k, v in fn_closed.items()}, 'folderNamesExpanded': {k: v + '_l' for k, v in fn_open.items()}})
        for cat in folder_ids:
            defs['d_' + cat + '_l'] = {'iconPath': f'../icons/folders-W/{cat}.svg'}
            defs['d_' + cat + '_o_l'] = {'iconPath': f'../icons/folders-W/{cat}-open.svg'}
    for fid in LIGHT_FILES:
        defs['f_' + fid + '_l'] = {'iconPath': f'../icons/files-light/{fid}.svg'}
        for src, dst in ((fname, 'fileNames'), (fext, 'fileExtensions'), (flang, 'languageIds')):
            for k, v in src.items():
                if v == 'f_' + fid: light[dst][k] = 'f_' + fid + '_l'
    theme['light'] = light
    json.dump(theme, open(f'{OUT}/themes/weyland-{label.lower()}-icon-theme.json', 'w'), separators=(',', ':'), ensure_ascii=False)

json.dump({k: len(v) for k, v in dups.items()}, open(f'{OUT}/dups-count.json', 'w'))
json.dump(dups, open('/home/claude/work/theme/dups.json', 'w'), ensure_ascii=False)
print('files', len(file_ids), 'folders', len(folder_ids), 'ext', len(fext), 'names', len(fname), 'lang', len(flang), 'foldernames', len(fn_closed))
print({k: len(v) for k, v in dups.items()})
