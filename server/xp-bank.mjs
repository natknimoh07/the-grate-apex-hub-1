// XP is added to an account here, by the server (owner, 2026-12-24: "server-checked coins and XP").
// Before, each learner's own app wrote its XP total straight into the database, so a changed app
// could write any number. Now the app sends what was earned (api/battle.mjs, action xp-upload) and
// this file decides what counts:
//
//   - each reward has a most it can be worth (`mostFor`, three times the plain reward, for boosts);
//   - an account can gain DAILY_XP a day, and what is left over is saved up for later days, so
//     work done offline still counts in full;
//   - a reward is paid once (its key), and never dated in the future.
//
// What it cannot know: whether the learner really answered the questions, because the answers come
// with the lessons every phone downloads. It limits cheating; it does not make it impossible.
//
// The ledger rules (trim, duplicates, never below 0) are those of src/data/learning/xp-ledger.ts;
// tests/xp-bank.test.mjs checks the two agree.

import { DAILY_STAKE, STAKED_WITH_SAME } from '../api/_battle-rules.mjs';

export const DAILY_XP = 5000;
const FIRST_DAYS = 3; // what an account starts with, so a first upload of older work is not cut
const SAVED_DAYS = 14;
const DAY_MS = 86_400_000;
const LEDGER_LIMIT = 400;
const MAX_UPLOADS = 500;
/** Kept inside xpEvents because the learner's app can't change that field; the app ignores it (no amount). */
const GUARD = '_guard';
const TYPES = ['lesson', 'quiz', 'practice', 'review', 'apex', 'milestone'];

/** Battle stakes are written by the server only: an app that could write one could play for nothing. */
const STAKE_KEY = 'quiz:battle-stake:';

const MOST = [
  [/^lesson:/, 150],
  [/^milestone:/, 150],
  [/^practice:qotd:/, 45],
  [/^practice:daily-quest:/, 75],
  [/^practice:cheer:/, 15],
  [/^practice:note-sent:/, 6],
  [/^practice:note-thanks:/, 9],
  [/^practice:stamp-streak:/, 90],
  [/^practice:stamp-milestone:/, 600],
  [/^practice:atlas-quiz:/, 210],
  [/^practice:game:/, 60],
  [/^quiz:battle-room:/, 900],
  [/^quiz:battle:/, 60],
];
/** The most one reward can be worth. A long practice set pays per question, so the general limit is high. */
export const mostFor = (key) => MOST.find(([pattern]) => pattern.test(key))?.[1] ?? 2500;

const whole = (value) => (Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0);

/** The uploads as they may be recorded: well-formed, a sensible amount, not in the future. */
export function cleanUploads(list, now) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const raw of list.slice(0, MAX_UPLOADS)) {
    const key = typeof raw?.key === 'string' ? raw.key : '';
    if (key.length < 3 || key.length > 300 || !TYPES.includes(key.split(':')[0]) || !TYPES.includes(raw.type) || key.startsWith(STAKE_KEY)) continue;
    if (!Number.isFinite(raw.amount) || !Number.isFinite(raw.at) || raw.at <= 0) continue;
    out.push({
      key,
      amount: Math.max(-2500, Math.min(mostFor(key), whole(raw.amount))),
      at: Math.min(now, whole(raw.at)),
      label: typeof raw.label === 'string' ? raw.label.slice(0, 200) : '',
      type: raw.type,
      countXp: raw.countXp !== false,
    });
  }
  return out;
}

function budgetNow(guard, now) {
  const left = Number(guard?.left);
  const seen = Number(guard?.seen);
  if (!Number.isFinite(left) || !Number.isFinite(seen)) return FIRST_DAYS * DAILY_XP;
  return Math.min(SAVED_DAYS * DAILY_XP, Math.max(0, left) + (Math.max(0, now - seen) / DAY_MS) * DAILY_XP);
}

