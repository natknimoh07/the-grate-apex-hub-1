// The learner's longest run of right answers in one sitting, so a run can say when it beats it. On the
// device and on the account (synced.bestRun, written only when it is beaten and the run has ended).
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { longestRunBySitting } from '@/data/learning/cheers';
import { ensureQuestionHistoryLoaded, getQuestionHistory } from '@/data/question-history';

const KEY = 'grateapex_best_run';
let best = 0;
let loading: Promise<void> | null = null;
let owner: string | null | undefined;
const listeners = new Set<() => void>();

const valid = (value: unknown): value is number => Number.isInteger(value) && (value as number) > 0;
function raise(value: unknown) {
  if (!valid(value) || value <= best) return;
  best = value;
  listeners.forEach((listener) => listener());
}

async function load() {
  const uid = owner;
  await ensureQuestionHistoryLoaded();
  const saved = Number(await readLearningCache(KEY).catch(() => null));
  if (uid !== owner) return;
  raise(saved);
  // Answers given before this was counted.
  raise(longestRunBySitting(getQuestionHistory()));
  void syncedValue<unknown>('bestRun').then((remote) => { if (uid === owner) raise(remote); }).catch(() => undefined);
}

function loadBestRun() {
  if (!loading) loading = load().catch(() => { loading = null; });
  return loading;
}

/** A run that has ended: kept when it is the longest yet. */
export async function noteRun(run: number) {
  if (run < 3) return;
  await loadBestRun();
  if (run <= best) return;
  raise(run);
  saveSynced('bestRun', run);
  await writeLearningCache(KEY, String(run)).catch(() => undefined);
}

export function useBestRun(): number {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void loadBestRun();
      return () => listeners.delete(listener);
    },
    () => best,
    () => best,
  );
}

subscribeToLearningAuthChanges((uid) => {
  if (owner === uid) return;
  owner = uid;
  loading = null;
  best = 0;
  listeners.forEach((listener) => listener());
});
