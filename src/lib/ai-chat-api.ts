// Talks to /api/chat (api/chat.mjs) — the general Apex AI, separate from the
// per-lesson AI so the two have separate limits.
import { API_BASE, LIVE_SITE_LABEL } from '@/lib/live-site';

import { auth } from '@/lib/firebase';
import { AiError, type ChatTurn } from '@/lib/ai-study-api';
import { countAiRequest } from '@/data/usage';

const SERVER = API_BASE;

/** `voice: true` asks for a short, plain spoken answer (no Markdown) for the voice tutor to read aloud. */
export async function askStudyChat(message: string, history: readonly ChatTurn[], options: { voice?: boolean } = {}): Promise<string> {
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) throw new AiError('Sign in to use Apex AI.');
  countAiRequest(options.voice ? 'voice_chat' : 'chat');
  let response: Response;
  try {
    response = await fetch(`${SERVER}/api/chat`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ message, history: history.slice(-20), ...(options.voice ? { voice: true } : {}) }),
    });
  } catch {
    throw new AiError('Could not reach the AI. Check your connection and try again.');
  }
  const data = (await response.json().catch(() => null)) as { answer?: string; error?: string } | null;
  if (!response.ok || !data?.answer) {
    if (response.status === 404 && !data) throw new AiError(`Apex AI runs on the live app (${LIVE_SITE_LABEL}). It is not available in this local preview.`);
    throw new AiError(data?.error || 'The AI could not answer right now. Please try again.');
  }
  return data.answer;
}
