// Which lessons the learner has finished "learn by answering" for, so the lesson can show a tick
// (owner, 2026-12-26). Kept on the device and on the account (synced.learnDone); a lesson keeps
// its tick when it is started again.
import { useEffect, useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import type { LessonSession } from '@/data/learning/lesson-sessions';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';

const STORE = 'grateapex_learn_done';
type Done = Record<string, number>;
const EMPTY: Done = {};

let done: Done = EMPTY;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

async function load() {
  const saved = await readLearningCache(STORE).catch(() => null);
  if (saved) {
    try { done = { ...(JSON.parse(saved) as Done), ...done }; emit(); } catch { /* a damaged copy: the account's is read next */ }
  }
  const remote = await syncedValue<Done>('learnDone').catch(() => undefined);
  if (remote) { done = { ...remote, ...done }; emit(); }
}

export const ensureLearnDoneLoaded = () => (loading ??= load());
const ensureLoaded = ensureLearnDoneLoaded;

export async function markLearnDone(lessonId: string) {
  await ensureLoaded();
  if (done[lessonId]) return;
  done = { ...done, [lessonId]: Date.now() };
  emit();
  saveSynced('learnDone', done);
  await writeLearningCache(STORE, JSON.stringify(done)).catch(() => {});
}

/** Every part answered: also true for a run finished before ticks were kept. */
export const sessionAllDone = (session: LessonSession | undefined) =>
  Boolean(session && session.queue.length > 0 && session.queue.every((_, place) => (session.done ? session.done.includes(place) : place < session.position)));

export function useLearnDone(lessonId: string | undefined, session?: LessonSession): boolean {
  const all = useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => done, () => EMPTY);
  useEffect(() => { void ensureLoaded(); }, []);
  return Boolean(lessonId && (all[lessonId] || sessionAllDone(session)));
}

/** Every lesson finished by answering (when), for a whole topic's run. */
export function useLearnDoneAll(): Done {
  const all = useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => done, () => EMPTY);
  useEffect(() => { void ensureLoaded(); }, []);
  return all;
}

export const learnDoneNow = (): Done => done;

let account: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (account === userId) return;
  account = userId;
  done = EMPTY;
  loading = null;
  emit();
  if (userId) void ensureLoaded();
});
