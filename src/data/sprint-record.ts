// The learner's best 2-minute sprint (owner, 2026-12-24: "whenever you break your record in sprint
// challenge the app should congratulate you"). Kept by itself, on the device and on the account
// (synced.sprintRecord): the quiz history keeps only the newest 200 results, and older ones had
// lost the mark that says they were sprints.
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { betterSprint, nextSprintRecord, type SprintRecord, validSprintRecord } from '@/data/learning/sprint-rules';
import { getQuizHistory, ensureQuizHistoryLoaded } from '@/data/quiz-history';

const KEY = 'grateapex_sprint_record';
let record: SprintRecord | null = null;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

function publish(next: SprintRecord | null) {
  if (next === record) return;
  record = next;
  listeners.forEach((listener) => listener());
}

async function load() {
  await ensureQuizHistoryLoaded();
  const raw = await readLearningCache(KEY).catch(() => null);
  try {
    const saved: unknown = raw ? JSON.parse(raw) : null;
    if (validSprintRecord(saved)) publish(betterSprint(record, saved));
  } catch {
    // no readable copy
  }
  const old = getQuizHistory().filter((attempt) => attempt.customQuiz?.exam?.kind === 'sprint').sort((a, b) => b.score - a.score)[0];
  if (old) publish(betterSprint(record, { best: old.score, previous: null, attemptId: old.id }));
  // The other devices' best arrives when it can; a sprint never waits for the internet.
  void syncedValue<unknown>('sprintRecord').then((remote) => { if (validSprintRecord(remote)) publish(betterSprint(record, remote)); }).catch(() => undefined);
}

export function loadSprintRecord() {
  if (!loading) loading = load().catch(() => { loading = null; });
  return loading;
}

/** A finished sprint: keeps it when it beats the best so far. */
export async function noteSprint(attemptId: string, score: number) {
  await loadSprintRecord();
  const next = nextSprintRecord(record, attemptId, score);
  if (next === record || !next) return;
  publish(next);
  saveSynced('sprintRecord', next);
  await writeLearningCache(KEY, JSON.stringify(next)).catch(() => undefined);
}

export function useSprintRecord() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void loadSprintRecord();
      return () => listeners.delete(listener);
    },
    () => record,
    () => record
  );
}

let owner: string | null | undefined;
subscribeToLearningAuthChanges((uid) => {
  if (owner === uid) return;
  owner = uid;
  loading = null;
  publish(null);
});
