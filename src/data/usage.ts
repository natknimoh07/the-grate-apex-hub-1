// Counts app use for the team (rules and names: data/usage-rules.ts). Google Analytics gets counts;
// a search that found nothing goes to our own server, which keeps only totals (api/_usage-totals.mjs).
// No Firebase reads or writes from the app. Everything here is fire-and-forget.
import { cleanMissedSearch, type QuizStep, shouldCount, type UsageName } from '@/data/usage-rules';
import { track } from '@/lib/analytics';
import { auth } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';

const lastCounted = new Map<string, number>();

/** A part of the app was opened. */
export function countFeatureOpen(feature: UsageName) {
  const now = Date.now();
  if (!shouldCount(lastCounted.get(feature), now)) return;
  lastCounted.set(feature, now);
  track('feature_open', { feature });
}

/** A step of a quiz, so we can see where learners stop. `kind` is the sort of quiz, never its questions. */
export function countQuizStep(step: QuizStep, kind: string, questions: number) {
  track('quiz_step', { step, kind, questions });
}

/** One request to an AI helper (ask, explain, flashcards, chat…): these cost money to run. */
export function countAiRequest(mode: string) {
  track('ai_request', { mode });
}

const MAX_SEARCHES_PER_VISIT = 5;
const searchesSent = new Set<string>();

/** "Find anything" had nothing for this search. */
export async function countMissedSearch(typed: string) {
  try {
    const text = cleanMissedSearch(typed);
    if (!text || searchesSent.has(text) || searchesSent.size >= MAX_SEARCHES_PER_VISIT) return;
    searchesSent.add(text);
    const token = await auth.currentUser?.getIdToken();
    if (!token) return;
    await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: 'search-miss', text }),
    });
  } catch {
    // Counting must never get in the way of searching.
  }
}
