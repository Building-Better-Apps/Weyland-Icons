// Marketplace icon (256x256): WY monogram built from a W whose bottom points become the arms of a Y, planets, orbit, "ICONS" wordmark.
import { FONT } from './data/font-paths.mjs';

// deterministic pseudo-random stars
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const stars = Array.from({ length: 46 }, () => {
  const x = rnd() * 256, y = rnd() * 256, r = 0.5 + rnd() * 1.1, o = 0.25 + rnd() * 0.6;
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#fff" opacity="${o.toFixed(2)}"/>`;
}).join('');

function wordmark(t, cx, baseY, capH, track, fill) {
  const widths = [...t].map((c) => FONT[c].w);
  const total = widths.reduce((a, b) => a + b, 0) + track * (t.length - 1);
  let x = cx - (total * capH) / 2, out = '';
  [...t].forEach((c, i) => {
    out += `<path transform="translate(${x.toFixed(2)} ${baseY}) scale(${capH})" d="${FONT[c].d}" fill="${fill}" stroke="${fill}" stroke-width="0.03" stroke-linejoin="round"/>`;
    x += (widths[i] + track) * capH;
  });
  return out;
}

export function iconSvg() {
  const W = 'M50 50L86 112L128 68L170 112L206 50';
  const Y = 'M86 112L128 162L170 112M128 162V192';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
<defs>
<radialGradient id="bg" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="#1B1650"/><stop offset="0.55" stop-color="#0C1030"/><stop offset="1" stop-color="#05060F"/></radialGradient>
<radialGradient id="neb1" cx="0.2" cy="0.15" r="0.55"><stop offset="0" stop-color="#22D3EE" stop-opacity="0.28"/><stop offset="1" stop-color="#22D3EE" stop-opacity="0"/></radialGradient>
<radialGradient id="neb2" cx="0.85" cy="0.75" r="0.6"><stop offset="0" stop-color="#C026D3" stop-opacity="0.30"/><stop offset="1" stop-color="#C026D3" stop-opacity="0"/></radialGradient>
<linearGradient id="mono" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#67E8F9"/><stop offset="0.5" stop-color="#A78BFA"/><stop offset="1" stop-color="#F472B6"/></linearGradient>
<linearGradient id="word" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#67E8F9"/><stop offset="1" stop-color="#F0ABFC"/></linearGradient>
<linearGradient id="orb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22D3EE" stop-opacity="0"/><stop offset="0.45" stop-color="#67E8F9"/><stop offset="1" stop-color="#E879F9" stop-opacity="0.2"/></linearGradient>
<radialGradient id="p1" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#5EEAD4"/><stop offset="0.55" stop-color="#0E7490"/><stop offset="1" stop-color="#082F49"/></radialGradient>
<radialGradient id="p2" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#FDBA74"/><stop offset="0.6" stop-color="#F43F5E"/><stop offset="1" stop-color="#4C0519"/></radialGradient>
<radialGradient id="p3" cx="0.3" cy="0.3" r="0.9"><stop offset="0" stop-color="#C4B5FD"/><stop offset="0.6" stop-color="#6D28D9"/><stop offset="1" stop-color="#1E1B4B"/></radialGradient>
<filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="glow2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
<clipPath id="r"><rect width="256" height="256" rx="44"/></clipPath>
</defs>
<g clip-path="url(#r)">
<rect width="256" height="256" fill="url(#bg)"/><rect width="256" height="256" fill="url(#neb1)"/><rect width="256" height="256" fill="url(#neb2)"/>
${stars}
<circle cx="6" cy="254" r="50" fill="url(#p1)"/><circle cx="6" cy="254" r="50" fill="none" stroke="#99F6E4" stroke-opacity="0.45" stroke-width="2"/>
<g transform="translate(214 42) rotate(-24)"><ellipse rx="26" ry="7" fill="none" stroke="#DDD6FE" stroke-opacity="0.55" stroke-width="3"/><circle r="13" fill="url(#p3)"/><path d="M-26 0a26 7 0 0 0 52 0" fill="none" stroke="#DDD6FE" stroke-opacity="0.9" stroke-width="3"/></g>
<circle cx="38" cy="96" r="9" fill="url(#p2)"/>
<ellipse cx="128" cy="120" rx="112" ry="38" transform="rotate(-16 128 120)" fill="none" stroke="url(#orb)" stroke-width="2"/>
<circle cx="226" cy="95" r="4.5" fill="#67E8F9"/><circle cx="226" cy="95" r="9" fill="#67E8F9" opacity="0.25" filter="url(#glow2)"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="${W}" stroke="#A78BFA" stroke-width="22" opacity="0.55" filter="url(#glow)"/><path d="${Y}" stroke="#22D3EE" stroke-width="22" opacity="0.5" filter="url(#glow)"/>
<path d="${W}" stroke="#0B1020" stroke-width="22"/><path d="${Y}" stroke="#0B1020" stroke-width="22"/>
<path d="${W}" stroke="url(#mono)" stroke-width="15"/><path d="${Y}" stroke="url(#mono)" stroke-width="15"/>
<path d="${W}" stroke="#fff" stroke-opacity="0.45" stroke-width="3" transform="translate(-1.5 -2)"/><path d="${Y}" stroke="#fff" stroke-opacity="0.35" stroke-width="3" transform="translate(-1.5 -2)"/>
</g>
<circle cx="128" cy="68" r="4.5" fill="#fff"/><circle cx="128" cy="68" r="12" fill="#fff" opacity="0.35" filter="url(#glow2)"/>
${wordmark('ICONS', 132, 238, 27, 0.2, 'url(#word)')}
<rect x="80" y="201" width="104" height="2.5" rx="1.25" fill="url(#word)" opacity="0.7"/>
</g>
</svg>
`;
}
