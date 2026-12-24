// Where the arrow of a "what is the marked part?" question comes from (owner, 2026-12-24: "find
// better ways to highlight or point to a structure"). Its tip is on the part; its tail lies in the
// direction with the most room, away from the picture's other parts, its printed labels and its edge.
import type { FigureSpot, LessonFigure } from '@/data/lesson-types';

const DIRECTIONS = 16;
/** A pin this close to its own printed label (share of the picture's longer side) marks the label, not the part. */
const AT_LABEL = 0.03;

/**
 * Most lecture pictures have their pin beside the printed label, where the label's line starts, not on
 * the part (about 1,800 of 2,100). An arrow there would point at the wrong place, so the covered label
 * is boxed instead and the learner follows its line.
 */
export function pinIsAtLabel(spot: Pick<FigureSpot, 'x' | 'y' | 'boxes'>, figure: Pick<LessonFigure, 'width' | 'height'>): boolean {
  const { width: w, height: h } = figure;
  return (spot.boxes ?? []).some(([x, y, bw, bh]) =>
    Math.hypot(Math.max(x - spot.x, 0, spot.x - x - bw) * w, Math.max(y - spot.y, 0, spot.y - y - bh) * h) < AT_LABEL * Math.max(w, h));
}

export type Pointer = { tip: { x: number; y: number }; tail: { x: number; y: number }; /** Unit vector from the tail to the tip. */ dx: number; dy: number };

/** In the picture's own pixels. `length` is the whole arrow. */
export function pointerFor(spot: FigureSpot, figure: Pick<LessonFigure, 'width' | 'height' | 'spots'>, length: number): Pointer {
  const { width: w, height: h } = figure;
  const tip = { x: spot.x * w, y: spot.y * h };
  const margin = length * 0.12;
  let best: Pointer | null = null;
  let bestScore = -Infinity;
  for (let i = 0; i < DIRECTIONS; i++) {
    const angle = (i / DIRECTIONS) * Math.PI * 2;
    const tail = { x: tip.x + Math.cos(angle) * length, y: tip.y + Math.sin(angle) * length };
    const out = Math.max(0, margin - tail.x, tail.x - (w - margin), margin - tail.y, tail.y - (h - margin));
    // How close the shaft passes to other parts and to covered labels (three points along it).
    let near = length;
    for (const share of [0.45, 0.75, 1]) {
      const x = tip.x + Math.cos(angle) * length * share;
      const y = tip.y + Math.sin(angle) * length * share;
      for (const other of figure.spots) {
        if (other.id !== spot.id) near = Math.min(near, Math.hypot(other.x * w - x, other.y * h - y));
        for (const [bx, by, bw, bh] of other.boxes ?? []) {
          near = Math.min(near, Math.hypot(Math.max(bx * w - x, 0, x - (bx + bw) * w), Math.max(by * h - y, 0, y - (by + bh) * h)));
        }
      }
    }
    const score = near - out * 20;
    if (score > bestScore) {
      bestScore = score;
      best = { tip, tail, dx: -Math.cos(angle), dy: -Math.sin(angle) };
    }
  }
  return best!;
}

/** The part of the picture shown when it is zoomed `scale` times onto a part, kept inside the picture (fractions). */
export function zoomOffset(spot: { x: number; y: number }, scale: number) {
  const shift = (at: number) => Math.min(0, Math.max(1 - scale, 0.5 - at * scale));
  return { left: shift(spot.x), top: shift(spot.y) };
}
