// Admin tools (owner, 2026-12-19). Only an account listed in the main project's `admins` collection sees
// any of this (useIsAdmin), and the server checks it again before it does anything (api/_admin-tools.mjs).
//   Reports from learners   supportTickets: posts, comments and people learners reported, and Help messages
//   Remove post / comment   moderation from the feed itself
//   Project health          which Firebase projects answer, and which switches are on
import { collection, doc, getDocs, limit, query, setDoc, updateDoc, where } from 'firebase/firestore';

import { ALERTS_ON_GRATE_APEX_8, sendBellNote } from '@/data/alerts-home';
import { auth, db } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';

export type AdminAction = 'admin-moderate' | 'admin-health' | 'stats-hard' | 'ai-challenges' | 'ai-challenge-decide';

/** A call to the admin part of /api/battle with the learner's main sign-in. */
export async function serverAdmin<T = Record<string, unknown>>(action: AdminAction, body: Record<string, unknown> = {}): Promise<T> {
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) throw new Error('Please sign in again.');
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action, ...body }),
    });
  } catch {
    throw new Error('No connection. Check your internet and try again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(String(data?.error ?? 'That could not be done. Try again in a moment.'));
  return data as T;
}

export const removePostAsAdmin = (postId: string) => serverAdmin<{ removed: number; authorUid: string | null }>('admin-moderate', { kind: 'post', postId });
export const removeCommentAsAdmin = (postId: string, commentId: string) => serverAdmin<{ removed: number; authorUid: string | null }>('admin-moderate', { kind: 'comment', postId, commentId });

export type ProjectHealth = { id: string; name: string; job: string; configured: boolean; ok: boolean; ms?: number; quota?: boolean; error?: string };
export type HealthReport = { build: { commit: string | null; environment: string | null }; switches: { chats: boolean; feed: boolean; notifications: boolean }; projects: ProjectHealth[] };
export const loadHealth = () => serverAdmin<HealthReport>('admin-health');

export type HardQuestions = {
  configured: boolean;
  courses: { course: string; answered: number; kept: number; checked: number; hard: { id: string; right: number; total: number }[] }[];
};
export const loadHardQuestions = (courses: string[]) => serverAdmin<HardQuestions>('stats-hard', { courses });

// ─── AI challenges (api/_ai-corrections.mjs) ───────────────────────────────
export type AiLink = { title: string; url: string };
export type AiChallengeReport = {
  configured: boolean;
  /** Challenges the server could not confirm with both a textbook and an online source. */
  pending: { key: string; lessonId: string; claim: string; count: number; at: string }[];
  /** Corrections the AI is using now. `by` is "admin" when an admin wrote it instead of the two-source check. */
  corrections: { lessonId: string; key: string; correction: string; by: string; textbook: AiLink[]; online: AiLink[]; at: string }[];
};
export const loadAiChallenges = () => serverAdmin<AiChallengeReport>('ai-challenges');
export const decideAiChallenge = (op: 'dismiss' | 'accept' | 'remove', key: string, lessonId: string, correction?: string) =>
  serverAdmin<{ done: boolean }>('ai-challenge-decide', { op, key, lessonId, ...(correction ? { correction } : {}) });

// ─── Reports from learners (supportTickets) ──────────────────────────────────
export type Ticket = {
  id: string;
  uid: string;
  username: string;
  category: string;
  message: string;
  status: 'open' | 'closed';
  reply: string | null;
  createdAt: number;
  /** What a "Report · post <id>: <reason>" ticket is about. */
  target: { type: 'post' | 'comment' | 'user' | 'group' | 'message'; id: string; postId?: string; commentId?: string; reason: string } | null;
};

const REPORT_LINE = /^Report · (post|comment|user|group|message) (\S+): ([\s\S]*)$/;

/** A ticket's subject, read from its text ("Report · comment <post>/<comment>: Spam"). Pure, tested. */
export function ticketTarget(message: string): Ticket['target'] {
  const found = REPORT_LINE.exec(message);
  if (!found) return null;
  const type = found[1] as NonNullable<Ticket['target']>['type'];
  const id = found[2];
  if (type === 'comment' && id.includes('/')) {
    const [postId, commentId] = id.split('/');
    return { type, id, postId, commentId, reason: found[3] };
  }
  return { type, id, ...(type === 'post' ? { postId: id } : {}), reason: found[3] };
}

/** Open tickets, newest first (admins only; the rules refuse anyone else). */
export async function listOpenTickets(): Promise<Ticket[]> {
  const snap = await getDocs(query(collection(db, 'supportTickets'), where('status', '==', 'open'), limit(300)));
  const list: Ticket[] = [];
  snap.forEach((item) => {
    const d = item.data() as Record<string, any>;
    const message = String(d.message ?? '');
    list.push({
      id: item.id,
      uid: String(d.uid ?? ''),
      username: String(d.username ?? ''),
      category: String(d.category ?? 'other'),
      message,
      status: d.status === 'closed' ? 'closed' : 'open',
      reply: typeof d.reply === 'string' ? d.reply : null,
      createdAt: d.createdAt?.toMillis?.() ?? 0,
      target: ticketTarget(message),
    });
  });
  return list.sort((a, b) => b.createdAt - a.createdAt);
}

/** Closes a ticket, with an optional reply the learner gets in their bell as "Reply from support". */
export async function closeTicket(ticket: Ticket, reply?: string): Promise<void> {
  const text = reply?.trim();
  await updateDoc(doc(db, 'supportTickets', ticket.id), { status: 'closed', ...(text ? { reply: text.slice(0, 1000) } : {}) });
  if (text && ticket.uid) await sendSupportNote(ticket.uid, text, ticket.id).catch(() => undefined);
}

async function sendSupportNote(to: string, text: string, ticketId: string): Promise<void> {
  const id = `support_${ticketId}_${Date.now().toString(36)}`;
  const note = text.slice(0, 100);
  if (ALERTS_ON_GRATE_APEX_8) {
    await sendBellNote({ to, type: 'support', id, text: note });
    return;
  }
  const me = auth.currentUser;
  if (!me) return;
  await setDoc(doc(db, 'users', to, 'notifications', id), { type: 'support', from: me.uid, fromName: '', text: note, read: false, createdAt: Date.now() });
}

/** Emails the team that a post, comment or person was reported (fire and forget; the ticket is already saved). */
export async function emailContentReport(report: { targetType: string; targetId: string; reason: string; reporter: string }): Promise<void> {
  const token = await auth.currentUser?.getIdToken().catch(() => null);
  if (!token) return;
  await fetch(`${API_BASE}/api/question-report`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ kind: 'content-report', ...report }),
  }).catch(() => undefined);
}
