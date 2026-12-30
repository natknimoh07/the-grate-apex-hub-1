// The monthly badge (owner, 2026-12-30: "a monthly badge to collect"): 40 of the month's daily quests
// earn that month's medal, kept for good. Pure: tests/monthly-badge.test.mjs. Pictures:
// scripts/reward-art/badges.py, one real organ or cell for each month.

/** Quests to do in a month (five are offered each day). */
export const BADGE_QUESTS = 40;
/** The first month with a badge: counting starts with a whole month. */
export const FIRST_BADGE_MONTH = '2027-01';

const NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const EMBLEMS = ['DNA', 'heart', 'lungs', 'red blood cells', 'kidneys', 'brain', 'hand bones', 'digestive tract', 'rib cage', 'skull', 'spine', 'neuron'];

export type BadgeRecord = {
  /** The month being counted, YYYY-MM. */
  month: string;
  /** Quests done each day of that month (YYYY-MM-DD → 0–5). */
  days: Record<string, number>;
  /** Badges earned: YYYY-MM → when. */
  earned: Record<string, number>;
};
export const NO_BADGES: BadgeRecord = { month: '', days: {}, earned: {} };

const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
export const isMonth = (value: unknown): value is string => typeof value === 'string' && MONTH.test(value);
export const monthOf = (day: string) => day.slice(0, 7);
export const monthName = (month: string) => NAMES[Number(month.slice(5)) - 1] ?? '';
export const emblemOf = (month: string) => EMBLEMS[Number(month.slice(5)) - 1] ?? '';

/** Reads a saved copy, dropping anything that is not what it should be. */
export function cleanBadges(value: unknown): BadgeRecord {
  const saved = (value && typeof value === 'object' ? value : {}) as Partial<BadgeRecord>;
  const month = isMonth(saved.month) ? saved.month : '';
  const days = Object.entries(saved.days ?? {}).filter(([day, n]) => day.startsWith(`${month}-`) && Number.isFinite(n)).map(([day, n]) => [day, Math.max(0, Math.min(5, Math.floor(n)))]);
  const earned = Object.entries(saved.earned ?? {}).filter(([key, at]) => isMonth(key) && Number.isFinite(at));
  return { month, days: month ? Object.fromEntries(days) : {}, earned: Object.fromEntries(earned) };
}

/** Two devices' copies together: the larger count of each day, and every badge. */
export function mergeBadges(a: BadgeRecord, b: BadgeRecord): BadgeRecord {
  const month = a.month > b.month ? a.month : b.month;
  const days: Record<string, number> = {};
  for (const record of [a, b]) {
    if (record.month !== month) continue;
    for (const [day, n] of Object.entries(record.days)) days[day] = Math.max(days[day] ?? 0, n);
  }
  const earned = { ...a.earned };
  for (const [key, at] of Object.entries(b.earned)) earned[key] = Math.min(earned[key] ?? at, at);
  return { month, days, earned };
}

export const questsInMonth = (record: BadgeRecord, month: string) => (record.month === month ? Object.values(record.days).reduce((sum, n) => sum + n, 0) : 0);

/** Today's quests counted. The month's badge is added once there are enough; `won` is that month, or null. */
export function noteQuestDay(record: BadgeRecord, day: string, done: number, now: number): { record: BadgeRecord; won: string | null } {
  const month = monthOf(day);
  if (month < FIRST_BADGE_MONTH || month < record.month) return { record, won: null };
  const days = record.month === month ? record.days : {};
  if (record.month === month && (days[day] ?? 0) >= done) return { record, won: null };
  const next: BadgeRecord = { month, days: { ...days, [day]: Math.max(days[day] ?? 0, Math.min(5, done)) }, earned: record.earned };
  if (next.earned[month] || questsInMonth(next, month) < BADGE_QUESTS) return { record: next, won: null };
  return { record: { ...next, earned: { ...next.earned, [month]: now } }, won: month };
}

/** The year's twelve places, from the first badge month on. */
export const badgeShelf = (year: number) => Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`);
/** The year to show: the first badge year until it begins. */
export const badgeYear = (day: string) => Math.max(Number(FIRST_BADGE_MONTH.slice(0, 4)), Number(day.slice(0, 4)));
