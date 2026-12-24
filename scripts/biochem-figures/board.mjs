// A small board for drawing teaching flowcharts of our own (HB2 Biochemistry topics whose
// lectures have no usable diagram): rounded boxes, arrows between them, and a record of
// where every label sits, so each becomes a tappable spot with its label covered in
// "Test yourself", "Label it" and quiz questions.
import { arrow, INK, line, MUTED, rect, text, textWidth } from '../bmc-figures/kit.mjs';

export const TONE = {
  plain: { fill: '#ffffff', stroke: '#cbd5e1' },
  sub: { fill: '#eef2ff', stroke: '#a5b4fc' },   // a metabolite
  enz: { fill: '#ecfdf5', stroke: '#6ee7b7' },   // an enzyme
  bad: { fill: '#fef2f2', stroke: '#fca5a5' },   // damage, a block, a disease
  note: { fill: '#fffbeb', stroke: '#fcd34d' },
};

export class Board {
  constructor() {
    this.parts = [];
    this.spots = [];
  }

  add(svg) { this.parts.push(svg); return this; }

  /** A labelled box, centred on (x, y). `id`/`note` make it a tappable spot. */
  box(x, y, label, { id, note, tone = 'plain', size = 16, w, h = 34, sub } = {}) {
    const width = w ?? Math.max(textWidth(label, size) + 26, 70);
    const height = sub ? h + 18 : h;
    const { fill, stroke } = TONE[tone];
    this.parts.push(rect(x - width / 2, y - height / 2, width, height, { fill, stroke, r: 9, width: 1.6 }));
    this.parts.push(text(x, sub ? y - 9 : y, label, { size, weight: 600 }));
    if (sub) this.parts.push(text(x, y + 12, sub, { size: 12.5, color: MUTED }));
    if (id) this.spots.push({ id, label, note, x, y: sub ? y - 9 : y, box: [x - width / 2, y - height / 2, width, sub ? height - 14 : height] });
    return { x, y, w: width, h: height, top: y - height / 2, bottom: y + height / 2, left: x - width / 2, right: x + width / 2 };
  }

  /** Free text that is also a spot (for labels beside a drawing). */
  label(x, y, label, { id, note, size = 15, anchor = 'middle', weight = 600, color = INK } = {}) {
    this.parts.push(text(x, y, label, { size, anchor, weight, color, halo: true }));
    const width = textWidth(label, size);
    const left = anchor === 'start' ? x : anchor === 'end' ? x - width : x - width / 2;
    if (id) this.spots.push({ id, label, note, x: left + width / 2, y, box: [left - 4, y - size * 0.7, width + 8, size * 1.5] });
    return { x, y };
  }

  /** Plain text, never asked about. */
  text(x, y, label, opts = {}) { this.parts.push(text(x, y, label, { size: 13.5, color: MUTED, ...opts })); return this; }

  /** An arrow from the bottom of a to the top of b (or between two points). */
  down(a, b, opts = {}) { this.parts.push(arrow({ x: a.x, y: a.bottom ?? a.y }, { x: b.x, y: (b.top ?? b.y) - 6 }, { ...opts })); return this; }

  right(a, b, opts = {}) { this.parts.push(arrow({ x: a.right ?? a.x, y: a.y }, { x: (b.left ?? b.x) - 6, y: b.y }, { ...opts })); return this; }

  arrow(p, q, opts = {}) { this.parts.push(arrow(p, q, opts)); return this; }

  line(p, q, opts = {}) { this.parts.push(line(p, q, opts)); return this; }

  svg() { return this.parts.join('\n'); }
}
