// Graph paper and small helpers for the HB1 pictures (Algebra, Statistics and the rest).
// Everything is drawn from numbers: a curve is its function, a bar its value.
import { circle, INK, line, MUTED, P, rect, text } from '../bmc-figures/kit.mjs';

export * from '../bmc-figures/kit.mjs';
export const RED = '#dc2626';
export const GOLD = '#b45309';
export const FILL = { blue: '#dbeafe', green: '#d1fae5', purple: '#ede9fe', orange: '#ffedd5', red: '#fee2e2', grey: '#f1f5f9', gold: '#fef3c7' };
const n1 = (v) => Math.round(v * 10) / 10;
export const minus = (v) => String(v).replace('-', '−');

export const poly = (pts, { color = INK, width = 2.6, dash = '', fill = 'none', close = false, opacity } = {}) => `<path d="M${pts.map((p) => `${n1(p.x)},${n1(p.y)}`).join(' L')}${close ? ' Z' : ''}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${opacity ? ` fill-opacity="${opacity}"` : ''}/>`;
export const path = (d, { color = INK, width = 2, fill = 'none', dash = '', opacity } = {}) => `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}${opacity ? ` opacity="${opacity}"` : ''}/>`;
export const label = (x, y, t, o = {}) => text(x, y, t, { size: 15, weight: 600, ...o });
export const small = (x, y, t, o = {}) => text(x, y, t, { size: 13, color: MUTED, ...o });
/** A box with words in it. */
export const box = (x, y, w, h, t, { fill = '#ffffff', stroke = '#cbd5e1', sub, size = 15, color = INK, r = 9, weight = 600 } = {}) => {
  const lines = [].concat(t);
  const subs = sub ? [].concat(sub) : [];
  const total = lines.length * (size + 4) + subs.length * 16;
  let at = y + h / 2 - total / 2 + (size + 4) / 2;
  let out = rect(x, y, w, h, { fill, stroke, r, width: 1.6 });
  for (const row of lines) { out += text(x + w / 2, at, row, { size, weight, color }); at += size + 4; }
  at -= (size + 4) / 2 - 8;
  for (const row of subs) { out += text(x + w / 2, at, row, { size: 12.5, color: MUTED }); at += 16; }
  return out;
};

/** Axes on a rectangle of the picture. x: [from, to], y: [from, to]; axes cross at 0 when it is in range. */
export class Plane {
  constructor({ x, y, box: [bx, by, bw, bh], xStep = 1, yStep = 1, xName = 'x', yName = 'y', grid = true, ticks = true, xTicks, yTicks, fmtX = minus, fmtY = minus, left = false }) {
    Object.assign(this, { x, y, bx, by, bw, bh });
    this.out = [];
    const list = (from, to, step) => { const v = []; for (let k = Math.ceil(from / step - 1e-9); k * step <= to + 1e-9; k += 1) v.push(Math.round(k * step * 1e6) / 1e6); return v; };
    const xs = xTicks ?? list(...x, xStep);
    const ys = yTicks ?? list(...y, yStep);
    const ox = !left && x[0] <= 0 && x[1] >= 0 ? 0 : x[0];
    const oy = y[0] <= 0 && y[1] >= 0 ? 0 : y[0];
    if (grid) {
      for (const v of xs) this.add(line(this.p(v, y[0]), this.p(v, y[1]), { color: '#e5e7eb', width: 1 }));
      for (const v of ys) this.add(line(this.p(x[0], v), this.p(x[1], v), { color: '#e5e7eb', width: 1 }));
    }
    this.add(line(this.p(x[0], oy), this.p(x[1], oy), { color: '#475569', width: 1.8 }));
    this.add(line(this.p(ox, y[0]), this.p(ox, y[1]), { color: '#475569', width: 1.8 }));
    if (ticks) {
      const t = { size: 12.5, color: MUTED, halo: true };
      for (const v of xs) if (!(v === ox && ox === 0 && y[0] < 0)) { const q = this.p(v, oy); this.add(text(q.x, q.y + 14, fmtX(v), t)); }
      for (const v of ys) if (v !== oy || y[0] >= 0) { const q = this.p(ox, v); if (!(v === 0 && ox === 0)) this.add(text(q.x - 8, q.y, fmtY(v), { ...t, anchor: 'end' })); }
    }
    const ex = this.p(x[1], oy);
    const ey = this.p(ox, y[1]);
    if (xName) this.add(xName.length < 3 ? text(ex.x + 14, ex.y, xName, { size: 15, italic: true }) : text(bx + bw / 2, by + bh + 34, xName, { size: 13.5, weight: 600, color: MUTED }));
    if (yName) this.add(yName.length < 3 ? text(ey.x, ey.y - 14, yName, { size: 15, italic: true }) : text(bx - 26, by - 18, yName, { size: 13.5, weight: 600, color: MUTED, anchor: 'start' }));
  }
  p(x, y) { return P(this.bx + ((x - this.x[0]) / (this.x[1] - this.x[0])) * this.bw, this.by + this.bh - ((y - this.y[0]) / (this.y[1] - this.y[0])) * this.bh); }
  add(s) { this.out.push(s); return this; }
  pts(f, a, b, n = 120) { const v = []; for (let i = 0; i <= n; i += 1) { const t = a + ((b - a) * i) / n; v.push([t, f(t)]); } return v; }
  /** A curve, broken where it leaves the frame. */
  fn(f, { from = this.x[0], to = this.x[1], n = 240, ...o } = {}) {
    let run = [];
    const flush = () => { if (run.length > 1) this.add(poly(run, { color: '#2563eb', ...o })); run = []; };
    const pad = (this.y[1] - this.y[0]) * 0.002;
    for (const [t, v] of this.pts(f, from, to, n)) { if (Number.isFinite(v) && v >= this.y[0] - pad && v <= this.y[1] + pad) run.push(this.p(t, v)); else flush(); }
    flush();
    return this;
  }
  /** The area between f and g (default the axis) from a to b. */
  area(f, a, b, { g = () => 0, fill = FILL.blue, opacity = 0.85 } = {}) {
    const top = this.pts(f, a, b).map(([t, v]) => this.p(t, v));
    const bottom = this.pts(g, a, b).map(([t, v]) => this.p(t, v)).reverse();
    return this.add(poly([...top, ...bottom], { color: 'none', fill, close: true, opacity }));
  }
  dot(x, y, t, { dx = 10, dy = -14, color = INK, open = false, anchor = 'start', size = 14, r = 5 } = {}) {
    const q = this.p(x, y);
    this.add(circle(q, r, { fill: open ? '#ffffff' : color, stroke: color }));
    if (t) this.add(text(q.x + dx, q.y + dy, t, { size, weight: 600, color, anchor, halo: true }));
    return this;
  }
  seg(a, b, o = {}) { return this.add(line(this.p(...a), this.p(...b), o)); }
  lab(x, y, t, o = {}) { const q = this.p(x, y); return this.add(text(q.x + (o.dx ?? 0), q.y + (o.dy ?? 0), t, { size: 14.5, weight: 600, halo: true, ...o })); }
  bar(x, y, { w = 0.8, fill = '#93c5fd', stroke = '#2563eb' } = {}) { const a = this.p(x - w / 2, y); const b = this.p(x + w / 2, 0); return this.add(rect(a.x, a.y, b.x - a.x, b.y - a.y, { fill, stroke, r: 2 })); }
  svg() { return this.out.join('\n'); }
}

