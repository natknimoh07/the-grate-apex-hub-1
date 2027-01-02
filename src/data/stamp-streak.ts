// The stamp-a-friend streak (owner, 2026-12-22): "offer XP rewards of increasing value as you stamp
// more friends consistently". Sending a stamp to at least one friend counts once for the day; each
// day in a row pays more XP (10, 15, 20, 25, then 30), and days 3, 7, 14 and 30 pay a bonus. Missing
// a whole day starts it again. The streak is kept on the device and in the account (synced.stampStreak),
// the XP goes through the ledger once per day (practice:stamp-streak:<day>), and the day also ticks the
// "Stamp a friend" quest. Rules: data/learning/quest-rules.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { markQuest } from '@/data/daily-quest';
import { liveStampStreak, nextStampStreak, stampDayXp, stampMilestoneXp, type StampStreak } from '@/data/learning/quest-rules';
import { localDay } from '@/data/learning/weakest';
import { awardXp } from '@/data/progress';
import { auth } from '@/lib/firebase';

const KEY = 'grateapex_stamp_streak';
const SYNCED = 'stampStreak';

let streak: StampStreak | null = null;
let loaded = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

const valid = (value: unknown): value is StampStreak =>
  Boolean(value) && typeof (value as StampStreak).last === 'string' && typeof (value as StampStreak).start === 'string' && Number.isFinite((value as StampStreak).count);

/** The later of two saved streaks (the one that reaches further, then the longer one). */
const better = (a: StampStreak | null, b: StampStreak | null) => (!a ? b : !b ? a : a.last !== b.last ? (a.last > b.last ? a : b) : a.count >= b.count ? a : b);

async function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const local = raw ? JSON.parse(raw) : null;
    if (valid(local)) streak = better(streak, local);
  } catch {
    // no saved copy
  }
  notify();
  try {
    const remote = await syncedValue<unknown>(SYNCED);
    if (valid(remote)) {
      streak = better(streak, remote);
      void AsyncStorage.setItem(KEY, JSON.stringify(streak)).catch(() => undefined);
      notify();
    }
  } catch {
    // offline: the device copy is used
  }
}

/** Called once a stamp reached a friend. Counts the day, ticks the quest and pays the XP once per day. */
export async function recordFriendStamp(): Promise<{ count: number; xp: number } | null> {
  if (!auth.currentUser) return null;
  await load();
  const day = localDay();
  const before = streak;
  const next = nextStampStreak(before, day);
  const firstToday = before?.last !== day;
  streak = next;
  notify();
  void AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => undefined);
  saveSynced(SYNCED, next);
  void markQuest('stamp').catch(() => undefined);
  if (!firstToday) return { count: next.count, xp: 0 };
  let xp = 0;
  try {
    xp += await awardXp({ sourceType: 'practice', sourceId: `stamp-streak:${day}`, amount: stampDayXp(next.count), label: `Stamp streak, day ${next.count}`, countsAsActivity: false });
    const bonus = stampMilestoneXp(next.count);
    // The streak's own start day is in the key, so each new streak can earn its bonuses again.
    if (bonus > 0) xp += await awardXp({ sourceType: 'practice', sourceId: `stamp-milestone:${next.start}:${next.count}`, amount: bonus, label: `Stamp streak: ${next.count} days in a row`, countsAsActivity: false });
  } catch {
    // The streak is kept; the XP of a failed save is not paid twice (the ledger key decides).
  }
  return { count: next.count, xp };
}

/** The streak as it stands today (0 when a whole day was missed), and whether today's stamp is done. */
export function useStampStreak(): { count: number; stampedToday: boolean } {
  const [count, stamped] = useSyncExternalStore(follow, standing, standing).split('|');
  return { count: Number(count), stampedToday: stamped === 'yes' };
}

function follow(listener: () => void) {
  listeners.add(listener);
  void load();
  return () => { listeners.delete(listener); };
}

// As one string, so React can tell whether it changed. A plain redraw is not enough: React Compiler kept the
// first answer (0, before the streak had loaded) for as long as the page was open (2026-12-31).
function standing() {
  const today = localDay();
  return `${liveStampStreak(streak, today)}|${streak?.last === today ? 'yes' : 'no'}`;
}
