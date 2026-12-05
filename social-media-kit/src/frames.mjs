// C× profile-photo frames — transparent PNG overlays (1080 × 1080).
// Every element stays inside the 540 px circle, so nothing is lost when a
// platform crops the avatar to a circle.
//
//   node social-media-kit/src/frames.mjs                 → frames + previews
//   node social-media-kit/src/frames.mjs path/to/photo   → also framed avatars of that photo
//
// Needs internet for Google Fonts (text on frames B and C).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { basename, extname, resolve } from 'node:path';
import sharp from 'sharp';
import { C, markGroup } from '../../brand-identity/src/mark.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = (d) => (mkdirSync(root + d, { recursive: true }), root + d + '/');
const OUT = dir('profile-frames');
const BUILD = dir('build');
const S = 1080, M = S / 2;

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!CHROME) throw new Error('Chrome or Edge not found');

const r = (n) => Math.round(n * 100) / 100;
const pt = (rad, deg) => [r(M + rad * Math.cos((deg * Math.PI) / 180)), r(M + rad * Math.sin((deg * Math.PI) / 180))];
const sector = (ri, ro, a0, a1) => {
  const sweep = a1 > a0 ? 1 : 0, large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${pt(ro, a0)} A${ro} ${ro} 0 ${large} ${sweep} ${pt(ro, a1)} L${pt(ri, a1)} A${ri} ${ri} 0 ${large} ${1 - sweep} ${pt(ri, a0)} Z`;
};
const cross = (cx, cy, reach, t, fill) => {
  const len = r(reach * Math.SQRT2 + t);
  const bar = (d) => `<rect x="${r(cx - len / 2)}" y="${r(cy - t / 2)}" width="${len}" height="${t}" fill="${fill}" transform="rotate(${d} ${cx} ${cy})"/>`;
  return bar(45) + bar(-45);
};

// ── A · Ring — the C× itself wraps the photo ──────────────────────────────
// 270° ring opening right with butt ends on the 45° radials, lime × in the mouth.
const frameA = `
  <path fill="${C.paper}" d="${sector(466, 540, -45, -315)}"/>
  ${cross(986, M, 52, 50, C.midnight)}${cross(986, M, 52, 40, C.lime)}`;

// ── B · Signal band — full Midnight band with the brand line set around it ─
const LINE_B = `ALFANDHY <tspan fill="${C.lime}">×</tspan> CREATIVE ENTHUSIAST <tspan fill="${C.lime}">×</tspan> TECH CREATIVE <tspan fill="${C.lime}">×</tspan> THINK. DESIGN. INNOVATE. <tspan fill="${C.lime}">×</tspan>`;
const PLAIN_B = LINE_B.replace(/<[^>]+>/g, '');
const SPACING_B = r((2 * Math.PI * 497 - 24 - PLAIN_B.length * 0.6 * 32) / PLAIN_B.length);
const frameB = `
  <defs><path id="bandB" d="M${M} ${M + 497} A497 497 0 0 1 ${M} ${M - 497} A497 497 0 0 1 ${M} ${M + 497}"/></defs>
  <path fill="${C.midnight}" fill-rule="evenodd" d="M${M} ${M - 540} A540 540 0 1 1 ${M - 0.01} ${M - 540} Z M${M} ${M - 454} A454 454 0 1 0 ${M + 0.01} ${M - 454} Z"/>
  <circle cx="${M}" cy="${M}" r="455" fill="none" stroke="${C.lime}" stroke-width="4"/>
  <text font-family="'IBM Plex Mono', monospace" font-weight="500" font-size="32" fill="${C.paper}" dominant-baseline="middle" letter-spacing="${SPACING_B}">
    <textPath href="#bandB">${LINE_B}</textPath>
  </text>`;

// ── C · Lime arc — light touch: lime arc lower-left + C× badge lower-right ─
// Text runs along the bottom and reads upright (path drawn right-to-left in angle).
const frameC = `
  <defs><path id="arcC" d="M${pt(499, 212)} A499 499 0 0 0 ${pt(499, 98)}"/></defs>
  <path fill="${C.lime}" d="${sector(458, 540, 92, 218)}"/>
  <text font-family="'Space Grotesk', sans-serif" font-weight="600" font-size="38" fill="${C.midnight}" dominant-baseline="middle" letter-spacing="9" text-anchor="middle">
    <textPath href="#arcC" startOffset="50%">CREATIVE × TECH</textPath>
  </text>
  <circle cx="${pt(452, 45)[0]}" cy="${pt(452, 45)[1]}" r="84" fill="${C.midnight}" stroke="${C.paper}" stroke-width="6"/>
  <g transform="translate(${pt(452, 45)[0] - 56} ${pt(452, 45)[1] - 56}) scale(1.75)">${markGroup(C.paper, C.lime)}</g>`;

const FRAMES = { 'a-ring': frameA, 'b-signal-band': frameB, 'c-lime-arc': frameC };

const page = (svg) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&family=Space+Grotesk:wght@600&display=block" rel="stylesheet">
<style>*{margin:0;padding:0}html,body{width:${S}px;height:${S}px;background:transparent;overflow:hidden}</style></head>
<body><svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${svg}</svg></body></html>`;

const shoot = (name, html) => {
  const file = `${BUILD}frame-${name}.html`, png = `${BUILD}frame-${name}.png`;
  writeFileSync(file, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', `--window-size=${S},${S}`,
    '--virtual-time-budget=10000', '--default-background-color=00000000', `--screenshot=${png}`, pathToFileURL(file).href], { stdio: 'ignore' });
  return png;
};

const circleMask = Buffer.from(`<svg width="${S}" height="${S}"><circle cx="${M}" cy="${M}" r="${M}"/></svg>`);
const photoSquare = (p) => sharp(p).resize(S, S, { fit: 'cover', position: 'attention' }).toBuffer();
const compose = async (photo, frame) => sharp(await photoSquare(photo)).composite([{ input: frame }]).png().toBuffer();

const frames = {};
for (const [name, svg] of Object.entries(FRAMES)) {
  const png = await sharp(shoot(name, page(svg))).resize(S, S, { kernel: 'lanczos3' }).png().toBuffer();
  frames[name] = png;
  writeFileSync(`${OUT}frame-${name}.png`, png);
  writeFileSync(`${OUT}frame-${name}.svg`, `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${svg}</svg>\n`);
}

// Preview sheet: each frame on the site portrait, cropped to a circle like a profile.
const portrait = fileURLToPath(new URL('../../public/alfandhy-portrait.jpg', import.meta.url));
const tiles = [];
for (const name of Object.keys(FRAMES)) {
  const c = await compose(portrait, frames[name]);
  const round = await sharp(c).composite([{ input: circleMask, blend: 'dest-in' }]).png().toBuffer();
  tiles.push(await sharp(round).resize(600, 600).png().toBuffer());
}
await sharp({ create: { width: 2040, height: 720, channels: 4, background: C.graphite } })
  .composite(tiles.map((input, i) => ({ input, left: 60 + i * 660, top: 60 })))
  .jpeg({ quality: 90 }).toFile(`${OUT}preview.jpg`);

// Optional: frame the user's own photo
const photo = process.argv[2];
if (photo) {
  const base = basename(photo, extname(photo));
  for (const name of Object.keys(FRAMES))
    writeFileSync(`${OUT}${base}-${name}.png`, await compose(resolve(photo), frames[name]));
  console.log(`framed ${photo} → profile-frames/${base}-*.png`);
}
console.log('frames written to', OUT);
