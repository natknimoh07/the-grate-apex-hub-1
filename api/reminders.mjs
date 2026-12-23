// GET /api/reminders
//   Authorization: Bearer <CRON_SECRET>      (Vercel adds this itself when CRON_SECRET is set)
//   ?job=slots              the day's reminders (see below); run EVERY HOUR by GitHub Actions
//                           (.github/workflows/reminders.yml), because Vercel's free plan runs a cron only once a day
//   ?job=streak | review | league | weekly   run only one job (for testing)
//   no job                  the daily Vercel run: the league nudge and the weekly summary on Sundays, and a refresh of
//                           the time zones the hourly run looks at (it sends no reminder itself)
//   ?dry=1                 count who WOULD be alerted, send nothing
//   ?via=vercel            the fallback Vercel run of the slots; it does nothing while GitHub Actions has run in the last 3 hours
//   ?force=1               run the slots again in an hour that already ran
//
// THE DAY'S SLOTS (owner, 2026-12-22): reminders go out through the day in each learner's own time, at most four
// a day, each about one thing: 08:00 Daily 10, 13:00 spaced review, 17:00 weakest 20, 20:00 streak at risk or
// stamp a friend. A slot is skipped when its habit is already done (the app writes the ticks to
// progress/{uid}.synced.quests), when the learner switched it off, or when nothing is waiting. The rules are in
// _push-logic.mjs (slotMessage). Reads: the run first reads one small document (systemStatus/pushSlots: the time
// zones learners are in) and stops at once when no learner is at a slot hour; otherwise it reads only learners
// active in the last two weeks (a query, not the whole collection).
//
// Scheduled pushes that no learner's app can send for itself, because the
// app is closed when they are due (the streak and review jobs below are the earlier, once-a-day versions):
//  - STREAK: "your N-day streak is at risk" for learners whose last lesson was
//    yesterday, sent in their own late afternoon or evening (their browser's time
//    zone is saved with the device in registerWebPush; UTC if unknown).
//  - LEAGUE (Sundays): where they stand in this week's league, whether they are in
//    the promotion zone, close to dropping, or how many XP from promotion.
//  - WEEKLY SUMMARY (Sundays, their own evening): the week's XP, questions answered and
//    streak, once a week, only to learners who studied that week.
//
// Unlike api/push.mjs this does not act for a signed-in learner, so it needs
// permission to read every learner's data: a Firebase service account, saved in
// Vercel as FIREBASE_SERVICE_ACCOUNT (the whole JSON file, or that JSON in base64).
// Learners' notification switches (Settings → Notifications: Streak reminders,
// League, Weekly summary) are honoured. Deliveries use the same push keys as api/push.mjs.
import webpush from 'web-push';

import { adminToken, serviceAccount } from './_admin.mjs';
import { warnIfNeeded } from './_monitor.mjs';
import { inQuietHours, inReminderHours, isSundayLocal, leagueNudge, leagueWeek, localDay, localWeekStart, mergeDevices, pushAddress, REVIEW_MIN_DUE, reviewDueCount, SLOT_AWAY_DAYS, slotAllowedByLimit, slotAtHour, slotHoursToCheck, slotMessage, streakAtRisk, weeklySummary } from './_push-logic.mjs';

// The live site: notification pictures must be full addresses.
const SITE = 'https://grateapex.vercel.app';

const PROJECT = 'grate-apex';
const DB = `projects/${PROJECT}/databases/(default)/documents`;
const FIRESTORE = `https://firestore.googleapis.com/v1/${DB}`;
const MAX_PUSHES = 2000; // a safety stop for one run

function plain(value) {
  if (!value || typeof value !== 'object') return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('timestampValue' in value) return Date.parse(value.timestampValue);
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(plain);
  if ('mapValue' in value) return Object.fromEntries(Object.entries(value.mapValue.fields ?? {}).map(([key, item]) => [key, plain(item)]));
  return undefined;
}

const fieldsOf = (doc) => Object.fromEntries(Object.entries(doc?.fields ?? {}).map(([key, value]) => [key, plain(value)]));
const idOf = (doc) => String(doc.name).split('/').pop();

// Permission to read everything (service account → short-lived token): api/_admin.mjs.

