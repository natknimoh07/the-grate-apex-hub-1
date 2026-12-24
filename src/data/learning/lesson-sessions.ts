import { useSyncExternalStore } from 'react';

import {
  getAuthenticatedLearningUserId,
  readLearningCache,
  subscribeToLearningAuthChanges,
  writeLearningCache,
} from '@/data/learning-sync';
import { flushSynced, saveSynced, syncedValue } from '@/data/account-sync';
import type { InteractiveStep } from '@/data/lesson-types';
import { fitSession, stepKey } from '@/data/learning/resume';

// Resume state for lessons in progress, so a learner who leaves halfway
// never loses their place: which layer they are in, the position in the
// interactive steps (including retries queued for the end), what they
// got right on the first try and which concepts they missed.
//
// Stored on this device (account-scoped). Cross-device resume is a
// planned extension (see the learning-engine migration notes).

export type LessonPhase = 'interactive' | 'reading' | 'complete';

export type QueueEntry = { step: number; retry: boolean };

export type LessonSession = {
  lessonId: string;
  contentVersion: number;
  startedAt: number;
  updatedAt: number;
  phase: LessonPhase;
  queue: QueueEntry[];
  position: number; // index into queue
  done?: number[]; // queue positions passed (parts can be taken in any order)
  keys?: string[]; // which step each place is (data/learning/resume.ts); dropped once complete
  firstTryCorrect: number;
  checkpoints: number; // first-try checkpoints answered
  missed: string[]; // concept names missed in the interactive layer
  recalled: Record<string, 'yes' | 'partial' | 'no'>;
};

const STORAGE_KEY = 'grateapex_lesson_sessions';
const EMPTY: Record<string, LessonSession> = {};

let sessions: Record<string, LessonSession> = {};
// When a lesson's session was cleared (finished or started again), so another
// device's older copy of it does not come back (data/account-sync.ts).
let cleared: Record<string, number> = {};
type Synced = { sessions?: Record<string, LessonSession>; cleared?: Record<string, number> };
let loadPromise: Promise<void> | null = null;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

async function load() {
  try {
    const requestedUserId = await getAuthenticatedLearningUserId();
    const saved = await readLearningCache(STORAGE_KEY);
    if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        sessions = parsed;
        notify();
      }
    }
  } catch (error) {
    console.log('Could not load lesson sessions:', error);
  }
  // Lessons in progress on my other devices: for each lesson the most recent session,
  // unless it was cleared later.
  const remote = await syncedValue<Synced>('lessonSessions').catch(() => undefined);
  if (!remote) {
    if (Object.keys(sessions).length) persistSoon();
    return;
  }
  const allCleared = { ...(remote.cleared ?? {}) };
  for (const [id, at] of Object.entries(cleared)) allCleared[id] = Math.max(allCleared[id] ?? 0, at);
  const merged: Record<string, LessonSession> = {};
  for (const id of new Set([...Object.keys(sessions), ...Object.keys(remote.sessions ?? {})])) {
    const mine = sessions[id];
    const theirs = remote.sessions?.[id];
    const latest = !mine ? theirs : !theirs ? mine : (theirs.updatedAt ?? 0) > (mine.updatedAt ?? 0) ? theirs : mine;
    if (latest && (latest.updatedAt ?? 0) > (allCleared[id] ?? 0)) merged[id] = latest;
  }
  sessions = merged;
  cleared = allCleared;
  notify();
  persistSoon();
}

function persistSoon() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(persistNow, 300);
}

function persistNow() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  void writeLearningCache(STORAGE_KEY, JSON.stringify(sessions)).catch((error) =>
    console.log('Could not save lesson sessions:', error)
  );
  // The most recent 200 clear marks are plenty.
  cleared = Object.fromEntries(Object.entries(cleared).sort((a, b) => a[1] - b[1]).slice(-200));
  saveSynced('lessonSessions', { sessions, cleared });
}

// Leaving the app in the middle of a step: the place is saved at once, not 300 ms later.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'hidden' || !saveTimer) return;
    persistNow();
    flushSynced();
  });
}

export function ensureLessonSessionsLoaded() {
  if (!loadPromise) loadPromise = load();
  return loadPromise;
}

export function useLessonSessions(): Record<string, LessonSession> {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void ensureLessonSessionsLoaded();
      return () => listeners.delete(listener);
    },
    () => sessions,
    () => EMPTY
  );
}

export function getLessonSession(lessonId: string): LessonSession | undefined {
  return sessions[lessonId];
}

export function saveLessonSession(session: LessonSession) {
  const { keys, ...rest } = session;
  // A finished lesson needs no step keys (the synced record stays small).
  sessions = { ...sessions, [session.lessonId]: { ...(session.phase === 'complete' ? rest : session), updatedAt: Date.now() } };
  notify();
  persistSoon();
}

export function clearLessonSession(lessonId: string) {
  if (!sessions[lessonId]) return;
  const next = { ...sessions };
  delete next[lessonId];
  sessions = next;
  cleared = { ...cleared, [lessonId]: Date.now() };
  notify();
  persistSoon();
}

export async function resetLessonSessions() {
  await ensureLessonSessionsLoaded();
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  sessions = {};
  notify();
  await writeLearningCache(STORAGE_KEY, JSON.stringify(sessions));
}

/**
 * The lesson's saved session on these steps, or a new one. Waits for the saved sessions to load first
 * (opening a lesson straight after a refresh used to start it again over the saved place).
 */
export async function openLessonSession(
  lessonId: string,
  steps: readonly InteractiveStep[],
  version: number,
  options: { restart?: boolean; before?: readonly InteractiveStep[] } = {}
): Promise<{ session: LessonSession; started: boolean }> {
  // The device's copy loads first; the account's copy is not waited for longer than this.
  await Promise.race([ensureLessonSessionsLoaded(), new Promise((resolve) => setTimeout(resolve, 4000))]);
  const existing = getLessonSession(lessonId);
  if (existing && !options.restart && existing.phase !== 'complete') {
    const session = fitSession(existing, steps, options.before);
    if (session !== existing) saveLessonSession(session);
    return { session, started: false };
  }
  const session = { ...newLessonSession(lessonId, steps.length, version), keys: steps.map(stepKey) };
  saveLessonSession(session);
  return { session, started: true };
}

/** True when a lesson was left half-way. */
export const isHalfway = (session: LessonSession | undefined) =>
  Boolean(session && session.phase === 'interactive' && (session.position > 0 || (session.done?.length ?? 0) > 0));

export function newLessonSession(lessonId: string, stepCount: number, contentVersion: number): LessonSession {
  const now = Date.now();
  return {
    lessonId,
    contentVersion,
    startedAt: now,
    updatedAt: now,
    phase: stepCount > 0 ? 'interactive' : 'reading',
    queue: Array.from({ length: stepCount }, (_, step) => ({ step, retry: false })),
    position: 0,
    firstTryCorrect: 0,
    checkpoints: 0,
    missed: [],
    recalled: {},
  };
}

let activeLearningUserId: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (activeLearningUserId === userId) return;
  activeLearningUserId = userId;
  sessions = {};
  loadPromise = null;
  notify();
  if (userId) void ensureLessonSessionsLoaded();
});
