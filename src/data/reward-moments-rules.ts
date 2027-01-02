// Reward pop-ups (owner, 2026-12-30: learners "see them but don't really know what it means"): which
// streak, freeze, boost and coin moments are shown, when, and in what order. Pure, so
// tests/reward-moments.test.mjs can check it; data/reward-moments.ts keeps the queue.
//
// Each moment is shown when the thing happens, never to fill space:
//   • after studying: at most STUDY_MAX in a row, the most important first
//   • on opening the app: at most one
//   • at most DAILY_MAX a day; whatever does not fit is still on Study, Progress and Achievements
import { QUIET } from '@/data/battle-invite-rules';
import { bagContents, type BagStep } from '@/data/learning/quest-rules';
import { addDays, daysBetween, MAX_FREEZES, RESTORE_COST, RESTORE_DAYS, type LostStreak } from '@/data/learning/streak-rules';
import { type WeeklyChallenge, weeklyLeft } from '@/data/learning/weekly-rules';
import { BADGE_QUESTS, monthName } from '@/data/monthly-badge-rules';
import { dayVoice, say } from '@/data/two-voices';

export const DAILY_MAX = 4;
export const STUDY_MAX = 2;
export const OPENING_MAX = 1;
/** Moments this close together belong to one finished lesson or quiz. */
export const SAME_STUDY_MS = 3 * 60_000;

export type RewardMoment =
  | { kind: 'streakLost'; id: string; lost: LostStreak }
  | { kind: 'freezeHolding'; id: string; streak: number; missed: number; freezes: number }
  | { kind: 'streak'; id: string; streak: number; isNew: boolean; freezesUsed: number }
  | { kind: 'freezeEarned'; id: string; freezes: number }
  | { kind: 'boost'; id: string; boostId: string; multiplier: number; durationSeconds?: number; reason: string; more: number }
  | { kind: 'badge'; id: string; month: string }
  | { kind: 'friendQuest'; id: string; name: string; xp: number; coins: number }
  | { kind: 'bag'; id: string; step: BagStep; got?: { coins: number; xp: number } }
  | { kind: 'coins'; id: string; balance: number };
export type MomentKind = RewardMoment['kind'];

/** Most important first. */
const ORDER: readonly MomentKind[] = ['streakLost', 'freezeHolding', 'streak', 'freezeEarned', 'badge', 'friendQuest', 'bag', 'boost', 'coins'];
const ON_OPENING: ReadonlySet<MomentKind> = new Set<MomentKind>(['streakLost', 'freezeHolding']);

export type ShownLog = { day: string; count: number; seen: string[] };

/** Today's count starts again each day; what was already seen is remembered. */
export function logFor(log: ShownLog | null, day: string): ShownLog {
  if (!log) return { day, count: 0, seen: [] };
  return log.day === day ? log : { day, count: 0, seen: log.seen };
}

export function noteShown(log: ShownLog, id: string): ShownLog {
  return { day: log.day, count: log.count + 1, seen: [...log.seen.filter((item) => item !== id), id].slice(-60) };
}

/**
 * Adds a moment to those waiting. One of a kind waits at a time: the newest streak, freeze or coin
 * moment replaces the older one, and several boosts become one ("and 2 more").
 */
export function addMoment(waiting: readonly RewardMoment[], next: RewardMoment): RewardMoment[] {
  if (waiting.some((item) => item.id === next.id)) return [...waiting];
  const same = waiting.find((item) => item.kind === next.kind);
  if (same?.kind === 'boost' && next.kind === 'boost') {
    const best = next.multiplier > same.multiplier ? next : same;
    return waiting.map((item) => (item === same ? { ...best, more: same.more + 1 } : item));
  }
  return [...waiting.filter((item) => item !== same), next];
}

/** The moment to show now, or null. `recent` is how many were shown for this same bit of study. */
export function nextMoment(waiting: readonly RewardMoment[], { log, recent, openingShown, pathname }: { log: ShownLog; recent: number; openingShown: number; pathname: string }): RewardMoment | null {
  if (QUIET.test(pathname) || log.count >= DAILY_MAX) return null;
  for (const kind of ORDER) {
    const moment = waiting.find((item) => item.kind === kind);
    if (!moment || log.seen.includes(moment.id)) continue;
    if (ON_OPENING.has(kind) ? openingShown < OPENING_MAX : recent < STUDY_MAX) return moment;
  }
  return null;
}

// ── The week under the flame ─────────────────────────────────────────

export type WeekMark = 'done' | 'frozen' | 'open';

/**
 * Monday to Sunday of this week. Counts back from the last study day: a day a freeze covered is
 * marked frozen and does not count towards the streak, as in streak-rules.ts.
 */
export function weekMarks({ today, monday, streak, lastActivityDate, frozenDays }: { today: string; monday: string; streak: number; lastActivityDate: string | null; frozenDays: readonly string[] }): WeekMark[] {
  const marks = new Map<string, WeekMark>();
  for (const day of frozenDays) if (day < today) marks.set(day, 'frozen');
  let left = streak;
  let day = lastActivityDate;
  while (day && left > 0 && day >= monday) {
    if (!frozenDays.includes(day)) {
      marks.set(day, 'done');
      left -= 1;
    }
    day = addDays(day, -1);
  }
  return Array.from({ length: 7 }, (_, i) => marks.get(addDays(monday, i)) ?? 'open');
}

