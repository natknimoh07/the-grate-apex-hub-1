import bloodCoagulationAndFibrinolysis from './shapes/blood-coagulation-and-fibrinolysis';
import cardiovascularPhysiology from './shapes/cardiovascular-physiology';
import cardiovascularSystemGross from './shapes/cardiovascular-system-gross';
import collagenSynthesis from './shapes/collagen-synthesis';
import gastrointestinalSystemGross from './shapes/gastrointestinal-system-gross';
import headAndNeck from './shapes/head-and-neck';
import immunology from './shapes/immunology';
import neuroanatomy from './shapes/neuroanatomy';
import respiratorySystemGross from './shapes/respiratory-system-gross';
import upperLimb from './shapes/upper-limb';
import urinarySystemGross from './shapes/urinary-system-gross';

/**
 * The outline of a diagram's part, shaded when a question asks about it (owner, 2026-12-24).
 * One file per topic in shapes/: diagram → part → "x y x y …" in % of the picture. Traced by eye over a
 * grid, and only parts with an edge that can be seen; thin nerves, vessels and grooves have none and
 * keep the arrow or the red label box. To add one: at least 4 points round the edge, and a point about
 * every 9% along a long straight side (the outline is rounded between points).
 */
export const SHAPES_BY_TOPIC: Record<string, Record<string, Record<string, string>>> = {
  'blood-coagulation-and-fibrinolysis': bloodCoagulationAndFibrinolysis,
  'cardiovascular-physiology': cardiovascularPhysiology,
  'cardiovascular-system-gross': cardiovascularSystemGross,
  'collagen-synthesis': collagenSynthesis,
  'gastrointestinal-system-gross': gastrointestinalSystemGross,
  'head-and-neck': headAndNeck,
  'immunology': immunology,
  'neuroanatomy': neuroanatomy,
  'respiratory-system-gross': respiratorySystemGross,
  'upper-limb': upperLimb,
  'urinary-system-gross': urinarySystemGross,
};

export type ShapePoint = readonly [number, number];

/** The part's outline in % of the picture, or null when it has not been traced. */
export function figureShape(figureId: string, spotId: string): ShapePoint[] | null {
  const [topic, name] = figureId.split(':');
  const text = SHAPES_BY_TOPIC[topic]?.[name]?.[spotId];
  if (!text) return null;
  const n = text.split(' ').map(Number);
  return Array.from({ length: n.length / 2 }, (_, i) => [n[i * 2], n[i * 2 + 1]] as const);
}

/** A closed, gently rounded SVG path through the points, for a picture `w` by `h`. */
export function shapePath(points: readonly ShapePoint[], w: number, h: number): string {
  const p = points.map(([x, y]) => [(x * w) / 100, (y * h) / 100]);
  const at = (i: number) => p[(i + p.length) % p.length];
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < p.length; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 7)} ${f(b[1] + (c[1] - a[1]) / 7)} ${f(c[0] - (e[0] - b[0]) / 7)} ${f(c[1] - (e[1] - b[1]) / 7)} ${f(c[0])} ${f(c[1])}`;
  }
  return `${d}Z`;
}
