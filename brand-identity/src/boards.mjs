// Generates the Behance presentation boards as HTML (1400 × 1050, rendered at 2×).
import { mkdirSync, writeFileSync } from 'node:fs';
import { C, markGroup, markSvg, RING, X } from './mark.mjs';

const outDir = new URL('../build/', import.meta.url);
mkdirSync(outDir, { recursive: true });
const TOTAL = 10;

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:${C.midnight}}
body{width:1400px;height:1050px;overflow:hidden;font-family:Inter,system-ui,sans-serif;color:${C.paper};-webkit-font-smoothing:antialiased}
.board{position:relative;width:1400px;height:1050px;overflow:hidden;background:${C.midnight}}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.035) 1px,transparent 1px);background-size:56px 56px}
.fade{mask-image:radial-gradient(ellipse at center,#000 25%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse at center,#000 25%,transparent 80%)}
.mono{font-family:'IBM Plex Mono',monospace}
.head{font-family:'Space Grotesk',sans-serif}
.disp{font-family:Sora,sans-serif}
.label{font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:${C.steel}}
.lime{color:${C.lime}}
.chrome{position:absolute;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center}
.chrome.top{top:48px}.chrome.bot{bottom:48px}
.rule{height:1px;background:${C.rule}}
.title{font-family:Sora,sans-serif;font-weight:600;letter-spacing:-.035em;line-height:1.02}
.h{font-family:'Space Grotesk',sans-serif;font-weight:600;letter-spacing:-.02em}
.card{border:1px solid ${C.rule};background:${C.graphite};border-radius:3px;position:relative}
.tick::before,.tick::after{content:'';position:absolute;width:12px;height:12px;border-color:${C.lime}}
.tick::before{top:-1px;left:-1px;border-top:1px solid;border-left:1px solid}
.tick::after{bottom:-1px;right:-1px;border-bottom:1px solid;border-right:1px solid}
.muted{color:${C.silver}}
`;

const chrome = (n, section) => `
  <div class="chrome top"><span class="label">Alfandhy — Brand Identity</span><span class="label"><span class="lime">${String(n).padStart(2, '0')}</span> / ${TOTAL} — ${section}</span></div>
  <div class="chrome bot"><span class="label">C× Visual System · 2026</span><span class="label">alfandhy.my.id</span></div>`;

const page = (n, section, body, { bg = C.midnight, noChrome = false } = {}) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Sora:wght@400;600;700&family=Space+Grotesk:wght@400;500;600;700&display=block" rel="stylesheet">
<style>${css}</style></head><body><div class="board" style="background:${bg}">${body}${noChrome ? '' : chrome(n, section)}</div></body></html>`;

const lockupH = (size = 64, color = C.paper, x = C.lime) => `
  <div style="display:flex;align-items:center;gap:${size * 0.34}px">
    ${markSvg({ ring: color, x, size })}
    <span class="head" style="font-size:${size * 0.47}px;font-weight:600;letter-spacing:.18em;color:${color}">ALFANDHY</span>
  </div>`;

const boards = [];

// 01 — COVER -------------------------------------------------------------
boards.push(
  page(
    1,
    'Cover',
    `<div class="grid fade"></div>
  <div style="position:absolute;left:640px;top:525px;width:720px;height:720px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(166,240,120,.14),transparent 62%)"></div>
  <svg style="position:absolute;left:80px;top:205px" width="640" height="640" viewBox="0 0 64 64">
    <g fill="none" stroke="${C.rule}" stroke-width=".08"><circle cx="32" cy="32" r="30" stroke-dasharray=".3 .6"/><line x1="0" y1="32" x2="64" y2="32"/><line x1="32" y1="0" x2="32" y2="64"/></g>
    ${markGroup(C.paper, C.lime)}
  </svg>
  <div style="position:absolute;left:780px;top:300px;width:560px">
    <p class="label" style="margin-bottom:34px"><span class="lime">●</span>&nbsp; Brand Identity · Logo Design</p>
    <h1 class="head" style="font-size:86px;font-weight:700;letter-spacing:.12em;line-height:1">ALFANDHY</h1>
    <p class="head muted" style="font-size:30px;margin-top:22px;font-weight:400">Creative Enthusiast <span class="lime">×</span> Tech Creative</p>
    <div class="rule" style="margin:48px 0 28px"></div>
    <p class="head" style="font-size:22px;font-weight:600;letter-spacing:.22em">THINK<span class="lime">.</span> DESIGN<span class="lime">.</span> INNOVATE<span class="lime">.</span></p>
    <p class="muted" style="font-size:17px;margin-top:14px">Where creativity meets technology.</p>
  </div>`,
  ),
);

// 02 — CONCEPT -----------------------------------------------------------
const conceptPart = (glyph, k, t, items) => `
  <div class="card" style="padding:40px;height:430px;display:flex;flex-direction:column">
    <div style="height:150px;display:flex;align-items:center">${glyph}</div>
    <p class="label" style="margin-top:20px">${k}</p>
    <h3 class="h" style="font-size:34px;margin-top:10px">${t}</h3>
    <p class="muted" style="font-size:16px;line-height:1.6;margin-top:12px">${items}</p>
  </div>`;
boards.push(
  page(
    2,
    'Concept',
    `<div class="grid fade"></div>
  <div style="position:absolute;left:64px;top:130px;width:1272px">
    <p class="label">The idea</p>
    <h2 class="title" style="font-size:68px;margin-top:18px;max-width:16ch">Two identities, one <span class="lime">intersection</span>.</h2>
  </div>
  <div style="position:absolute;left:64px;top:390px;width:1272px;display:grid;grid-template-columns:1fr 70px 1fr 70px 1fr;align-items:center">
    ${conceptPart(`<svg width="150" height="150" viewBox="0 0 64 64"><path d="${RING}" fill="${C.paper}"/></svg>`, 'C — Creative', 'The mindset', 'An open 270° ring: a letter C that never closes — curiosity for design, illustration, type, and motion.')}
    <div class="head lime" style="font-size:54px;text-align:center">+</div>
    ${conceptPart(`<svg width="150" height="150" viewBox="0 0 64 64"><g fill="${C.lime}" transform="translate(-18 0)">${X}</g></svg>`, 'X — Technology', 'The tool', 'The × stands for technology, exploration, and experimentation — AI, code, automation, and games.')}
    <div class="head lime" style="font-size:54px;text-align:center">=</div>
    <div class="card tick" style="padding:40px;height:430px;display:flex;flex-direction:column;border-color:${C.lime}">
      <div style="height:150px;display:flex;align-items:center">${markSvg({ size: 150 })}</div>
      <p class="label" style="margin-top:20px">C × X</p>
      <h3 class="h" style="font-size:34px;margin-top:10px">The result</h3>
      <p class="muted" style="font-size:16px;line-height:1.6;margin-top:12px">The × enters the opening of the C. Creativity and technology meet in a single geometric gesture.</p>
    </div>
  </div>
  <p class="head" style="position:absolute;left:64px;bottom:120px;font-size:24px;color:${C.silver}">“Creativity is the mindset. Technology is the tool. <span style="color:${C.paper}">Innovation is the result.</span>”</p>`,
  ),
);

// 03 — CONSTRUCTION ------------------------------------------------------
const S = 11; // px per unit
let gridLines = '';
for (let i = 0; i <= 64; i++) {
  const strong = i % 8 === 0;
  gridLines += `<line x1="${i}" y1="0" x2="${i}" y2="64" stroke="${strong ? '#3a4250' : '#1e242c'}" stroke-width="${strong ? 0.07 : 0.04}"/><line x1="0" y1="${i}" x2="64" y2="${i}" stroke="${strong ? '#3a4250' : '#1e242c'}" stroke-width="${strong ? 0.07 : 0.04}"/>`;
}
const k = Math.SQRT1_2;
boards.push(
  page(
    3,
    'Construction',
    `
  <svg style="position:absolute;left:64px;top:139px" width="${64 * S}" height="${64 * S}" viewBox="0 0 64 64">
    ${gridLines}
    <g opacity=".92">${markGroup(C.paper, C.lime)}</g>
    <g fill="none" stroke="${C.lime}" stroke-width=".09">
      <circle cx="32" cy="32" r="26" stroke-dasharray=".4 .5"/>
      <circle cx="32" cy="32" r="22" stroke-dasharray=".15 .35" stroke="${C.steel}"/>
      <circle cx="32" cy="32" r="18" stroke-dasharray=".4 .5"/>
      <line x1="32" y1="32" x2="${32 + 30 * k}" y2="${32 - 30 * k}"/>
      <line x1="32" y1="32" x2="${32 + 30 * k}" y2="${32 + 30 * k}"/>
      <path d="M${32 + 9 * k} ${32 - 9 * k} A9 9 0 0 1 ${32 + 9 * k} ${32 + 9 * k}"/>
    </g>
    <circle cx="32" cy="32" r=".45" fill="${C.lime}"/>
    <circle cx="50" cy="32" r=".45" fill="${C.midnight}"/>
    <g font-family="IBM Plex Mono" font-size="1.25" fill="${C.lime}" letter-spacing=".08">
      <text x="34.6" y="33.4">90°</text>
    </g>
  </svg>
  <div style="position:absolute;left:840px;top:150px;width:496px">
    <p class="label">Grid &amp; geometry</p>
    <h2 class="title" style="font-size:54px;margin-top:16px">Built on a 64-unit grid.</h2>
    <p class="muted" style="font-size:17px;line-height:1.65;margin-top:18px">Every measurement is a whole unit, so the mark stays crisp from a 16&nbsp;px favicon to a building-size print.</p>
    <div class="mono" style="display:flex;gap:22px;margin-top:26px;font-size:13px;color:${C.silver}">
      <span><span style="display:inline-block;width:22px;border-top:1.5px dashed ${C.lime};vertical-align:middle;margin-right:8px"></span>r 26 / r 18 edges</span>
      <span><span style="display:inline-block;width:22px;border-top:1.5px dotted ${C.steel};vertical-align:middle;margin-right:8px"></span>r 22 centreline</span>
    </div>
    <dl style="margin-top:30px;border-top:1px solid ${C.rule}">
      ${[
        ['Ring', 'Centreline r 22u · 8u thick (r 18–26)'],
        ['Sweep', '270° — opening of 90° on the right'],
        ['Ends', 'Cut on the 45° radials, no rounding'],
        ['×', 'Two 5.5u bars, square ends, 12u reach'],
        ['× centre', '(50, 32) — inside the opening'],
        ['Optical', 'Ring ≈ 81% of the 64u frame'],
      ]
        .map(
          ([a, b]) =>
            `<div style="display:grid;grid-template-columns:130px 1fr;padding:15px 0;border-bottom:1px solid ${C.rule}"><dt class="label" style="padding-top:2px">${a}</dt><dd style="font-size:16px">${b}</dd></div>`,
        )
        .join('')}
    </dl>
  </div>`,
  ),
);

// 04 — LOGO SYSTEM -------------------------------------------------------
const sysCard = (label, desc, inner, style = '') => `
  <div class="card" style="display:flex;flex-direction:column;${style}">
    <div style="flex:1;display:flex;align-items:center;justify-content:center">${inner}</div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;padding:18px 24px;border-top:1px solid ${C.rule}">
      <span class="label" style="color:${C.paper}">${label}</span><span class="label">${desc}</span>
    </div>
  </div>`;
boards.push(
  page(
    4,
    'Logo System',
    `
  <div style="position:absolute;left:64px;top:120px"><p class="label">Logo system</p><h2 class="title" style="font-size:48px;margin-top:12px">One mark, four expressions.</h2></div>
  <div style="position:absolute;left:64px;top:250px;width:1272px;height:700px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:20px">
    ${sysCard('01 — Icon', 'C× monogram', markSvg({ size: 180 }))}
    ${sysCard('02 — Primary wordmark', 'Creative × Tech', `<span class="head" style="font-size:46px;font-weight:600;letter-spacing:.14em">CREATIVE <span class="lime" style="font-weight:400">×</span> TECH</span>`)}
    ${sysCard('03 — Horizontal lockup', 'Mark + Alfandhy', lockupH(88))}
    ${sysCard(
      '04 — Stacked lockup',
      'Mark + name + descriptor',
      `<div style="display:flex;flex-direction:column;align-items:center">${markSvg({ size: 112 })}
        <span class="head" style="font-size:40px;font-weight:600;letter-spacing:.18em;margin-top:18px">ALFANDHY</span>
        <span class="label" style="margin-top:10px;color:${C.silver}">Creative <span class="lime">×</span> Tech</span></div>`,
    )}
  </div>`,
  ),
);

// 05 — COLOUR -----------------------------------------------------------
const hex2rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cmyk = ([r, g, b]) => {
  const R = r / 255, G = g / 255, B = b / 255;
  const K = 1 - Math.max(R, G, B);
  if (K === 1) return [0, 0, 0, 100];
  return [(1 - R - K) / (1 - K), (1 - G - K) / (1 - K), (1 - B - K) / (1 - K), K].map((v) => Math.round(v * 100));
};
const swatches = [
  ['Midnight', C.midnight, 'Primary background', C.paper],
  ['Graphite', C.graphite, 'Surfaces & cards', C.paper],
  ['Paper', C.paper, 'Primary text & mark', C.midnight],
  ['Silver', C.silver, 'Secondary text', C.midnight],
  ['Steel', C.steel, 'Metadata & labels', C.midnight],
  ['Signal Lime', C.lime, 'Accent — the ×', C.midnight],
];
boards.push(
  page(
    5,
    'Colour',
    `
  <div style="position:absolute;left:64px;top:120px"><p class="label">Colour palette</p><h2 class="title" style="font-size:48px;margin-top:12px">Dark, calm — and one signal.</h2></div>
  <div style="position:absolute;left:64px;top:250px;width:1272px;display:grid;grid-template-columns:repeat(6,1fr);gap:14px">
    ${swatches
      .map(([n, h, role, ink]) => {
        const rgb = hex2rgb(h);
        return `<div style="height:520px;border-radius:3px;background:${h};border:1px solid ${C.rule};color:${ink};padding:22px;display:flex;flex-direction:column;justify-content:space-between">
        <div><p class="h" style="font-size:24px">${n}</p><p class="mono" style="font-size:12px;opacity:.75;margin-top:6px;letter-spacing:.04em">${role}</p></div>
        <div class="mono" style="font-size:13px;line-height:1.75;letter-spacing:.04em"><b style="font-weight:500">${h}</b><br>RGB ${rgb.join(' ')}<br>CMYK ${cmyk(rgb).join(' ')}</div>
      </div>`;
      })
      .join('')}
  </div>
  <div style="position:absolute;left:64px;top:800px;width:1272px">
    <p class="label" style="margin-bottom:14px">Usage ratio</p>
    <div style="display:flex;height:26px;border-radius:3px;overflow:hidden;border:1px solid ${C.rule}">
      <div style="flex:60;background:${C.midnight}"></div><div style="flex:18;background:${C.graphite}"></div><div style="flex:12;background:${C.paper}"></div><div style="flex:5;background:${C.silver}"></div><div style="flex:3;background:${C.steel}"></div><div style="flex:2;background:${C.lime}"></div>
    </div>
    <div class="mono" style="display:flex;font-size:12px;color:${C.steel};margin-top:10px;letter-spacing:.06em"><span style="flex:60">60%</span><span style="flex:18">18%</span><span style="flex:12">12%</span><span style="flex:5">5%</span><span style="flex:3">3%</span><span style="flex:2;color:${C.lime};text-align:right">2%</span></div>
  </div>`,
  ),
);

// 06 — TYPOGRAPHY --------------------------------------------------------
const typeRow = (fam, role, weights, sample, style) => `
  <div style="display:grid;grid-template-columns:200px 1fr 300px;align-items:center;gap:32px;padding:26px 0;border-bottom:1px solid ${C.rule}">
    <div style="font-family:'${fam}';font-size:92px;line-height:1;${style}">Aa</div>
    <div><p style="font-family:'${fam}';font-size:34px;${style};line-height:1.15">${sample}</p></div>
    <div><p class="h" style="font-size:22px">${fam}</p><p class="label" style="margin-top:8px">${role}</p><p class="mono muted" style="font-size:13px;margin-top:8px">${weights}</p></div>
  </div>`;
boards.push(
  page(
    6,
    'Typography',
    `
  <div style="position:absolute;left:64px;top:120px"><p class="label">Typography</p><h2 class="title" style="font-size:48px;margin-top:12px">Four voices, one system.</h2></div>
  <div style="position:absolute;left:64px;top:240px;width:1272px;border-top:1px solid ${C.rule}">
    ${typeRow('Space Grotesk', 'Brand & headlines', '400 · 500 · 600 · 700', 'ALFANDHY — Think. Design. Innovate.', 'font-weight:600;letter-spacing:-.01em')}
    ${typeRow('Sora', 'Display', '500 · 600 · 700', 'I create at the intersection.', 'font-weight:600;letter-spacing:-.03em')}
    ${typeRow('Inter', 'Body text', '400 · 500 · 600', 'Clear, calm, and readable at every size.', 'font-weight:400;color:' + C.silver)}
    ${typeRow('IBM Plex Mono', 'Labels & metadata', '400 · 500', 'FIG. 01 — C× / 64U GRID', 'font-weight:500;letter-spacing:.08em;color:' + C.lime)}
  </div>`,
  ),
);

// 07 — VARIATIONS & RULES ------------------------------------------------
const varCard = (bg, ring, x, label, border = C.rule) => `
  <div style="border-radius:3px;background:${bg};border:1px solid ${border};height:260px;display:flex;flex-direction:column">
    <div style="flex:1;display:flex;align-items:center;justify-content:center">${markSvg({ ring, x, size: 120 })}</div>
    <p class="label" style="padding:14px 18px;color:${bg === C.midnight || bg === C.graphite ? C.steel : '#3b4350'}">${label}</p>
  </div>`;
const dont = (svg, label) => `
  <div class="card" style="height:190px;display:flex;flex-direction:column">
    <div style="flex:1;display:flex;align-items:center;justify-content:center;position:relative">${svg}
      <svg style="position:absolute;right:12px;top:12px" width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10" fill="none" stroke="#ff6b6b" stroke-width="1.5"/><path d="M7 7l8 8M15 7l-8 8" stroke="#ff6b6b" stroke-width="1.5"/></svg>
    </div>
    <p class="label" style="padding:12px 16px">${label}</p>
  </div>`;
boards.push(
  page(
    7,
    'Variations & Rules',
    `
  <div style="position:absolute;left:64px;top:120px"><p class="label">Colour variations</p></div>
  <div style="position:absolute;left:64px;top:160px;width:1272px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px">
    ${varCard(C.midnight, C.paper, C.lime, 'Primary — on Midnight')}
    ${varCard(C.paper, C.midnight, C.midnight, 'Mono dark — on Paper')}
    ${varCard(C.lime, C.midnight, C.midnight, 'Mono dark — on Lime')}
    ${varCard(C.graphite, C.paper, C.paper, 'Mono light — on Graphite')}
  </div>
  <div style="position:absolute;left:64px;top:470px;width:620px">
    <p class="label" style="margin-bottom:16px">Clear space &amp; minimum size</p>
    <div class="card" style="height:300px;display:flex;align-items:center;justify-content:space-around;padding:0 30px">
      <div style="position:relative;width:200px;height:200px;outline:1px dashed ${C.lime};outline-offset:0">
        <div style="position:absolute;inset:40px;outline:1px solid ${C.rule}">${markSvg({ size: 120 })}</div>
        <span class="mono lime" style="position:absolute;top:12px;left:50%;transform:translateX(-50%);font-size:12px">x</span>
        <span class="mono lime" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:12px">x</span>
      </div>
      <div style="display:flex;align-items:flex-end;gap:26px">
        <div style="text-align:center">${markSvg({ size: 16 })}<p class="mono" style="font-size:11px;color:${C.steel};margin-top:10px">16px</p></div>
        <div style="text-align:center">${markSvg({ size: 24 })}<p class="mono" style="font-size:11px;color:${C.steel};margin-top:10px">24px</p></div>
        <div style="text-align:center">${markSvg({ size: 48 })}<p class="mono" style="font-size:11px;color:${C.steel};margin-top:10px">48px</p></div>
      </div>
    </div>
    <p class="muted" style="font-size:14px;margin-top:12px">x = ring thickness × 2.5 (20u). Icon minimum 16 px; lockup minimum 96 px wide.</p>
  </div>
  <div style="position:absolute;left:716px;top:470px;width:620px">
    <p class="label" style="margin-bottom:16px">Don't</p>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">
      ${dont(`<div style="transform:rotate(90deg)">${markSvg({ size: 90 })}</div>`, 'Rotate')}
      ${dont(markSvg({ size: 90, x: '#ff5fa2' }), 'Recolour ×')}
      ${dont(`<div style="transform:scaleX(1.45)">${markSvg({ size: 80 })}</div>`, 'Stretch')}
      ${dont(markSvg({ size: 90, ring: C.paper, x: C.lime, bg: '#e9ece4' }).replace('<svg', '<svg style="border-radius:4px"'), 'Lime on light')}
      ${dont(`<svg width="90" height="90" viewBox="0 0 64 64"><path d="${RING}" fill="${C.paper}"/><g fill="${C.lime}" transform="translate(-18 0)">${X}</g></svg>`, 'Move the ×')}
      ${dont(`<div style="filter:drop-shadow(0 0 10px ${C.lime})">${markSvg({ size: 90 })}</div>`, 'Add effects')}
    </div>
  </div>`,
  ),
);

// 08 — APPLICATIONS -------------------------------------------------------
const icon = (s, r) =>
  `<div style="width:${s}px;height:${s}px;border-radius:${r}px;background:${C.midnight};border:1px solid ${C.rule};display:flex;align-items:center;justify-content:center">${markSvg({ size: s * 0.78 })}</div>`;
boards.push(
  page(
    8,
    'Applications',
    `
  <div style="position:absolute;left:64px;top:120px"><p class="label">Applications</p><h2 class="title" style="font-size:48px;margin-top:12px">From favicon to business card.</h2></div>
  <!-- app icons -->
  <div class="card" style="position:absolute;left:64px;top:250px;width:620px;height:330px;padding:30px">
    <p class="label">App icon &amp; favicon</p>
    <div style="display:flex;align-items:flex-end;gap:26px;margin-top:40px">
      ${icon(180, 40)}${icon(96, 22)}${icon(64, 14)}${icon(32, 7)}${icon(16, 4)}
    </div>
  </div>
  <!-- avatar -->
  <div class="card" style="position:absolute;left:704px;top:250px;width:632px;height:330px;padding:30px;display:flex;gap:30px;align-items:center">
    <div style="width:200px;height:200px;border-radius:50%;background:${C.midnight};border:1px solid ${C.rule};display:flex;align-items:center;justify-content:center;flex-shrink:0">${markSvg({ size: 140 })}</div>
    <div>
      <p class="label">Social profile</p>
      <p class="h" style="font-size:28px;margin-top:12px">Alfandhy</p>
      <p class="muted" style="font-size:15px;margin-top:6px">Creative Enthusiast × Tech Creative</p>
      <p class="mono lime" style="font-size:13px;margin-top:14px">@alfandhyyy · alfandhy.my.id</p>
    </div>
  </div>
  <!-- business card front/back -->
  <div style="position:absolute;left:64px;top:610px;width:1272px;height:340px;display:flex;gap:40px;align-items:center;justify-content:center;background:${C.graphite};border:1px solid ${C.rule};border-radius:3px">
    <div style="width:470px;height:270px;border-radius:10px;background:${C.midnight};position:relative;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.45)">
      <div class="grid" style="background-size:22px 22px;opacity:.9"></div>
      <div style="position:absolute;left:36px;top:36px">${lockupH(40)}</div>
      <p class="label" style="position:absolute;left:36px;bottom:32px;font-size:11px">Think<span class="lime">.</span> Design<span class="lime">.</span> Innovate<span class="lime">.</span></p>
      <svg style="position:absolute;right:-60px;bottom:-60px" width="220" height="220" viewBox="0 0 64 64" opacity=".12">${markGroup(C.paper, C.lime)}</svg>
    </div>
    <div style="width:470px;height:270px;border-radius:10px;background:${C.paper};color:${C.midnight};position:relative;box-shadow:0 30px 60px rgba(0,0,0,.45);padding:34px">
      <p class="head" style="font-size:24px;font-weight:600">Alfandhy, S.T.</p>
      <p class="mono" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5b6370;margin-top:6px">Creative Enthusiast × Tech Creative</p>
      <div class="mono" style="position:absolute;left:34px;bottom:30px;font-size:12px;line-height:1.8;color:#2a3039">halo@alfandhy.my.id<br>alfandhy.my.id<br>Polewali Mandar, Indonesia</div>
      <div style="position:absolute;right:30px;bottom:30px">${markSvg({ ring: C.midnight, x: C.midnight, size: 54 })}</div>
    </div>
  </div>`,
  ),
);

// 09 — GRAPHIC LANGUAGE ----------------------------------------------------
let pattern = '';
for (let row = 0; row < 7; row++)
  for (let col = 0; col < 9; col++) {
    const on = (row * 3 + col * 5) % 11 === 0;
    pattern += `<g transform="translate(${col * 64 + 32} ${row * 64 + 32})"><path d="M-6 -6L6 6M6 -6L-6 6" stroke="${on ? C.lime : '#2c333d'}" stroke-width="2.4" stroke-linecap="square"/></g>`;
  }
boards.push(
  page(
    9,
    'Graphic Language',
    `
  <div style="position:absolute;left:64px;top:120px"><p class="label">Graphic language</p><h2 class="title" style="font-size:48px;margin-top:12px">The × as a system.</h2></div>
  <div class="card" style="position:absolute;left:64px;top:250px;width:600px;height:700px;overflow:hidden">
    <svg width="600" height="460" viewBox="0 0 576 448" preserveAspectRatio="xMidYMid slice">${pattern}</svg>
    <div style="padding:28px;border-top:1px solid ${C.rule}">
      <p class="label" style="color:${C.paper}">× grid pattern</p>
      <p class="muted" style="font-size:15px;margin-top:10px;line-height:1.6">A field of quiet crosses with a few lime signals — used for backgrounds, section dividers, and social templates.</p>
    </div>
  </div>
  <div style="position:absolute;left:684px;top:250px;width:652px;height:700px;display:grid;grid-template-rows:1fr 1fr;gap:20px">
    <div class="card" style="padding:40px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
      <p class="label"><span class="lime">●</span>&nbsp; Creative <span class="lime">×</span> Tech</p>
      <p class="title" style="font-size:52px">Think<span class="lime">.</span><br>Design<span class="lime">.</span><br>Innovate<span class="lime">.</span></p>
    </div>
    <div class="card" style="padding:32px;display:grid;grid-template-columns:1fr 1fr;gap:22px">
      ${[
        ['FIG. 01 — C×', 'Figure labels'],
        ['01 / 10', 'Index numbers'],
        ['● NOW BUILDING', 'Status dot'],
        ['64U · 270° · r22', 'Technical metadata'],
      ]
        .map(
          ([a, b]) =>
            `<div style="border-top:1px solid ${C.rule};padding-top:14px"><p class="mono" style="font-size:17px;letter-spacing:.1em">${a.replace('●', `<span class="lime">●</span>`).replace('×', '<span class="lime">×</span>')}</p><p class="label" style="margin-top:8px">${b}</p></div>`,
        )
        .join('')}
    </div>
  </div>`,
  ),
);

// 10 — CLOSING --------------------------------------------------------------
boards.push(
  page(
    10,
    'Thank you',
    `<div class="grid fade"></div>
  <div style="position:absolute;left:50%;top:445px;width:620px;height:620px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(166,240,120,.12),transparent 62%)"></div>
  <div style="position:absolute;left:0;right:0;top:250px;display:flex;flex-direction:column;align-items:center;text-align:center">
    ${markSvg({ size: 260 })}
    <p class="head" style="font-size:44px;font-weight:700;letter-spacing:.2em;margin-top:56px">ALFANDHY</p>
    <p class="label" style="margin-top:16px">Think<span class="lime">.</span> Design<span class="lime">.</span> Innovate<span class="lime">.</span></p>
    <p class="title" style="font-size:30px;margin-top:70px;color:${C.silver}">Thank you for watching.</p>
  </div>`,
  ),
);

boards.forEach((html, i) => writeFileSync(new URL(`board-${String(i + 1).padStart(2, '0')}.html`, outDir), html));
console.log(`boards: ${boards.length} HTML files`);
