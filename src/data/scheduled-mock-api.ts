import { auth } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';
import type { QuizDraft } from '@/data/quiz-drafts';

type MockApiResponse = { attempt?: QuizDraft | null; claimed?: boolean; error?: string; code?: string };

async function request(action: string, mockId: string, attempt?: QuizDraft): Promise<MockApiResponse> {
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) throw Object.assign(new Error('Sign in to access scheduled mocks.'), { code: 'unauthenticated' });
  const token = await user.getIdToken();
  const response = await fetch(`${API_BASE}/api/battle`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ action: 'scheduled-mock', mockAction: action, mockId, attempt }),
  });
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

export async function submitScheduledMockAttempt(attempt: QuizDraft): Promise<void> {
  await request('submit', attempt.key.replace(/^scheduled-mock:/, ''), attempt);
}
