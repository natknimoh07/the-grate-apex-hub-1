import { useSyncExternalStore } from 'react';

import {
  type AttemptMode,
  createLearningRecordId,
  getAuthenticatedLearningUserId,
  loadCloudQuestionAttempts,
  learningSyncKey,
  readLearningCache,
  saveCloudQuestionAttempts,
  subscribeToLearningAuthChanges,
  type CloudQuestionAttempt,
  watchCloudQuestionAttempts,
  writeLearningCache,
} from '@/data/learning-sync';
import { nextMark, parseMark, planRead } from '@/data/learning/cloud-cursor';
const MARK_KEY = 'grateapex_sync_mark_answers';

// Every answered question and self-rated recall, oldest first (last 5000
// kept). This log is the learner's canonical retrieval history: the
// memory model (data/learning/memory.ts) replays it to derive what is
// known, weak or due — so nothing else stores per-answer state.

export type QuestionAttempt = {
  id?: string;
  questionId: string; // question id, or recall prompt id for mode 'recall'
  topicId: string;
  lessonId: string;
  concept: string; // concept name (kept for older records and the cloud)
  conceptId?: string;
  correct: boolean;
  partial?: boolean; // self-rated "partly" recall
  confidence?: 'sure' | 'guess'; // "Sure / Guessing", picked before checking (2026-10-28)
  chosen?: string; // the wrong option picked (multiple choice), for confused pairs
  attemptedAt: number;
  mode: AttemptMode;
  sessionId?: string; // quiz / review / lesson session it belonged to
};

const STORAGE_KEY = 'grateapex_question_history';
const LIMIT = 5000;
const EMPTY: QuestionAttempt[] = [];
let attempts: QuestionAttempt[] = [];
let loadPromise: Promise<void> | null = null;
let loaded = false;
let stopWatching: (() => void) | null = null;
let historyHydration: Promise<void> | null = null;
const listeners = new Set<() => void>();

const MODES: AttemptMode[] = [
  'interactive',
  'interactive-retry',
  'lesson-quiz',
  'topic-quiz',
  'practice',
  'review',
  'recall',
  'apex',
  'mastery-check',
];

function notify() {
  listeners.forEach((listener) => listener());
}

function isUuid(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
  );
}

function isAttempt(item: unknown): item is QuestionAttempt {
  if (!item || typeof item !== 'object') return false;
  const value = item as Record<string, unknown>;
  return (
    typeof value.questionId === 'string' &&
    typeof value.lessonId === 'string' &&
    typeof value.concept === 'string' &&
    typeof value.correct === 'boolean' &&
    typeof value.attemptedAt === 'number'
  );
}

function sameAttempt(left: QuestionAttempt, right: QuestionAttempt) {
  return left.id === right.id &&
    left.questionId === right.questionId &&
    left.topicId === right.topicId &&
    left.lessonId === right.lessonId &&
    left.concept === right.concept &&
    left.conceptId === right.conceptId &&
    left.correct === right.correct &&
    left.partial === right.partial &&
    left.confidence === right.confidence &&
    left.chosen === right.chosen &&
    left.attemptedAt === right.attemptedAt &&
    left.mode === right.mode &&
    left.sessionId === right.sessionId;
}

function sameHistory(left: readonly QuestionAttempt[], right: readonly QuestionAttempt[]) {
  return left.length === right.length && left.every((attempt, index) => sameAttempt(attempt, right[index]));
}

async function loadHistory() {
  try {
    const requestedUserId = await getAuthenticatedLearningUserId();
    const saved = await readLearningCache(STORAGE_KEY);
    if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        let repaired = false;
        attempts = parsed.filter(isAttempt).map((item) => {
          const mode = MODES.includes(item.mode) ? item.mode : 'practice';
          const id = isUuid(item.id) ? item.id : createLearningRecordId();
          if (mode !== item.mode || id !== item.id) repaired = true;
          return { ...item, mode, id };
        });
        if (attempts.length !== parsed.length) repaired = true;
        loaded = true;
        notify();
        // Writing the whole history back (up to 5,000 answers) on every start-up held up
        // opening the app; it is only needed when something above was repaired (2026-12-06).
        if (repaired) await saveLocalHistory();
      }
    }
  } catch (error) {
    console.log('Could not load question history:', error);
  }
  loaded = true;
  notify();

  // In the background, like the quiz history: a slow connection must never hold
  // up recording an answer or finishing a quiz.
  void hydrateQuestionHistory().catch((error) => console.log('Could not sync question history:', error));
}

async function saveLocalHistory() {
  try {
    await writeLearningCache(STORAGE_KEY, JSON.stringify(attempts));
  } catch (error) {
    console.log('Could not save question history:', error);
  }
}

function toCloudAttempt(attempt: QuestionAttempt): CloudQuestionAttempt {
  return {
    id: attempt.id ?? createLearningRecordId(),
    questionId: attempt.questionId,
    topicId: attempt.topicId,
    lessonId: attempt.lessonId,
    concept: attempt.concept,
    correct: attempt.correct,
    attemptedAt: attempt.attemptedAt,
    mode: attempt.mode,
  };
}

function hydrateQuestionHistory() {
  if (historyHydration) return historyHydration;
  const current = hydrateQuestionHistoryNow().finally(() => {
    if (historyHydration === current) historyHydration = null;
  });
  historyHydration = current;
  return current;
}

