// C× mark geometry — single source of truth for every master and board.
// 64-unit grid, centre (32,32). Ring: centreline r22, 8u thick (r18–r26),
// 270° sweep opening to the right (butt ends on the 45° radials).
// ×: two 5.5u bars with square ends, centred at (50,32), 12u reach.
export const C = {
  midnight: '#101318',
  graphite: '#181D24',
  graphite2: '#1F252E',
  rule: '#272D36',
  paper: '#F4F5F2',
  silver: '#AEB4BE',
  steel: '#8D959F',
  lime: '#A6F078',
};

const r = (n) => Math.round(n * 1000) / 1000;
const k = Math.SQRT1_2;
const o1 = [r(32 + 26 * k), r(32 - 26 * k)];
const o2 = [r(32 + 26 * k), r(32 + 26 * k)];
const i2 = [r(32 + 18 * k), r(32 + 18 * k)];
const i1 = [r(32 + 18 * k), r(32 - 18 * k)];

/** Filled ring (annular sector) — no strokes, so it scales and edits cleanly. */
export const RING = `M${o1} A26 26 0 1 0 ${o2} L${i2} A18 18 0 1 1 ${i1} Z`;

const barLen = r(12 * Math.SQRT2 + 5.5);
const bar = (deg) =>
  `<rect x="${r(50 - barLen / 2)}" y="29.25" width="${barLen}" height="5.5" transform="rotate(${deg} 50 32)"/>`;
export const X = `${bar(45)}${bar(-45)}`;

/** Inner SVG content of the mark (64×64 coordinate space). */
export const markGroup = (ring = C.paper, x = C.lime) =>
  `<g id="ring" fill="${ring}"><path d="${RING}"/></g><g id="x" fill="${x}">${X}</g>`;

/** Standalone inline <svg>. */
export const markSvg = ({ ring = C.paper, x = C.lime, size = 64, cls = '', bg } = {}) =>
  `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${
    bg ? `<rect width="64" height="64" fill="${bg}"/>` : ''
  }${markGroup(ring, x)}</svg>`;
