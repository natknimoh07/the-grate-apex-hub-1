// Where a tap on a micrograph lands ("Tap it"). Pure: checked by tests/micrograph-drills.test.mjs.
import type { Mark, Micrograph, Spot } from './pictures';

const isLine = (spot: Spot): spot is Extract<Spot, { w: number }> => !Array.isArray(spot);
/** A finger is not a needle: a tap this close to a mark still counts (% of the picture's width). */
const NEAR = 2.2;

// Everything is measured in % of the width, so that circles stay circles on a wide picture.
function distance(spot: Spot, x: number, y: number, tall: number): { away: number; size: number } {
  if (!isLine(spot)) {
    const [cx, cy, rx, ry] = spot;
    const inside = Math.hypot((x - cx) / rx, (y - cy) / ry);
    return { away: inside <= 1 ? 0 : (inside - 1) * Math.min(rx, ry * tall), size: rx * ry * tall * Math.PI };
  }
  const { line, w } = spot;
  let best = Infinity;
  let length = 0;
  for (let i = 0; i + 3 < line.length; i += 2) {
    const ax = line[i], ay = line[i + 1] * tall, bx = line[i + 2], by = line[i + 3] * tall;
    const long = Math.hypot(bx - ax, by - ay) || 1;
    const along = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y * tall - ay) * (by - ay)) / (long * long)));
    best = Math.min(best, Math.hypot(x - ax - along * (bx - ax), y * tall - ay - along * (by - ay)));
    length += long;
  }
  return { away: Math.max(0, best - w), size: length * w * 2 };
}

/** The marked part under a tap at x, y (% of the picture): the smallest mark it lands in, or else the nearest close by. */
export function partAt(picture: Pick<Micrograph, 'marks' | 'width' | 'height'>, x: number, y: number): string | null {
  const tall = picture.height / picture.width;
  const hits = picture.marks
    .filter((mark) => mark.tap)
    .flatMap((mark: Mark) => mark.at.map((spot) => ({ part: mark.part, ...distance(spot, x, y, tall) })))
    .filter((hit) => hit.away <= NEAR);
  hits.sort((a, b) => Number(a.away > 0) - Number(b.away > 0) || (a.away > 0 ? a.away - b.away : a.size - b.size));
  return hits[0]?.part ?? null;
}

/** Where a mark's number goes: the top of a round mark, the middle of a band (%). */
export function labelSpot(spot: Spot): [number, number] {
  if (!isLine(spot)) return [spot[0], Math.max(4, spot[1] - spot[3])];
  const middle = Math.floor(spot.line.length / 4) * 2;
  return [Math.max(4, Math.min(96, spot.line[middle])), Math.max(4, Math.min(96, spot.line[middle + 1]))];
}
