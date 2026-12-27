// When a challenge may slide down over the page. Pure: tests/battle-prominent.test.mjs.
import type { RaceRoom } from '@/data/battle-rooms';

/** Pages where an answer is being worked out against a clock or for marks: the challenge waits for the learner to leave. */
export const QUIET = /^\/(learn\/(quiz|hb-practice|review|apex|mock-exam|mock-session|spotter|label)|social\/battle|games\/|live($|\/)|onboarding|login|choose-username|class-selection)/;

type Note = { kind: string; read: boolean; at: number; href?: unknown };
const RECENT_MS = 10 * 60_000; // an invite lasts 5 minutes; the rest allows for a clock that is a little off
const ROOM = /^\/social\/battle\?room=(r[a-z0-9]{8,24})$/;

/** Invites in the bell whose room has not been looked at yet (at most three at once). */
export function invitesToCheck(notes: readonly Note[], asked: ReadonlySet<string>, now: number): string[] {
  return notes
    .filter((note) => note.kind === 'battle' && !note.read && now - note.at < RECENT_MS)
    .map((note) => ROOM.exec(String(note.href ?? ''))?.[1])
    .filter((id): id is string => Boolean(id) && !asked.has(id!))
    .slice(0, 3);
}

/** The invite to show now, or null: still open, still waiting for me, and not on a quiet page. */
export function inviteToShow(rooms: readonly RaceRoom[], uid: string, closed: readonly string[], now: number, pathname: string): RaceRoom | null {
  if (QUIET.test(pathname)) return null;
  return rooms.find((room) => room.status === 'invited' && room.challenger.uid !== uid && room.players.includes(uid) && !room.accepted?.[uid] && room.expiresAt > now && !closed.includes(room.id)) ?? null;
}
