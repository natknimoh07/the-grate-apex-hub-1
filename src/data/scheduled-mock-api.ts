import { auth } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';
import type { QuizDraft } from '@/data/quiz-drafts';

type MockApiResponse = { attempt?: QuizDraft | null; claimed?: boolean; error?: string; code?: string };

async function request(action: string, mockId: string, attempt?: QuizDraft): Promise<MockApiResponse> {
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) throw Object.assign(new Error('Sign in to access scheduled mocks.'), { code: 'unauthenticated' });
  const token = await user.getIdToken();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: 'scheduled-mock', mockAction: action, mockId, attempt }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
  const result = await response.json().catch(() => null) as MockApiResponse | null;
  if (!response.ok) throw Object.assign(new Error(result?.error ?? 'The scheduled-mock database could not be reached.'), { code: result?.code ?? response.status });
  return result ?? {};
}

export async function getScheduledMockAttempt(mockId: string): Promise<QuizDraft | null> {
  return (await request('get', mockId)).attempt ?? null;
}

export async function claimScheduledMockAttempt(attempt: QuizDraft): Promise<QuizDraft | null> {
  const result = await request('claim', attempt.key.replace(/^scheduled-mock:/, ''), attempt);
  return result.claimed ? result.attempt ?? null : null;
}

export async function saveScheduledMockAttempt(attempt: QuizDraft): Promise<void> {
  await request('save', attempt.key.replace(/^scheduled-mock:/, ''), attempt);
}

export async function submitScheduledMockAttempt(attempt: QuizDraft): Promise<QuizDraft | null> {
  const mockId = attempt.key.replace(/^scheduled-mock:/, '');
  for (let retry = 0; ; retry += 1) {
    try {
      return (await request('submit', mockId, attempt)).attempt ?? null;
    } catch (problem) {
      const code = String((problem as { code?: unknown })?.code ?? '');
      if (retry >= 2 || code !== 'mock-write-conflict') throw problem;
      await new Promise((resolve) => setTimeout(resolve, 150 * (retry + 1)));
    }
  }
}
