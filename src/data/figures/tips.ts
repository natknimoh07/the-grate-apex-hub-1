import cardiovascularPhysiology from './tips/cardiovascular-physiology';
import cardiovascularSystemGross from './tips/cardiovascular-system-gross';
import gastrointestinalSystemGross from './tips/gastrointestinal-system-gross';
import headAndNeck from './tips/head-and-neck';
import neuroanatomy from './tips/neuroanatomy';
import respiratorySystemGross from './tips/respiratory-system-gross';
import upperLimb from './tips/upper-limb';
import urinarySystemGross from './tips/urinary-system-gross';

/**
 * Where the arrow of "what is the marked part?" touches a part that is too thin or too open to shade
 * (nerves, vessels, grooves, spaces) and whose pin is only at its printed label (owner, 2026-12-24).
 * One file per topic in tips/: diagram → 'part x y', in % of the picture, read by eye at the end of the
 * label's own line on a zoomed copy. A part with no clear end keeps the red box on its covered label.
 * A traced part (shapes.ts) needs none. Pins stay where they are.
 */
export const TIPS_BY_TOPIC: Record<string, Record<string, string[]>> = {
  'cardiovascular-physiology': cardiovascularPhysiology,
  'cardiovascular-system-gross': cardiovascularSystemGross,
  'gastrointestinal-system-gross': gastrointestinalSystemGross,
  'head-and-neck': headAndNeck,
  'neuroanatomy': neuroanatomy,
  'respiratory-system-gross': respiratorySystemGross,
  'upper-limb': upperLimb,
  'urinary-system-gross': urinarySystemGross,
};

/** The point on the part itself, as fractions of the picture like a pin, or null when it has none. */
export function figureTip(figureId: string, spotId: string): { x: number; y: number } | null {
  const [topic, name] = figureId.split(':');
  const row = TIPS_BY_TOPIC[topic]?.[name]?.find((item) => item.startsWith(`${spotId} `));
  if (!row) return null;
  const [, x, y] = row.split(' ').map(Number);
  return { x: x / 100, y: y / 100 };
}
