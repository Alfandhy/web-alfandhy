// Profile banners for Behance (3200 × 410) and LinkedIn (1584 × 396).
// Run: node brand-identity/src/banners.mjs   (needs internet for Google Fonts)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { C, markGroup, markSvg, X } from './mark.mjs';

const build = fileURLToPath(new URL('../build/', import.meta.url));
const out = fileURLToPath(new URL('../banners/', import.meta.url));
mkdirSync(build, { recursive: true });
mkdirSync(out, { recursive: true });

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!CHROME) throw new Error('Chrome or Edge not found');

const page = (w, h, body) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@400;500&family=Sora:wght@600;700&family=Space+Grotesk:wght@500;600&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:${w}px;height:${h}px;overflow:hidden;background:${C.midnight};color:${C.paper};font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.b{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:${C.midnight}}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.04) 1px,transparent 1px)}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:500;text-transform:uppercase}
.head{font-family:'Space Grotesk',sans-serif;font-weight:600}
.disp{font-family:Sora,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:1}
.lime{color:${C.lime}}.silver{color:${C.silver}}.steel{color:${C.steel}}
</style></head><body><div class="b">${body}</div></body></html>`;

// Small × pattern tile (lime crosses on a 64u grid), used as a faded texture.
const xTile = (size, opacity) =>
  `url('data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><g fill="${C.lime}" opacity="${opacity}" transform="translate(32 32) scale(.32) translate(-50 -32)">${X}</g></svg>`,
  ).replace(/'/g, '%27')}')`;

// ── Behance — 1600 × 205 css → 3200 × 410 ─────────────────────────────────
// Profile banner crops hard on narrow screens: everything important sits in the centre ~900px.
const behance = page(
  1600,
  205,
  `<div class="grid" style="background-size:32px 32px;mask-image:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent)"></div>
  <div style="position:absolute;inset:0;background-image:${xTile(64, 0.35)};background-size:64px 64px;background-position:16px 6px;mask-image:linear-gradient(90deg,#000,transparent 24%,transparent 76%,#000);-webkit-mask-image:linear-gradient(90deg,#000 0,transparent 26%,transparent 74%,#000 100%)"></div>
  <div style="position:absolute;left:800px;top:102px;width:760px;height:380px;transform:translate(-50%,-50%);background:radial-gradient(ellipse,rgba(166,240,120,.13),transparent 65%)"></div>
  <div style="position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:34px">
    ${markSvg({ size: 84 })}
    <div>
      <div class="head" style="font-size:40px;letter-spacing:.2em;line-height:1">ALFANDHY</div>
      <div class="mono silver" style="margin-top:12px;font-size:12.5px;letter-spacing:.2em">Creative Enthusiast <span class="lime">×</span> Tech Creative</div>
    </div>
    <div style="width:1px;height:78px;background:${C.rule};margin:0 6px"></div>
    <div>
      <div class="disp" style="font-size:30px">Think. Design. <span class="lime">Innovate.</span></div>
      <div class="mono steel" style="margin-top:12px;font-size:12.5px;letter-spacing:.2em">alfandhy.my.id</div>
    </div>
  </div>`,
);

// ── LinkedIn — 1584 × 396 css (rendered 2×, saved at 1584 × 396 and 3168 × 792) ──
// The profile photo covers the lower-left; copy sits on the right.
const linkedin = page(
  1584,
  396,
  `<div class="grid" style="background-size:44px 44px;mask-image:linear-gradient(90deg,transparent 0,#000 45%);-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 45%)"></div>
  <div style="position:absolute;left:300px;top:150px;width:900px;height:900px;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(166,240,120,.12),transparent 60%)"></div>
  <svg style="position:absolute;left:40px;top:-150px;opacity:.9" width="520" height="520" viewBox="0 0 64 64">
    <g fill="none" stroke="${C.rule}" stroke-width=".1"><circle cx="32" cy="32" r="30" stroke-dasharray=".35 .7"/></g>
    ${markGroup('#262D37', C.lime)}
  </svg>
  <div style="position:absolute;right:88px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;text-align:right">
    <div class="mono steel" style="font-size:14px;letter-spacing:.22em;display:flex;align-items:center;gap:12px">
      <span style="width:8px;height:8px;border-radius:50%;background:${C.lime};display:inline-block"></span>
      Creative Enthusiast <span class="lime">×</span> Tech Creative
    </div>
    <div class="disp" style="margin-top:22px;font-size:76px">Think. Design.<br><span class="lime">Innovate.</span></div>
    <div style="margin-top:26px;display:flex;align-items:center;gap:18px">
      <span class="mono silver" style="font-size:13px;letter-spacing:.16em">Graphic Design · Vector · Creative Tech</span>
      <span style="width:1px;height:16px;background:${C.rule}"></span>
      <span class="mono" style="font-size:13px;letter-spacing:.16em">alfandhy.my.id</span>
    </div>
  </div>`,
);

const shoot = (name, html, w, h) => {
  const file = `${build}banner-${name}.html`;
  const png = `${build}banner-${name}.png`;
  writeFileSync(file, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    `--window-size=${w},${h}`, '--virtual-time-budget=10000', `--screenshot=${png}`, pathToFileURL(file).href], { stdio: 'ignore' });
  return png;
};

const jpg = { quality: 93, mozjpeg: true, chromaSubsampling: '4:4:4' };

const b = shoot('behance', behance, 1600, 205);
await sharp(b).jpeg(jpg).toFile(`${out}behance-banner-3200x410.jpg`);

const l = shoot('linkedin', linkedin, 1584, 396);
await sharp(l).jpeg(jpg).toFile(`${out}linkedin-banner-3168x792.jpg`);
await sharp(l).resize(1584, 396, { kernel: 'lanczos3' }).jpeg(jpg).toFile(`${out}linkedin-banner-1584x396.jpg`);

console.log('banners written to', out);
