// Anonymous totals for the team's private monitoring app, GrAte Apex Nate (owner, 2026-12-30). Kept in
// grate-apex-8 and written only here with its service account; its rules refuse them to the app, so
// there are no rules to publish. Without that account nothing is saved and nothing else changes.
//
//   crashTotals/{id}        one document per error: message, page, first and last time, how many, and how
//                           many per release and per kind of device. No learner is recorded.
//   searchMisses/{YYYY-MM}  searches in "Find anything" that found nothing. A word is only a fingerprint
//                           with a count until it has been searched 3 times; then the word itself is kept.
import { createHash } from 'node:crypto';

import { alertsHomeAccount } from './_alerts-home.mjs';
import { FieldValue, restAdmin } from './_admin-rest.mjs';

export const USAGE_ACTIONS = new Set(['search-miss']);
export const SHOW_AFTER = 3;
export const MAX_SEARCHES_A_MONTH = 1500;
export const CRASH_SAVE_EVERY_MS = 60_000;
export const MAX_CRASH_WRITES = 300; // per running copy of the function and day
const WAIT_MS = 2_500;

const print = (text) => createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 16);

const totalsDb = (given) => {
  if (given !== undefined) return given;
  const account = alertsHomeAccount();
  return account ? restAdmin(account).db : null;
};

// ── Crashes ─────────────────────────────────────────────────────────────────

/** The error without anything that could point to a person: addresses, emails, long numbers and codes. */
export function cleanCrashMessage(message) {
  return String(message ?? '')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]')
    .replace(/https?:\/\/[^\s'")]+/g, (link) => link.split(/[?#]/)[0].replace(/-[a-f0-9]{16,}/g, ''))
    .replace(/\b(?=[A-Za-z0-9]*\d)[A-Za-z0-9]{20,}\b/g, '[code]')
    .replace(/\d{6,}/g, '[number]')
    .trim()
    .slice(0, 200) || 'Unknown error';
}

export function deviceKind(agent) {
  const text = String(agent ?? '');
  if (/iPhone|iPad|iPod/.test(text)) return 'iphone';
  if (/Android/.test(text)) return 'android';
  if (/Windows|Macintosh|Linux|CrOS/.test(text)) return 'computer';
  return 'other';
}

export const cleanRelease = (value) => (/^[a-f0-9]{7,40}$/.test(String(value ?? '')) ? String(value).slice(0, 8) : 'unknown');

const waiting = new Map(); // id -> { count, at }
let writes = { day: '', count: 0 };

/** Adds a crash to its totals. The same error is written at most once a minute, with the ones in between added. */
export async function saveCrash(report, { db: given, now = Date.now() } = {}) {
  const db = totalsDb(given);
  if (!db) return false;
  const message = cleanCrashMessage(report.message);
  const page = String(report.page ?? '').split(/[?#]/)[0].slice(0, 80) || '?';
  const release = cleanRelease(report.release);
  const device = deviceKind(report.agent);
  const id = print(`${message}\n${page}`);

  const key = `${id}:${release}:${device}`;
  const held = waiting.get(key) ?? { count: 0, at: 0 };
  held.count += 1;
  waiting.set(key, held);
  if (now - held.at < CRASH_SAVE_EVERY_MS) return false;
  const day = new Date(now).toISOString().slice(0, 10);
  if (writes.day !== day) writes = { day, count: 0 };
  if (writes.count >= MAX_CRASH_WRITES) return false;
  writes.count += 1;
  const count = held.count;
  held.count = 0;
  held.at = now;
  if (waiting.size > 500) waiting.clear();

  const changes = {
    count: FieldValue.increment(count),
    [`releases.r${release}`]: FieldValue.increment(count),
    [`devices.${device}`]: FieldValue.increment(count),
    lastAt: now,
    lastRelease: release,
  };
  const ref = db.doc(`crashTotals/${id}`);
  const save = (async () => {
    try {
      await ref.update(changes);
    } catch (error) {
      if (!/NOT_FOUND|no document/i.test(`${error?.code} ${error?.message}`)) throw error;
      await ref.set({ message, page, where: String(report.where ?? '').slice(0, 80), firstAt: now, firstRelease: release, status: 'new' }, { exists: false }).catch(() => undefined);
      await ref.update(changes);
    }
    return true;
  })();
  // The learner's phone is waiting for an answer: never longer than a moment.
  let timer;
  const late = new Promise((resolve) => { timer = setTimeout(() => resolve(false), WAIT_MS); });
  try {
    return await Promise.race([save, late]);
  } catch (error) {
    console.warn('Crash totals were not saved:', error?.message);
    return false;
  } finally {
    clearTimeout(timer);
    save.catch(() => undefined);
  }
}

// ── Searches that found nothing ─────────────────────────────────────────────

/** Checked again here: the same rules as cleanMissedSearch in src/data/usage-rules.ts. */
export function cleanSearch(value) {
  if (typeof value !== 'string' || value.length > 40 || /[@/\\]|www\.|\d{5,}/i.test(value)) return null;
  const text = value.toLowerCase().trim();
  if (text.length < 4 || text.split(/\s+/).length > 5 || !/^[\p{L}\p{N}\s'-]+$/u.test(text) || !/\p{L}{3}/u.test(text)) return null;
  return text;
}

export async function handleUsageAction({ body, db: given, now = Date.now() }) {
  const text = cleanSearch(body.text);
  if (!text) return { status: 400, body: { error: 'Nothing to count.' } };
  const db = totalsDb(given);
  if (!db) return { status: 200, body: { saved: false } };
  try {
    const ref = db.doc(`searchMisses/${new Date(now).toISOString().slice(0, 7)}`);
    const key = `s${print(text)}`;
    const searches = (await ref.get()).data()?.searches ?? {};
    const before = searches[key]?.n ?? 0;
    if (!before && Object.keys(searches).length >= MAX_SEARCHES_A_MONTH) return { status: 200, body: { saved: false } };
    const changes = { [`searches.${key}.n`]: FieldValue.increment(1), updatedAt: now };
    if (before + 1 >= SHOW_AFTER) changes[`searches.${key}.text`] = text;
    await ref.update(changes, null);
    return { status: 200, body: { saved: true } };
  } catch (error) {
    console.warn('A missed search was not counted:', error?.message);
    return { status: 200, body: { saved: false } };
  }
}
