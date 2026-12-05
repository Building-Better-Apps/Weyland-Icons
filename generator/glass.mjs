// Glass Neon renderer, designed for 16px.
// Rules: every primary edge sits on an even coordinate (32 -> 16px = whole pixels), no hairlines (min feature 2 units = 1px),
// labels are converted to outlines (Inter ExtraBold, SIL OFL) so they look identical on every machine, glyph strokes are 2.7+ units.
import { G } from './glyphs.mjs';
import { FONT } from './data/font-paths.mjs';

export function mix(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amount < 0 ? 0 : 255, p = Math.abs(amount);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const svg = (inner, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16">${defs ? `<defs>${defs}</defs>` : ''}${inner}</svg>\n`;
const DARK = '#1F2937';

// ---------- geometry (32x32 box)
const BACK = 'M0 7a3 3 0 0 1 3-3h8.2a3 3 0 0 1 2.2.96L16.6 8H29a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z';
const FRONT = 'M3 10h26a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z';
const LIP = 'M3 10h26a3 3 0 0 1 3 3H0a3 3 0 0 1 3-3z';
const OPEN_POLY = 'M5 15.5H30.5L27.5 28.5H1.5z';
const FILE = 'M6 0h13.5L30 10.5V28a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z';
const FILE_GLOSS = 'M6 0h13.5L30 10.5H2V4a4 4 0 0 1 4-4z';
const FILE_FOLD = 'M19.5 0v10.5H30z';

// glyph-specific stroke widths (thin where a glyph has many parallel strokes), default 3.4
const GW = { bang: 4.4, turn: 3.4, atom: 2.8, shelf: 3.4, component: 2.7, gear: 3, widgets: 2.8, window: 3 };
// light colours would give white glyphs no contrast: darken them
const lum = (hex) => { const n = parseInt(hex.slice(1), 16); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); };
const readable = (c) => { const l = lum(c); return l > 0.5 ? mix(c, -Math.min(0.3, (l - 0.4) * 0.9)) : c; };

// ---------- stroke glyph (24 grid) centred at (cx,cy), size s
const glyph = (name, cx, cy, s, w, color, shadow = true) => {
  w = GW[name] ?? w;
  const x = cx - 12 * s, y = cy - 12 * s;
  const one = (dx, dy, stroke, extra = '', wx = 0) => `<g transform="translate(${(x + dx).toFixed(2)} ${(y + dy).toFixed(2)}) scale(${s})" fill="${name === 'play' ? stroke : 'none'}" stroke="${stroke}" stroke-width="${w + wx}" stroke-linecap="round" stroke-linejoin="round" ${extra}>${G[name]}</g>`;
  return (shadow ? one(0, 0.9, '#000', 'opacity="0.2"', 2) + one(0.5, 1, '#000', 'opacity="0.25"') : '') + one(0, 0, color);
};

// ---------- label as outlines, fitted into maxW x height (cap height), condensed down to 80% before shrinking
const widthOf = (t) => [...t].reduce((n, ch) => n + (FONT[ch]?.w ?? 0.7), 0) - 0.04 * (t.length - 1);
function label(t, cx, cy, maxW, color, shadow, hmax = 99) {
  const want = Math.min(hmax, { 1: 18, 2: 15, 3: 12.5 }[t.length] ?? 10);
  const W = widthOf(t);
  let H = want, sx = 1;
  if (W * H > maxW) { sx = maxW / (W * H); if (sx < 0.86) { sx = 0.86; H = maxW / (W * sx); } }
  const x0 = cx - (W * H * sx) / 2, y0 = cy + H / 2;
  let adv = 0, d = '';
  for (const ch of t) {
    const g = FONT[ch]; if (!g) continue;
    d += `<path transform="translate(${adv.toFixed(4)} 0)" d="${g.d}"/>`;
    adv += g.w - 0.04;
  }
  const grp = (dx, dy, fill, extra = '') => `<g transform="translate(${(x0 + dx).toFixed(2)} ${(y0 + dy).toFixed(2)}) scale(${(H * sx).toFixed(3)} ${H.toFixed(3)})" fill="${fill}" stroke="${fill}" stroke-width="0.05" stroke-linejoin="round" ${extra}>${d}</g>`;
  return (shadow ? grp(0.6 / (H * sx), 1 / H, '#000', 'opacity="0.3"') : '') + grp(0, 0, color);
}

export const glass = {
  folder(c0, g, open) {
    const c = g ? readable(c0) : c0;
    const defs = grad('b', mix(c, -0.1), mix(c, -0.38)) + grad('f', mix(c, 0.4), mix(c, 0.02));
    const front = open
      ? `<path d="${OPEN_POLY}" fill="url(#f)" stroke="url(#f)" stroke-width="3" stroke-linejoin="round"/><path d="M6.5 15.5H29" stroke="#fff" stroke-opacity="0.4" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="${FRONT}" fill="url(#f)"/><path d="${LIP}" fill="#fff" opacity="0.28"/>`;
    const isText = !!g && g.startsWith('text:');
    const gl = !g ? '' : isText ? label(g.slice(5), open ? 16.8 : 16, open ? 22.4 : 20.6, 23, '#fff', true, 12) : (open ? glyph(g, 17, 22.4, 0.88, 3.5, '#fff') : glyph(g, 16, 20.6, 0.94, 3.4, '#fff'));
    return svg(`<path d="${BACK}" fill="url(#b)"/>${front}${gl}`, defs);
  },
  file(d) {
    const c = d.c;
    let inner;
    if (d.t) inner = label(d.t, 16, 19.5, 27, d.fg ?? '#fff', !d.fg);
    else {
      const light = (d.gfg ?? '#fff') !== DARK;
      inner = glyph(d.g, 16, 19.5, 0.9, 3.5, light ? '#fff' : DARK, light);
    }
    return svg(`<path d="${FILE}" fill="url(#g)"/><path d="${FILE_GLOSS}" fill="#fff" opacity="0.12"/><path d="${FILE_FOLD}" fill="${mix(c, -0.38)}"/>${inner}`, grad('g', mix(c, 0.32), mix(c, -0.08)));
  },
};
