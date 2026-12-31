// How a conversation is laid out (the message page, owner 2026-12-30). Pure, so
// tests/chat-layout.test.mjs can check it.

/** Messages from one person this close together are drawn as one group. */
export const GROUP_GAP_MS = 5 * 60_000;
/** Within this many pixels of the end, the reader is "at the bottom": new messages scroll into view. */
export const NEAR_BOTTOM_PX = 120;

export type Placed = { newDay: boolean; first: boolean; last: boolean };

type Message = { sender_id: string; created_at: string };

const dayOf = (at: number) => new Date(at).toDateString();

/** For each message (oldest first): does a day start here, and is it the first / last of its group. */
export function placeMessages(list: readonly Message[]): Placed[] {
  const times = list.map((message) => Date.parse(message.created_at));
  const joined = (i: number) => i > 0 && list[i].sender_id === list[i - 1].sender_id && dayOf(times[i]) === dayOf(times[i - 1]) && times[i] - times[i - 1] <= GROUP_GAP_MS;
  return list.map((_, i) => ({
    newDay: i === 0 || dayOf(times[i]) !== dayOf(times[i - 1]),
    first: !joined(i),
    last: i === list.length - 1 || !joined(i + 1),
  }));
}

/** "Today", "Yesterday", the weekday within a week, else the date. */
export function dayName(at: number, now = Date.now()): string {
  const date = new Date(at);
  if (dayOf(at) === dayOf(now)) return 'Today';
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
  if (now - at < 6 * 86_400_000) return date.toLocaleDateString([], { weekday: 'long' });
  return date.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
}

export const nearBottom = (offsetY: number, viewHeight: number, contentHeight: number) => contentHeight - viewHeight - offsetY <= NEAR_BOTTOM_PX;
