// Where the learner is in each topic's "Learn by answering" (rules: data/learning/topic-learn-rules.ts).
// Kept on the device and on the account (synced.topicLearn), like the lesson ticks in data/learn-done.ts.
import { useEffect, useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { mergeRuns, type TopicRun } from '@/data/learning/topic-learn-rules';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';

const STORE = 'grateapex_topic_learn';
type Runs = Record<string, TopicRun>;
const EMPTY: Runs = {};

let runs: Runs = EMPTY;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

function add(other: Runs) {
  const next: Runs = { ...runs };
  for (const [id, run] of Object.entries(other)) {
    const merged = mergeRuns(next[id], run);
    if (merged) next[id] = merged;
  }
  runs = next;
  emit();
}

async function load() {
  const saved = await readLearningCache(STORE).catch(() => null);
  if (saved) {
    try { add(JSON.parse(saved) as Runs); } catch { /* a damaged copy: the account's is read next */ }
  }
  const remote = await syncedValue<Runs>('topicLearn').catch(() => undefined);
  if (remote) add(remote);
}

export const ensureTopicRunsLoaded = () => (loading ??= load());

export const getTopicRun = (topicId: string): TopicRun | undefined => runs[topicId];

function save(topicId: string, run: TopicRun) {
  runs = { ...runs, [topicId]: run };
  emit();
  saveSynced('topicLearn', runs);
  void writeLearningCache(STORE, JSON.stringify(runs)).catch(() => undefined);
}

export function startTopicRun(topicId: string, again: boolean): TopicRun {
  const now = Date.now();
  const run: TopicRun = { startedAt: now, updatedAt: now, done: [], ...(again ? { again } : {}) };
  save(topicId, run);
  return run;
}

/** The learner moved to another lesson (`at`) or finished one (`done`). */
export function updateTopicRun(topicId: string, patch: { at?: string; done?: string }) {
  const run = runs[topicId] ?? startTopicRun(topicId, false);
  save(topicId, {
    ...run,
    updatedAt: Date.now(),
    ...(patch.at ? { at: patch.at } : {}),
    done: patch.done && !run.done.includes(patch.done) ? [...run.done, patch.done] : run.done,
  });
}

export function useTopicRun(topicId: string | undefined): TopicRun | undefined {
  const all = useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => runs, () => EMPTY);
  useEffect(() => { void ensureTopicRunsLoaded(); }, []);
  return topicId ? all[topicId] : undefined;
}

let account: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (account === userId) return;
  account = userId;
  runs = EMPTY;
  loading = null;
  emit();
  if (userId) void ensureTopicRunsLoaded();
});
