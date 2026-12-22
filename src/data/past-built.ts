// Lessons built on past questions (owner, 2026-12-22: "for lessons built on past questions please make
// sure to make the user aware … a 'built from past questions' text on the lesson, and the first time a
// learner opens one it is explained, and they can skip").
//
//  - HB2: a lesson that cites no lecture deck, only textbooks, was written to teach what past exam
//    questions asked (lessonIsTextbookOnly in lesson-lecture.ts).
//  - HB1: a lesson whose `source` says it came from past questions, or from the original lesson that was
//    written around them (the Medical Genetics lessons), or has no lecture deck.
// Pure except for the small "explained already" record, kept on the device and in the account.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { lessonIsTextbookOnly } from '@/data/lesson-lecture';
import { builtTopics } from '@/data/topics';

const PAST_SOURCE = /past questions|original lesson medgen|no lecture deck/i;

/** An HB1 lesson's `source` text says it was built on past questions. */
export function isPastBuiltSource(source?: string | null): boolean {
  return Boolean(source && PAST_SOURCE.test(source));
}

let hb2Ids: Set<string> | null = null;

/** HB2 lesson ids built on past questions (textbook-only lessons). */
export function pastBuiltHb2Ids(): Set<string> {
  if (!hb2Ids) {
    hb2Ids = new Set();
    for (const built of builtTopics) for (const lesson of built.topic.lessons) if (lessonIsTextbookOnly(lesson)) hb2Ids.add(lesson.id);
  }
  return hb2Ids;
}

/** Whether a lesson (by id, and for HB1 its source text) was built on past questions. */
export function isPastBuiltLesson(lessonId?: string | null, source?: string | null): boolean {
  return isPastBuiltSource(source) || Boolean(lessonId && pastBuiltHb2Ids().has(lessonId));
}

export const PAST_BUILT_LABEL = 'Built from past questions';

/** The two short pages of the first-time explanation. */
export const PAST_BUILT_PAGES: { title: string; body: string }[] = [
  {
    title: 'Why this lesson exists',
    body: 'Past exam questions on this subject asked about things the lecture slides do not cover. This lesson teaches those things, from the course textbooks, so that nothing a past paper tested is left out.',
  },
  {
    title: 'How to use it',
    body: 'Read it like any other lesson, then answer its questions: many of them are real past questions, marked “Past exam question”. If your lecturer teaches this topic differently, follow your lecturer and use the lesson as extra reading.',
  },
];

const KEY = 'grateapex_past_built_intro';
type State = { ready: boolean; seen: boolean };
let state: State = { ready: false, seen: false };
const listeners = new Set<() => void>();
let loading: Promise<void> | null = null;

function emit(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function load() {
  if (!loading) {
    loading = AsyncStorage.getItem(KEY)
      .then((saved) => emit({ ready: true, seen: saved === '1' }))
      .catch(() => emit({ ...state, ready: true }));
    // Seen on one device = seen on all of them.
    void syncedValue<boolean>('pastBuiltIntro')
      .then((remote) => {
        if (remote === true && !state.seen) {
          emit({ ...state, seen: true });
          void AsyncStorage.setItem(KEY, '1').catch(() => undefined);
        }
      })
      .catch(() => undefined);
  }
  return loading;
}

/** The explanation was read or skipped: it is not shown again, on any device. */
export async function markPastBuiltIntroSeen() {
  await load();
  emit({ ...state, seen: true });
  void AsyncStorage.setItem(KEY, '1').catch(() => undefined);
  saveSynced('pastBuiltIntro', true);
}

/** True once the device has loaded the record and the explanation has not been seen yet. */
export function usePastBuiltIntroDue(): boolean {
  const current = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void load();
      return () => listeners.delete(listener);
    },
    () => state,
    () => state
  );
  return current.ready && !current.seen;
}
