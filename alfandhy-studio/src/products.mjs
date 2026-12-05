// Product posts for Instagram / Threads (1080 × 1350, 4:5) in the Alfandhy Studio style,
// plus captions.md. Titles and formats come from the Gumroad listings (pngasset.gumroad.com).
// Run: node alfandhy-studio/src/products.mjs   (needs internet for Google Fonts)
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { C, markSvg } from './marks.mjs';

const root = fileURLToPath(new URL('../products/', import.meta.url));
const COVERS = root + 'covers/';
const OUT = (mkdirSync(root + 'posts', { recursive: true }), root + 'posts/');
const BUILD = (mkdirSync(fileURLToPath(new URL('../build/', import.meta.url)), { recursive: true }), fileURLToPath(new URL('../build/', import.meta.url)));
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
if (!CHROME) throw new Error('Chrome or Edge not found');

const STORE = 'pngasset.gumroad.com';
export const PRODUCTS = [
  { slug: 'packaging-vector-collection', cat: 'Packaging', title: 'Premium Packaging Vector Collection', sub: '10 editable packaging & label templates', badge: '10 templates · Vector',
    blurb: '10 professionally designed packaging templates, ready to customise for your brand. Every design is real, editable vector artwork.', tags: '#packagingdesign #labeldesign #vectortemplates #packaging' },
  { slug: 'lcombb', cat: 'Packaging', title: '100 Packaging Dieline Templates', sub: 'Editable box, pouch & bag dielines', badge: 'EPS + SVG',
    blurb: 'Stop redrawing boxes from scratch. 100 editable packaging dielines you can open in Illustrator, CorelDRAW or Affinity Designer.', tags: '#dieline #packagingdesign #boxtemplate #printready' },
  { slug: 'electronic-components-vector', cat: 'Electronics', title: 'Electronic Components', sub: 'Vector identification guide — 30 parts', badge: '30 parts · EPS + JPG',
    blurb: 'A clean, realistic vector set of 30 essential electronic components, ready for classrooms, labs, presentations and infographics.', tags: '#electronics #stemeducation #vectorillustration #infographic' },
  { slug: 'microcontroller-boards-vector', cat: 'Electronics', title: 'Microcontroller Boards Vector Pack', sub: '28 flat dev boards', badge: '28 boards · EPS',
    blurb: '28 popular microcontroller and development boards, drawn top-down as clean, flat, fully editable vectors. Perfect for Arduino, ESP32 and IoT tutorials.', tags: '#arduino #esp32 #iot #stemeducation' },
  { slug: 'electronic-sensors-vector', cat: 'Electronics', title: 'Electronic Sensors Vector Pack', sub: '51 flat sensor modules', badge: '51 modules · EPS',
    blurb: 'A visual dictionary of 51 electronic sensor modules, drawn as clean, flat, fully editable vectors. Perfect for Arduino & IoT tutorials and STEM classrooms.', tags: '#arduino #sensors #iot #stemeducation' },
  { slug: 'liquid-chrome', cat: 'Streetwear', title: 'LIQUID CHROME', sub: '10 gothic chrome streetwear t-shirt designs', badge: '10 designs · PNG 4500×5400',
    blurb: 'Molten silver for your next drop. 10 gothic streetwear t-shirt designs where dark icons are cast in liquid chrome.', tags: '#streetwear #tshirtdesign #chrome #merchdesign' },
  { slug: 'sportswear-patterns', cat: 'Patterns', title: '100 Modern Sportswear Seamless Patterns', sub: 'Jersey & all-over-print pattern bundle', badge: '100 patterns · SVG, PNG',
    blurb: 'Level up your next jersey drop with 100 modern sportswear patterns: seamless all-over-print (AOP) designs.', tags: '#jerseydesign #seamlesspattern #sportswear #aop' },
  { slug: 'neon-chrome', cat: 'Streetwear', title: 'NEON CHROME', sub: '11 streetwear t-shirt designs', badge: '11 designs · EPS, SVG, PNG',
    blurb: 'Level up your merch drop with NEON CHROME: 11 bold streetwear t-shirt designs built from holographic chrome and neon energy.', tags: '#streetwear #tshirtdesign #neon #merchdesign' },
];

