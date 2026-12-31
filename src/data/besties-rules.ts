// Best friends (owner, 2026-12-30: "people use the messaging even more … you get them by
// interacting more and stamping friends even more"). Pure, for tests/besties.test.mjs.
//
// Points over the last 30 days. A day counts only when BOTH friends did something, so
// nobody becomes a bestie by sending at someone who never replies:
//   both sent a message (a stamp is one)       2
//   each of you who stamped the other that day 2 (once a day)
//   each of you who answered a stamp that day  1 (once a day)
// So at most 8 a day, and messages alone (60 in 30 days) stop at Close friend.
// Computed from the chat itself (data/friend-streak-store.ts): no extra reads, no rules,
// and only the two friends can see it.
import type { BestieLevelId } from '@/data/bestie-art';
import { addDays, dayKeyOf } from '@/data/learning/streak-rules';

export const BESTIE_DAYS = 30;
export const POINTS = { bothMessage: 2, stamp: 2, answer: 1 } as const;

export type BestieLevel = { id: BestieLevelId; name: string; at: number };
export const BESTIE_LEVELS: readonly BestieLevel[] = [
  { id: 'buddy', name: 'Study buddy', at: 20 },
  { id: 'close', name: 'Close friend', at: 50 },
  { id: 'bestie', name: 'Bestie', at: 100 },
];

/** One chat message as far as closeness cares. */
export type BondMessage = { sender_id: string; created_at: string; stump?: boolean; answer?: boolean };

export type Today = { meActive: boolean; friendActive: boolean; meStamped: boolean; friendStamped: boolean; meAnswered: boolean; friendAnswered: boolean; points: number };
export type Closeness = { points: number; level: BestieLevel | null; next: BestieLevel | null; today: Today };

type Side = { message: boolean; stamp: boolean; answer: boolean };
const quiet = (): Side => ({ message: false, stamp: false, answer: false });
const active = (side: Side) => side.message || side.answer;

function dayPoints(mine: Side, theirs: Side) {
  if (!active(mine) || !active(theirs)) return 0;
  return (mine.message && theirs.message ? POINTS.bothMessage : 0)
    + (Number(mine.stamp) + Number(theirs.stamp)) * POINTS.stamp
    + (Number(mine.answer) + Number(theirs.answer)) * POINTS.answer;
}

export const levelAt = (points: number) => [...BESTIE_LEVELS].reverse().find((level) => points >= level.at) ?? null;

export function closenessOf(messages: readonly BondMessage[], me: string, friend: string, now = Date.now()): Closeness {
  const today = dayKeyOf(now);
  const from = addDays(today, -(BESTIE_DAYS - 1));
  const days = new Map<string, { mine: Side; theirs: Side }>();
  for (const message of messages) {
    const at = Date.parse(message.created_at);
    if (!Number.isFinite(at) || (message.sender_id !== me && message.sender_id !== friend)) continue;
    const day = dayKeyOf(at);
    if (day < from || day > today) continue;
    const entry = days.get(day) ?? { mine: quiet(), theirs: quiet() };
    days.set(day, entry);
    const side = message.sender_id === me ? entry.mine : entry.theirs;
    if (message.answer) side.answer = true;
    else side.message = true;
    if (message.stump) side.stamp = true;
  }
  let points = 0;
  for (const { mine, theirs } of days.values()) points += dayPoints(mine, theirs);
  const now_ = days.get(today) ?? { mine: quiet(), theirs: quiet() };
  return {
    points,
    level: levelAt(points),
    next: BESTIE_LEVELS.find((level) => points < level.at) ?? null,
    today: {
      meActive: active(now_.mine), friendActive: active(now_.theirs),
      meStamped: now_.mine.stamp, friendStamped: now_.theirs.stamp,
      meAnswered: now_.mine.answer, friendAnswered: now_.theirs.answer,
      points: dayPoints(now_.mine, now_.theirs),
    },
  };
}

/** The one thing to do next today, in words. */
export function nextStep(today: Today, friend: string): string {
  if (!today.meStamped) return today.friendActive ? `Stamp ${friend} today: +${POINTS.stamp}` : `Stamp ${friend} today. It counts once you have both joined in.`;
  if (!today.friendActive) return `Your stamp counts once ${friend} joins in today.`;
  if (today.friendStamped && !today.meAnswered) return `Answer ${friend}’s stamp: +${POINTS.answer}`;
  if (!today.friendStamped) return `${friend} can stamp you back: +${POINTS.stamp}`;
  if (!today.friendAnswered) return `${friend} can answer your stamp: +${POINTS.answer}`;
  return `${today.points} points today. Come back tomorrow.`;
}
