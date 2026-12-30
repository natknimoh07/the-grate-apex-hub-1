// What a device keeps of a chat for its friend streak and friendship level, so the badges read only
// messages newer than the last one seen, even after the app was closed. (They used to read up to 400
// days of messages again at every opening, and chats ran out of free reads: 2026-12-30.)
// No words are kept: only when each of the two sent a message, a stamp or an answer, once a day each.
// Pure: tests/chat-quota.test.mjs.
import { BESTIE_DAYS } from '@/data/besties-rules';
import { stumpsNeededOn } from '@/data/friend-streaks';
import { addDays, dayKeyOf } from '@/data/learning/streak-rules';

export const STREAK_WINDOW_DAYS = 400;
/** Everything is read again this often, for messages an older app version left in the main project. */
export const FULL_READ_EVERY_MS = 30 * 86_400_000;

export type StreakMessage = { sender_id: string; created_at: string; stump: boolean; answer: boolean };
export type KeptChat = {
  messages: StreakMessage[];
  /** The newest message counted: only later ones are asked for. */
  newest: number;
  /** When the whole window was last read. */
  fullAt: number;
  /** Days covered by a freeze or a restore. */
  covered: string[];
};

const PLAIN = 0;
const STAMP = 1;
const ANSWER = 2;

/**
 * The first message of each kind, each day, from each of the two: all a streak or a friendship level
 * looks at. Days too old for the friendship level keep only what the streak needs.
 */
export function trimForStreak(messages: readonly StreakMessage[], now = Date.now()): StreakMessage[] {
  const today = dayKeyOf(now);
  const oldest = addDays(today, -STREAK_WINDOW_DAYS);
  const levelFrom = addDays(today, -(BESTIE_DAYS + 2)); // two spare days, for a change of time zone
  const kept = new Map<string, StreakMessage>();
  for (const message of messages) {
    const at = Date.parse(message.created_at);
    if (!Number.isFinite(at)) continue;
    const day = dayKeyOf(at);
    if (day < oldest) continue;
    let kind = message.stump ? STAMP : message.answer ? ANSWER : PLAIN;
    if (day < levelFrom) {
      if (stumpsNeededOn(day)) { if (kind !== STAMP) continue; }
      else kind = PLAIN; // any message counted then
    }
    const key = `${day}|${message.sender_id}|${kind}`;
    if (!kept.has(key)) kept.set(key, message);
  }
  return [...kept.values()];
}

/** For the device's storage: `[when, mine?, kind]` for each message. */
export function packChat(chat: KeptChat, me: string): string {
  const rows = chat.messages.map((message) => [Date.parse(message.created_at), message.sender_id === me ? 1 : 0, message.stump ? STAMP : message.answer ? ANSWER : PLAIN]);
  return JSON.stringify({ v: 1, newest: chat.newest, fullAt: chat.fullAt, covered: chat.covered, rows });
}

/** What was saved, or null when there is nothing usable (the chat is then read whole). */
export function unpackChat(saved: string | null, me: string, friend: string): KeptChat | null {
  try {
    const data = JSON.parse(saved ?? 'null') as { v?: number; newest?: unknown; fullAt?: unknown; covered?: unknown; rows?: unknown } | null;
    if (data?.v !== 1 || !Number.isFinite(data.newest) || !Number.isFinite(data.fullAt) || !Array.isArray(data.rows)) return null;
    const messages = (data.rows as [number, number, number][]).map(([at, mine, kind]) => ({
      sender_id: mine ? me : friend, created_at: new Date(at).toISOString(), stump: kind === STAMP, answer: kind === ANSWER,
    }));
    const covered = Array.isArray(data.covered) ? data.covered.filter((day): day is string => typeof day === 'string') : [];
    return { messages, newest: data.newest as number, fullAt: data.fullAt as number, covered };
  } catch {
    return null;
  }
}

/**
 * Whose badge to load next: those whose streak just changed, then the ones not looked at for longest,
 * never more than `limit` in each `every` (a badge that failed counts too, so it is not asked for again
 * and again).
 */
export function badgesToRefresh(ids: readonly string[], lastLook: (id: string) => number, changed: ReadonlySet<string>, now: number, every: number, limit: number): string[] {
  const unique = [...new Set(ids)];
  const waiting = unique.filter((id) => !changed.has(id) && now - lastLook(id) > every);
  const recent = unique.filter((id) => now - lastLook(id) <= every).length;
  return [
    ...unique.filter((id) => changed.has(id)),
    ...waiting.sort((a, b) => lastLook(a) - lastLook(b)).slice(0, Math.max(0, limit - recent)),
  ];
}
