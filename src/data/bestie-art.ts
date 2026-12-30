// The three friendship badges (owner, 2026-12-30: "our own ones, we're building a brand here"):
// GrAte Apex characters drawn by us, not the phone's emojis and not another app's set.
//   Study buddy   an open book with a face and a gold spark
//   Close friend  two peaks ("apex") side by side under one gold star
//   Bestie        a heart wearing the graduation cap from our logo
// Plain SVG text on a 48 × 48 board, so it can be drawn anywhere and tested.

export type BestieLevelId = 'buddy' | 'close' | 'bestie';

const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${body}</svg>`;
const INK = '#14213D';
const GOLD = '#FFC107';
/** Two eyes, a smile and rosy cheeks, centred on x with the eyes at y. */
const face = (x: number, y: number, s = 1) =>
  `<circle cx="${x - 5 * s}" cy="${y}" r="${2 * s}" fill="${INK}"/><circle cx="${x + 5 * s}" cy="${y}" r="${2 * s}" fill="${INK}"/>` +
  `<path d="M${x - 3.5 * s} ${y + 4 * s}q${3.5 * s} ${3.5 * s} ${7 * s} 0" stroke="${INK}" stroke-width="${1.8 * s}" fill="none" stroke-linecap="round"/>` +
  `<circle cx="${x - 8 * s}" cy="${y + 3.6 * s}" r="${1.8 * s}" fill="#FF6B81" opacity=".65"/><circle cx="${x + 8 * s}" cy="${y + 3.6 * s}" r="${1.8 * s}" fill="#FF6B81" opacity=".65"/>`;

export const BESTIE_ART: Record<BestieLevelId, string> = {
  buddy: svg(
    `<path d="M24 14C19 9.5 11 9 3.500 11.500V39C11 36.500 19 37.500 24 42C29 37.500 37 36.500 44.500 39V11.500C37 9 29 9.500 24 14Z" fill="#1565C0" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"/>` +
    `<path d="M24 16.500C20 13 13.500 12.500 7 14V35C13.500 34 20 35 24 38C28 35 34.500 34 41 35V14C34.500 12.500 28 13 24 16.500Z" fill="#FFF8E7"/>` +
    face(24, 23) +
    `<path d="M39.500 1.500l1.800 4.700 4.700 1.800-4.700 1.800-1.800 4.700-1.800-4.700-4.700-1.800 4.700-1.800Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.400" stroke-linejoin="round"/>`),
  close: svg(
    `<path d="M2 42 15 16q2-3.500 4 0L32 42Z" fill="#26C6A6" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"/>` +
    `<path d="M18 42 31 14q2-3.500 4 0L46 42Z" fill="#4F8BFF" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"/>` +
    `<path d="M15 16q2-3.500 4 0l3.500 7-3-1.500-2.500 2.500-2.500-2.500-3 1.500Z" fill="#FFFFFF"/><path d="M31 14q2-3.500 4 0l3.300 7.500-3-1.500-2.300 2.500-2.500-2.500-2.500 1.500Z" fill="#FFFFFF"/>` +
    face(15.500, 31.500, 0.750) + face(33, 31.500, 0.750) +
    `<path d="M24 1.500l2.100 4.600 4.900.6-3.600 3.400.9 4.900-4.300-2.400-4.300 2.400.9-4.900-3.600-3.400 4.900-.6Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.400" stroke-linejoin="round"/>`),
  bestie: svg(
    `<path d="M24 45C9 35.500 3 28.500 3 20.500C3 14 8 9.500 13.500 9.500C18.500 9.500 22 12.500 24 16C26 12.500 29.500 9.500 34.500 9.500C40 9.500 45 14 45 20.500C45 28.500 39 35.500 24 45Z" fill="#FF4D6D" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"/>` +
    face(24, 25, 1.150) +
    `<path d="M15 11v5.500q9 4 18 0V11Z" fill="${INK}"/><path d="M24 1.500 42 8.500 24 15.500 6 8.500Z" fill="#1E3A8A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M24 8.500 38.500 11V19" stroke="${GOLD}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38.500" cy="20.500" r="2.600" fill="${GOLD}"/>`),
};
