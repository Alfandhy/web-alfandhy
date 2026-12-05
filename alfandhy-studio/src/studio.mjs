// Alfandhy Studio — builds the whole S-Arc identity kit:
//   svg/      editable masters (mark, lockups, thumbnail template)
//   assets/   ready-to-upload PNG/JPG for shops and social
//   boards/   brand-system presentation boards (2800 × 2100 JPG)
// Run: node alfandhy-studio/src/studio.mjs   (needs internet for Google Fonts)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { markSvg as parentMark } from '../../brand-identity/src/mark.mjs';
import { C, markGroup, markSvg, WAYS, S_TOP, S_BOT, S_X } from './marks.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = (d) => (mkdirSync(root + d, { recursive: true }), root + d + '/');
const SVG = dir('svg');
const ASSETS = dir('assets');
const BOARDS = dir('boards');
const BUILD = dir('build');

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!CHROME) throw new Error('Chrome or Edge not found');

const INK2 = '#3b4350';
const MUTED = '#5d6570';
const LINE = '#D5D8D2';
const PAPER2 = '#E9EBE6';
const TAG = 'Design assets · Templates · Vectors';

// ── helpers ───────────────────────────────────────────────────────────────
const FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@400;500&family=Sora:wght@600;700&family=Space+Grotesk:wght@500;600&display=block" rel="stylesheet">';
const BASE_CSS = `*{box-sizing:border-box;margin:0;padding:0}
body{overflow:hidden;color:${C.midnight};font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.label{font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:${MUTED}}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:500;text-transform:uppercase}
.head{font-family:'Space Grotesk',sans-serif;font-weight:600}
.disp{font-family:Sora,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:1.02}
.tile{border-radius:4px;display:flex;align-items:center;justify-content:center}`;
const html = (w, h, body, bg = C.paper) =>
  `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${BASE_CSS}
html,body{width:${w}px;height:${h}px;background:${bg}}</style></head><body>${body}</body></html>`;