/** The days between the last study day and today, which freezes cover. */
export function missedDayKeys(lastActivityDate: string, today: string): string[] {
  return Array.from({ length: Math.max(0, daysBetween(lastActivityDate, today) - 1) }, (_, i) => addDays(lastActivityDate, i + 1));
}

// ── Words ────────────────────────────────────────────────────────────

const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

/** What the freeze slots mean today, in one line. */
export function freezeLine({ freezes, challenge, earnedThisWeek }: { freezes: number; challenge: WeeklyChallenge; earnedThisWeek: boolean }): string {
  if (freezes >= MAX_FREEZES) return 'Each one covers a missed day by itself.';
  if (earnedThisWeek) return 'You earned this week’s freeze. Another can be earned from Monday.';
  return `${weeklyLeft(challenge)} by Sunday earns ${freezes ? 'another' : 'one'}.`;
}

/** The next streak day that pays a boost. */
export function nextStreakBoost(streak: number, rewards: readonly { days: number; multiplier: number }[]) {
  const next = rewards.find((item) => item.days > streak);
  if (!next) return null;
  const from = rewards.filter((item) => item.days <= streak).at(-1)?.days ?? 0;
  return { left: next.days - streak, multiplier: next.multiplier, days: next.days, part: (streak - from) / (next.days - from) };
}

/** Days left to bring a lost streak back (the last day still says 1). */
export function restoreDaysLeft(lost: LostStreak, today: string) {
  return Math.max(1, RESTORE_DAYS - daysBetween(lost.on, today));
}

export function momentWords(moment: RewardMoment, { today, balance }: { today: string; balance: number | null }): { title: string; body: string } {
  // Streaks are said in pidgin on half of the days (data/two-voices.ts). What costs coins, and how things work, stays in English.
  const voice = dayVoice(today, 'evening');
  switch (moment.kind) {
    case 'streak': {
      const title = `${moment.streak}-day streak`;
      if (moment.freezesUsed > 0) return { title, body: say(voice, `${moment.freezesUsed === 1 ? 'A freeze covered the day' : `${moment.freezesUsed} freezes covered the days`} you missed.`, `${moment.freezesUsed === 1 ? 'A freeze cover the day' : `${moment.freezesUsed} freezes cover the days`} you miss.`) };
      if (!moment.isNew) return { title, body: say(voice, 'Study a little every day to keep it going.', 'Learn small every day, make e no die.') };
      return { title, body: moment.streak === 1
        ? say(voice, 'Day one. Study again tomorrow to make it two.', 'Day one be this. Come learn tomorrow, make e turn two.')
        : say(voice, 'You studied today, so it is safe until tomorrow night.', 'You learn today, so e safe till tomorrow night.') };
    }
    case 'freezeHolding':
      return {
        title: `${moment.missed === 1 ? 'A freeze is' : 'Freezes are'} holding your ${moment.streak}-day streak`,
        body: say(voice, `You missed ${days(moment.missed)}. Study today and your streak carries on.`, `You miss ${days(moment.missed)}. Make you no let your streak die oo, do one quiz sharp.`),
      };
    case 'freezeEarned':
      return { title: 'You earned a streak freeze', body: 'You finished this week’s challenge. If you miss a day, the freeze saves your streak by itself.' };
    case 'badge':
      return { title: `You earned the ${monthName(moment.month)} badge`, body: `${BADGE_QUESTS} quests in one month. It is yours to keep.` };
    case 'friendQuest':
      return { title: say(voice, 'You two did it', 'Chale, you two do am! 🎉'), body: `You and @${moment.name} earned ${moment.xp.toLocaleString()} XP together this week. That is ${moment.coins} Apex Coins each.` };
    case 'bag':
      if (moment.got) return { title: 'Inside your doctor’s bag', body: moment.step === 5 ? 'All five quests done. See you tomorrow.' : `Finish all five and it opens again: ${bagContents(5)}.` };
      return { title: 'Your doctor’s bag is ready', body: `${moment.step === 5 ? 'All five quests are done' : `${moment.step} quests are done`}. Inside: ${bagContents(moment.step)}.` };
    case 'boost': {
      const more = moment.more ? ` You have ${moment.more} more waiting.` : '';
      return moment.durationSeconds
        ? { title: `You earned a ×${moment.multiplier} boost`, body: `${moment.reason}. Everything you do pays ×${moment.multiplier} XP for ${Math.round(moment.durationSeconds / 60)} minutes.${more}` }
        : { title: `You earned a ×${moment.multiplier} boost`, body: `${moment.reason}. Your next lesson or quiz pays ×${moment.multiplier} XP.${more}` };
    }
    case 'streakLost':
      return {
        title: `Bring back your ${moment.lost.streak}-day streak?`,
        body: `It ended after a missed day. You have ${days(restoreDaysLeft(moment.lost, today))} left to revive it${balance !== null && balance < RESTORE_COST ? `, and you need ${RESTORE_COST - balance} more coins` : ''}.`,
      };
    case 'coins':
      return { title: `You have ${moment.balance.toLocaleString()} Apex Coins`, body: `That is enough to save you one day: ${RESTORE_COST} coins bring back a streak you lost. You can also gift coins to friends or stake them in battles.` };
  }
}