const api = (token, path, init = {}) => fetch(`${FIRESTORE}${path}`, { ...init, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' } });

/** Every document of a collection, only the named fields, a page at a time. */
async function listAll(token, collection, fields) {
  const out = [];
  let pageToken = '';
  do {
    const mask = fields.map((field) => `mask.fieldPaths=${encodeURIComponent(field)}`).join('&');
    const response = await api(token, `/${collection}?pageSize=300&${mask}${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`);
    if (!response.ok) throw new Error(`Could not read ${collection} (${response.status}).`);
    const page = await response.json();
    out.push(...(page.documents ?? []));
    pageToken = page.nextPageToken ?? '';
  } while (pageToken && out.length < 20000);
  return out;
}

/** Some documents by id (up to 100 per request), as Map<id, fields>. */
async function getMany(token, collection, ids, fields) {
  const out = new Map();
  for (let i = 0; i < ids.length; i += 100) {
    const response = await api(token, ':batchGet', {
      method: 'POST',
      body: JSON.stringify({ documents: ids.slice(i, i + 100).map((id) => `${DB}/${collection}/${id}`), mask: { fieldPaths: fields } }),
    });
    if (!response.ok) throw new Error(`Could not read ${collection} (${response.status}).`);
    for (const row of await response.json()) if (row.found) out.set(idOf(row.found), fieldsOf(row.found));
  }
  return out;
}

/** Learners' profiles (only the named fields) with their devices from both places (private pushDevices first). */
async function usersWithDevices(token, ids, fields) {
  const [users, devices] = await Promise.all([getMany(token, 'users', ids, fields), getMany(token, 'pushDevices', ids, ['webPush'])]);
  for (const [id, user] of users) user.webPush = mergeDevices(devices.get(id)?.webPush, user.webPush);
  return users;
}

async function leagueMembers(token, week, tier) {
  const response = await api(token, ':runQuery', {
    method: 'POST',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'users' }],
        where: { compositeFilter: { op: 'AND', filters: [
          { fieldFilter: { field: { fieldPath: 'league.week' }, op: 'EQUAL', value: { stringValue: week } } },
          { fieldFilter: { field: { fieldPath: 'league.tier' }, op: 'EQUAL', value: { integerValue: String(tier) } } },
        ] } },
        select: { fields: ['league', 'webPush', 'preferences.notification_preferences'].map((fieldPath) => ({ fieldPath })) },
        limit: 200, // the same size the app shows
      },
    }),
  });
  if (!response.ok) throw new Error(`Could not read league tier ${tier} (${response.status}).`);
  const people = (await response.json()).filter((row) => row.document).map((row) => ({ id: idOf(row.document), ...fieldsOf(row.document) }));
  const devices = await getMany(token, 'pushDevices', people.map((person) => person.id), ['webPush']);
  return people.map((person) => ({ ...person, webPush: mergeDevices(devices.get(person.id)?.webPush, person.webPush) }));
}

// ── Sending ───────────────────────────────────────────────────────────
/** Devices to alert for this learner, or [] when they switched this kind off. */
function devicesFor(user, ...preferences) {
  if (preferences.some((preference) => user?.preferences?.notification_preferences?.[preference] === false)) return [];
  return (Array.isArray(user?.webPush) ? user.webPush : [])
    .filter((device) => device && pushAddress(device.endpoint) && device.keys?.p256dh && device.keys?.auth)
    .slice(0, 5);
}

async function send(devices, payload) {
  const results = await Promise.allSettled(
    devices.map((device) => webpush.sendNotification({ endpoint: device.endpoint, keys: { p256dh: device.keys.p256dh, auth: device.keys.auth } }, JSON.stringify(payload), { TTL: 4 * 3600, urgency: 'normal' }))
  );
  return results.filter((result) => result.status === 'fulfilled').length;
}

async function markPush(token, uid, field, key) {
  try {
    await api(token, `/users/${uid}?updateMask.fieldPaths=${field}`, { method: 'PATCH', body: JSON.stringify({ fields: { [field]: { stringValue: key } } }) });
  } catch {
    // worst case the learner is reminded again on the next run
  }
}

/** Sends in small groups so one slow push service cannot stall the run. */
async function sendAll(jobs, dry) {
  let learners = 0;
  let pushes = 0;
  for (let i = 0; i < jobs.length && pushes < MAX_PUSHES; i += 25) {
    const group = jobs.slice(i, i + 25);
    learners += group.length;
    if (dry) continue;
    const counts = await Promise.all(group.map((job) => send(job.devices, job.payload)));
    pushes += counts.reduce((total, count) => total + count, 0);
    // Remember that today's reminder went out, so a later run the same day does not send it again.
    await Promise.all(group.map((job, index) => (job.mark && counts[index] > 0 ? markPush(job.mark.token, job.mark.uid, job.mark.field ?? 'streakPushDay', job.mark.key) : null)));
  }
  return { learners, pushes };
}

