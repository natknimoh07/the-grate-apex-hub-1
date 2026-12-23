// Sends the anonymous question totals (data/learning/stats-queue.ts) and keeps
// which questions have turned out hard or easy. One small request now and then;
// a failure is silent and tried again with the next answers.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getQuestion } from '@/data/curriculum';
import { type Judged, setMeasuredDifficulty } from '@/data/learning/measured-difficulty';
import { emptyQueue, queueAnswers, shouldSend, type StatsQueue } from '@/data/learning/stats-queue';
import type { RetentionAnswer } from '@/data/learning/retention';
import { auth } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';

const QUEUE_KEY = 'grateapex_stats_queue';
const JUDGED_KEY = 'grateapex_judged_questions';

/** A question's course: "legacy:bmc:alk01" → "bmc"; a lesson question's own course. */
export function statsCourseOf(questionId: string): string | null {
  if (questionId.includes(':match:')) return null;
  const legacy = /^legacy:([a-z0-9-]+):/.exec(questionId)?.[1];
  return legacy ?? getQuestion(questionId)?.courseId ?? null;
}

let judged: Record<string, Judged> | null = null;
async function loadJudged() {
  if (judged) return judged;
  judged = JSON.parse((await AsyncStorage.getItem(JUDGED_KEY).catch(() => null)) ?? '{}') as Record<string, Judged>;
  Object.values(judged).forEach(setMeasuredDifficulty);
  return judged;
}

let chain: Promise<void> = Promise.resolve();

export function noteForStats(answers: readonly RetentionAnswer[], history: readonly RetentionAnswer[]) {
  chain = chain.then(() => note(answers, history)).catch(() => undefined);
  return chain;
}

async function note(answers: readonly RetentionAnswer[], history: readonly RetentionAnswer[]) {
  const known = await loadJudged();
  const stored = JSON.parse((await AsyncStorage.getItem(QUEUE_KEY).catch(() => null)) ?? 'null') as StatsQueue | null;
  const now = Date.now();
  const queue = queueAnswers(stored ?? emptyQueue(), answers, history, statsCourseOf, now);
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  if (!shouldSend(queue, now)) return;
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) return;
  const response = await fetch(`${API_BASE}/api/battle`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ action: 'stats-send', courses: queue.courses }),
  });
  if (!response.ok) return;
  const data = (await response.json()) as { courses?: Record<string, Judged> };
  await AsyncStorage.removeItem(QUEUE_KEY);
  if (!data.courses) return;
  Object.assign(known, data.courses);
  Object.values(data.courses).forEach(setMeasuredDifficulty);
  await AsyncStorage.setItem(JUDGED_KEY, JSON.stringify(known));
}