/** The ledger after these uploads. `stored`: the xpLedgers document ({ xp, xpEvents, xpSeq }). */
export function bankUploads(stored, list, now = Date.now()) {
  const { [GUARD]: guard, ...events } = stored?.xpEvents && typeof stored.xpEvents === 'object' ? stored.xpEvents : {};
  let xp = Math.max(0, whole(stored?.xp));
  let left = budgetNow(guard, now);
  const seq = Math.max(0, whole(stored?.xpSeq));
  const duplicates = [];
  let changed = false;
  let cut = 0;
  // Rewards that add XP come first, so a phone's older history never uses up the allowance.
  const uploads = cleanUploads(list, now).sort((a, b) => Number(b.countXp) - Number(a.countXp));
  for (const upload of uploads) {
    if (Object.hasOwn(events, upload.key)) { duplicates.push(upload.key); continue; }
    let { amount } = upload;
    if (amount > left) { cut += amount - Math.floor(left); amount = Math.floor(left); }
    if (amount > 0) left -= amount;
    events[upload.key] = { amount, at: upload.at, label: upload.label, type: upload.type };
    if (upload.countXp) xp = Math.max(0, xp + amount);
    changed = true;
  }
  const keys = Object.keys(events);
  const kept = keys.length <= LEDGER_LIMIT ? events
    : Object.fromEntries(keys.sort((a, b) => (Number(events[b]?.at) || 0) - (Number(events[a]?.at) || 0)).slice(0, LEDGER_LIMIT).map((key) => [key, events[key]]));
  return { xp, xpEvents: kept, xpSeq: changed ? seq + 1 : seq, duplicates, changed, cut, guard: { ...guard, left: Math.floor(left), seen: now } };
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** The streak fields that travel with the XP, or {} when another device has studied since. */
export function streakChanges(stored, raw) {
  const last = DAY.test(raw?.last_activity_date ?? '') ? raw.last_activity_date : null;
  if (!last || (DAY.test(stored?.lastActivityDate ?? '') && stored.lastActivityDate > last)) return {};
  const out = { streak: Math.max(0, Math.min(5000, whole(raw.current_streak))), lastActivityDate: last };
  if (raw.streak_freezes !== undefined) out.streakFreezes = Math.max(0, Math.min(2, whole(raw.streak_freezes)));
  if (Array.isArray(raw.freeze_weeks)) out.freezeWeeks = raw.freeze_weeks.filter((week) => DAY.test(week)).slice(-60);
  if (raw.lost_streak === null) out.lostStreak = null;
  else if (DAY.test(raw.lost_streak?.on ?? '')) out.lostStreak = { streak: Math.max(0, Math.min(5000, whole(raw.lost_streak.streak))), on: raw.lost_streak.on };
  return out;
}

const publicLedger = ({ xp, xpEvents, xpSeq, duplicates = [], changed }) => ({ xp, xpEvents, xpSeq, duplicates, changed });

/** Has this learner's record moved to grate-apex-live? (Remembered: a move is never undone.) */
const movedHere = new Set();
async function onLearningHome(liveAdmin, uid) {
  if (movedHere.has(uid)) return true;
  const marker = await liveAdmin.db.doc(`learningMoves/${uid}`).get();
  if (!marker.exists || typeof marker.data()?.movedAt !== 'number') return false;
  if (movedHere.size > 5000) movedHere.clear();
  movedHere.add(uid);
  return true;
}

/** The leaderboard entry follows the account's XP. The XP itself is safe already, so a failure is only logged. */
const profiles = new Map(); // read once in five minutes: a quiz sends several rewards one after the other
const PROFILE_KEEP_MS = 5 * 60_000;
async function profileOf(mainAdmin, uid) {
  const kept = profiles.get(uid);
  if (kept && Date.now() - kept.at < PROFILE_KEEP_MS) return kept.profile;
  const { username, hall, semester } = (await mainAdmin.db.doc(`users/${uid}`).get()).data() ?? {};
  if (profiles.size > 2000) profiles.clear();
  if (username) profiles.set(uid, { at: Date.now(), profile: { username, hall, semester } });
  return { username, hall, semester };
}
async function saveScore(mainAdmin, uid, xp, streak) {
  const profile = await profileOf(mainAdmin, uid);
  if (!/^[a-z0-9_]{3,20}$/.test(profile?.username ?? '')) return false;
  const fields = {
    username: profile.username,
    xp: Math.min(1_000_000, xp),
    hall: typeof profile.hall === 'string' ? profile.hall : '',
    semester: profile.semester === 2 ? 2 : 1,
    ...(streak.lastActivityDate ? { streak: streak.streak, streakDay: streak.lastActivityDate, streakFreezes: streak.streakFreezes ?? 0 } : {}),
    updatedAt: Date.now(),
  };
  await mainAdmin.db.doc(`scores/${uid}`).update(fields, null); // null: creates the entry when there is none
  return true;
}

/** Actions xp-upload { uploads, stats } and xp-reset. Throws with code 9 when the record kept changing. */
export async function handleXpAction({ action, mainAdmin, liveAdmin, uid, body, now = Date.now }) {
  if (!liveAdmin || !(await onLearningHome(liveAdmin, uid))) return { status: 409, body: { error: 'Your learning records have not moved yet.', code: 'not-moved' } };
  const ref = liveAdmin.db.doc(`xpLedgers/${uid}`);
  for (let attempt = 0; ; attempt++) {
    const snap = await ref.get();
    const stored = snap.exists ? snap.data() : {};
    const at = now();
    const guardBefore = stored.xpEvents?.[GUARD];
    const reset = action === 'xp-reset';
    const next = reset
      ? { xp: 0, xpEvents: {}, xpSeq: Math.max(0, whole(stored.xpSeq)) + 1, changed: true, cut: 0, guard: { ...guardBefore, left: Math.floor(budgetNow(guardBefore, at)), seen: at } }
      : bankUploads(stored, body.uploads, at);
    if (!next.changed) return { status: 200, body: publicLedger(next) };
    const streak = reset
      ? { streak: 0, lastActivityDate: null, streakFreezes: 0, freezeWeeks: [], lostStreak: null, lessonProgress: {} }
      : streakChanges(stored, body.stats);
    try {
      await ref.update(
        { xp: next.xp, xpEvents: { ...next.xpEvents, [GUARD]: next.guard }, xpSeq: next.xpSeq, ...streak, savedAt: new Date(at), updatedAt: at },
        snap.exists ? { updateTime: snap.updateTime } : { exists: false },
      );
    } catch (error) {
      if (error?.code !== 9 || attempt >= 4) throw error;
      continue; // another device wrote at the same moment: read again
    }
    if (next.cut > 0) console.warn(`XP over the daily allowance was not counted: ${next.cut}`);
    const scored = await saveScore(mainAdmin, uid, next.xp, streak).catch((error) => { console.warn('Leaderboard entry not updated:', String(error?.message ?? error).slice(0, 120)); return false; });
    return { status: 200, body: { ...publicLedger(next), scored } };
  }
}

// ─── Battle stakes in XP (owner, 2026-12-27) ───────────────────────────
// The same three calls as Apex Coins (server/coin-bank.mjs): what is set aside at the start is one
// ledger entry (−25), and the end of the battle turns that entry into the difference (+25, −25 or 0),
// so XP that only came back never counts as earned. The day's limits sit in the guard.

/** The XP that can be staked, or null while this learner's record has not moved here. */
export async function xpBalance({ liveAdmin, uid }) {
  if (!liveAdmin || !(await onLearningHome(liveAdmin, uid))) return null;
  return Math.max(0, whole((await liveAdmin.db.doc(`xpLedgers/${uid}`).get()).data()?.xp));
}

/** `change(stored)` gives the new { xp, xpEvents } or { stop }; tried again when another device wrote in between. */
async function changeLedger({ liveAdmin, uid }, change) {
  const ref = liveAdmin.db.doc(`xpLedgers/${uid}`);
  for (let attempt = 0; ; attempt++) {
    const snap = await ref.get();
    const stored = snap.exists ? snap.data() : {};
    const next = change(stored);
    if ('stop' in next) return next;
    try {
      await ref.update({ ...next, xpSeq: Math.max(0, whole(stored.xpSeq)) + 1, savedAt: new Date(), updatedAt: Date.now() }, snap.exists ? { updateTime: snap.updateTime } : { exists: false });
      return next;
    } catch (error) {
      if (error?.code !== 9 || attempt >= 4) throw error;
    }
  }
}

/** Takes XP aside for a battle. Null when done, or why not: 'xp', 'day', 'same', 'move'. */
export async function setXpAside({ mainAdmin, liveAdmin, uid, ref, amount, rivals = [], now = Date.now() }) {
  if (!liveAdmin || !(await onLearningHome(liveAdmin, uid))) return 'move';
  const key = `${STAKE_KEY}${ref}`;
  const done = await changeLedger({ liveAdmin, uid }, (stored) => {
    const { [GUARD]: guard, ...events } = stored.xpEvents ?? {};
    if (events[key]) return { stop: null };
    const xp = Math.max(0, whole(stored.xp));
    if (xp < amount) return { stop: 'xp' };
    const day = new Date(now).toISOString().slice(0, 10);
    const today = guard?.stakes?.day === day ? guard.stakes : { day, total: 0, met: {} };
    const met = { ...today.met };
    for (const rival of rivals) met[rival] = (Number(met[rival]) || 0) + 1;
    if (today.total + amount > DAILY_STAKE) return { stop: 'day' };
    if (rivals.some((rival) => met[rival] > STAKED_WITH_SAME)) return { stop: 'same' };
    return {
      xp: xp - amount,
      xpEvents: { ...events, [key]: { amount: -amount, at: now, label: 'XP battle stake', type: 'quiz' }, [GUARD]: { left: Math.floor(budgetNow(guard, now)), seen: now, stakes: { day, total: today.total + amount, met } } },
    };
  });
  if ('stop' in done) return done.stop;
  await saveScore(mainAdmin, uid, done.xp, {}).catch(() => false);
  return null;
}

/** Gives this learner `amount` XP of a battle's pot, once, and only if they had put XP in. */
export async function payXpBack({ mainAdmin, liveAdmin, uid, ref, amount }) {
  const key = `${STAKE_KEY}${ref}`;
  if (!liveAdmin) throw new Error('grate-apex-live is not connected.');
  const done = await changeLedger({ liveAdmin, uid }, (stored) => {
    const entry = stored.xpEvents?.[key];
    if (!entry || entry.settled) return { stop: true };
    const net = whole(entry.amount) + amount;
    const label = net > 0 ? 'XP battle stake won' : net < 0 ? 'XP battle stake lost' : 'XP battle stake returned';
    return { xp: Math.max(0, whole(stored.xp)) + amount, xpEvents: { ...stored.xpEvents, [key]: { ...entry, amount: net, label, settled: true } } };
  });
  if ('stop' in done) return false;
  await saveScore(mainAdmin, uid, done.xp, {}).catch(() => false);
  return true;
}

// ─── Leagues ───────────────────────────────────────────────────────────
const SLACK_MS = 14 * 3_600_000; // a learner's Monday can start up to 14 hours either side of Ghana's
const WEEK_MS = 7 * DAY_MS;

/** The most XP this ledger can show for a week (any time zone). */
export function mostInWeek(ledger, week) {
  const start = Date.parse(`${week}T00:00:00Z`);
  const ceiling = 7 * DAILY_XP;
  if (!Number.isFinite(start)) return 0;
  const events = Object.entries(ledger?.xpEvents ?? {}).filter(([key, event]) => key !== GUARD && Number.isFinite(event?.at) && Number.isFinite(event?.amount)).map(([, event]) => event);
  // A full ledger may already have dropped the start of the week: then only the ceiling applies.
  if (events.length >= LEDGER_LIMIT && Math.min(...events.map((event) => event.at)) > start - SLACK_MS) return ceiling;
  const total = events.filter((event) => event.at >= start - SLACK_MS && event.at < start + WEEK_MS + SLACK_MS).reduce((sum, event) => sum + Math.max(0, event.amount), 0);
  return Math.min(ceiling, total);
}

/** A league save with its figures held to what the account's ledger shows. `ledger` null: not readable just now. */
export function honestLeagueRow(body, ledger) {
  const limit = (week) => (ledger ? mostInWeek(ledger, week) : 7 * DAILY_XP);
  const hold = (value, week) => Math.min(Math.max(0, whole(value)), limit(week));
  const out = { ...body, weeklyXp: hold(body.weeklyXp, String(body.week ?? '')) };
  if (body.league && typeof body.league === 'object') {
    const league = { ...body.league };
    if (league.weeklyXp !== undefined) league.weeklyXp = hold(league.weeklyXp, String(league.xpWeek ?? league.week ?? ''));
    if (league.nextXp !== undefined) league.nextXp = hold(league.nextXp, String(league.nextWeek ?? ''));
    // "XP now minus the start of the week" is also a weekly figure, so the start can't be moved back.
    if (ledger) {
      const since = Math.max(limit(String(league.week ?? '')), 0) + (league.nextWeek ? limit(String(league.nextWeek)) : 0);
      league.startXp = Math.max(whole(league.startXp), Math.max(0, whole(ledger.xp) - since));
    }
    out.league = league;
  }
  return out;
}

export async function checkedLeagueBody({ liveAdmin, uid, body }) {
  let ledger = null;
  if (liveAdmin) {
    try {
      if (await onLearningHome(liveAdmin, uid)) {
        const snap = await liveAdmin.db.doc(`xpLedgers/${uid}`).get();
        ledger = snap.exists ? snap.data() : { xp: 0, xpEvents: {} };
      }
    } catch {
      ledger = null; // out of reads for the day: the weekly ceiling still applies
    }
  }
  return honestLeagueRow(body, ledger);
}