// ── The two jobs ──────────────────────────────────────────────────────
async function streakJob(token, now) {
  const progress = await listAll(token, 'progress', ['streak', 'lastActivityDate']);
  // Only learners whose last lesson was within the last few days can have a streak at risk
  // ('YYYY-MM-DD' dates compare correctly as text; 3 days leaves room for every time zone).
  const since = localDay(now - 3 * 86_400_000, 0).key;
  const candidates = progress
    .map((doc) => ({ id: idOf(doc), ...fieldsOf(doc) }))
    .filter((item) => item.streak > 0 && typeof item.lastActivityDate === 'string' && item.lastActivityDate >= since);
  const users = await usersWithDevices(token, candidates.map((item) => item.id), ['webPush', 'preferences.notification_preferences', 'streakPushDay', 'appSeenDay']);
  const jobs = [];
  for (const item of candidates) {
    const user = users.get(item.id);
    const devices = devicesFor(user, 'streakReminders');
    if (!devices.length) continue;
    const tz = typeof devices[0].tz === 'number' ? devices[0].tz : 0;
    const { key, hour } = localDay(now, tz);
    const wanted = typeof devices[0].hour === 'number' ? devices[0].hour : undefined; // the learner's chosen hour, if any
    if (!inReminderHours(hour, wanted) || !streakAtRisk(item.streak, item.lastActivityDate, now, tz) || user?.streakPushDay === key || user?.appSeenDay === key) continue;
    jobs.push({
      devices,
      mark: { token, uid: item.id, key },
      payload: {
        title: `Your ${item.streak}-day streak is at risk`,
        body: 'Complete a lesson today to keep it going.',
        tag: `streak:${key}`,
        href: '/learn?from=push',
        // Shown like a small widget: the flame banner and two one-tap ways in (public/sw.js).
        image: `${SITE}/images/push/streak.png`,
        actions: [
          { action: 'study', title: 'Continue lesson', href: '/learn?from=push' },
          { action: 'daily', title: 'Daily 10', href: '/learn?open=daily&from=push' },
        ],
      },
    });
  }
  return { candidates: candidates.length, jobs };
}

/** "N topics are ready to review": from the review schedule the app keeps in progress/{uid}.reviewSchedule. */
async function reviewJob(token, now) {
  const progress = await listAll(token, 'progress', ['streak', 'lastActivityDate']);
  // Only learners active in the last two weeks (an inactive learner's schedule is just old news).
  const since = localDay(now - 14 * 86_400_000, 0).key;
  const active = progress
    .map((doc) => ({ id: idOf(doc), ...fieldsOf(doc) }))
    .filter((item) => typeof item.lastActivityDate === 'string' && item.lastActivityDate >= since);
  const ids = active.map((item) => item.id);
  const [schedules, users] = await Promise.all([
    getMany(token, 'progress', ids, ['reviewSchedule']),
    usersWithDevices(token, ids, ['webPush', 'preferences.notification_preferences', 'reviewPushDay', 'appSeenDay']),
  ]);
  const jobs = [];
  for (const item of active) {
    const user = users.get(item.id);
    const devices = devicesFor(user, 'learningReminders');
    if (!devices.length) continue;
    const tz = typeof devices[0].tz === 'number' ? devices[0].tz : 0;
    const { key, hour } = localDay(now, tz);
    if (!inReminderHours(hour)) continue;
    // Not when they already studied today, not when the streak reminder is the one they need,
    // and at most one review reminder every other day.
    if (item.lastActivityDate === key || streakAtRisk(item.streak, item.lastActivityDate, now, tz)) continue;
    if (user?.reviewPushDay === key || user?.reviewPushDay === localDay(now - 86_400_000, tz).key) continue;
    if (user?.appSeenDay === key) continue; // opened the app today: they have seen it there
    const due = reviewDueCount(schedules.get(item.id)?.reviewSchedule, now);
    if (due < REVIEW_MIN_DUE) continue;
    jobs.push({
      devices,
      mark: { token, uid: item.id, field: 'reviewPushDay', key },
      payload: {
        title: `${due} topics are ready to review`,
        body: 'A few minutes of review now helps you remember them.',
        tag: `review:${key}`,
        href: '/learn/review?focus=due&from=push',
        image: `${SITE}/images/push/review.png`,
        actions: [{ action: 'review', title: 'Review now', href: '/learn/review?focus=due&from=push' }],
      },
    });
  }
  return { active: active.length, jobs };
}

