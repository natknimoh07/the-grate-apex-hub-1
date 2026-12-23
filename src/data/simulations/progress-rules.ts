// What a learner has done in each simulation (owner, 2026-12-23: "record
// progress"). Pure rules; the store is data/simulation-progress.ts. Checked by
// tests/simulation-progress.test.mjs.

export type SimulationRecord = {
  predicted: number; // when the predictions were last all answered (0 = not yet)
  missed: string[]; // prediction ids whose answer or reason was wrong last time
  solved: string[]; // challenges finished with the right reason
  done: number; // when it was first finished: every prediction right and every challenge (0 = not yet)
  revisits: number; // later rounds of Predict and Challenge
  last: number; // last finished round, for "come back in a few days"
};
export type SimulationRecords = Record<string, SimulationRecord>; // by lesson id

export type SimulationStatus = 'new' | 'started' | 'done' | 'due';

const DAY = 24 * 60 * 60 * 1000;
/** Days until a finished simulation should be done again, longer each time. */
export const REVISIT_DAYS = [3, 7, 21, 60];

export const EMPTY_RECORD: SimulationRecord = { predicted: 0, missed: [], solved: [], done: 0, revisits: 0, last: 0 };

export function revisitAt(record: SimulationRecord): number | null {
  if (!record.done) return null;
  return record.last + REVISIT_DAYS[Math.min(record.revisits, REVISIT_DAYS.length - 1)] * DAY;
}

export function statusOf(record: SimulationRecord | undefined, now: number): SimulationStatus {
  if (!record || (!record.predicted && !record.solved.length)) return 'new';
  const next = revisitAt(record);
  if (next === null) return 'started';
  return now >= next ? 'due' : 'done';
}

/**
 * All predictions answered: `missed` are the ones to go over again. A simulation is finished, and a
 * later round counted, only once none is missed (owner, 2026-12-23: no tick for wrong answers).
 */
export function withPredictions(record: SimulationRecord | undefined, missed: string[], challenges: string[], now: number): SimulationRecord {
  const current = record ?? EMPTY_RECORD;
  const again = statusOf(current, now) === 'due';
  const next = { ...current, predicted: now, missed: [...new Set(missed)] };
  // A due revisit is finished by its predictions; challenges can be repeated as the learner likes.
  if (again) return next.missed.length ? next : { ...next, revisits: current.revisits + 1, last: now };
  return finish(next, challenges, now);
}

export function withChallenge(record: SimulationRecord | undefined, id: string, challenges: string[], now: number): SimulationRecord {
  const current = record ?? EMPTY_RECORD;
  return finish({ ...current, solved: [...new Set([...current.solved, id])] }, challenges, now);
}

function finish(record: SimulationRecord, challenges: string[], now: number): SimulationRecord {
  if (record.done || !record.predicted || record.missed.length || !challenges.every((id) => record.solved.includes(id))) return record;
  return { ...record, done: now, last: now };
}

export function cleanRecords(value: unknown): SimulationRecords {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const words = (list: unknown) => (Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string').slice(0, 20) : []);
  const number = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : 0);
  const out: SimulationRecords = {};
  for (const [id, raw] of Object.entries(value as Record<string, Partial<SimulationRecord> | null>)) {
    if (!raw || typeof raw !== 'object') continue;
    out[id] = { predicted: number(raw.predicted), missed: words(raw.missed), solved: words(raw.solved), done: number(raw.done), revisits: number(raw.revisits), last: number(raw.last) };
  }
  return out;
}

/** The simulations waiting to be repeated, the one that came due last first. */
export function dueSimulations(records: SimulationRecords, now: number): { lessonId: string; dueAt: number; revisits: number }[] {
  return Object.entries(records)
    .filter(([, record]) => statusOf(record, now) === 'due')
    .map(([lessonId, record]) => ({ lessonId, dueAt: revisitAt(record) ?? now, revisits: record.revisits }))
    .sort((a, b) => b.dueAt - a.dueAt);
}

/** Two devices: nothing finished on either is lost; the newer predictions say what was missed. */
export function mergeRecords(a: SimulationRecords, b: SimulationRecords): SimulationRecords {
  const out: SimulationRecords = { ...a };
  for (const [id, other] of Object.entries(b)) {
    const mine = out[id];
    if (!mine) {
      out[id] = other;
      continue;
    }
    const newer = other.predicted > mine.predicted ? other : mine;
    const done = mine.done && other.done ? Math.min(mine.done, other.done) : mine.done || other.done;
    out[id] = { predicted: newer.predicted, missed: newer.missed, solved: [...new Set([...mine.solved, ...other.solved])], done, revisits: Math.max(mine.revisits, other.revisits), last: Math.max(mine.last, other.last) };
  }
  return out;
}
