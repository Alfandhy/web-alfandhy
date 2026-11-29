// Writes editable SVG logo masters to brand-identity/svg/.
import { mkdirSync, writeFileSync } from 'node:fs';
import { C, markGroup } from './mark.mjs';

const out = new URL('../svg/', import.meta.url);
mkdirSync(out, { recursive: true });

const head = (w, h, title) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n  <title>${title}</title>\n`;
const FONT_HEAD = `font-family="'Space Grotesk', 'Bahnschrift', sans-serif"`;
const FONT_MONO = `font-family="'IBM Plex Mono', 'Consolas', monospace"`;

const files = {
  // Icon / monogram
  'cx-mark-color-on-dark.svg': head(64, 64, 'C× mark — colour, for dark backgrounds') + `  ${markGroup(C.paper, C.lime)}\n</svg>\n`,
  'cx-mark-mono-dark.svg': head(64, 64, 'C× mark — mono dark, for light backgrounds') + `  ${markGroup(C.midnight, C.midnight)}\n</svg>\n`,
  'cx-mark-mono-light.svg': head(64, 64, 'C× mark — mono light, for dark backgrounds') + `  ${markGroup(C.paper, C.paper)}\n</svg>\n`,
  'cx-app-icon.svg':
    head(512, 512, 'C× app / social profile icon') +
    `  <rect id="background" width="512" height="512" fill="${C.midnight}"/>\n  <g transform="translate(256 256) scale(6.4) translate(-32 -32)">${markGroup(C.paper, C.lime)}</g>\n</svg>\n`,
  'cx-favicon.svg':
    head(64, 64, 'C× favicon') +
    `  <rect id="background" width="64" height="64" rx="12" fill="${C.midnight}"/>\n  <g transform="translate(32 32) scale(0.86) translate(-32 -32)">${markGroup(C.paper, C.lime)}</g>\n</svg>\n`,

  // Lockups (text kept editable — requires Space Grotesk / IBM Plex Mono installed)
  'alfandhy-lockup-horizontal.svg':
    head(420, 64, 'ALFANDHY — horizontal lockup') +
    `  <g id="mark">${markGroup(C.paper, C.lime)}</g>\n  <text id="wordmark" x="86" y="44" ${FONT_HEAD} font-size="30" font-weight="600" letter-spacing="5.4" fill="${C.paper}">ALFANDHY</text>\n</svg>\n`,
  'alfandhy-lockup-stacked.svg':
    head(320, 230, 'ALFANDHY — stacked lockup') +
    `  <g id="mark" transform="translate(112 0) scale(1.5)">${markGroup(C.paper, C.lime)}</g>\n  <text id="wordmark" x="160" y="170" text-anchor="middle" ${FONT_HEAD} font-size="36" font-weight="600" letter-spacing="6.5" fill="${C.paper}">ALFANDHY</text>\n  <text id="descriptor" x="160" y="214" text-anchor="middle" ${FONT_MONO} font-size="13" font-weight="500" letter-spacing="2.6" fill="${C.silver}">CREATIVE <tspan fill="${C.lime}">×</tspan> TECH</text>\n</svg>\n`,
  'creative-x-tech-wordmark.svg':
    head(560, 64, 'CREATIVE × TECH — primary wordmark') +
    `  <text id="wordmark" x="0" y="44" ${FONT_HEAD} font-size="34" font-weight="600" letter-spacing="6" fill="${C.paper}">CREATIVE <tspan fill="${C.lime}" font-weight="400">×</tspan> TECH</text>\n</svg>\n`,
};

for (const [name, svg] of Object.entries(files)) writeFileSync(new URL(name, out), svg);
console.log(`masters: ${Object.keys(files).length} SVG files`);