/** A number line with coloured pieces: pieces [{ from, to, color }], ends [{ at, open }]. */
export function numberLine(x, y, w, [a, b], step, pieces, ends, { color = '#2563eb' } = {}) {
  const X = (v) => x + ((v - a) / (b - a)) * w;
  let out = line(P(x - 14, y), P(x + w + 14, y), { color: '#475569', width: 1.8 });
  for (let v = a; v <= b + 1e-9; v += step) out += line(P(X(v), y - 5), P(X(v), y + 5), { color: '#475569', width: 1.4 }) + text(X(v), y + 20, minus(Math.round(v * 100) / 100), { size: 12.5, color: MUTED });
  for (const piece of pieces) out += line(P(piece.from === -Infinity ? x - 14 : X(piece.from), y), P(piece.to === Infinity ? x + w + 14 : X(piece.to), y), { color, width: 7 });
  for (const end of ends) out += circle(P(X(end.at), y), 7, { fill: end.open ? '#ffffff' : color, stroke: color, width: 3 });
  return out;
}

const turn = (p, q, back) => { const l = Math.hypot(q.x - p.x, q.y - p.y) || 1; return P(q.x - ((q.x - p.x) / l) * back, q.y - ((q.y - p.y) / l) * back); };
/** A straight arrow in any direction, with words above or below its middle. */
export function arrow(p, q, { above = '', below = '', color = INK, size = 13, width = 2, dash = '' } = {}) {
  const b = turn(p, q, 10);
  const l = Math.hypot(q.x - p.x, q.y - p.y) || 1;
  const nx = ((q.y - p.y) / l) * 5; const ny = (-(q.x - p.x) / l) * 5;
  let out = line(p, b, { color, width, dash }) + `<polygon points="${n1(q.x)},${n1(q.y)} ${n1(b.x + nx)},${n1(b.y + ny)} ${n1(b.x - nx)},${n1(b.y - ny)}" fill="${color}"/>`;
  const m = P((p.x + q.x) / 2, (p.y + q.y) / 2);
  [].concat(above).forEach((t, i, all) => { if (t) out += text(m.x, m.y - 12 - (all.length - 1 - i) * (size + 3), t, { size, color: MUTED, halo: true }); });
  [].concat(below).forEach((t, i) => { if (t) out += text(m.x, m.y + 13 + i * (size + 3), t, { size, color: MUTED, halo: true }); });
  return out;
}
