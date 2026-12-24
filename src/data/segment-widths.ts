// How wide each part of a SegmentedControl is. Equal parts when every label
// fits; otherwise a longer label gets more room, so a phone shows "15 min" and
// not "15 …". Pure: tests/segment-widths.test.mjs.

/** About the width of one 13 px bold letter, and the space beside a label. */
const LETTER = 7.4;
const SIDES = 12;

export function labelWidth(label: string): number {
  return label.length * LETTER + SIDES;
}

/** The parts' widths (they add up to `width`), and whether labels need a second line. */
export function segmentWidths(labels: readonly string[], width: number): { widths: number[]; wrap: boolean } {
  if (width <= 0 || labels.length === 0) return { widths: labels.map(() => 0), wrap: false };
  const equal = width / labels.length;
  const needs = labels.map(labelWidth);
  if (needs.every((need) => need <= equal)) return { widths: labels.map(() => equal), wrap: false };
  const total = needs.reduce((sum, need) => sum + need, 0);
  if (total <= width) return { widths: needs.map((need) => need + (width - total) / labels.length), wrap: false };
  return { widths: needs.map((need) => (need / total) * width), wrap: true };
}
