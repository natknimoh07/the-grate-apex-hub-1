import { useSyncExternalStore } from 'react';

import {
  createLearningRecordId,
  getAuthenticatedLearningUserId,
  loadCloudLearningEvents,
  learningSyncKey,
  readLearningCache,
  saveCloudLearningEvents,
  subscribeToLearningAuthChanges,
  watchCloudLearningEvents,
  writeLearningCache,
} from '@/data/learning-sync';
import { nextMark, parseMark, planRead } from '@/data/learning/cloud-cursor';

// The learning event log — a timeline of meaningful learning moments.
//
// Answered questions are NOT duplicated here: they live in the question
// history (data/question-history.ts), which is the canonical retrieval
// log. Events record everything else, and power activity feeds, profile
// history, analytics and (later) social features such as achievements.
//
// Stored locally (account-scoped) and in Supabase `learning_events` once
// the learning-engine migration has been applied.

export type LearningEventType =
  | 'LESSON_STARTED'
  | 'LESSON_COMPLETED'
  | 'QUIZ_STARTED'
  | 'QUIZ_COMPLETED'
  | 'REVIEW_STARTED'
  | 'REVIEW_COMPLETED'
  | 'CONCEPT_MASTERED'
  | 'TOPIC_COMPLETED'
  | 'APEX_CHALLENGE_STARTED'
  | 'APEX_CHALLENGE_COMPLETED';

export type LearningEvent = {
  id: string;
  type: LearningEventType;
  at: number;
  topicId: string | null;
  lessonId: string | null;
  refId: string | null; // attempt id, concept key, course id…
  data: Record<string, unknown> | null;
};

const STORAGE_KEY = 'grateapex_learning_events';
const LIMIT = 1500;
const EMPTY: LearningEvent[] = [];

let events: LearningEvent[] = []; // newest first
let loadPromise: Promise<void> | null = null;
let stopWatching: (() => void) | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

async function save() {
  try {
    await writeLearningCache(STORAGE_KEY, JSON.stringify(events));
  } catch (error) {
    console.log('Could not save learning events:', error);
  }
}

async function load() {
  try {
    const requestedUserId = await getAuthenticatedLearningUserId();
    const saved = await readLearningCache(STORAGE_KEY);
    if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;
    if (saved) {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        events = parsed.filter(
          (item): item is LearningEvent =>
            Boolean(item) && typeof item === 'object' && typeof item.id === 'string' && typeof item.type === 'string' && typeof item.at === 'number'
        );
        notify();
      }
    }
  } catch (error) {
    console.log('Could not load learning events:', error);
  }
  // The cloud merge runs in the background, as for quiz history: a slow or absent
  // connection must never hold up recording an event (finishing a topic waited on it).
  void mergeCloudEvents().catch((error) => console.log('Could not sync learning events:', error));
}

const MARK_KEY = 'grateapex_sync_mark_events';
let merging: Promise<void> | null = null;

/** One at a time: a start asks twice (loading, then the sync). */
function mergeCloudEvents() {
  if (!merging) merging = mergeCloudEventsNow().finally(() => { merging = null; });
  return merging;
}

async function mergeCloudEventsNow() {
  // Only what the account saved since last time, unless a full read is due (learning/cloud-cursor.ts).
  const startedAt = Date.now();
  const key = await learningSyncKey();
  const mark = parseMark(await readLearningCache(MARK_KEY));
  const plan = planRead(mark, key ?? '', events.length, startedAt);
  const read = await loadCloudLearningEvents(plan.since);
  // A failed short read is simply tried again at the next sync.
  if (!read.ok && plan.since !== null) return;
  const remote = read.rows;
  const localIds = new Set(events.map((event) => event.id));
  const remoteIds = new Set(remote.map((event) => event.id));
  const byId = new Map(events.map((event) => [event.id, event]));
  for (const event of remote) {
    if (!byId.has(event.id)) byId.set(event.id, { ...event, type: event.type as LearningEventType });
  }
  events = Array.from(byId.values()).sort((a, b) => b.at - a.at).slice(0, LIMIT);
  notify();
  await save();
  if (read.ok && key) await writeLearningCache(MARK_KEY, JSON.stringify(nextMark(mark, key, plan, read.cursor, events.length, startedAt))).catch(() => undefined);
  // Also retry local-only events when the cloud has no rows yet.
  await saveCloudLearningEvents(events.filter((event) => localIds.has(event.id) && !remoteIds.has(event.id) && event.at >= plan.uploadAfter));
}

function mergeRemoteEvents(remote: readonly LearningEvent[]) {
  const byId = new Map(events.map((event) => [event.id, event]));
  for (const event of remote) if (!byId.has(event.id)) byId.set(event.id, event);
  events = Array.from(byId.values()).sort((a, b) => b.at - a.at).slice(0, LIMIT);
  notify();
  void save();
}

export function ensureEventsLoaded() {
  if (!loadPromise) loadPromise = load();
  return loadPromise;
}

/** Retry uploading this device's learning timeline after reconnecting. */
export async function syncLearningEvents() {
  await ensureEventsLoaded();
  await mergeCloudEvents();
}

export function getLearningEvents() {
  return events;
}

export async function resetLearningEvents() {
  await ensureEventsLoaded();
  events = [];
  notify();
  await save();
}

export function useLearningEvents() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void ensureEventsLoaded();
      return () => listeners.delete(listener);
    },
    () => events,
    () => EMPTY
  );
}

export async function logLearningEvent(
  type: LearningEventType,
  fields: { topicId?: string | null; lessonId?: string | null; refId?: string | null; data?: Record<string, unknown> | null; at?: number } = {}
): Promise<LearningEvent> {
  await ensureEventsLoaded();
  const event: LearningEvent = {
    id: createLearningRecordId(),
    type,
    at: fields.at ?? Date.now(),
    topicId: fields.topicId ?? null,
    lessonId: fields.lessonId ?? null,
    refId: fields.refId ?? null,
    data: fields.data ?? null,
  };
  events = [event, ...events].slice(0, LIMIT);
  notify();
  await save();
  // Not waited for: finishing a topic waited on this server write and could hang offline.
  void saveCloudLearningEvents([event]);
  return event;
}

let activeLearningUserId: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (activeLearningUserId === userId) return;
  activeLearningUserId = userId;
  stopWatching?.();
  stopWatching = null;
  events = [];
  loadPromise = null;
  notify();
  if (userId) {
    void ensureEventsLoaded().then(() => {
      if (activeLearningUserId !== userId || stopWatching) return;
      void readLearningCache(MARK_KEY).catch(() => null).then((saved) => {
        if (activeLearningUserId !== userId || stopWatching) return;
        stopWatching = watchCloudLearningEvents(userId, (remote) => {
          if (activeLearningUserId === userId) mergeRemoteEvents(remote as LearningEvent[]);
        }, parseMark(saved)?.cursor || undefined);
      });
    });
  }
});
