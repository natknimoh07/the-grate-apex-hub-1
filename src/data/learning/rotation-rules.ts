// Pure rules for "no repeats until the set is finished" (owner, 2026-12-22): see data/question-rotation.ts for the store.
import { shuffleSeeded } from '@/data/legacy-questions';

/** One pool of questions (a set, a topic, a lesson's practice…): what has been answered this round. */
export type PoolState = { round: number; seen: string[] };
export type PoolStore = Record<string, PoolState>;

/** What a draw from a pool says to the learner. */
export type Draw<T> = {
  picked: T[];
  /** Questions in the pool. */
  total: number;
  /** Answered earlier this round, before this draw. */
  answeredBefore: number;
  /** Not yet answered this round, before this draw. */
  newBefore: number;
  /** This draw ended the previous round and started the next. */
  newRound: boolean;
  round: number;
};

const ID_SUFFIX = /:(type|tf)$/;

/** A question's id without the practice variant ("…:tf", "…:type"), so every version counts as the same question. */
export const baseQuestionId = (id: string) => id.replace(ID_SUFFIX, '');

/**
 * The ids of the pool's questions a session question stands for: itself (variants included), or for a
 * matching round the four questions it was built from (`legacy:<course>:match:<a>-<b>-<c>-<d>`).
 */
export function baseIdsOf(questionId: string, poolIds: readonly string[]): string[] {
  const id = baseQuestionId(questionId);
  // HB2 matching round: match:<id>|<id>|<id>|<id>
  if (id.startsWith('match:')) return id.slice('match:'.length).split('|');
  // HB1 matching round: legacy:<course>:match:<raw id>-<raw id>-…
  const matchAt = id.indexOf(':match:');
  if (matchAt < 0) return [id];
  const tail = `-${id.slice(matchAt + ':match:'.length)}-`;
  return poolIds.filter((member) => tail.includes(`-${member.slice(member.lastIndexOf(':') + 1)}-`));
}

/** The questions whose most recent answer was wrong, as base ids (for "missed ones first" in a new round). */
export function missedBaseIds(history: readonly { questionId: string; correct: boolean; attemptedAt: number }[]): Set<string> {
  const last = new Map<string, { at: number; correct: boolean }>();
  for (const attempt of history) {
    const id = baseQuestionId(attempt.questionId);
    const current = last.get(id);
    if (!current || attempt.attemptedAt >= current.at) last.set(id, { at: attempt.attemptedAt, correct: attempt.correct });
  }
  return new Set([...last].filter(([, value]) => !value.correct).map(([id]) => id));
}

/**
 * Chooses `size` questions from a pool: ones not yet answered this round first (in a fresh random order);
 * when fewer are left than asked for, they are all taken and the round ends: a new round starts, topped up
 * with questions from the last round, those missed before first. `size` Infinity takes everything left.
 * Pure: the caller saves `state` (the returned `next`).
 */
export function drawFromPool<T extends { id: string }>(input: {
  pool: readonly T[];
  size: number;
  state: PoolState | undefined;
  seed: string;
  /** Was this question answered wrongly the last time? (missed ones come first in a new round) */
  missed?: (id: string) => boolean;
}): Draw<T> & { next: PoolState } {
  const { pool, size, seed, missed } = input;
  const state: PoolState = input.state ?? { round: 1, seen: [] };
  const seen = new Set(state.seen);
  const fresh = pool.filter((question) => !seen.has(baseQuestionId(question.id)));
  const answeredBefore = pool.length - fresh.length;
  // "All": every question not answered yet (the whole set again once it has all been answered).
  const want = size === Infinity ? (fresh.length > 0 ? fresh.length : pool.length) : Math.max(0, Math.min(size, pool.length));
  const base = { total: pool.length, answeredBefore, newBefore: fresh.length };

  if (fresh.length >= want && fresh.length > 0) {
    const picked = shuffleSeeded(fresh, seed).slice(0, want);
    return { ...base, picked, newRound: false, round: state.round, next: state };
  }
  // Everything answered, or fewer left than asked for: take what is new, then start the next round.
  const next: PoolState = { round: state.round + 1, seen: [] };
  const rest = pool.filter((question) => seen.has(baseQuestionId(question.id)));
  const ordered = [
    ...shuffleSeeded(rest.filter((question) => missed?.(question.id)), `${seed}:missed`),
    ...shuffleSeeded(rest.filter((question) => !missed?.(question.id)), `${seed}:rest`),
  ];
  const picked = [...shuffleSeeded(fresh, seed), ...ordered].slice(0, want);
  return { ...base, picked, newRound: answeredBefore > 0, round: next.round, next };
}

/** Two copies of the same pool: the later round wins; in the same round, what either device answered. */
export function mergePool(a: PoolState | undefined, b: PoolState | undefined): PoolState | undefined {
  if (!a || !b) return a ?? b;
  if (a.round !== b.round) return a.round > b.round ? a : b;
  return { round: a.round, seen: [...new Set([...a.seen, ...b.seen])] };
}

export function mergeStores(a: PoolStore, b: PoolStore): PoolStore {
  const out: PoolStore = {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) out[key] = mergePool(a[key], b[key])!;
  return out;
}

/** "You have answered 30 of 700 · 670 new" for a pool, as a short sentence. */
export function rotationNote(draw: Draw<unknown>): string {
  if (draw.newRound) {
    return `You have now been through every question in this set. A new round starts, with the ones you missed first. Round ${draw.round}.`;
  }
  if (draw.answeredBefore === 0) {
    return `${draw.total.toLocaleString()} questions in this set. The app remembers every one you answer, so you can stop any time and come back: you will only see new questions until the set is finished.`;
  }
  const after = Math.max(0, draw.newBefore - draw.picked.length);
  return `You have answered ${draw.answeredBefore.toLocaleString()} of ${draw.total.toLocaleString()} in this set, and these are new. ${after.toLocaleString()} will be left after this. The app remembers, so come back whenever you like.`;
}


/** The listed questions, in the order listed (the order decides how a practice is built). Unknown ids are left out. */
export function inDrawOrder<T>(ids: readonly string[], pool: readonly T[], idOf: (item: T) => string): T[] {
  const byId = new Map(pool.map((item) => [idOf(item), item]));
  return ids.map((id) => byId.get(id)).filter((item): item is T => item !== undefined);
}
