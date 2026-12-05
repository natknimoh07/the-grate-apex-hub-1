// The daily quest's ticks are saved on this device for quick offline display and
// in the learner's account so they follow the learner to another device.
import { doc, getDoc, getDocFromServer, runTransaction, serverTimestamp } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { localDay } from '@/data/learning/weakest';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { db } from '@/lib/firebase';

// ── Daily quest marks ───────────────────────────────────────────────

export type QuestMarks = { day: string; daily: boolean; label: boolean; study: boolean };
const QUEST_KEY = 'grateapex_daily_quest';
/** How long finishing the Daily 10 waits for the server before it asks the learner to try again. */
const DAILY_CLAIM_WAIT_MS = 12_000;
const fresh = (): QuestMarks => ({ day: localDay(), daily: false, label: false, study: false });
let marks: QuestMarks | null = null;
let loadedForUser: string | null | undefined;
let loading: Promise<void> | undefined;
const listeners = new Set<() => void>();

function current(): QuestMarks {
  if (!marks || marks.day !== localDay()) marks = fresh();
  return marks;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function mergeMarks(value: Partial<QuestMarks>) {
  if (value.day !== localDay()) return;
  const now = current();
  marks = {
    ...now,
    daily: now.daily || value.daily === true,
    label: now.label || value.label === true,
    study: now.study || value.study === true,
  };
}

async function load(): Promise<void> {
  const userId = await getAuthenticatedLearningUserId();
  if (loadedForUser === userId && loading) return loading;
  loadedForUser = userId;
  const reading = (async () => {
    try {
      const saved = await readLearningCache(QUEST_KEY);
      const parsed = saved ? (JSON.parse(saved) as Partial<QuestMarks>) : null;
      if (parsed) mergeMarks(parsed);
    } catch {
      // Keep the fresh local marks if this device's cache cannot be read.
    }

    if (userId) {
      try {
        const remote = await getDoc(doc(db, 'users', userId, 'dailyQuests', localDay()));
        if ((await getAuthenticatedLearningUserId()) === userId && remote.exists()) {
          mergeMarks({ day: localDay(), ...remote.data() } as Partial<QuestMarks>);
          await writeLearningCache(QUEST_KEY, JSON.stringify(current())).catch(() => undefined);
        }
      } catch {
        // The on-device copy remains usable offline; quiz starts still check the account transaction.
      }
    }
  })().finally(() => {
    if (loadedForUser === userId) loading = undefined;
    notify();
  });
  loading = reading;
  return reading;
}

function questRef(userId: string, day: string) {
  return doc(db, 'users', userId, 'dailyQuests', day);
}

/**
 * Check the account's current Daily 10 state before opening a session. Completion
 * is checked again transactionally when the learner submits, to handle two devices racing.
 */
export async function checkDailyQuizAvailable(): Promise<void> {
  const userId = await getAuthenticatedLearningUserId();
  if (!userId) throw new Error('Sign in to start the Daily 10.');
  const day = localDay();
  const snapshot = await getDocFromServer(questRef(userId, day));
  if (snapshot.data()?.daily === true) {
    throw new Error('The Daily 10 is already complete today on this account.');
  }
}

/** Complete the Daily 10 once per account and day, with the decision made in a transaction. */
export async function completeDailyQuiz(sessionId: string, day = localDay()) {
  const userId = await getAuthenticatedLearningUserId();
  if (!userId) throw new Error('Sign in to finish the Daily 10.');
  // The claim needs the server, so on a slow or absent connection it used to hold the results back
  // with no end. It now gives up after DAILY_CLAIM_WAIT_MS with a clear message; trying again with the
  // same session is safe (the saved session id matches, so it is not counted twice).
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooSlow = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error('Could not reach the server to finish the Daily 10. Check your connection and try again; your answers are kept.')),
      DAILY_CLAIM_WAIT_MS
    );
  });
  await Promise.race([
    runTransaction(db, async (transaction) => {
      const ref = questRef(userId, day);
      const snapshot = await transaction.get(ref);
      const saved = snapshot.data();
      if (saved?.daily === true) {
        if (saved.dailySessionId === sessionId) return;
        throw new Error('The Daily 10 was already completed today on this account.');
      }
      transaction.set(ref, {
        day,
        daily: true,
        label: saved?.label === true,
        study: saved?.study === true,
        dailySessionId: sessionId,
        dailyCompletedAt: serverTimestamp(),
      });
    }),
    tooSlow,
  ]).finally(() => clearTimeout(timer));
  if (day === localDay()) {
    marks = { ...current(), daily: true };
    notify();
    await writeLearningCache(QUEST_KEY, JSON.stringify(marks)).catch(() => undefined);
  }
}

/** Ticks one of today's quest steps, merging it into the account's daily record. */
export async function markQuest(step: 'label' | 'study', day = localDay()) {
  await load();
  const now = current();
  if (day === localDay() && !now[step]) {
    marks = { ...now, [step]: true };
    notify();
    await writeLearningCache(QUEST_KEY, JSON.stringify(marks)).catch(() => undefined);
  }

  const userId = await getAuthenticatedLearningUserId();
  if (!userId) return;
  try {
    await runTransaction(db, async (transaction) => {
      const ref = questRef(userId, day);
      const snapshot = await transaction.get(ref);
      const saved = snapshot.data();
      if (saved?.[step] === true) return;
      transaction.set(ref, {
        day,
        daily: saved?.daily === true,
        label: saved?.label === true || step === 'label',
        study: saved?.study === true || step === 'study',
        dailySessionId: typeof saved?.dailySessionId === 'string' ? saved.dailySessionId : '',
        dailyCompletedAt: saved?.dailyCompletedAt ?? null,
      });
    });
  } catch (error) {
    console.warn('Could not sync daily quest progress:', error);
  }
}

export function useQuestMarks(): QuestMarks {
  const [value, setValue] = useState<QuestMarks>(() => current());
  useEffect(() => {
    const update = () => setValue({ ...current() });
    listeners.add(update);
    void load().then(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  return value;
}

subscribeToLearningAuthChanges(() => {
  marks = fresh();
  loadedForUser = undefined;
  loading = undefined;
  notify();
});

/** The XP ledger key for today's quest reward (awardXp adds the "practice:" part). */
export const questAwardId = (day = localDay()) => `daily-quest:${day}`;
