// More Apex Wrapped pages (owner, 2026-12-12: "more stuff could be added to the wrapped
// like who your alter ego is or someone with a similar personality"). Pure:
// tests/wrapped-persona.test.mjs.
//
// The alter ego is a study type worked out from the learner's own habits (when they
// study, how often, how accurately, what they use). It is never another learner: that
// would show someone else's data, and finding a match would need reads of other
// people's records. Also here: when in the day and week they study, and their busiest
// month, from the answers' own times.

export type Rhythm = {
  byHour: number[];
  byWeekday: number[];
  byMonth: number[];
  total: number;
  peakHour: number | null;
  peakWeekday: number | null;
  /** Busiest month of the Wrapped year (0 = January), null with no answers that year. */
  peakMonth: number | null;
  /** Share of answers from 9 pm to 4 am, and from 5 am to 8 am. */
  nightShare: number;
  morningShare: number;
};

const peak = (list: number[]) => {
  let best = -1;
  let at: number | null = null;
  list.forEach((n, i) => { if (n > best && n > 0) { best = n; at = i; } });
  return at;
};

/** Counts answers by hour, weekday and month (the month only within `year`), in local time. */
export function studyRhythm(times: readonly number[], year: number): Rhythm {
  const byHour = Array<number>(24).fill(0);
  const byWeekday = Array<number>(7).fill(0);
  const byMonth = Array<number>(12).fill(0);
  let night = 0;
  let morning = 0;
  for (const at of times) {
    if (!Number.isFinite(at) || at <= 0) continue;
    const date = new Date(at);
    const hour = date.getHours();
    byHour[hour] += 1;
    byWeekday[date.getDay()] += 1;
    if (date.getFullYear() === year) byMonth[date.getMonth()] += 1;
    if (hour >= 21 || hour <= 4) night += 1;
    if (hour >= 5 && hour <= 8) morning += 1;
  }
  const total = byHour.reduce((a, b) => a + b, 0);
  return {
    byHour, byWeekday, byMonth, total,
    peakHour: peak(byHour), peakWeekday: peak(byWeekday), peakMonth: peak(byMonth),
    nightShare: total ? night / total : 0,
    morningShare: total ? morning / total : 0,
  };
}

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** 0 → "midnight", 13 → "1 pm". */
export function hourName(hour: number): string {
  if (hour === 0) return 'midnight';
  if (hour === 12) return 'noon';
  return hour < 12 ? `${hour} am` : `${hour - 12} pm`;
}

export type AlterEgoId =
  | 'nightOwl' | 'earlyBird' | 'marathoner' | 'sprinter' | 'sharpshooter' | 'explorer' | 'gladiator' | 'scholar' | 'risingStar';

export type AlterEgo = {
  id: AlterEgoId;
  name: string;
  /** Icon from the app's set. */
  icon: 'clock' | 'sparkle' | 'streak' | 'timer' | 'mastery' | 'explore' | 'challenge' | 'book' | 'trend';
  /** What it says about them, in a line. */
  tagline: string;
  /** The study type that is their opposite, for fun. */
  opposite: AlterEgoId;
};

export const ALTER_EGOS: Record<AlterEgoId, Omit<AlterEgo, 'id'>> = {
  nightOwl: { name: 'The Night Owl', icon: 'clock', tagline: 'Your best work happens when everyone else is asleep.', opposite: 'earlyBird' },
  earlyBird: { name: 'The Early Bird', icon: 'sparkle', tagline: 'You get the studying done before the day gets going.', opposite: 'nightOwl' },
  marathoner: { name: 'The Marathoner', icon: 'streak', tagline: 'Day after day, you keep showing up.', opposite: 'sprinter' },
  sprinter: { name: 'The Sprinter', icon: 'timer', tagline: 'When you go, you go hard: huge study days.', opposite: 'marathoner' },
  sharpshooter: { name: 'The Sharpshooter', icon: 'mastery', tagline: 'You rarely miss. Accuracy is your thing.', opposite: 'explorer' },
  explorer: { name: 'The Explorer', icon: 'explore', tagline: 'You try every tool to find what works for you.', opposite: 'sharpshooter' },
  gladiator: { name: 'The Gladiator', icon: 'challenge', tagline: 'You learn best with a classmate to beat.', opposite: 'scholar' },
  scholar: { name: 'The Scholar', icon: 'book', tagline: 'Lesson by lesson, you build it from the ground up.', opposite: 'gladiator' },
  risingStar: { name: 'The Rising Star', icon: 'trend', tagline: 'Your story is just getting started.', opposite: 'marathoner' },
};

export type AlterEgoInput = {
  answered: number;
  accuracy: number;
  longestStreak: number;
  studyDays: number;
  bestDay: number;
  lessons: number;
  battles: number;
  featuresUsed: number;
  nightShare: number;
  morningShare: number;
};

/** Each study type's claim on the learner, and the line that says why. */
function claims(s: AlterEgoInput): { id: AlterEgoId; score: number; because: string }[] {
  const pct = (share: number) => `${Math.round(share * 100)}%`;
  const avg = s.studyDays > 0 ? s.answered / s.studyDays : 0;
  return [
    { id: 'nightOwl', score: s.answered >= 20 && s.nightShare >= 0.35 ? 60 + s.nightShare * 60 : 0, because: `${pct(s.nightShare)} of your answers came between 9 pm and 4 am.` },
    { id: 'earlyBird', score: s.answered >= 20 && s.morningShare >= 0.25 ? 60 + s.morningShare * 80 : 0, because: `${pct(s.morningShare)} of your answers came before 9 am.` },
    { id: 'marathoner', score: s.longestStreak >= 7 ? 50 + Math.min(60, s.longestStreak * 2) : 0, because: `Your longest streak was ${s.longestStreak} days in a row.` },
    { id: 'sprinter', score: s.bestDay >= 50 && avg > 0 && s.bestDay >= avg * 3 ? 55 + Math.min(50, s.bestDay / avg * 4) : 0, because: `Your biggest day had ${s.bestDay} answers, ${Math.round(s.bestDay / Math.max(1, avg))} times your usual.` },
    { id: 'sharpshooter', score: s.answered >= 50 && s.accuracy >= 80 ? 40 + (s.accuracy - 80) * 4 + 30 : 0, because: `You got ${s.accuracy}% of ${s.answered} answers right.` },
    { id: 'explorer', score: s.featuresUsed >= 8 ? 45 + s.featuresUsed * 3 : 0, because: `You used ${s.featuresUsed} different parts of GrAte Apex.` },
    { id: 'gladiator', score: s.battles >= 5 ? 55 + Math.min(50, s.battles * 3) : 0, because: `You fought ${s.battles} battles against classmates.` },
    { id: 'scholar', score: s.lessons >= 15 ? 45 + Math.min(50, s.lessons) : 0, because: `You worked through ${s.lessons} lessons.` },
  ];
}

/** The learner's study type: the strongest claim, or the Rising Star when none is strong yet. */
export function alterEgo(input: AlterEgoInput): AlterEgo & { because: string } {
  const best = claims(input).filter((c) => c.score > 0).sort((a, b) => b.score - a.score)[0];
  if (!best) return { id: 'risingStar', ...ALTER_EGOS.risingStar, because: 'Keep studying and your type will show itself.' };
  return { id: best.id, ...ALTER_EGOS[best.id], because: best.because };
}
