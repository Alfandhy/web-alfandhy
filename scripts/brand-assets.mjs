// Regenerates raster brand assets from the C× mark.
// Run: node scripts/brand-assets.mjs
// Output: public/apple-touch-icon.png, public/icon-512.png, public/og-default.png,
//         public/alfandhy-portrait.jpg
// Text in the OG image uses system fonts (Bahnschrift / Consolas on Windows,
// falling back to sans-serif / monospace elsewhere).
import sharp from 'sharp';

const BG = '#101318';
const INK = '#F4F5F2';
const INK2 = '#AEB4BE';
const MUTED = '#8D959F';
const RULE = '#272D36';
const LIME = '#A6F078';

// Mark on a 64 grid, centred at (32,32): ring r=19 opening right, lime × in the mouth.
const mark = (stroke = 8) => `
  <path d="M45.4 18.6 A19 19 0 1 0 45.4 45.4" fill="none" stroke="${INK}" stroke-width="${stroke}"/>
  <path d="M41 26.5 L52 37.5 M52 26.5 L41 37.5" fill="none" stroke="${LIME}" stroke-width="5.5" stroke-linecap="square"/>`;

const icon = (size, radius) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="${BG}"/>
  <g transform="translate(32 32) scale(0.82) translate(-32 -32)">${mark()}</g>
</svg>`;

const grid = (w, h, step) => {
  let s = '';
  for (let x = step; x < w; x += step) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`;
  for (let y = step; y < h; y += step) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
  return `<g stroke="#ffffff" stroke-opacity="0.04" stroke-width="1">${s}</g>`;
};

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${LIME}" stop-opacity="0.18"/>
      <stop offset="1" stop-color="${LIME}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${BG}"/>
  ${grid(1200, 630, 48)}
  <circle cx="1050" cy="315" r="220" fill="url(#glow)"/>

  <!-- construction guides -->
  <g stroke="${RULE}" stroke-width="1.5" fill="none">
    <line x1="720" y1="315" x2="1200" y2="315"/>
    <line x1="975" y1="40" x2="975" y2="590"/>
    <circle cx="975" cy="315" r="232" stroke-dasharray="3 8"/>
  </g>
  <g transform="translate(975 315) scale(8.8) translate(-32 -32)">${mark()}</g>

  <g font-family="Consolas, 'IBM Plex Mono', monospace" font-size="20" letter-spacing="3" fill="${MUTED}">
    <text x="72" y="92">CREATIVE <tspan fill="${LIME}">×</tspan> TECH</text>
    <text x="72" y="566">ALFANDHY.MY.ID</text>
  </g>
  <line x1="72" y1="118" x2="560" y2="118" stroke="${RULE}" stroke-width="1.5"/>

  <g font-family="Bahnschrift, 'Space Grotesk', 'Segoe UI', sans-serif" fill="${INK}">
    <text x="68" y="262" font-size="104" font-weight="700" letter-spacing="6">ALFANDHY</text>
    <text x="72" y="336" font-size="40" font-weight="400" fill="${INK2}">Creative Enthusiast <tspan fill="${LIME}">×</tspan> Tech Creative</text>
    <text x="72" y="470" font-size="30" font-weight="600" letter-spacing="6">THINK<tspan fill="${LIME}">.</tspan> DESIGN<tspan fill="${LIME}">.</tspan> INNOVATE<tspan fill="${LIME}">.</tspan></text>
  </g>
</svg>`;

await sharp(Buffer.from(icon(180, 0))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(icon(512, 0))).png().toFile('public/icon-512.png');
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-default.png');
await sharp('src/assets/images/alfandhy.png').resize(800).jpeg({ quality: 82, mozjpeg: true }).toFile('public/alfandhy-portrait.jpg');
console.log('brand assets written');
