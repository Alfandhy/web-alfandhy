// Alfandhy Studio — S-Arc mark (S×). Single source of truth for every master,
// asset and board. Same 64-unit grid and 8-unit stroke as the parent C× mark.
//
//   Upper arc  centre (30,21), centreline r11, 225° from -45° round to 90°
//   Lower arc  centre (30,43), centreline r11, 225° from -90° round to 135°
//   The arcs meet edge to edge at (30,32); every free end is cut on a 45° radial,
//   exactly like the C× ring.
//   ×          centre (43,21) in the mouth of the upper arc — the C× gesture,
//              5u bars with 6.5u reach.
import { C } from '../../brand-identity/src/mark.mjs';
export { C };

const r = (n) => Math.round(n * 1000) / 1000;
const pt = (cx, cy, rad, deg) => [r(cx + rad * Math.cos((deg * Math.PI) / 180)), r(cy + rad * Math.sin((deg * Math.PI) / 180))];

/** Filled annular sector from a0 to a1 (degrees, screen space, y down). */
const sector = (cx, cy, rc, w, a0, a1) => {
  const ro = rc + w / 2, ri = rc - w / 2;
  const sweep = a1 > a0 ? 1 : 0;
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${pt(cx, cy, ro, a0)} A${ro} ${ro} 0 ${large} ${sweep} ${pt(cx, cy, ro, a1)} L${pt(cx, cy, ri, a1)} A${ri} ${ri} 0 ${large} ${1 - sweep} ${pt(cx, cy, ri, a0)} Z`;
};

const xBars = (cx, cy, reach, t) => {
  const len = r(reach * Math.SQRT2 + t);
  const bar = (d) => `<rect x="${r(cx - len / 2)}" y="${r(cy - t / 2)}" width="${len}" height="${t}" transform="rotate(${d} ${cx} ${cy})"/>`;
  return bar(45) + bar(-45);
};

export const S_TOP = sector(30, 21, 11, 8, -45, -270);
export const S_BOT = sector(30, 43, 11, 8, -90, 135);
export const S_X = xBars(43, 21, 6.5, 5);

/** Inner SVG of the mark in 64×64 space. */
export const markGroup = (s = C.midnight, x = s) =>
  `<path id="s" fill="${s}" d="${S_TOP} ${S_BOT}"/><g id="x" fill="${x}">${S_X}</g>`; // one path: no seam at the join

export const markSvg = ({ s = C.midnight, x = s, size = 64, bg } = {}) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${bg ? `<rect width="64" height="64" fill="${bg}"/>` : ''}${markGroup(s, x)}</svg>`;

/** Colourways. Lime is the studio's home colour; × turns lime only on dark. */
export const WAYS = {
  lime: { bg: C.lime, s: C.midnight, x: C.midnight, name: 'Primary — on Lime' },
  paper: { bg: C.paper, s: C.midnight, x: C.midnight, name: 'Ink — on Paper' },
  dark: { bg: C.midnight, s: C.paper, x: C.lime, name: 'Signal — on Midnight' },
  mono: { bg: C.graphite, s: C.paper, x: C.paper, name: 'Mono light — on Graphite' },
};
