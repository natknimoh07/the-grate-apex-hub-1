// The queue behind the reward pop-ups (rules and words: reward-moments-rules.ts; drawing:
// components/reward-moments.tsx). What happens in the app calls offerMoment; the pop-up decides
// whether and when to show it. Everything is on the device: no Firebase reads or writes.
import { useSyncExternalStore } from 'react';

import { dayKeyOf } from '@/data/learning/streak-rules';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { addMoment, logFor, noteShown, type RewardMoment, type ShownLog } from '@/data/reward-moments-rules';

const LOG_KEY = 'grateapex_reward_moments';
const FROZEN_KEY = 'grateapex_frozen_days';

type State = { waiting: readonly RewardMoment[]; log: ShownLog | null; frozenDays: readonly string[]; openingShown: boolean; tapped: RewardMoment | null };
const EMPTY: State = { waiting: [], log: null, frozenDays: [], openingShown: false, tapped: null };
let state: State = EMPTY;
const listeners = new Set<() => void>();
let loading: Promise<void> | null = null;

function emit(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

const parse = <T,>(text: string | null): T | null => {
  try {
    return text ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
};

function load() {
  if (!loading) {
    const mine: Promise<void> = Promise.all([readLearningCache(LOG_KEY).catch(() => null), readLearningCache(FROZEN_KEY).catch(() => null)]).then(([log, frozen]) => {
      if (loading !== mine) return; // another learner signed in meanwhile
      const saved = parse<Partial<ShownLog>>(log);
      const good = saved && typeof saved.day === 'string' && Array.isArray(saved.seen) ? { day: saved.day, count: Number(saved.count) || 0, seen: saved.seen } : null;
      const days = parse<unknown>(frozen);
      emit({
        log: logFor(good, dayKeyOf(Date.now())),
        frozenDays: [...new Set([...(Array.isArray(days) ? days.filter((day): day is string => typeof day === 'string') : []), ...state.frozenDays])].slice(-14),
      });
    });
    loading = mine;
  }
  return loading;
}

/** Something worth telling the learner happened. */
export function offerMoment(moment: RewardMoment) {
  emit({ waiting: addMoment(state.waiting, moment) });
}

/** It is no longer news: the learner has already dealt with it. */
export function dropMoment(id: string) {
  if (state.waiting.some((item) => item.id === id)) emit({ waiting: state.waiting.filter((item) => item.id !== id) });
}

/** The learner asked to see one (the flame, or the line on Study): shown at once and not counted. */
export function openReward(moment: RewardMoment | null) {
  emit({ tapped: moment });
}

/** Shown: counted for today, and never shown again. */
export async function markMomentShown(moment: RewardMoment, opening: boolean) {
  await load();
  const log = noteShown(logFor(state.log, dayKeyOf(Date.now())), moment.id);
  emit({ log, waiting: state.waiting.filter((item) => item.id !== moment.id), openingShown: state.openingShown || opening });
  await writeLearningCache(LOG_KEY, JSON.stringify(log)).catch(() => undefined);
}

/** The learner came back after a while: one opening pop-up may show again. */
export function newOpening() {
  emit({ openingShown: false });
}

/** Days a freeze covered, for the week under the flame (this device, newest 14). */
export async function rememberFrozenDays(days: readonly string[]) {
  await load();
  emit({ frozenDays: [...new Set([...state.frozenDays, ...days])].sort().slice(-14) });
  await writeLearningCache(FROZEN_KEY, JSON.stringify(state.frozenDays)).catch(() => undefined);
}

export function useRewardMoments(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void load();
      return () => { listeners.delete(listener); };
    },
    () => state,
    () => EMPTY
  );
}

let owner: string | null | undefined;
subscribeToLearningAuthChanges((uid) => {
  // The first call only says who is signed in: what was offered while starting up is theirs.
  const changed = owner !== undefined && owner !== uid;
  owner = uid;
  loading = null;
  if (changed) state = EMPTY;
  void load();
});