async function hydrateQuestionHistoryNow() {
  const requestedUserId = await getAuthenticatedLearningUserId();
  if (!requestedUserId) return;
  // Only what the account saved since last time, unless a full read is due (learning/cloud-cursor.ts).
  const startedAt = Date.now();
  const key = await learningSyncKey();
  const mark = parseMark(await readLearningCache(MARK_KEY));
  const plan = planRead(mark, key ?? '', attempts.length, startedAt);
  const read = await loadCloudQuestionAttempts(plan.since);
  if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;
  const remote = read.rows;
  // A failed short read is simply tried again at the next sync.
  if (!read.ok && plan.since !== null) return;
  if (remote.length === 0 && attempts.length === 0) return;

  // Local records win: they keep the precise mode / partial flag, which
  // an older cloud schema may have stored in a legacy form.
  const combined = new Map<string, QuestionAttempt>();
  remote.forEach((attempt) => combined.set(attempt.id, attempt));
  attempts.forEach((attempt) => {
    if (attempt.id) combined.set(attempt.id, attempt);
  });
  const localIds = new Set(attempts.map((attempt) => attempt.id));
  const mergedAttempts = Array.from(combined.values())
    .sort((a, b) => a.attemptedAt - b.attemptedAt)
    .slice(-LIMIT);
  if (!sameHistory(attempts, mergedAttempts)) {
    attempts = mergedAttempts;
    notify();
    await saveLocalHistory();
  }
  if (read.ok && key) await writeLearningCache(MARK_KEY, JSON.stringify(nextMark(mark, key, plan, read.cursor, attempts.length, startedAt))).catch(() => undefined);
  // Upload only what the cloud did not have.
  const remoteIds = new Set(remote.map((attempt) => attempt.id));
  await saveCloudQuestionAttempts(
    attempts.filter((attempt) => attempt.id && localIds.has(attempt.id) && !remoteIds.has(attempt.id) && attempt.attemptedAt >= plan.uploadAfter).map(toCloudAttempt)
  );
}

function mergeRemoteAttempts(remote: readonly CloudQuestionAttempt[]) {
  const combined = new Map<string, QuestionAttempt>();
  remote.forEach((attempt) => combined.set(attempt.id, attempt));
  attempts.forEach((attempt) => {
    if (attempt.id) combined.set(attempt.id, attempt);
  });
  const mergedAttempts = Array.from(combined.values()).sort((a, b) => a.attemptedAt - b.attemptedAt).slice(-LIMIT);
  if (sameHistory(attempts, mergedAttempts)) return;
  attempts = mergedAttempts;
  notify();
  void saveLocalHistory();
}

export function ensureQuestionHistoryLoaded() {
  if (!loadPromise) loadPromise = loadHistory();
  return loadPromise;
}

/** Retry merging and uploading locally saved answers after reconnecting. */
export async function syncQuestionHistory() {
  await ensureQuestionHistoryLoaded();
  await hydrateQuestionHistory();
}

export function isQuestionHistoryLoaded() {
  return loaded;
}

export function getQuestionHistory() {
  return attempts;
}

export async function resetQuestionHistory() {
  await ensureQuestionHistoryLoaded();
  attempts = [];
  loaded = true;
  notify();
  await saveLocalHistory();
}

export function useQuestionHistory() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void ensureQuestionHistoryLoaded();
      return () => listeners.delete(listener);
    },
    () => attempts,
    () => EMPTY
  );
}

export async function recordQuestionAttempts(records: QuestionAttempt[]) {
  if (records.length === 0) return;
  await ensureQuestionHistoryLoaded();
  const savedRecords = records.map((record) => ({
    ...record,
    id: isUuid(record.id) ? record.id : createLearningRecordId(),
  }));
  attempts = [...attempts, ...savedRecords].slice(-LIMIT);
  notify();
  await saveLocalHistory();
  void saveCloudQuestionAttempts(savedRecords.map(toCloudAttempt));
}

export type QuestionStats = {
  attempts: number;
  correct: number;
  lastSeenAt: number;
  lastCorrect: boolean;
  inQuiz: boolean; // has appeared in a Lesson Quiz (not just the lesson)
};

// Per-question summary. A question missing from the map is unseen.
export function summarizeQuestionHistory(history: QuestionAttempt[]) {
  const stats = new Map<string, QuestionStats>();
  for (const attempt of history) {
    const current = stats.get(attempt.questionId);
    stats.set(attempt.questionId, {
      attempts: (current?.attempts ?? 0) + 1,
      correct: (current?.correct ?? 0) + (attempt.correct ? 1 : 0),
      lastSeenAt: Math.max(current?.lastSeenAt ?? 0, attempt.attemptedAt),
      lastCorrect: attempt.correct,
      inQuiz: (current?.inQuiz ?? false) || attempt.mode === 'lesson-quiz',
    });
  }
  return stats;
}

let activeLearningUserId: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (activeLearningUserId === userId) return;
  activeLearningUserId = userId;
  stopWatching?.();
  stopWatching = null;
  historyHydration = null;
  attempts = [];
  loaded = false;
  loadPromise = null;
  notify();
  if (userId) {
    void ensureQuestionHistoryLoaded().then(() => {
      if (activeLearningUserId !== userId || stopWatching) return;
      void readLearningCache(MARK_KEY).catch(() => null).then((saved) => {
        if (activeLearningUserId !== userId || stopWatching) return;
        stopWatching = watchCloudQuestionAttempts(userId, (remote) => {
          if (activeLearningUserId === userId) mergeRemoteAttempts(remote);
        }, parseMark(saved)?.cursor || undefined);
      });
    });
  }
});
