// What goes on the Apex Wrapped share picture (owner, 2026-12-12: "generate a cool image
// for the Apex wrapped shared"). The picture itself is drawn by lib/wrapped-share-image.ts.
// Pure: tests/wrapped-picture.test.mjs.
//
// Like the share message, it never shows the weakest topic or what is not tried yet.
import { focusTime } from '@/data/wrapped-extra-rules';
import { grouped, type WrappedStats } from '@/data/wrapped-rules';

export type WrappedPictureInput = {
  stats: WrappedStats;
  /** The learner's study type (alter ego), if it may be shown. */
  studyType?: string;
  focusMinutes: number;
  /** Friends on GrAte Apex, when the list is loaded. */
  friends: number | null;
  /** Questions answered on their biggest day. */
  biggestDay: number | null;
};

export type WrappedPictureTile = { label: string; value: string; unit: string };

export type WrappedPicture = {
  year: number;
  hero: { value: string; label: string; sub: string | null };
  /** Up to six, in pairs. */
  tiles: WrappedPictureTile[];
  /** `climbed`: how many leagues they moved up through. */
  league: { tier: number; name: string; climbed: number } | null;
  studyType: string | null;
  strongest: string | null;
};

export const PICTURE_TILES_MAX = 6;

const unit = (n: number, one: string, many = `${one}s`) => (n === 1 ? one : many);

export function wrappedPicture(input: WrappedPictureInput): WrappedPicture {
  const { stats } = input;
  const byQuestions = stats.answered > 0;
  const hero = byQuestions
    ? { value: grouped(stats.answered), label: unit(stats.answered, 'question answered', 'questions answered'), sub: `${stats.accuracy}% right` }
    : { value: grouped(stats.lessons), label: unit(stats.lessons, 'lesson studied', 'lessons studied'), sub: null };
  const tiles: WrappedPictureTile[] = [];
  const add = (show: boolean, label: string, value: number, unitText: string) => {
    if (show) tiles.push({ label, value: grouped(value), unit: unitText });
  };
  add(byQuestions && stats.lessons > 0, 'Lessons', stats.lessons, unit(stats.lessons, 'lesson'));
  add(stats.longestStreak > 1, 'Best streak', stats.longestStreak, 'days in a row');
  add(stats.studyDays > 0, 'Study days', stats.studyDays, unit(stats.studyDays, 'day'));
  add((input.biggestDay ?? 0) >= 5, 'Biggest day', input.biggestDay ?? 0, 'questions');
  if (input.focusMinutes >= 5) {
    const focus = focusTime(input.focusMinutes);
    tiles.push({ label: 'Focus time', value: grouped(focus.value), unit: focus.unit });
  }
  add((input.friends ?? 0) > 0, 'Friends', input.friends ?? 0, unit(input.friends ?? 0, 'friend'));
  add(stats.xp > 0, 'XP earned', stats.xp, 'XP');
  add(stats.battles > 0, 'Battles', stats.battles, unit(stats.battles, 'battle'));
  const league = stats.league && typeof stats.league.tier === 'number' ? { tier: stats.league.tier, name: stats.league.name, climbed: stats.league.climbed?.length ?? 0 } : null;
  return {
    year: stats.year,
    hero,
    tiles: tiles.slice(0, PICTURE_TILES_MAX),
    league,
    studyType: input.studyType?.trim() || null,
    strongest: stats.strongest?.name ?? null,
  };
}
