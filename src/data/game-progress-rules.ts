// What the Godot games (Pathway Lab, Med Term Scramble) tell the app, and how two copies of a game's
// progress join. The games' side is games/*/scripts/autoload/app_link.gd. Pure; tests/game-progress.test.mjs.
import { XP_RULES } from '@/data/learning/xp-rules';

export type GameRepair = { /** The next day it is asked ("" = done). */ due: string; step: number; at: number };
/** Numbers only grow; for a repair the newer answer wins; a newer epoch (Reset progress) replaces everything. */
export type GameProgress = { epoch: number; numbers: Record<string, number>; repairs: Record<string, GameRepair> };
export type GameMessage = { type: 'ready' } | { type: 'open' } | { type: 'progress'; progress: GameProgress } | { type: 'round'; key: string; label: string };

export const NO_PROGRESS: GameProgress = { epoch: 0, numbers: {}, repairs: {} };
const KEEP_NUMBERS = 2000;
const KEEP_REPAIRS = 200;

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;

/** Whatever was saved or sent, as progress (damaged parts are dropped). */
export function cleanGameProgress(value: unknown): GameProgress {
  if (!isObject(value)) return NO_PROGRESS;
  const numbers = Object.entries(isObject(value.numbers) ? value.numbers : {})
    .filter((entry): entry is [string, number] => /^[\w:.-]{1,60}$/.test(entry[0]) && isCount(entry[1]) && entry[1] < 1e9)
    .slice(0, KEEP_NUMBERS);
  const repairs = Object.entries(isObject(value.repairs) ? value.repairs : {}).flatMap(([key, repair]): [string, GameRepair][] =>
    key && key.length <= 160 && isObject(repair) && typeof repair.due === 'string' && /^(\d{4}-\d\d-\d\d)?$/.test(repair.due) && isCount(repair.step) && isCount(repair.at)
      ? [[key, { due: repair.due, step: repair.step, at: repair.at }]] : []);
  return { epoch: isCount(value.epoch) ? value.epoch : 0, numbers: Object.fromEntries(numbers), repairs: newest(repairs) };
}

const newest = (repairs: [string, GameRepair][]) => Object.fromEntries(repairs.sort((a, b) => b[1].at - a[1].at || (a[0] < b[0] ? -1 : 1)).slice(0, KEEP_REPAIRS));

export function mergeGameProgress(a: GameProgress, b: GameProgress): GameProgress {
  if (a.epoch !== b.epoch) return a.epoch > b.epoch ? a : b;
  const numbers = { ...a.numbers };
  for (const [key, value] of Object.entries(b.numbers)) numbers[key] = Math.max(numbers[key] ?? 0, value);
  const repairs = { ...a.repairs };
  for (const [key, value] of Object.entries(b.repairs)) if (!repairs[key] || value.at > repairs[key].at) repairs[key] = value;
  return { epoch: a.epoch, numbers, repairs: newest(Object.entries(repairs)) };
}

/** Does `next` hold anything that `old` does not? */
export function progressGrew(old: GameProgress, next: GameProgress) {
  return next.epoch !== old.epoch
    || Object.entries(next.numbers).some(([key, value]) => old.numbers[key] !== value)
    || Object.entries(next.repairs).some(([key, value]) => old.repairs[key]?.at !== value.at);
}

export function parseGameMessage(data: unknown): GameMessage | null {
  if (!isObject(data) || data.from !== 'grateapex-game') return null;
  if (data.type === 'ready') return { type: 'ready' };
  if (data.type === 'open' && data.page === 'battles') return { type: 'open' };
  if (data.type === 'progress') return { type: 'progress', progress: cleanGameProgress(data.progress) };
  if (data.type === 'round' && typeof data.key === 'string' && /^[\w:-]{1,60}$/.test(data.key)) {
    return { type: 'round', key: data.key, label: typeof data.label === 'string' ? data.label.slice(0, 80) : '' };
  }
  return null;
}

/** XP for a finished round; its key is paid once. A daily one ("day:2026-12-24") counts only on its day. */
export function gameRoundXp(key: string, today: string): number {
  if (key === 'day') return XP_RULES.studyGames.liver;
  if (key.startsWith('day:')) return key === `day:${today}` ? XP_RULES.studyGames.daily : 0;
  return XP_RULES.studyGames.level;
}
