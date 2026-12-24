// Run the Cell: the learner's stars and the steps that need repair. Pure; tests/run-the-cell.test.mjs.
import { localDay } from '@/data/learning/weakest';

export type Repair = { /** The next day it is asked. */ due: string; /** Right answers so far. */ step: number; at: number };
export type CellRecords = { stars: Record<string, number>; repairs: Record<string, Repair> };

export const EMPTY: CellRecords = { stars: {}, repairs: {} };
/** A step that was missed comes back after these many days, then rests. */
export const REPAIR_DAYS = [1, 3, 7, 21];
const KEEP = 200;

export const starKey = (map: string, level: string) => `${map}:${level}`;
export const repairKey = (map: string, step: string) => `${map}|${step}`;
const later = (now: number, days: number) => localDay(now + days * 86_400_000);

export const withStars = (records: CellRecords, key: string, stars: number): CellRecords =>
  (records.stars[key] ?? 0) >= stars ? records : { ...records, stars: { ...records.stars, [key]: stars } };

export function withMisses(records: CellRecords, keys: readonly string[], now: number): CellRecords {
  if (!keys.length) return records;
  const repairs = { ...records.repairs };
  for (const key of keys) repairs[key] = { due: later(now, REPAIR_DAYS[0]), step: 0, at: now };
  return { ...records, repairs };
}

export function withRepair(records: CellRecords, key: string, right: boolean, now: number): CellRecords {
  const old = records.repairs[key];
  if (!old) return records;
  const step = right ? old.step + 1 : 0;
  // After the last one it stays, marked done, so that another device's older copy cannot bring it back.
  return { ...records, repairs: { ...records.repairs, [key]: { step, due: step >= REPAIR_DAYS.length ? '' : later(now, REPAIR_DAYS[step]), at: now } } };
}

export const dueRepairs = (records: CellRecords, now: number) =>
  Object.entries(records.repairs).filter(([, repair]) => repair.due && repair.due <= localDay(now)).sort((a, b) => a[1].at - b[1].at).map(([key]) => key);
export const waitingRepairs = (records: CellRecords) => Object.values(records.repairs).filter((repair) => repair.due).length;

/** Best stars of both copies; for each repair the newer answer. */
export function mergeRecords(a: CellRecords, b: CellRecords): CellRecords {
  const stars = { ...a.stars };
  for (const [key, value] of Object.entries(b.stars)) stars[key] = Math.max(stars[key] ?? 0, value);
  const repairs = { ...a.repairs };
  for (const [key, value] of Object.entries(b.repairs)) if (!repairs[key] || value.at > repairs[key].at) repairs[key] = value;
  return { stars, repairs: Object.fromEntries(Object.entries(repairs).sort((x, y) => y[1].at - x[1].at).slice(0, KEEP)) };
}

/** Whatever was saved, as records (damaged parts are dropped). */
export function cleanRecords(value: unknown): CellRecords {
  const saved = (value ?? {}) as Partial<CellRecords>;
  const stars = Object.entries(saved.stars ?? {}).filter(([, n]) => Number.isInteger(n) && n >= 1 && n <= 3);
  const repairs = Object.entries(saved.repairs ?? {}).filter(([, r]) => r && typeof r.due === 'string' && typeof r.step === 'number' && typeof r.at === 'number');
  return { stars: Object.fromEntries(stars), repairs: Object.fromEntries(repairs) };
}
