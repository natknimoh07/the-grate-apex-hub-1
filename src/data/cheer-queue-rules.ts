// Congratulations waiting to be delivered (2026-12-24: they were lost whenever the main Firebase
// project's free daily reads were used up, because the server then can't check the two are friends).
// Pure rules, tested by tests/friend-cheers.test.mjs; the store is data/cheers.ts.
import { CHEERS, type ActivityKind, type CheerId } from '@/data/activity-rules';

/**
 * What became of a bell note. `later`: nothing is wrong with it, try again (no connection, daily
 * allowance used up, server busy). `refused`: trying again would not help.
 */
export type NoteOutcome = 'sent' | 'already' | 'refused' | 'later';

/** The outcome of the server's answer to `note-send`; no status means it could not be reached. */
export function noteOutcome(status: number | undefined, body?: { sent?: boolean; already?: boolean } | null): NoteOutcome {
  if (status === 200) return body?.sent ? 'sent' : body?.already ? 'already' : 'refused';
  return status === 400 || status === 403 ? 'refused' : 'later';
}

/** A congratulation not delivered yet: `m` is the milestone's key, `k` and `t` what it is about. */
export type WaitingCheer = { to: string; m: string; k: ActivityKind; t: string; cheer: CheerId; at: number };

const KEEP_MS = 14 * 86_400_000; // as long as a milestone shows on the Friend activity card
const KEEP_MOST = 50;

/** The saved list, cleaned: well-formed, each once, none too old, newest 50. */
export function cleanWaiting(value: unknown, now = Date.now()): WaitingCheer[] {
  if (!Array.isArray(value)) return [];
  const kept = new Map<string, WaitingCheer>();
  for (const item of value as Partial<WaitingCheer>[]) {
    if (!item || typeof item.to !== 'string' || typeof item.m !== 'string' || typeof item.k !== 'string' || typeof item.t !== 'string') continue;
    if (typeof item.at !== 'number' || now - item.at > KEEP_MS || !CHEERS.some((cheer) => cheer.id === item.cheer)) continue;
    kept.set(`${item.to}:${item.m}`, item as WaitingCheer);
  }
  return [...kept.values()].slice(-KEEP_MOST);
}
