// Shapes shared by several lesson pictures.
export const polar = (cx, cy, r, deg, sy = 1) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * sy * Math.sin(deg * Math.PI / 180)].map((v) => +v.toFixed(2));
export const range = (n) => [...Array(n).keys()];

const ATOMS = { C: ['#4a5164', 11], H: ['#e9eef8', 7.5], O: ['#ee3f4d', 11.5], N: ['#3f74f2', 13], Cl: ['#2fbf5b', 14] };
/** A ball-and-stick molecule: atoms [x, y, element], bonds [from, to, order]. */
export function molecule(k, atoms, bonds) {
  const sticks = bonds.map(([a, b, order = 1]) => {
    const [x1, y1] = atoms[a]; const [x2, y2] = atoms[b];
    const len = Math.hypot(x2 - x1, y2 - y1); const nx = -(y2 - y1) / len; const ny = (x2 - x1) / len;
    const at = order === 1 ? [0] : order === 2 ? [-3.6, 3.6] : [-5.6, 0, 5.6];
    return at.map((o) => k.bond(+(x1 + nx * o).toFixed(2), +(y1 + ny * o).toFixed(2), +(x2 + nx * o).toFixed(2), +(y2 + ny * o).toFixed(2), order === 1 ? 5.5 : 4.2)).join('');
  }).join('');
  return k.raise(sticks + atoms.map(([x, y, el]) => {
    const [c, r] = ATOMS[el];
    return k.ball(x, y, r, c) + (el === 'C' || el === 'H' ? '' : k.text(x, y + r * 0.42, el, el === 'Cl' ? 13 : 14));
  }).join(''));
}

/** White graph paper with axes; the origin is at (22, 74), 1 unit = 1 px, y up. */
export const paper = (k, more = '') => k.raise(k.box(11, 11, 74, 74, 9, k.lin(['#ffffff', '#dfe3ff']))) + k.line([34, 46, 58, 70].map((v) => `M${v} 18V74M22 ${v - 8}H78`).join(''), '#c9cef2', 0.8) + more
  + k.line('M22 19V74H78', '#39408c', 2.6) + k.path('M22 14l3.6 6.500h-7.200zM83 74l-6.500-3.600v7.200z', '#39408c');
export const curve = (f, a, b, n = 40) => 'M' + range(n + 1).map((i) => { const x = a + ((b - a) * i) / n; return `${(22 + x).toFixed(1)} ${(74 - f(x)).toFixed(1)}`; }).join('L');
export const PINK = '#e2366f'; export const TEAL = '#12a37f'; export const GOLD = '#ffc93c'; export const BLUE = '#3f74f2'; export const ORANGE = '#ef7d1a';

/** A sheet of paper with nothing on it. */
export const sheet = (k, x = 14, y = 12, w = 68, h = 72) => k.raise(k.box(x, y, w, h, 8, k.lin(['#ffffff', '#e4e9f5'])));

/** A double layer of phospholipids across the tile, its middle at height y. */
export function bilayer(k, y, skip = () => false) {
  const xs = range(10).map((i) => 3 + i * 10).filter((x) => !skip(x));
  return xs.map((x) => k.line(`M${x - 2} ${y - 13}q-1.500 6 0 11M${x + 2} ${y - 13}q1.500 6 0 11M${x - 2} ${y + 13}q-1.500 -6 0 -11M${x + 2} ${y + 13}q1.500 -6 0 -11`, '#ffe3a1', 1.900)).join('')
    + xs.map((x) => k.ball(x, y - 16, 4.900, '#ff9a4d') + k.ball(x, y + 16, 4.900, '#ff9a4d')).join('');
}

/** Cells in a ring around a lumen. */
export function ring(k, cx, cy, outer, inner, n, cell, lumen) {
  const wedge = range(n).map((i) => {
    const a = (360 / n) * i; const b = a + 360 / n;
    const p = [polar(cx, cy, outer, a), polar(cx, cy, outer, b), polar(cx, cy, inner, b), polar(cx, cy, inner, a)];
    const [nx, ny] = polar(cx, cy, inner + (outer - inner) * 0.66, (a + b) / 2);
    return `<path d="M${p[0]}A${outer} ${outer} 0 0 1 ${p[1]}L${p[2]}A${inner} ${inner} 0 0 0 ${p[3]}Z" fill="${cell}" stroke="#a83a74" stroke-width="1.200"/>` + k.ball(nx, ny, 3.900, '#6a3fb5');
  }).join('');
  return wedge + k.oval(cx, cy, inner, inner, lumen);
}

const BACKBONE = 13;
/** An upright double helix. */
export function helix(k, cx, y0, y1, a = '#5cc8ff', b = '#ffcb3d', amp = BACKBONE) {
  const wave = (s, from, to) => 'M' + range(25).map((i) => { const y = from + ((to - from) * i) / 24; return `${(cx + s * amp * Math.sin(((y - y0) / 28) * Math.PI)).toFixed(1)} ${y.toFixed(1)}`; }).join('L');
  const rungs = [];
  for (let y = y0 + 5; y < y1; y += 5.6) { const w = amp * Math.sin(((y - y0) / 28) * Math.PI); if (Math.abs(w) > 4) rungs.push(k.line(`M${(cx - w).toFixed(1)} ${y}H${cx}`, '#ff8fb8', 2.8) + k.line(`M${cx} ${y}H${(cx + w).toFixed(1)}`, '#8df0c0', 2.8)); }
  const turns = [];
  for (let y = y0, i = 0; y < y1; y += 28, i += 1) { const end = Math.min(y + 28, y1); const over = i % 2 ? 1 : -1; turns.push(k.tube(wave(-over, y, end), over === 1 ? a : b, 5.6), k.tube(wave(over, y, end), over === 1 ? b : a, 5.6)); }
  return k.raise(rungs.join('') + turns.join(''));
}

export function chromosome(k, x, y, c, s = 1, short = 1, bands = true) {
  const arm = (dx, dy) => `M${x} ${y}Q${x + dx * 0.35 * s} ${y + dy * 0.45 * s} ${x + dx * s} ${y + dy * s}`;
  const d = arm(-10, -25 * short) + arm(10, -25 * short) + arm(-10, 29) + arm(10, 29);
  const marks = bands ? [[-8.200, -18 * short], [8.200, -18 * short], [-7, 17], [7, 17], [-9.300, 25], [9.300, 25]].map(([dx, dy]) => k.line(`M${x + dx * s - 3.600 * s} ${y + dy * s}h${7.200 * s}`, '#ffffff', 2.600 * s, 'opacity=".6" stroke-linecap="butt"')).join('') : '';
  return k.line(d, '#3a1030', 12.500 * s) + k.line(d, c, 10 * s) + marks + k.ball(x, y, 4.200 * s, '#fff3c4');
}
