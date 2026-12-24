// Two saved copies of one learner's progress, joined without losing anything (owner, 2026-12-24).
// The app can be open twice (a browser tab and the installed app, or a tab left open for days). Each
// kept its own copy in memory and saved it whole, so the older one wiped out lessons finished in the
// newer one and set the streak back. Pure: tests/saving-progress.test.mjs.
import type { ProgressData } from '@/data/progress';
import { LEDGER_LIMIT, localXp, type XpEntry } from '@/data/learning/xp-ledger';

type Saved = Omit<ProgressData, 'level' | 'subjects' | 'lessonsCompleted'>;

const union = (a: readonly string[], b: readonly string[]) => [...new Set([...a, ...b])];

/** `mine` (in memory) with everything `stored` (saved by another open copy) has. */
export function mergeProgressCopies(mine: Saved, stored: Saved): Saved {
  // Progress was reset in one of them: the copy from before the reset is not brought back.
  if (stored.resetAt > mine.resetAt) return stored;
  if (stored.resetAt < mine.resetAt) return mine;

  const lessonCompletedAt = { ...mine.lessonCompletedAt };
  for (const [id, at] of Object.entries(stored.lessonCompletedAt)) lessonCompletedAt[id] = Math.min(lessonCompletedAt[id] ?? at, at);

  // An entry the account holds (sent by either copy) is not waiting to be sent any more.
  const entries = new Map<string, XpEntry>(mine.xpLedger.map((entry) => [entry.key, entry]));
  for (const entry of stored.xpLedger) if (!entries.has(entry.key) || entry.synced !== false) entries.set(entry.key, entry);
  const sorted = [...entries.values()].sort((a, b) => b.at - a.at);
  const xpLedger = sorted.filter((entry, i) => i < LEDGER_LIMIT || entry.synced === false);
  // The account's total from whichever copy has seen it later.
  const account = stored.cloudSeq > mine.cloudSeq ? stored : mine;

  // The streak of the copy that studied last; on the same day the stored one is the later save.
  const day = (copy: Saved) => copy.lastActivityDate ?? '';
  const later = day(stored) >= day(mine) ? stored : mine;

  return {
    ...mine,
    xp: localXp(account.cloudXp, xpLedger),
    cloudXp: account.cloudXp,
    cloudSeq: account.cloudSeq,
    xpLedger,
    awardedKeys: union(mine.awardedKeys, stored.awardedKeys),
    ledgerBackfilled: mine.ledgerBackfilled || stored.ledgerBackfilled,
    completedLessons: union(mine.completedLessons, stored.completedLessons),
    lessonCompletedAt,
    lastActivityDate: later.lastActivityDate,
    streak: day(stored) === day(mine) ? Math.max(stored.streak, mine.streak) : later.streak,
    streakFreezes: later.streakFreezes,
    lostStreak: later.lostStreak,
    freezeWeeks: union(mine.freezeWeeks, stored.freezeWeeks).sort().slice(-30),
  };
}

/**
 * May this device write its streak on the account? Not when the account's last study day is later
 * (studied on another device since): that would put the older streak back.
 */
export function streakIsCurrent(accountDay: unknown, myDay: string | null) {
  return typeof accountDay !== 'string' || accountDay <= (myDay ?? '');
}