/** Questions a learner answered in quizzes since `sinceMs` (sum of their attempts' sizes), or null if it could not be read. */
async function questionsSince(token, uid, sinceMs) {
  try {
    const response = await api(token, `/progress/${encodeURIComponent(uid)}:runQuery`, {
      method: 'POST',
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'attempts' }],
          where: { fieldFilter: { field: { fieldPath: 'completedAt' }, op: 'GREATER_THAN_OR_EQUAL', value: { integerValue: String(Math.round(sinceMs)) } } },
          select: { fields: [{ fieldPath: 'total' }] },
          limit: 500,
        },
      }),
    });
    if (!response.ok) return null;
    return (await response.json()).filter((row) => row.document).reduce((sum, row) => sum + (Number(fieldsOf(row.document).total) || 0), 0);
  } catch {
    return null;
  }
}

/**
 * Sunday's "your week" summary, sent once a week in the learner's own Sunday evening.
 * XP: lifetime XP minus this week's league start point, so it is only known for learners whose
 * league entry is for this week (the summary then leaves the XP out rather than guess).
 */
async function weeklyJob(token, now) {
  const progress = await listAll(token, 'progress', ['xp', 'streak', 'lastActivityDate']);
  // Only learners who studied in the last 8 days can have something to report ('YYYY-MM-DD' compares as text).
  const since = localDay(now - 8 * 86_400_000, 0).key;
  const active = progress
    .map((doc) => ({ id: idOf(doc), ...fieldsOf(doc) }))
    .filter((item) => typeof item.lastActivityDate === 'string' && item.lastActivityDate >= since);
  const users = await usersWithDevices(token, active.map((item) => item.id), ['webPush', 'preferences.notification_preferences', 'weeklyPushWeek', 'league']);
  const ready = [];
  for (const item of active) {
    const user = users.get(item.id);
    const devices = devicesFor(user, 'weeklySummary');
    if (!devices.length) continue;
    const tz = typeof devices[0].tz === 'number' ? devices[0].tz : 0;
    const { key: today, hour } = localDay(now, tz);
    const week = localWeekStart(now, tz);
    const wanted = typeof devices[0].hour === 'number' ? devices[0].hour : undefined;
    if (!isSundayLocal(now, tz) || !inReminderHours(hour, wanted) || user?.weeklyPushWeek === week.key) continue;
    if (item.lastActivityDate < week.key) continue; // did not study this week
    ready.push({ item, user, devices, tz, today, week });
  }
  const jobs = [];
  for (let i = 0; i < ready.length; i += 25) {
    const group = ready.slice(i, i + 25);
    const questions = await Promise.all(group.map(({ item, week }) => questionsSince(token, item.id, week.startMs)));
    group.forEach(({ item, user, devices, tz, today, week }, index) => {
      const entry = user?.league;
      const trusted = entry && entry.week === week.key && (Number(entry.startXp) > 0 || typeof entry.weeklyXp === 'number');
      const xp = trusted ? Math.max(0, (Number(item.xp) || 0) - (Number(entry.startXp) || 0)) : null;
      const alive = item.lastActivityDate === today || item.lastActivityDate === localDay(now - 86_400_000, tz).key;
      const message = weeklySummary({ xp, questions: questions[index], streak: alive ? item.streak : 0 });
      if (!message) return;
      jobs.push({ devices, mark: { token, uid: item.id, field: 'weeklyPushWeek', key: week.key }, payload: { ...message, tag: `weekly:${week.key}`, href: '/progress' } });
    });
  }
  return { active: active.length, jobs };
}

async function leagueJob(token, now) {
  const week = leagueWeek(now);
  const jobs = [];
  let members = 0;
  for (let tier = 0; tier < 10; tier++) {
    const people = await leagueMembers(token, week, tier);
    if (people.length < 2) continue;
    members += people.length;
    const scores = await getMany(token, 'scores', people.map((person) => person.id), ['xp']);
    // Weekly XP the way the league screen counts it for everyone else: lifetime XP − the week's start point.
    const rows = people.map((person) => {
      const entry = person.league ?? {};
      const trusted = Number(entry.startXp) > 0 || typeof entry.weeklyXp === 'number';
      return { uid: person.id, weeklyXp: trusted ? Math.max(0, (Number(scores.get(person.id)?.xp) || 0) - (Number(entry.startXp) || 0)) : 0 };
    });
    for (const person of people) {
      const devices = devicesFor(person, 'league');
      if (!devices.length) continue;
      const message = leagueNudge(rows, person.id, tier);
      if (message) jobs.push({ devices, payload: { ...message, tag: `league:${week}`, href: '/social' } });
    }
  }
  return { week, members, jobs };
}

