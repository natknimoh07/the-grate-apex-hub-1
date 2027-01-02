// Lesson notes (owner, 2026-12-26): what a learner types or writes with a stylus beside a lesson.
// Pure rules, checked by tests/lesson-pads.test.mjs; the store is data/lesson-pads.ts.

import { join, packFormat, readFormat, type Rich, slice, type Span } from '@/data/note-format';

/** The drawing page is this wide in its own units, so it looks the same on every screen. */
export const PAGE_WIDTH = 1000;
export const PAGE_HEIGHT = 1400;
export const PAGE_STEP = 700;
export const MAX_TEXT = 20_000;
export const MAX_INK = 300_000;

/** `c` is the pen colour (0–3), `w` its width, `p` the points: x, y, x, y… */
export type Stroke = { c: number; w: number; p: number[] };

export type PadInfo = { lessonId: string; title: string; group: string; topic: string };

export type Pad = PadInfo & {
  text: string;
  /** Bold, colours, fonts… over `text` (data/note-format.ts). */
  spans?: Span[];
  strokes: Stroke[];
  /** When it was last changed, on the device that changed it. */
  at: number;
  /** `at` of the account's copy this one started from. */
  base?: number;
  /** Changed here and not yet saved to the account. */
  dirty?: boolean;
};

export const isEmptyPad = (pad: Pick<Pad, 'text' | 'strokes'>) => !pad.text.trim() && pad.strokes.length === 0;

/** A pad's words with their formatting. */
export const richOf = (pad: Pick<Pad, 'text' | 'spans'>): Rich => ({ text: pad.text, spans: pad.spans ?? [] });

export const inkSize = (strokes: readonly Stroke[]) => JSON.stringify(strokes).length;

export function parseInk(value: unknown): Stroke[] {
  if (typeof value !== 'string' || !value) return [];
  try {
    const list = JSON.parse(value) as Stroke[];
    return Array.isArray(list) ? list.filter((s) => s && Array.isArray(s.p) && s.p.length >= 2) : [];
  } catch {
    return [];
  }
}

/**
 * The account keeps the formatting as one more item at the end of `ink`, `{ f }`. It is not a line, so an
 * app from before 2027-01-02 leaves it out (parseInk), and the database rules need no new field.
 */
export function packInk(pad: Pick<Pad, 'text' | 'spans' | 'strokes'>): string {
  const plain = JSON.stringify(pad.strokes);
  const f = packFormat(richOf(pad));
  const all = f ? JSON.stringify([...pad.strokes, { f }]) : plain;
  return all.length <= MAX_INK ? all : plain;
}

export function spansInInk(text: string, value: unknown): Span[] {
  if (typeof value !== 'string' || !value.includes('"f"')) return [];
  try {
    const list = JSON.parse(value) as unknown;
    const last = Array.isArray(list) ? (list[list.length - 1] as { f?: unknown } | undefined) : undefined;
    return readFormat(text, last?.f);
  } catch {
    return [];
  }
}

/** How tall the page must be to show everything written on it. */
export function pageHeightFor(strokes: readonly Stroke[], wanted = PAGE_HEIGHT) {
  let lowest = 0;
  for (const stroke of strokes) for (let i = 1; i < stroke.p.length; i += 2) lowest = Math.max(lowest, stroke.p[i]);
  return Math.max(wanted, PAGE_HEIGHT, lowest + 200);
}

/** The strokes left after rubbing at (x, y): a whole line goes when the eraser touches it. */
export function eraseAt(strokes: readonly Stroke[], x: number, y: number, radius = 18): Stroke[] {
  const touches = (stroke: Stroke) => {
    const reach = radius + stroke.w / 2;
    for (let i = 0; i < stroke.p.length; i += 2) {
      const ax = stroke.p[i];
      const ay = stroke.p[i + 1];
      const bx = stroke.p[i + 2] ?? ax;
      const by = stroke.p[i + 3] ?? ay;
      const dx = bx - ax;
      const dy = by - ay;
      const t = dx || dy ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))) : 0;
      if (Math.hypot(x - ax - t * dx, y - ay - t * dy) <= reach) return true;
    }
    return false;
  };
  const left = strokes.filter((stroke) => !touches(stroke));
  return left.length === strokes.length ? (strokes as Stroke[]) : left;
}

/**
 * The device's copy and the account's together. `remote` is null when the account has none.
 * Nothing written is lost: when both changed since they last agreed, both are kept.
 */
export function mergePad(local: Pad | undefined, remote: Pad | null): Pad | undefined {
  if (!remote) {
    // Gone from the account after being saved there: deleted on another device.
    return local && !local.dirty && local.base !== undefined ? undefined : local;
  }
  const account: Pad = { ...remote, base: remote.at, dirty: false };
  if (!local) return account;
  if (!local.dirty) return account;
  if (remote.at === local.base) return local;
  const sameText = local.text.trim() === remote.text.trim();
  const words = sameText ? (local.spans?.length ? richOf(local) : richOf(remote)) : !local.text.trim() ? richOf(remote) : !remote.text.trim() ? richOf(local) : join(richOf(remote), '\n\n', richOf(local));
  const known = new Set(remote.strokes.map((s) => JSON.stringify(s)));
  return {
    ...local,
    ...slice(words, 0, MAX_TEXT),
    strokes: [...remote.strokes, ...local.strokes.filter((s) => !known.has(JSON.stringify(s)))],
    base: remote.at,
  };
}

export type PadGroup = { group: string; topics: { topic: string; pads: Pad[] }[] };

/** Notes sorted by course, then topic; the newest first inside a topic. */
export function groupPads(pads: readonly Pad[]): PadGroup[] {
  const groups = new Map<string, Map<string, Pad[]>>();
  for (const pad of pads) {
    if (isEmptyPad(pad)) continue;
    const topics = groups.get(pad.group) ?? new Map<string, Pad[]>();
    groups.set(pad.group, topics);
    topics.set(pad.topic, [...(topics.get(pad.topic) ?? []), pad]);
  }
  const byName = <T,>([a]: [string, T], [b]: [string, T]) => a.localeCompare(b);
  return [...groups.entries()].sort(byName).map(([group, topics]) => ({
    group,
    topics: [...topics.entries()].sort(byName).map(([topic, list]) => ({ topic, pads: [...list].sort((a, b) => b.at - a.at) })),
  }));
}
