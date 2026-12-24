// The timeline of development behind "Which day or week?" (Embryology drills, 2026-12-24): reads a written
// time ("Day 25", "Days 11–12", "End of week 3", "Month 4", "About 30 hours") as days after fertilization
// and places it on a strip of five stretches. Pure (tests/embryology-drills.test.mjs).

/** The strip's stretches, drawn equally wide: the first weeks are where most of it happens. Days, from–to. */
export const STRETCHES = [
  { title: 'Week 1', stage: 'Germinal', from: 0, to: 7 },
  { title: 'Week 2', stage: 'Germinal', from: 7, to: 14 },
  { title: 'Week 3', stage: 'Embryonic', from: 14, to: 21 },
  { title: 'Weeks 4–8', stage: 'Embryonic', from: 21, to: 56 },
  { title: 'Week 9 to birth', stage: 'Fetal', from: 56, to: 266 },
] as const;

const UNIT_DAYS = { hour: 1 / 24, day: 1, week: 7, month: 28 } as const;

/** The days a written time covers, or null if it is not a time. "Day 4" is the 4th day, so it covers 3 to 4. */
export function daysOf(text: string): readonly [number, number] | null {
  const match = /^(About |End of )?(hour|day|week|month)?s? ?(\d+)(?:–(\d+))? ?(hour|day|week|month)?s?$/i.exec(text.trim());
  if (!match) return null;
  const [, lead, before, first, last, after] = match;
  const unit = (before ?? after)?.toLowerCase() as keyof typeof UNIT_DAYS | undefined;
  if (!unit || (before && after)) return null;
  const size = UNIT_DAYS[unit];
  const from = Number(first), to = Number(last ?? first);
  // "30 hours" is a length of time (a moment on the strip); "Week 3" is a stretch of it.
  if (after) return [from * size, to * size];
  if (lead?.toLowerCase() === 'end of ') return [to * size, to * size];
  return [(from - 1) * size, to * size];
}

/** Where a day lies on the strip, 0 to 1. */
export function placeOf(day: number): number {
  const index = STRETCHES.findIndex((stretch) => day <= stretch.to);
  if (index < 0) return 1;
  const { from, to } = STRETCHES[index];
  return (index + (day - from) / (to - from)) / STRETCHES.length;
}

/** The stretch a time mostly falls in. */
export function stretchOf([from, to]: readonly [number, number]) {
  const middle = (from + to) / 2;
  return STRETCHES.find((stretch) => middle <= stretch.to) ?? STRETCHES[STRETCHES.length - 1];
}