const shoot = (name, doc, w, h, { scale = 2, transparent = false } = {}) => {
  const file = `${BUILD}${name}.html`;
  const png = `${BUILD}${name}.png`;
  writeFileSync(file, doc);
  execFileSync(
    CHROME,
    ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--force-device-scale-factor=${scale}`, `--window-size=${w},${h}`,
      '--virtual-time-budget=10000', ...(transparent ? ['--default-background-color=00000000'] : []), `--screenshot=${png}`, pathToFileURL(file).href],
    { stdio: 'ignore' },
  );
  return png;
};
const jpg = { quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' };

/** HTML lockup: mark + ALFANDHY / STUDIO. `size` = mark height in px. */
const lockupH = (size, { s = C.midnight, x = s, ink = C.midnight, sub = MUTED } = {}) => `
  <div style="display:flex;align-items:center;gap:${size * 0.16}px">
    ${markSvg({ s, x, size })}
    <div>
      <div class="head" style="font-size:${size * 0.42}px;letter-spacing:.16em;line-height:1;color:${ink}">ALFANDHY</div>
      <div class="mono" style="margin-top:${size * 0.11}px;font-size:${size * 0.2}px;letter-spacing:.62em;color:${sub}">Studio</div>
    </div>
  </div>`;
const lockupV = (size, { s = C.midnight, x = s, ink = C.midnight, sub = MUTED } = {}) => `
  <div style="display:flex;flex-direction:column;align-items:center">
    ${markSvg({ s, x, size })}
    <div class="head" style="margin-top:${size * 0.12}px;font-size:${size * 0.3}px;letter-spacing:.16em;margin-right:-.16em;line-height:1;color:${ink}">ALFANDHY</div>
    <div class="mono" style="margin-top:${size * 0.09}px;font-size:${size * 0.14}px;letter-spacing:.62em;margin-right:-.62em;color:${sub}">Studio</div>
  </div>`;

const gridBg = (step, alpha, color = '16,19,24') =>
  `background-image:linear-gradient(to right,rgba(${color},${alpha}) 1px,transparent 1px),linear-gradient(to bottom,rgba(${color},${alpha}) 1px,transparent 1px);background-size:${step}px ${step}px`;

// ── 1. SVG masters ────────────────────────────────────────────────────────
const head = (w, h, title) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n  <title>${title}</title>\n`;
const F_HEAD = `font-family="'Space Grotesk', 'Bahnschrift', sans-serif" font-weight="600"`;
const F_MONO = `font-family="'IBM Plex Mono', 'Consolas', monospace" font-weight="500"`;
const F_DISP = `font-family="'Sora', 'Segoe UI', sans-serif" font-weight="700"`;

const masters = {
  's-mark-primary-on-lime.svg': head(64, 64, 'Alfandhy Studio S× — primary, on Lime') + `  <rect id="background" width="64" height="64" fill="${C.lime}"/>\n  ${markGroup(C.midnight)}\n</svg>\n`,
  's-mark-ink.svg': head(64, 64, 'S× mark — ink, transparent') + `  ${markGroup(C.midnight)}\n</svg>\n`,
  's-mark-signal-on-dark.svg': head(64, 64, 'S× mark — paper + lime ×, for dark backgrounds') + `  ${markGroup(C.paper, C.lime)}\n</svg>\n`,
  's-mark-white.svg': head(64, 64, 'S× mark — mono white') + `  ${markGroup(C.paper)}\n</svg>\n`,
  'studio-lockup-horizontal.svg':
    head(470, 64, 'ALFANDHY STUDIO — horizontal lockup') +
    `  <g id="mark">${markGroup(C.midnight)}</g>\n  <text id="wordmark" x="72" y="34" ${F_HEAD} font-size="27" letter-spacing="4.3" fill="${C.midnight}">ALFANDHY</text>\n  <text id="descriptor" x="73" y="55" ${F_MONO} font-size="12.8" letter-spacing="7.9" fill="${MUTED}">STUDIO</text>\n</svg>\n`,
  'studio-lockup-stacked.svg':
    head(320, 250, 'ALFANDHY STUDIO — stacked lockup') +
    `  <g id="mark" transform="translate(112 0) scale(1.5)">${markGroup(C.midnight)}</g>\n  <text id="wordmark" x="160" y="168" text-anchor="middle" ${F_HEAD} font-size="34" letter-spacing="5.4" fill="${C.midnight}">ALFANDHY</text>\n  <text id="descriptor" x="160" y="206" text-anchor="middle" ${F_MONO} font-size="14" letter-spacing="8.7" fill="${MUTED}">STUDIO</text>\n</svg>\n`,
  // Editable 4:3 product thumbnail (3000 × 2250). Replace the texts and drop the product art into #artwork.
  'product-thumbnail-template.svg':
    head(3000, 2250, 'Alfandhy Studio — product thumbnail template (4:3)') +
    `  <rect id="background" width="3000" height="2250" fill="${C.paper}"/>
  <rect id="artwork" x="1260" y="150" width="1590" height="1950" rx="24" fill="${PAPER2}"/>
  <text id="artwork-hint" x="2055" y="1140" text-anchor="middle" ${F_MONO} font-size="44" letter-spacing="8" fill="${MUTED}">PLACE PRODUCT ART HERE</text>
  <g id="brand" transform="translate(150 150) scale(2)">${markGroup(C.midnight)}</g>
  <text id="brand-name" x="300" y="228" ${F_MONO} font-size="40" letter-spacing="10" fill="${MUTED}">ALFANDHY STUDIO</text>
  <text id="title" ${F_DISP} font-size="168" letter-spacing="-5" fill="${C.midnight}"><tspan x="150" y="1060">Product</tspan><tspan x="150" y="1240">Title</tspan></text>
  <text id="subtitle" x="150" y="1400" ${F_MONO} font-size="48" letter-spacing="8" fill="${INK2}">SUBTITLE · 00 ITEMS</text>
  <rect id="badge-bg" x="150" y="1860" width="560" height="110" rx="10" fill="${C.lime}"/>
  <text id="badge" x="430" y="1932" text-anchor="middle" ${F_MONO} font-size="44" letter-spacing="6" fill="${C.midnight}">FORMAT · FORMAT</text>
</svg>\n`,
};
for (const [n, s] of Object.entries(masters)) writeFileSync(SVG + n, s);

// ── 2. Assets ─────────────────────────────────────────────────────────────
// Avatars (circle-safe: mark at 62 % of the canvas)
for (const [k, w] of Object.entries({ lime: WAYS.lime, dark: WAYS.dark, paper: WAYS.paper })) {
  const s = 1080, kf = 0.62;
  const t = `translate(${s / 2} ${s / 2}) scale(${(s * kf) / 64}) translate(-32 -32)`;
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}"><rect width="${s}" height="${s}" fill="${w.bg}"/><g transform="${t}">${markGroup(w.s, w.x)}</g></svg>`))
    .png().toFile(`${ASSETS}avatar-${k}-1080.png`);
}
// Transparent marks
const markPng = (s, x) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 64 64">${markGroup(s, x)}</svg>`);
await sharp(markPng(C.midnight, C.midnight)).png().toFile(`${ASSETS}s-mark-ink-2048.png`);
await sharp(markPng(C.paper, C.lime)).png().toFile(`${ASSETS}s-mark-signal-2048.png`);
await sharp(markPng(C.paper, C.paper)).png().toFile(`${ASSETS}s-mark-white-2048.png`);

// Lockups / watermarks, transparent
for (const [k, o] of [['ink', { s: C.midnight }], ['white', { s: C.paper, x: C.lime, ink: C.paper, sub: C.silver }]]) {
  const p = shoot(`lockup-${k}`, html(1200, 400, `<div style="height:400px;display:flex;align-items:center;justify-content:center">${lockupH(260, o)}</div>`, 'transparent'), 1200, 400, { transparent: true });
  await sharp(p).trim({ threshold: 1 }).extend({ top: 60, bottom: 60, left: 60, right: 60, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${ASSETS}lockup-${k}.png`);
}

// Etsy shop banner 3360 × 840 (big banner). Content kept in the centre for mobile crops.
const etsy = html(
  1680,
  420,
  `<div style="position:relative;width:1680px;height:420px;background:${C.lime};overflow:hidden">
    <div style="position:absolute;inset:0;${gridBg(35, 0.08)}"></div>
    <svg style="position:absolute;left:-60px;top:-90px;opacity:.10" width="600" height="600" viewBox="0 0 64 64">${markGroup(C.midnight)}</svg>
    <svg style="position:absolute;right:-40px;top:-60px;opacity:.10" width="540" height="540" viewBox="0 0 64 64">${markGroup(C.midnight)}</svg>
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:56px">
      ${lockupH(150, { sub: INK2 })}
      <div style="width:2px;height:120px;background:${C.midnight};opacity:.25"></div>
      <div>
        <div class="disp" style="font-size:46px">Ready-to-use<br>design assets.</div>
        <div class="mono" style="margin-top:16px;font-size:15px;letter-spacing:.2em;color:${INK2}">${TAG}</div>
      </div>
    </div>
  </div>`,
);
await sharp(shoot('etsy-banner', etsy, 1680, 420)).jpeg(jpg).toFile(`${ASSETS}etsy-banner-3360x840.jpg`);

// Cover 1280 × 720 (Gumroad / Creative Market / Payhip profile cover)
const cover = html(
  1280,
  720,
  `<div style="position:relative;width:1280px;height:720px;background:${C.midnight};overflow:hidden">
    <div style="position:absolute;inset:0;${gridBg(40, 0.05, '255,255,255')}"></div>
    <div style="position:absolute;left:640px;top:360px;width:900px;height:900px;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(166,240,120,.14),transparent 60%)"></div>
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
      ${lockupV(190, { s: C.paper, x: C.lime, ink: C.paper, sub: C.silver })}
      <div class="mono" style="margin-top:42px;font-size:15px;letter-spacing:.22em;color:${C.lime}">${TAG}</div>
    </div>
  </div>`,
);
await sharp(shoot('cover', cover, 1280, 720, { scale: 1 })).png().toFile(`${ASSETS}cover-1280x720.png`);

// Thumbnail template preview (rendered from the SVG master so they never drift)
await sharp(shoot('thumb', html(1500, 1125, `<img src="${pathToFileURL(SVG + 'product-thumbnail-template.svg').href}" width="1500" height="1125">`), 1500, 1125))
  .png().toFile(`${ASSETS}product-thumbnail-template-preview.png`);

// ── 3. Boards (1400 × 1050 @2×) ──────────────────────────────────────────
const TOTAL = 6;
const chrome = (n, section, dark = false) => {
  const c = dark ? C.steel : MUTED;
  return `<div style="position:absolute;left:64px;right:64px;top:48px;display:flex;justify-content:space-between"><span class="label" style="color:${c}">Alfandhy Studio — Brand identity</span><span class="label" style="color:${c}"><b style="font-weight:500;color:${dark ? C.lime : C.midnight}">${String(n).padStart(2, '0')}</b> / ${String(TOTAL).padStart(2, '0')} — ${section}</span></div>
  <div style="position:absolute;left:64px;right:64px;bottom:44px;display:flex;justify-content:space-between"><span class="label" style="color:${c}">S× mark · 2026</span><span class="label" style="color:${c}">A sub-brand of ALFANDHY C×</span></div>`;
};
const board = (n, section, body, bg = C.paper, dark = false) =>
  html(1400, 1050, `<div style="position:relative;width:1400px;height:1050px;overflow:hidden;background:${bg}">${body}${chrome(n, section, dark)}</div>`, bg);

const boards = [];

// 01 Cover
boards.push(['cover', board(1, 'Cover', `
  <div style="position:absolute;inset:0;${gridBg(56, 0.07)}"></div>
  <svg style="position:absolute;left:40px;top:150px" width="720" height="720" viewBox="0 0 64 64">${markGroup(C.midnight)}</svg>
  <div style="position:absolute;left:760px;top:330px;width:560px">
    <p class="label" style="color:${INK2}">Brand identity · 2026</p>
    <h1 class="disp" style="margin-top:20px;font-size:84px">Alfandhy<br>Studio</h1>
    <p class="head" style="margin-top:26px;font-size:26px;font-weight:500">Ready-to-use design assets.</p>
    <p class="mono" style="margin-top:16px;font-size:14px;letter-spacing:.18em;color:${INK2}">${TAG}</p>
  </div>`, C.lime)]);

// 02 Concept — family
boards.push(['concept', board(2, 'Concept', `
  <div style="position:absolute;left:64px;top:118px;width:760px">
    <p class="label">The idea</p>
    <h2 class="disp" style="margin-top:16px;font-size:60px">Same geometry.<br>A new letter.</h2>
    <p style="margin-top:22px;font-size:18px;line-height:1.6;color:${INK2};max-width:56ch">ALFANDHY is the person: portfolio, tech and ideas, signed with a C and a ×. Alfandhy Studio is the shop: files people buy and use. Its mark reuses the C× ring — the same 8-unit stroke, the same 45° cuts — and bends it into an S. The × stays in the mouth of the letter, where it sits in the parent mark.</p>
  </div>
  <div style="position:absolute;left:64px;top:560px;right:64px;display:grid;grid-template-columns:1fr 120px 1fr;gap:0;align-items:center">
    <div class="tile" style="height:380px;background:${C.midnight};flex-direction:column;gap:26px">${parentMark({ size: 200 })}<span class="mono" style="font-size:13px;letter-spacing:.18em;color:${C.silver}">ALFANDHY · the person</span></div>
    <div style="text-align:center" class="disp"><span style="font-size:56px;color:${MUTED}">→</span></div>
    <div class="tile" style="height:380px;background:${C.lime};flex-direction:column;gap:26px">${markSvg({ size: 200 })}<span class="mono" style="font-size:13px;letter-spacing:.18em;color:${INK2}">ALFANDHY STUDIO · the shop</span></div>
  </div>`)]);

// 03 Construction
const r = 1000; // svg drawing size in 64 units below
let grid = '';
for (let i = 0; i <= 64; i += 2) {
  const strong = i % 8 === 0;
  const c = strong ? '#c6cac3' : '#e0e3dc';
  const w = strong ? 0.07 : 0.04;
  grid += `<line x1="${i}" y1="0" x2="${i}" y2="64" stroke="${c}" stroke-width="${w}"/><line x1="0" y1="${i}" x2="64" y2="${i}" stroke="${c}" stroke-width="${w}"/>`;
}
const guide = (cx, cy) => `
  <circle cx="${cx}" cy="${cy}" r="15" fill="none" stroke="${C.midnight}" stroke-width=".1" stroke-dasharray=".5 .4"/>
  <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${C.midnight}" stroke-width=".1" stroke-dasharray=".5 .4"/>
  <circle cx="${cx}" cy="${cy}" r="11" fill="none" stroke="#2f7d1f" stroke-width=".1" stroke-dasharray=".15 .3"/>
  <circle cx="${cx}" cy="${cy}" r=".55" fill="#2f7d1f"/>`;
boards.push(['construction', board(3, 'Construction', `
  <svg style="position:absolute;left:64px;top:112px" width="760" height="760" viewBox="0 0 64 64">
    <rect width="64" height="64" fill="#fbfbf9"/>${grid}
    <path fill="${C.midnight}" opacity=".9" d="${S_TOP} ${S_BOT}"/><g fill="${C.lime}">${S_X}</g>
    ${guide(30, 21)}${guide(30, 43)}
    <g stroke="#2f7d1f" stroke-width=".09"><line x1="30" y1="21" x2="${30 + 19 * Math.SQRT1_2}" y2="${21 - 19 * Math.SQRT1_2}"/><line x1="30" y1="43" x2="${30 - 19 * Math.SQRT1_2}" y2="${43 + 19 * Math.SQRT1_2}"/></g>
    <line x1="43" y1="12" x2="43" y2="30" stroke="#2f7d1f" stroke-width=".07" stroke-dasharray=".3 .3"/><line x1="34" y1="21" x2="52" y2="21" stroke="#2f7d1f" stroke-width=".07" stroke-dasharray=".3 .3"/>
  </svg>
  <div style="position:absolute;left:870px;top:118px;width:466px">
    <p class="label">Grid &amp; geometry</p>
    <h2 class="disp" style="margin-top:16px;font-size:52px">Two arcs,<br>one stroke.</h2>
    <p style="margin-top:18px;font-size:16px;line-height:1.6;color:${INK2}">Built on the parent 64-unit grid, so S× and C× share weight and rhythm at every size.</p>
    <div class="mono" style="margin-top:22px;display:flex;flex-direction:column;gap:8px;font-size:12px;letter-spacing:.06em;color:${INK2};text-transform:none">
      <span><span style="display:inline-block;width:26px;border-top:1.5px dotted #2f7d1f;vertical-align:middle;margin-right:10px"></span>r 11 centreline</span>
      <span><span style="display:inline-block;width:26px;border-top:1.5px dashed ${C.midnight};vertical-align:middle;margin-right:10px"></span>r 15 / r 7 edges</span>
      <span><span style="display:inline-block;width:26px;border-top:1.5px solid #2f7d1f;vertical-align:middle;margin-right:10px"></span>45° end cuts</span>
    </div>
    <dl style="margin-top:26px;border-top:1px solid ${LINE}">
      ${[
        ['Stroke', '8u — identical to the C× ring'],
        ['Upper arc', 'Centre (30, 21) · 225° sweep'],
        ['Lower arc', 'Centre (30, 43) · 225° sweep'],
        ['Join', 'Edge to edge at (30, 32)'],
        ['×', 'Centre (43, 21) · 5u bars · 6.5u reach'],
      ].map(([k, v]) => `<div style="display:grid;grid-template-columns:120px 1fr;padding:12px 0;border-bottom:1px solid ${LINE}"><dt class="label" style="font-size:11.5px">${k}</dt><dd style="font-size:15px">${v}</dd></div>`).join('')}
    </dl>
  </div>`)]);

// 04 Logo system & rules
const wayTile = (w) => `<div style="display:flex;flex-direction:column;gap:10px"><div class="tile" style="height:180px;background:${w.bg};${w.bg === C.paper ? `border:1px solid ${LINE}` : ''}">${markSvg({ s: w.s, x: w.x, size: 110 })}</div><span class="label" style="font-size:11px">${w.name}</span></div>`;
boards.push(['logo-system', board(4, 'Logo system', `
  <div style="position:absolute;left:64px;top:112px;right:64px;display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:16px">
    <div class="tile" style="height:300px;border:1px solid ${LINE};flex-direction:column;gap:20px">${markSvg({ size: 150 })}<span class="label" style="font-size:11px">Mark</span></div>
    <div class="tile" style="height:300px;border:1px solid ${LINE};flex-direction:column;gap:32px">${lockupH(120)}<span class="label" style="font-size:11px">Horizontal lockup</span></div>
    <div class="tile" style="height:300px;border:1px solid ${LINE};flex-direction:column;gap:18px">${lockupV(100)}<span class="label" style="font-size:11px">Stacked lockup</span></div>
  </div>
  <div style="position:absolute;left:64px;top:452px;right:64px"><p class="label" style="margin-bottom:14px">Colourways</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${Object.values(WAYS).map(wayTile).join('')}</div></div>
  <div style="position:absolute;left:64px;top:750px;right:64px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div style="border:1px solid ${LINE};border-radius:4px;height:200px;display:flex;align-items:center;justify-content:space-around;padding:0 30px">
      <div style="position:relative;width:150px;height:150px;outline:1px dashed #2f7d1f">
        <div style="position:absolute;inset:25px;outline:1px solid ${LINE}">${markSvg({ size: 100 })}</div>
      </div>
      <div style="width:200px"><p class="label">Clear space</p><p style="margin-top:8px;font-size:14px;line-height:1.5;color:${INK2}">Keep ¼ of the mark height free on every side.</p></div>
    </div>
    <div style="border:1px solid ${LINE};border-radius:4px;height:200px;display:flex;align-items:center;justify-content:space-around;padding:0 30px">
      <div style="display:flex;align-items:flex-end;gap:28px">
        ${[16, 24, 48].map((s) => `<div style="text-align:center">${markSvg({ size: s })}<p class="mono" style="margin-top:8px;font-size:11px;color:${MUTED}">${s}px</p></div>`).join('')}
      </div>
      <div style="width:220px"><p class="label">Minimum size</p><p style="margin-top:8px;font-size:14px;line-height:1.5;color:${INK2}">Mark 16 px on screen, 6 mm in print. Lockup 120 px wide.</p></div>
    </div>
  </div>`)]);

// 05 Colour & type
const sw = (name, hex, role, rgb, ink = C.midnight, border = false) => `
  <div style="border-radius:4px;background:${hex};color:${ink};height:250px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;${border ? `border:1px solid ${LINE}` : ''}">
    <div><div class="head" style="font-size:22px">${name}</div><div class="mono" style="margin-top:6px;font-size:11px;letter-spacing:.06em;text-transform:none;opacity:.8">${role}</div></div>
    <div class="mono" style="font-size:12px;letter-spacing:.04em;line-height:1.7">${hex}<br>RGB ${rgb}</div>
  </div>`;
boards.push(['colour-type', board(5, 'Colour & type', `
  <div style="position:absolute;left:64px;top:112px;right:64px">
    <p class="label">Colour — the parent palette, turned up</p>
    <div style="margin-top:14px;display:grid;grid-template-columns:2fr 1.4fr 1fr 1fr 1fr;gap:14px">
      ${sw('Signal Lime', C.lime, 'Home colour · fields, badges', '166 240 120')}
      ${sw('Paper', C.paper, 'Pages, thumbnails', '244 245 242', C.midnight, true)}
      ${sw('Midnight', C.midnight, 'Ink · mark · headlines', '16 19 24', C.paper)}
      ${sw('Graphite', C.graphite, 'Dark covers', '24 29 36', C.paper)}
      ${sw('Steel', C.steel, 'Metadata', '141 149 159', C.midnight)}
    </div>
    <div style="margin-top:14px;display:flex;height:14px;border-radius:2px;overflow:hidden"><span style="flex:40;background:${C.lime}"></span><span style="flex:30;background:${PAPER2}"></span><span style="flex:22;background:${C.midnight}"></span><span style="flex:5;background:${C.graphite}"></span><span style="flex:3;background:${C.steel}"></span></div>
    <div class="mono" style="margin-top:8px;display:flex;font-size:11px;color:${MUTED}"><span style="flex:40">40%</span><span style="flex:30">30%</span><span style="flex:22">22%</span><span style="flex:5">5%</span><span style="flex:3;text-align:right">3%</span></div>
  </div>
  <div style="position:absolute;left:64px;top:530px;right:64px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px">
    ${[
      ['Sora 700', 'Product titles', `<span class="disp" style="font-size:64px">Aa</span>`],
      ['Space Grotesk 600', 'Wordmark · UI', `<span class="head" style="font-size:64px">Aa</span>`],
      ['Inter 400', 'Descriptions', `<span style="font-size:64px">Aa</span>`],
      ['IBM Plex Mono 500', 'Formats · counts · labels', `<span class="mono" style="font-size:56px;text-transform:none">Aa</span>`],
    ].map(([f, u, s], i) => `<div style="border:1px solid ${LINE};border-radius:4px;height:300px;padding:22px;display:flex;flex-direction:column;justify-content:space-between">${s}<p class="${['disp', 'head', '', 'mono'][i]}" style="font-size:${[26, 22, 17, 13][i]}px;line-height:1.3;color:${INK2};${i === 3 ? 'letter-spacing:.14em' : ''}">${['100 Packaging Dielines', 'ALFANDHY STUDIO', 'Ready-to-use design assets for print and screen.', 'Format · 00 items'][i]}</p><div><div class="head" style="font-size:18px">${f}</div><div class="label" style="margin-top:6px;font-size:11px">${u}</div></div></div>`).join('')}
  </div>`)]);

// 06 In the shop
boards.push(['in-the-shop', board(6, 'In the shop', `
  <div style="position:absolute;left:64px;top:112px;right:64px">
    <p class="label" style="margin-bottom:12px">Etsy shop banner · 3360 × 840</p>
    <div style="height:318px;border-radius:4px;overflow:hidden"><img src="${pathToFileURL(ASSETS + 'etsy-banner-3360x840.jpg').href}" style="width:100%;display:block"></div>
  </div>
  <div style="position:absolute;left:64px;top:500px;right:64px;display:grid;grid-template-columns:210px 1fr 1fr;gap:16px">
    <div><p class="label" style="margin-bottom:12px">Shop avatar</p>
      <div style="border:1px solid ${LINE};border-radius:4px;height:400px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px">
        ${['lime', 'dark', 'paper'].map((k) => `<img src="${pathToFileURL(ASSETS + `avatar-${k}-1080.png`).href}" width="96" height="96" style="border-radius:50%;${k === 'paper' ? `outline:1px solid ${LINE}` : ''}">`).join('')}
      </div></div>
    <div><p class="label" style="margin-bottom:12px">Product thumbnail template · 4:3</p>
      <img src="${pathToFileURL(ASSETS + 'product-thumbnail-template-preview.png').href}" style="width:100%;border-radius:4px;outline:1px solid ${LINE}"></div>
    <div><p class="label" style="margin-bottom:12px">Cover · 1280 × 720</p>
      <img src="${pathToFileURL(ASSETS + 'cover-1280x720.png').href}" style="width:100%;border-radius:4px;display:block">
      <div style="margin-top:16px;height:120px;border-radius:4px;background:linear-gradient(135deg,#6d7a86,#2c3640);position:relative;overflow:hidden">
        <img src="${pathToFileURL(ASSETS + 'lockup-white.png').href}" style="position:absolute;right:16px;bottom:14px;height:34px;opacity:.75">
        <span class="label" style="position:absolute;left:16px;top:14px;color:#dfe3e8">Watermark on preview</span>
      </div></div>
  </div>`)]);

for (const [i, [name, doc]] of boards.entries()) {
  const base = `${String(i + 1).padStart(2, '0')}-${name}`;
  await sharp(shoot(`board-${base}`, doc, 1400, 1050)).jpeg(jpg).toFile(`${BOARDS}${base}.jpg`);
  console.log('board', base);
}
console.log('done');
