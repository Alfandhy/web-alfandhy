// Renders build/board-XX.html → behance/XX-name.jpg (2800 × 2100) with headless Chrome.
// Needs internet for Google Fonts. Run: node brand-identity/src/render.mjs
import { execFileSync } from 'node:child_process';
import { readdirSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!CHROME) throw new Error('Chrome or Edge not found');

const build = fileURLToPath(new URL('../build/', import.meta.url));
const out = fileURLToPath(new URL('../behance/', import.meta.url));
mkdirSync(out, { recursive: true });

const names = ['cover', 'concept', 'construction', 'logo-system', 'colour', 'typography', 'variations-rules', 'applications', 'graphic-language', 'thank-you'];

for (const f of readdirSync(build).filter((f) => f.endsWith('.html')).sort()) {
  const n = Number(f.match(/\d+/)[0]);
  const png = `${build}${f.replace('.html', '.png')}`;
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=2',
    '--window-size=1400,1050',
    '--virtual-time-budget=10000',
    `--screenshot=${png}`,
    pathToFileURL(build + f).href,
  ], { stdio: 'ignore' });
  const jpg = `${out}${String(n).padStart(2, '0')}-${names[n - 1]}.jpg`;
  await sharp(png).jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(jpg);
  console.log('rendered', jpg);
}