const page = (p, i) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@500&family=Sora:wght@700&family=Space+Grotesk:wght@600&display=block" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:1080px;height:1350px;overflow:hidden;background:${C.paper};color:${C.midnight};font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.mono{font-family:'IBM Plex Mono',monospace;font-weight:500;text-transform:uppercase}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(16,19,24,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(16,19,24,.05) 1px,transparent 1px);background-size:54px 54px}</style></head>
<body><div class="grid"></div>
<div style="position:absolute;left:60px;right:60px;top:56px;display:flex;justify-content:space-between;align-items:center">
  <div style="display:flex;align-items:center;gap:16px">${markSvg({ size: 56 })}<span class="mono" style="font-size:18px;letter-spacing:.26em">Alfandhy Studio</span></div>
  <span class="mono" style="font-size:18px;letter-spacing:.18em;color:#5d6570">${String(i + 1).padStart(2, '0')} / ${String(PRODUCTS.length).padStart(2, '0')}</span>
</div>
<div style="position:absolute;left:60px;right:60px;top:170px">
  <span class="mono" style="display:inline-block;padding:9px 16px;background:${C.midnight};color:${C.lime};font-size:17px;letter-spacing:.2em;border-radius:3px">${p.cat}</span>
  <h1 style="margin-top:26px;font-family:Sora,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:1.02;font-size:${p.title.length > 30 ? 62 : 74}px">${p.title}</h1>
  <p style="margin-top:16px;font-size:28px;color:#3b4350">${p.sub}</p>
</div>
<div style="position:absolute;left:60px;top:620px;width:960px;height:540px">
  <div style="position:absolute;left:18px;top:18px;width:960px;height:540px;background:${C.lime};border-radius:10px"></div>
  <img src="${pathToFileURL(COVERS + p.slug + '.jpg').href}" style="position:relative;width:960px;height:540px;object-fit:cover;border-radius:10px;display:block;outline:2px solid ${C.midnight}">
</div>
<div style="position:absolute;left:60px;right:60px;bottom:60px;display:flex;justify-content:space-between;align-items:center">
  <span class="mono" style="padding:12px 18px;background:${C.lime};font-size:19px;letter-spacing:.12em;border-radius:3px">${p.badge}</span>
  <span class="mono" style="font-size:19px;letter-spacing:.16em">Link in bio <span style="display:inline-block;transform:translateY(1px)">↗</span></span>
</div>
</body></html>`;

for (const [i, p] of PRODUCTS.entries()) {
  const file = `${BUILD}post-${p.slug}.html`, png = `${BUILD}post-${p.slug}.png`;
  writeFileSync(file, page(p, i));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=1080,1350',
    '--virtual-time-budget=10000', `--screenshot=${png}`, pathToFileURL(file).href], { stdio: 'ignore' });
  await sharp(png).resize(1080, 1350, { kernel: 'lanczos3' }).jpeg({ quality: 93, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(`${OUT}${String(i + 1).padStart(2, '0')}-${p.slug}.jpg`);
  console.log('post', p.slug);
}

// Captions — Instagram (link in bio + hashtags) and Threads (clickable link, no hashtags)
const ig = (p) => `${p.title} — ${p.sub}\n\n${p.blurb}\n\nFormat: ${p.badge}\nGet it: link in bio · ${STORE}/l/${p.slug}\n\n${p.tags} #alfandhystudio #designassets`;
const th = (p) => `${p.title} — ${p.sub}\n\n${p.blurb}\n\nFormat: ${p.badge}\nGet it → https://${STORE}/l/${p.slug}`;
writeFileSync(root + 'captions.md',
  `# Product post captions\n\n${PRODUCTS.map((p, i) => `## ${String(i + 1).padStart(2, '0')} · ${p.title}\n\n**Instagram**\n\n\`\`\`\n${ig(p)}\n\`\`\`\n\n**Threads**\n\n\`\`\`\n${th(p)}\n\`\`\`\n`).join('\n')}`);
writeFileSync(root + 'captions.json', JSON.stringify(PRODUCTS.map((p, i) => ({ n: i + 1, slug: p.slug, ig: ig(p), threads: th(p) })), null, 2));
console.log('captions written');
