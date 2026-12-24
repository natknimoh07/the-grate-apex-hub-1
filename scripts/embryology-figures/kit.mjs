// A small SVG drawing kit for the embryology pictures (our own schematic drawings, made from the
// lessons' own text; owner, 2026-12-23: "finish all these"). Everything is plain SVG on a white page.
export const INK = '#1f2937';
export const MUTED = '#6b7280';
export const LINE = '#9ca3af';
export const C = {
  blue: ['#2563eb', '#dbeafe'],
  red: ['#dc2626', '#fee2e2'],
  green: ['#047857', '#d1fae5'],
  amber: ['#b45309', '#fef3c7'],
  purple: ['#6d28d9', '#ede9fe'],
  teal: ['#0f766e', '#ccfbf1'],
  pink: ['#be185d', '#fce7f3'],
  grey: ['#4b5563', '#f3f4f6'],
};
const FONT = 'Helvetica, Arial, sans-serif';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const n = (v) => Math.round(v * 10) / 10;

export const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${FONT}">` +
  `<rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;

/** Text, with "\n" for new lines. anchor: start | middle | end. Bold with b:true. */
export function text(x, y, str, { size = 16, fill = INK, anchor = 'start', b = false, lh = 1.28, italic = false } = {}) {
  const lines = String(str).split('\n');
  const tspans = lines
    .map((l, i) => `<tspan x="${n(x)}" dy="${i === 0 ? 0 : n(size * lh)}">${esc(l)}</tspan>`)
    .join('');
  return `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${b ? ' font-weight="700"' : ''}${italic ? ' font-style="italic"' : ''}>${tspans}</text>`;
}

export const rect = (x, y, w, h, { fill = 'none', stroke = 'none', r = 10, sw = 2, dash = '' } = {}) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const circle = (cx, cy, r, { fill = 'none', stroke = 'none', sw = 2, dash = '' } = {}) =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const ellipse = (cx, cy, rx, ry, { fill = 'none', stroke = 'none', sw = 2, dash = '' } = {}) =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const line = (x1, y1, x2, y2, { stroke = LINE, sw = 2, dash = '' } = {}) =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;

export const path = (d, { fill = 'none', stroke = INK, sw = 2, dash = '' } = {}) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round" stroke-linejoin="round"/>`;

/** A straight arrow with a head at (x2, y2). */
export function arrow(x1, y1, x2, y2, { stroke = INK, sw = 2.5, dash = '', head = 10 } = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d) => [x2 - head * Math.cos(a + d), y2 - head * Math.sin(a + d)];
  const [lx, ly] = hx(0.45);
  const [rx, ry] = hx(-0.45);
  return (
    line(x1, y1, x2 - (head - 3) * Math.cos(a), y2 - (head - 3) * Math.sin(a), { stroke, sw, dash }) +
    `<polygon points="${n(x2)},${n(y2)} ${n(lx)},${n(ly)} ${n(rx)},${n(ry)}" fill="${stroke}"/>`
  );
}

/** A rounded box with centred text lines. tone is a key of C or a [stroke, fill] pair. */
export function box(x, y, w, h, str, { tone = 'grey', size = 15, b = false, r = 10, sw = 2, fill, stroke, color = INK } = {}) {
  const [s, f] = Array.isArray(tone) ? tone : C[tone];
  const lines = String(str).split('\n').length;
  const ty = y + h / 2 - ((lines - 1) * size * 1.28) / 2 + size * 0.35;
  return rect(x, y, w, h, { fill: fill ?? f, stroke: stroke ?? s, r, sw }) + text(x + w / 2, ty, str, { size, anchor: 'middle', b, fill: color });
}

/** A heading strip across the top of a picture. */
export const title = (w, str, { size = 22 } = {}) => text(w / 2, 34, str, { size, anchor: 'middle', b: true });

/** A small coloured tag (pill) with text. */
export function pill(x, y, str, { tone = 'blue', size = 13, pad = 10 } = {}) {
  const [s, f] = C[tone];
  const w = str.length * size * 0.56 + pad * 2;
  return rect(x, y, w, size + 12, { fill: f, stroke: s, r: (size + 12) / 2, sw: 1.5 }) + text(x + w / 2, y + size + 1, str, { size, anchor: 'middle', fill: s, b: true });
}

/** A row of boxes joined by arrows, left to right. Returns the svg and the centre x of every box. */
export function chain(x, y, items, { w = 150, h = 70, gap = 36, tone = 'blue', size = 15 } = {}) {
  let out = '';
  items.forEach((it, i) => {
    const bx = x + i * (w + gap);
    const t = typeof it === 'string' ? { t: it } : it;
    out += box(bx, y, w, h, t.t, { tone: t.tone ?? tone, size, b: t.b });
    if (i < items.length - 1) out += arrow(bx + w + 4, y + h / 2, bx + w + gap - 4, y + h / 2);
  });
  return out;
}

/** A column of bullet lines starting at (x, y). */
export function bullets(x, y, lines, { size = 15, gap = 8, color = INK, dot = MUTED } = {}) {
  let out = '';
  let yy = y;
  for (const l of lines) {
    const rows = l.split('\n');
    out += circle(x, yy - size * 0.32, 3, { fill: dot }) + text(x + 12, yy, l, { size, fill: color });
    yy += rows.length * size * 1.28 + gap;
  }
  return out;
}