// ── The day's slots ───────────────────────────────────────────────────
const STATE_PATH = '/systemStatus/pushSlots';
const HOUR_MS = 3_600_000;

async function readSlotState(token) {
  try {
    const response = await api(token, STATE_PATH);
    return response.ok ? fieldsOf(await response.json()) : {};
  } catch {
    return {};
  }
}

const intArray = (values) => ({ arrayValue: { values: values.map((value) => ({ integerValue: String(Math.round(value)) })) } });

async function writeSlotState(token, patch) {
  const fields = {};
  for (const [key, value] of Object.entries(patch)) {
    fields[key] = Array.isArray(value) ? intArray(value) : typeof value === 'string' ? { stringValue: value } : { integerValue: String(Math.round(value)) };
  }
  try {
    const mask = Object.keys(fields).map((field) => `updateMask.fieldPaths=${encodeURIComponent(field)}`).join('&');
    await api(token, `${STATE_PATH}?${mask}`, { method: 'PATCH', body: JSON.stringify({ fields }) });
  } catch {
    // The next run simply reads an older state.
  }
}

/** Learners active in the last two weeks, with what the slots need (a query, so only these are read). */
async function activeLearners(token, now) {
  const since = localDay(now - (SLOT_AWAY_DAYS + 1) * 86_400_000, 0).key;
  const response = await api(token, ':runQuery', {
    method: 'POST',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'progress' }],
        where: { fieldFilter: { field: { fieldPath: 'lastActivityDate' }, op: 'GREATER_THAN_OR_EQUAL', value: { stringValue: since } } },
        select: { fields: ['streak', 'lastActivityDate', 'synced.quests', 'synced.stampStreak'].map((fieldPath) => ({ fieldPath })) },
        limit: 10000,
      },
    }),
  });
  if (!response.ok) throw new Error(`Could not read active learners (${response.status}).`);
  return (await response.json()).filter((row) => row.document).map((row) => ({ id: idOf(row.document), ...fieldsOf(row.document) }));
}

