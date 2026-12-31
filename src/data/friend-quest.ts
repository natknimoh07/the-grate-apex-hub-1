// The weekly quest with a friend, as the app sees it (server/friend-quest.mjs keeps it in grate-apex-8
// and counts both learners' XP). Asked for only while a card shows it, and kept for a while, because
// each look reads both XP ledgers.
import { useEffect, useSyncExternalStore } from 'react';

import { serverAlerts } from '@/data/alerts-home';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { getProgressSnapshot } from '@/data/progress';
import { offerMoment } from '@/data/reward-moments';

export type FriendQuest = {
  id: string;
  /** Monday of its week, Ghana time. */
  week: string;
  target: number;
  coins: number;
  /** The least XP each of the two must add. */
  leastEach: number;
  friend: { uid: string; name: string };
  mine: number;
  theirs: number;
  done: boolean;
  /** Last week's, finished: a new one can be started. */
  over: boolean;
};
/** `quest` null: none this week. `open` false: not known yet, or the server has no friend quests now, so nothing is shown. */
type State = { open: boolean; quest: FriendQuest | null; at: number };

const KEY = 'grateapex_friend_quest';
const KEEP_MS = 5 * 60_000;
const KEEP_NONE_MS = 30 * 60_000;
const SOON_MS = 60_000;
const NONE: State = { open: false, quest: null, at: 0 };

let state: State = NONE;
let restored = false;
let asking: Promise<void> | null = null;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function take(quest: FriendQuest | null) {
  set({ open: true, quest: quest && !quest.over ? quest : null, at: Date.now() });
  if (quest?.done) offerMoment({ kind: 'friendQuest', id: `friend:${quest.id}`, name: quest.friend.name, xp: quest.mine + quest.theirs, coins: quest.coins });
  await writeLearningCache(KEY, JSON.stringify(state)).catch(() => undefined);
}

/** My XP in the quest's week from this device's own ledger, so what was just earned shows at once. */
export function myQuestXp(quest: FriendQuest): number {
  const start = Date.parse(`${quest.week}T00:00:00Z`);
  const own = getProgressSnapshot().xpLedger.filter((entry) => entry.at >= start && entry.amount > 0 && !entry.key.startsWith('quiz:battle-stake:')).reduce((sum, entry) => sum + entry.amount, 0);
  return Math.max(quest.mine, Math.round(own));
}

function keepFor({ quest }: State) {
  if (!quest) return KEEP_NONE_MS;
  return !quest.done && myQuestXp(quest) + quest.theirs >= quest.target ? SOON_MS : KEEP_MS;
}

/** Looks again when the copy is old (or at once with `now`). A failure keeps what was shown. */
export function refreshFriendQuest(now = false): Promise<void> {
  asking ??= (async () => {
    const uid = await getAuthenticatedLearningUserId();
    if (!uid) return;
    if (!restored) {
      restored = true;
      const saved = await readLearningCache(KEY).catch(() => null);
      if (saved && !state.at) {
        try { set({ ...NONE, ...(JSON.parse(saved) as State) }); } catch { /* damaged: asked for again */ }
      }
    }
    if (!now && state.at && Date.now() - state.at < keepFor(state)) return;
    const { quest } = await serverAlerts<{ quest: FriendQuest | null }>('friend-quest');
    if ((await getAuthenticatedLearningUserId()) === uid) await take(quest);
  })()
    // Not tried again for a while either: a project out of its free allowance is not asked over and over.
    .catch(() => set({ ...state, at: Date.now() }))
    .finally(() => { asking = null; });
  return asking;
}

/** Starts this week's quest with a friend. Throws the server's own words when it can't. */
export async function startFriendQuest(friend: string): Promise<void> {
  const { quest } = await serverAlerts<{ quest: FriendQuest }>('friend-quest', { step: 'start', friend });
  await take(quest);
}

export function useFriendQuest(): State {
  useEffect(() => { void refreshFriendQuest(); }, []);
  return useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => state, () => NONE);
}

subscribeToLearningAuthChanges(() => {
  restored = false;
  set(NONE);
});
