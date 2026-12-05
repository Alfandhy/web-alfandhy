// Social media kit — profile pictures, transparent logo PNGs and Instagram highlight covers.
// Mark geometry comes from brand-identity/src/mark.mjs (read only, single source of truth).
// Run: node social-media-kit/src/build.mjs   (highlights + lockups need internet for Google Fonts)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { C, markGroup } from '../../brand-identity/src/mark.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = (d) => (mkdirSync(root + d, { recursive: true }), root + d + '/');
const AVATAR = dir('avatar');
const LOGO = dir('logo-png');
const HL = dir('instagram-highlights');
const BUILD = dir('build');

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!CHROME) throw new Error('Chrome or Edge not found');

const png = (buf, file) => sharp(buf).png({ compressionLevel: 9 }).toFile(file);

// ── 1. Profile pictures ────────────────────────────────────────────────────
// Square, solid background. The mark is scaled to 66 % of the canvas so it
// survives the circular crop on Instagram, TikTok, X, LinkedIn, YouTube, WhatsApp.
const VARIANTS = {
  dark: { bg: C.midnight, ring: C.paper, x: C.lime }, // primary
  lime: { bg: C.lime, ring: C.midnight, x: C.midnight },
  light: { bg: C.paper, ring: C.midnight, x: C.midnight },
  graphite: { bg: C.graphite, ring: C.paper, x: C.paper },
};
const avatarSvg = ({ bg, ring, x }, s) => {
  const k = 0.66;
  // Optical centre: the mark's bbox runs ~6–60u, so nudge it 1u left.
  const t = `translate(${s / 2} ${s / 2}) scale(${(s * k) / 64}) translate(-33 -32)`;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><rect width="${s}" height="${s}" fill="${bg}"/><g transform="${t}">${markGroup(ring, x)}</g></svg>`,
  );
};
for (const [name, v] of Object.entries(VARIANTS))
  for (const s of [1080, 800, 400]) await png(avatarSvg(v, s), `${AVATAR}avatar-${name}-${s}.png`);

// ── 2. Transparent logo PNGs (mark only) ───────────────────────────────────
const markPng = (ring, x, s = 2048) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">${markGroup(ring, x)}</svg>`);
await png(markPng(C.paper, C.lime), `${LOGO}cx-mark-color-on-dark-2048.png`);
await png(markPng(C.midnight, C.lime), `${LOGO}cx-mark-color-on-light-2048.png`);
await png(markPng(C.paper, C.paper), `${LOGO}cx-mark-white-2048.png`);
await png(markPng(C.midnight, C.midnight), `${LOGO}cx-mark-black-2048.png`);

// ── 3. HTML renders (need fonts): lockups + highlight covers ───────────────
const FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&family=Space+Grotesk:wght@600&display=block" rel="stylesheet">';
const shoot = (name, html, w, h, transparent = false) => {
  const file = `${BUILD}${name}.html`;
  const out = `${BUILD}${name}.png`;
  writeFileSync(file, html);
  execFileSync(
    CHROME,
    ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`,
      '--virtual-time-budget=10000', ...(transparent ? ['--default-background-color=00000000'] : []), `--screenshot=${out}`, pathToFileURL(file).href],
    { stdio: 'ignore' },
  );
  return out;
};

// Horizontal lockup, transparent, 2400 × 400
const lockup = (color, x) => `<!doctype html><html><head><meta charset="utf-8">${FONTS}
<style>*{margin:0;padding:0}html,body{background:transparent;width:2400px;height:400px;overflow:hidden}
.w{height:400px;display:flex;align-items:center;justify-content:center;gap:100px}
span{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:150px;letter-spacing:.2em;color:${color};margin-right:-.2em}</style></head>
<body><div class="w"><svg width="300" height="300" viewBox="0 0 64 64">${markGroup(color, x)}</svg><span>ALFANDHY</span></div></body></html>`;
for (const [name, color, x] of [['white', C.paper, C.lime], ['black', C.midnight, C.midnight]]) {
  const p = shoot(`lockup-${name}`, lockup(color, x), 2400, 400, true);
  await sharp(p).trim({ threshold: 1 }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${LOGO}alfandhy-lockup-${name}.png`);
}

// Instagram highlight covers, 1080 × 1920. Instagram shows the centre as a circle,
// so the × and label sit inside the middle ~620 px. Labels follow the site navigation.
const HIGHLIGHTS = ['Works', 'Tech & AI', 'Projects', 'Products', 'About', 'Contact'];
const highlight = (label) => `<!doctype html><html><head><meta charset="utf-8">${FONTS}
<style>*{margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;background:${C.midnight}}
.w{position:absolute;left:0;top:0;width:1080px;height:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:64px}
.ring{position:absolute;left:50%;top:50%;width:720px;height:720px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(166,240,120,.12),transparent 62%)}
p{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:${label.length > 7 ? 104 : 128}px;letter-spacing:.12em;margin-right:-.12em;text-transform:uppercase;color:${C.paper}}
</style></head><body><div class="ring"></div><div class="w">
<svg width="230" height="230" viewBox="38 20 24 24"><g fill="${C.lime}">${markGroup(C.lime, C.lime).match(/<g id="x"[^>]*>(.*?)<\/g>/)[1]}</g></svg>
<p>${label.replace('&', '&amp;')}</p></div></body></html>`;
for (const [i, label] of HIGHLIGHTS.entries()) {
  const slug = label.toLowerCase().replace(/[^a-z]+/g, '-');
  const p = shoot(`highlight-${slug}`, highlight(label), 1080, 1920);
  await sharp(p).png({ compressionLevel: 9 }).toFile(`${HL}${String(i + 1).padStart(2, '0')}-${slug}.png`);
}

console.log('social media kit written to', root);