async function slotsJob(token, now, { via, force, dry, noSend }) {
  const state = await readSlotState(token);
  if (!noSend && via === 'vercel' && now - (Number(state.lastExternalRunAt) || 0) < 3 * HOUR_MS) return { skipped: 'the hourly run is working', jobs: [] };
  const hourKey = new Date(now).toISOString().slice(0, 13);
  if (!noSend && !force && !dry && state.lastHour === hourKey) return { skipped: 'this hour already ran', jobs: [] };
  const zones = Array.isArray(state.zones) && state.zones.length ? state.zones.map(Number) : [0];
  const hours = slotHoursToCheck(Array.isArray(state.extraHours) ? state.extraHours.map(Number) : []);
  const someoneAtASlot = zones.some((tz) => hours.has(localDay(now, tz).hour));
  const stamp = dry || noSend ? {} : { lastHour: hourKey, lastRunAt: now, ...(via === 'vercel' ? {} : { lastExternalRunAt: now }) };
  if (!someoneAtASlot && !noSend) {
    if (Object.keys(stamp).length) await writeSlotState(token, stamp);
    return { skipped: 'no learner is at a slot hour', jobs: [] };
  }

  const candidates = await activeLearners(token, now);
  const users = await usersWithDevices(token, candidates.map((item) => item.id), ['webPush', 'preferences.notification_preferences']);
  const seenZones = new Set();
  const seenHours = new Set();
  const pending = [];
  for (const item of candidates) {
    const user = users.get(item.id);
    const devices = devicesFor(user);
    if (!devices.length) continue;
    const tz = typeof devices[0].tz === 'number' ? devices[0].tz : 0;
    seenZones.add(tz);
    if (Number.isInteger(devices[0].hour)) seenHours.add(devices[0].hour);
    if (noSend) continue;
    const { key, hour } = localDay(now, tz);
    const slot = slotAtHour(hour, typeof devices[0].hour === 'number' ? devices[0].hour : undefined);
    if (!slot) continue;
    // The learner's own limits (Settings → Notifications): quiet hours and reminders a day.
    const limits = user?.preferences?.notification_preferences ?? {};
    if (inQuietHours(hour, limits.quietFrom, limits.quietTo) || !slotAllowedByLimit(slot, limits.maxPerDay)) continue;
    pending.push({ item, user, tz, today: key, slot });
  }
  // Review counts are read only for those in the midday slot.
  const midday = pending.filter((entry) => entry.slot === 'midday');
  const schedules = midday.length ? await getMany(token, 'progress', midday.map((entry) => entry.item.id), ['reviewSchedule']) : new Map();
  const jobs = [];
  for (const { item, user, tz, today, slot } of pending) {
    const message = slotMessage(slot, {
      today, tz, now,
      lastActivityDate: item.lastActivityDate,
      streak: Number(item.streak) || 0,
      synced: item.synced,
      due: slot === 'midday' ? reviewDueCount(schedules.get(item.id)?.reviewSchedule, now) : 0,
    });
    if (!message) continue;
    const devices = devicesFor(user, message.kind, message.pref);
    if (!devices.length) continue;
    const { kind, pref, image, ...rest } = message;
    jobs.push({ devices, payload: { ...rest, ...(image ? { image: `${SITE}/images/push/${image}.png` } : {}) } });
  }
  if (!dry) await writeSlotState(token, { ...stamp, zones: [...seenZones], extraHours: [...seenHours] });
  return { checked: candidates.length, zones: [...seenZones], jobs };
}

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return res.status(503).json({ error: 'Set CRON_SECRET in Vercel first.' });
  if (req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: 'Not allowed.' });
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return res.status(503).json({ error: 'Push notifications are not set up.' });
  // The hourly run also watches the database allowances (a warning email at 70%).
  if (req.query?.job === 'slots' && req.query?.via !== 'vercel') await warnIfNeeded().catch((error) => console.warn('Allowance check failed:', error));
  const account = serviceAccount();
  if (!account) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
    return res.status(503).json({ error: raw ? `FIREBASE_SERVICE_ACCOUNT is set (${raw.length} characters) but could not be read as a service account.` : 'Set FIREBASE_SERVICE_ACCOUNT in Vercel first (the running deployment does not have it).' });
  }

  const now = Date.now();
  const dry = req.query?.dry === '1';
  const only = typeof req.query?.job === 'string' ? req.query.job : '';
  const runStreak = only === 'streak'; // the once-a-day versions; the slots replace them
  const runReview = only === 'review';
  const runSlots = only === 'slots';
  const via = req.query?.via === 'vercel' ? 'vercel' : 'github';
  const runLeague = only ? only === 'league' : new Date(now).getUTCDay() === 0; // Sundays
  const runWeekly = only ? only === 'weekly' : new Date(now).getUTCDay() === 0; // Sundays (each learner's own Sunday evening is checked inside)
  webpush.setVapidDetails('https://grateapex.vercel.app', publicKey, privateKey);

  const report = { dry };
  try {
    const token = await adminToken(account);
    if (runSlots) {
      const { jobs, ...info } = await slotsJob(token, now, { via, force: req.query?.force === '1', dry, noSend: false });
      report.slots = { ...info, ...(await sendAll(jobs, dry)) };
    } else if (!only) {
      // The daily Vercel run: keep the list of learners' time zones fresh for the hourly run.
      const { jobs, ...info } = await slotsJob(token, now, { via: 'vercel', force: true, dry, noSend: true });
      report.zones = info;
    }
    if (runStreak) {
      const { candidates, jobs } = await streakJob(token, now);
      report.streak = { checked: candidates, ...(await sendAll(jobs, dry)) };
    }
    if (runReview) {
      const { active, jobs } = await reviewJob(token, now);
      report.review = { checked: active, ...(await sendAll(jobs, dry)) };
    }
    if (runLeague) {
      const { week, members, jobs } = await leagueJob(token, now);
      report.league = { week, members, ...(await sendAll(jobs, dry)) };
    }
    if (runWeekly) {
      const { active, jobs } = await weeklyJob(token, now);
      report.weekly = { checked: active, ...(await sendAll(jobs, dry)) };
    }
  } catch (problem) {
    return res.status(500).json({ error: problem instanceof Error ? problem.message : 'The reminders failed.', ...report });
  }
  return res.status(200).json(report);
}
