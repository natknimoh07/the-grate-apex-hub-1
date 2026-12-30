// The learner's monthly badges (rules: monthly-badge-rules.ts), kept on the device and in the account as
// synced.badges: read with the sign-in read of progress/{uid} and written together with the quest ticks,
// so they cost no reads or writes of their own.
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { type BadgeRecord, cleanBadges, mergeBadges, NO_BADGES, noteQuestDay } from '@/data/monthly-badge-rules';
import { offerMoment } from '@/data/reward-moments';

const KEY = 'grateapex_monthly_badges';
const SYNCED = 'badges';

let record: BadgeRecord = NO_BADGES;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

function set(next: BadgeRecord) {
  record = next;
  listeners.forEach((listener) => listener());
}

function load(): Promise<void> {
  loading ??= (async () => {
    const uid = await getAuthenticatedLearningUserId();
    const local = await readLearningCache(KEY).catch(() => null);
    let saved: unknown = null;
    try { saved = local ? JSON.parse(local) : null; } catch { /* a damaged copy: the account has another */ }
    const remote = uid ? await syncedValue<unknown>(SYNCED).catch(() => null) : null;
    if ((await getAuthenticatedLearningUserId()) !== uid) return;
    set(mergeBadges(mergeBadges(cleanBadges(saved), cleanBadges(remote)), record));
  })();
  return loading;
}

/** How many of a day's five quests are done; the badge itself is added when the month has enough. */
export async function noteBadgeQuests(day: string, done: number) {
  await load();
  const { record: next, won } = noteQuestDay(record, day, done, Date.now());
  if (next === record) return;
  set(next);
  saveSynced(SYNCED, next);
  if (won) offerMoment({ kind: 'badge', id: `badge:${won}`, month: won });
  await writeLearningCache(KEY, JSON.stringify(next)).catch(() => undefined);
}

export function useMonthlyBadges(): BadgeRecord {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void load();
      return () => { listeners.delete(listener); };
    },
    () => record,
    () => NO_BADGES
  );
}

subscribeToLearningAuthChanges(() => {
  loading = null;
  set(NO_BADGES);
  if (listeners.size) void load();
});
