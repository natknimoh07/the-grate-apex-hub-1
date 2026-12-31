// GET /api/leagues   (run by Vercel Cron on Mondays at 00:00 UTC, midnight in Ghana; see vercel.json)
//   Authorization: Bearer <CRON_SECRET>      (Vercel adds this itself when CRON_SECRET is set)
//   Signed-in learners may also request the most recently ended week if the cron missed it.
//   ?dry=1               count who WOULD move, change nothing
//   ?week=YYYY-MM-DD     settle that week (its Monday) instead of the one that just ended
//
// Weekly leagues end at midnight (owner, 2026-10-25: "the promotion should happen at
// midnight, add it to the server job"). Before, each learner's own app settled their
// week the first time it ran afterwards, so nobody moved until they opened the app.
// Now the server settles everyone when the week ends, the same way the app does
// (src/data/leagues.ts): the top 20% of each tier move up (if they earned XP that
// week), the bottom 20% move down, places by the weekly XP each learner's app saved.
// The app then finds the new week already joined and shows the "promoted" card.
// Learners whose app moved them first are counted but not changed, and an entry
// that changed after it was read is left to that learner's app (never overwritten).
// Needs FIREBASE_SERVICE_ACCOUNT (like api/reminders.mjs).
import { adminToken, serviceAccount } from './_admin.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { DB, encode, firestore, leagueTableWrites, lifetimeXp, putLeagueEntry, savedWeeklyXp, usersWhere, weeklyContributionTotal } from './_league-store.mjs';
import { leagueFinalPlaces, leagueWeek, nextLeagueTier, settledLeagueFix } from './_push-logic.mjs';
import { activateAppDataFallback, appDataRoute } from './_app-data.mjs';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const PROJECT = 'grate-apex';
const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
const liveAccount = serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT');
const liveAdmin = liveAccount ? restAdmin(liveAccount) : null;

/** Vercel's cron uses CRON_SECRET; a signed-in app may also request a missed settlement. */
async function isAuthorized(req) {
  const authorization = String(req.headers.authorization ?? '');
  const secret = process.env.CRON_SECRET;
  if (secret && authorization === `Bearer ${secret}`) return { role: 'cron', uid: 'league-cron' };
  const token = authorization.replace(/^Bearer\s+/i, '');
  try {
    const { payload } = await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${PROJECT}`, audience: PROJECT });
    return { role: 'learner', uid: String(payload.user_id ?? payload.sub ?? '') };
  } catch {
    return null;
  }
}

/**
 * How often a learner's app may start a settlement (2026-12-12). A learner-asked settlement reads
 * every league entry of the week (twice), each waiting learner's XP and the main project's leftovers:
 * a few hundred reads each time. Apps asked whenever their copy still showed last week, so the same
 * week (2026-11-30) was settled again and again five days later, and grate-apex-3's free daily reads
 * were gone by morning ("League settling failed ... runQuery failed (429)", ~7,500 times from ~450
 * learners; league saves failing after it). Now one learner-asked settlement per week per hour is
 * run for everyone; the others get `skipped: 'recently-settled'`. The cron runs are never held back.
 * The marker is one small document in the project the settlement runs on (one read per ask).
 */
export const LEARNER_SETTLE_EVERY_MS = 60 * 60_000;
const learnerSettledAt = new Map(); // week → when this server instance last saw it settled or claimed

/** True when this learner's ask may run the settlement now (and claims it); false to skip it. */
export async function claimLearnerSettlement(store, week, now = Date.now(), memory = learnerSettledAt) {
  const local = memory.get(week);
  if (typeof local === 'number' && now - local < LEARNER_SETTLE_EVERY_MS) return false;
  if (store) {
    const ref = store.db.doc('systemStatus/leagueSettlement');
    const saved = (await ref.get()).data?.();
    const at = Number(saved?.at);
    if (saved?.week === week && Number.isFinite(at) && now - at < LEARNER_SETTLE_EVERY_MS) {
      memory.set(week, at);
      return false;
    }
    await ref.set({ week, at: now, ...(saved?.week === week && saved.doneAt ? { doneAt: saved.doneAt } : {}) });
  }
  memory.set(week, now);
  if (memory.size > 20) memory.delete(memory.keys().next().value);
  return true;
}

/**
 * The daily 09:00 run reads every learner's league in both projects twice over and writes them again (about 2,000
 * reads and 500 writes), to catch a week the midnight run could not settle and copies left on an old tier. Once
 * such a run has gone through for the week, the rest of the week's runs have nothing to find (2026-12-31): they
 * read one small document and stop. Monday and Tuesday always run, for apps that sent their last figure late.
 */
const SETTLED_PATH = 'systemStatus/leagueSettlement';
export async function dailyRunNeeded(store, week, now = Date.now()) {
  if (!store || [1, 2].includes(new Date(now).getUTCDay())) return true;
  const saved = (await store.db.doc(SETTLED_PATH).get()).data?.();
  return !(saved?.week === week && Number(saved.doneAt) > 0);
}
export async function noteDailyRun(store, week, now = Date.now()) {
  await store?.db.doc(SETTLED_PATH).set({ week, at: now, doneAt: now });
}

/**
 * Copies a settled week into other projects (owner, 2026-12-06: learners saw the league they had
 * already left). The server settles the project the app reads from (main, or the active backup),
 * but an app running on another project reads ITS copy of the league, which stayed on last week's
 * tier. Every new entry and every correction is written to each given project (the settlement is
 * the truth, so it always replaces), together with the new week's shared tables. Best effort: a
 * project that cannot be written is reported, never fatal. A target is a backup project's admin,
 * or `{ main: admin }` for the main project, whose copy is the learner's profile (users/{uid}.league).
 */
export async function mirrorLeagueResults(targets, entries, newTables, newWeek) {
  const report = { projects: 0, entries: 0, failed: 0 };
  for (const target of targets.filter(Boolean)) {
    const admin = target.main ?? target;
    const isMain = Boolean(target.main);
    report.projects += 1;
    for (let i = 0; i < entries.length; i += 25) {
      await Promise.all(entries.slice(i, i + 25).map(async ({ uid, username, league }) => {
        try {
          if (isMain) await admin.db.doc(`users/${uid}`).update({ league });
          else await putLeagueEntry(admin, uid, username ?? null, league, { force: true });
          report.entries += 1;
        } catch {
          report.failed += 1;
        }
      }));
    }
    for (const [tier, rows] of newTables) {
      if (!rows.length) continue;
      try {
        const ref = admin.db.doc(`leagueTables/${newWeek}_${tier}`);
        const existing = (await ref.get()).data?.() ?? {};
        const tableRows = { ...(existing.rows ?? {}) };
        for (const row of rows) tableRows[row.uid] = { username: row.username ?? null, weeklyXp: Math.max(0, Math.round(row.weeklyXp) || 0), at: Date.now() };
        await ref.set({ week: newWeek, tier: Number(tier), rows: tableRows });
      } catch {
        report.failed += 1;
      }
    }
  }
  return report;
}

/** Settle a week from the app-data backup's leagueEntries and xpLedgers. */
async function settleBackupLeagueWeek(admin, week, newWeek, dry, mirrorTo = [], ledgerAdmins = []) {
  const [waitingSnap, movedSnap] = await Promise.all([
    admin.db.collection('leagueEntries').where('league.week', '==', week).get(),
    admin.db.collection('leagueEntries').where('league.prev.week', '==', week).get(),
  ]);
  const waiting = waitingSnap.docs.map((item) => ({ id: item.id, ...item.data() }));
  const movedOn = movedSnap.docs.map((item) => ({ id: item.id, ...item.data() }));
  const xp = new Map();
  await Promise.all(waiting.map(async (person) => {
    const ledger = await admin.db.doc(`xpLedgers/${person.id}`).get();
    let lifetime = Math.max(0, Number(ledger.data?.()?.xp) || 0);
    // Learning lives in grate-apex-live now (2026-12-13), so a learner who has moved keeps their
    // up-to-date XP there. The higher figure counts; a project that can't be read is skipped.
    for (const other of ledgerAdmins) {
      const moved = await other.db.doc(`xpLedgers/${person.id}`).get().catch(() => null);
      lifetime = Math.max(lifetime, Number(moved?.data?.()?.xp) || 0);
    }
    xp.set(person.id, lifetime);
  }));
  const tiers = new Map();
  const add = (tier, row) => { if (!tiers.has(tier)) tiers.set(tier, []); tiers.get(tier).push(row); };
  for (const person of waiting) {
    const entry = person.league ?? {};
    const saved = savedWeeklyXp(entry, week, true);
    const closed = saved !== null && entry.nextWeek === newWeek && typeof entry.nextXp === 'number';
    const trusted = Number(entry.startXp) > 0 || saved !== null;
    const fromLedger = !closed && trusted ? Math.max(0, (xp.get(person.id) ?? 0) - (Number(entry.startXp) || 0)) : 0;
    add(Math.round(Number(entry.tier) || 0), { uid: person.id, weeklyXp: Math.max(weeklyContributionTotal(entry, week, true), fromLedger), person, moved: false });
  }
  for (const person of movedOn) {
    if (waiting.some((other) => other.id === person.id)) continue;
    const prev = person.league?.prev ?? {};
    add(Math.round(Number(prev.tier) || 0), { uid: person.id, weeklyXp: weeklyContributionTotal(prev, week, true), person, moved: true });
  }

  const counts = { promoted: 0, stays: 0, relegated: 0, corrected: 0 };
  const newTables = new Map();
  const updates = [];
  for (const [tier, rows] of tiers) {
    const places = leagueFinalPlaces(rows);
    for (const row of rows) {
      const place = places.get(row.uid);
      counts[place.outcome] += 1;
      if (row.moved) {
        const fix = settledLeagueFix(row.person.league, week, place);
        if (!fix) continue;
        counts.corrected += 1;
        updates.push({ uid: row.uid, username: row.person.username ?? null, league: { ...row.person.league, ...fix } });
        continue;
      }
      const lifetime = xp.get(row.uid) ?? 0;
      const entry = row.person.league ?? {};
      const since = entry.nextWeek === newWeek && typeof entry.nextXp === 'number'
        ? Math.max(0, Math.min(lifetime, Math.round(entry.nextXp)))
        : null;
      const league = {
        week: newWeek,
        tier: nextLeagueTier(tier, place.outcome),
        startXp: lifetime - (since ?? 0),
        ...(since !== null ? { weeklyXp: since, xpWeek: newWeek } : {}),
        prev: { week, tier, weeklyXp: place.weeklyXp, position: place.position, size: place.size, outcome: place.outcome, rechecked: true },
      };
      updates.push({ uid: row.uid, username: row.person.username ?? null, league });
      if (!newTables.has(league.tier)) newTables.set(league.tier, []);
      newTables.get(league.tier).push({ uid: row.uid, username: row.person.username ?? null, weeklyXp: since ?? 0 });
    }
  }

  if (!dry) {
    await Promise.all(updates.map(({ uid, username, league }) =>
      admin.db.doc(`leagueEntries/${uid}`).set({ username, league, updatedAt: Date.now() })
    ));
    await Promise.all([...newTables].map(async ([tier, rows]) => {
      const ref = admin.db.doc(`leagueTables/${newWeek}_${tier}`);
      const existing = (await ref.get()).data?.() ?? {};
      const tableRows = { ...(existing.rows ?? {}) };
      for (const row of rows) tableRows[row.uid] = { username: row.username, weeklyXp: row.weeklyXp, at: Date.now() };
      await ref.set({ week: newWeek, tier: Number(tier), rows: tableRows });
    }));
  }
  const mirrored = dry || !mirrorTo.length ? null : await mirrorLeagueResults(mirrorTo, updates, newTables, newWeek).catch(() => null);
  return { week, newWeek, learners: waiting.length, alreadyMoved: movedOn.length, ...counts, written: dry ? 0 : updates.length + newTables.size, skipped: 0, dry, ...(mirrored ? { mirrored } : {}) };
}

/** Settles one finished week. Returns what changed (or would, when dry). */
export async function settleLeagueWeek(call, week, newWeek, dry, mirrorTo = [], options = {}) {
  const [waiting, movedOn] = await Promise.all([usersWhere(call, 'league.week', week), usersWhere(call, 'league.prev.week', week)]);
  const xp = await lifetimeXp(call, waiting.map((person) => person.id));
  const tiers = new Map(); // tier → rows
  const add = (tier, row) => { if (!tiers.has(tier)) tiers.set(tier, []); tiers.get(tier).push(row); };
  for (const person of waiting) {
    const entry = person.league;
    const saved = savedWeeklyXp(entry, week, true);
    // Saved after the week ended (with the new week's XP beside it): exact, counted Monday to
    // Monday from the learner's own XP history. Otherwise the higher of the figure the app saved
    // during the week (it may not have saved lately) and leaderboard XP minus the start point.
    const closed = saved !== null && entry.nextWeek === newWeek && typeof entry.nextXp === 'number';
    const trusted = Number(entry.startXp) > 0 || saved !== null;
    const fromScores = !closed && trusted ? Math.max(0, (xp.get(person.id) ?? 0) - (Number(entry.startXp) || 0)) : 0;
    add(Math.round(Number(entry.tier) || 0), { uid: person.id, weeklyXp: Math.max(weeklyContributionTotal(entry, week, true), fromScores), person, moved: false });
  }
  for (const person of movedOn) {
    const prev = person.league.prev ?? {};
    // Moved on already: their final figure (counted from their own XP history by their app).
    if (!waiting.some((other) => other.id === person.id)) add(Math.round(Number(prev.tier) || 0), { uid: person.id, weeklyXp: weeklyContributionTotal(prev, week, true), person, moved: true });
  }

  const writes = [];
  const entryMirrors = []; // the league each entry write gives, in step with the first writes
  const counts = { promoted: 0, stays: 0, relegated: 0, corrected: 0 };
  // The new week's shared live tables (leagueTables/{newWeek}_{tier}): everyone's row from the start.
  const newTables = new Map(); // new tier → [{ uid, username, weeklyXp }]
  for (const [tier, rows] of tiers) {
    const places = leagueFinalPlaces(rows);
    for (const row of rows) {
      const place = places.get(row.uid);
      // Learners a backup project already settled keep that result (they still count for the places).
      if (options.skipIds?.has(row.uid)) continue;
      counts[place.outcome] += 1;
      if (row.moved) {
        // Already moved on: put them in the league their final place earned, if they aren't.
        const fix = settledLeagueFix(row.person.league, week, place);
        if (!fix) continue;
        counts.corrected += 1;
        writes.push({
          update: { name: `${DB}/users/${row.uid}`, fields: { league: encode({ tier: fix.tier, prev: fix.prev }) } },
          updateMask: { fieldPaths: ['league.tier', 'league.prev'] },
          currentDocument: { updateTime: row.person.updateTime },
        });
        entryMirrors.push({ uid: row.uid, username: row.person.username ?? null, league: { ...row.person.league, tier: fix.tier, prev: fix.prev } });
        continue;
      }
      // The new week counts from Monday 00:00, not from this run (which can be hours later):
      // XP the learner's app says they earned since then is kept as this week's.
      const lifetime = xp.get(row.uid) ?? 0;
      const entry = row.person.league;
      const since = entry.nextWeek === newWeek && typeof entry.nextXp === 'number' ? Math.max(0, Math.min(lifetime, Math.round(entry.nextXp))) : null;
      const league = {
        week: newWeek,
        tier: nextLeagueTier(tier, place.outcome),
        startXp: lifetime - (since ?? 0),
        ...(since !== null ? { weeklyXp: since, xpWeek: newWeek } : {}),
        prev: { week, tier, weeklyXp: place.weeklyXp, position: place.position, size: place.size, outcome: place.outcome, rechecked: true },
      };
      writes.push({
        update: { name: `${DB}/users/${row.uid}`, fields: { league: encode(league) } },
        updateMask: { fieldPaths: ['league'] },
        currentDocument: { updateTime: row.person.updateTime },
      });
      entryMirrors.push({ uid: row.uid, username: row.person.username ?? null, league });
      if (!newTables.has(league.tier)) newTables.set(league.tier, []);
      newTables.get(league.tier).push({ uid: row.uid, username: row.person.username ?? null, weeklyXp: since ?? 0 });
    }
  }
  writes.push(...leagueTableWrites(newWeek, newTables));

  let written = 0;
  let skipped = 0;
  const done = []; // true for every write that was applied, in order
  if (!dry) {
    // batchWrite applies each write on its own: one learner whose app changed their
    // entry meanwhile (precondition fails) does not stop the others.
    for (let i = 0; i < writes.length; i += 400) {
      const result = await call(':batchWrite', { writes: writes.slice(i, i + 400) });
      for (const status of result.status ?? []) { done.push(!status.code); if (!status.code) written += 1; else skipped += 1; }
    }
  }
  // The other projects get the same settlement, only for entries that were really written here.
  const applied = entryMirrors.filter((_, index) => done[index]);
  const appliedIds = new Set(applied.map((item) => item.uid));
  const appliedTables = new Map([...newTables].map(([tier, rows]) => [tier, rows.filter((row) => appliedIds.has(row.uid))]));
  const mirrored = dry || !mirrorTo.length ? null : await mirrorLeagueResults(mirrorTo, applied, appliedTables, newWeek).catch(() => null);
  return { week, newWeek, learners: waiting.length, alreadyMoved: movedOn.length, ...counts, written, skipped, dry, ...(mirrored ? { mirrored } : {}), ...(dry ? { changes: writes.map((write) => ({ uid: write.update.name.split('/').pop(), league: write.update.fields.league })) } : {}) };
}

/**
 * Uses the mirrored league entries when the primary Firestore has exhausted its read quota.
 * The Live project already holds each learner's saved weekly XP and league entry; scores are
 * deliberately not re-read from the exhausted primary project.
 */
export async function settleLeagueWeekFromLive(admin, week, newWeek, dry) {
  const read = async (field) => {
    const snapshot = await admin.db.collection('leagueEntries').where(field, '==', week).get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ref: doc.ref, ...doc.data() }));
  };
  const [waiting, movedOn] = await Promise.all([read('league.week'), read('league.prev.week')]);
  const waitingIds = new Set(waiting.map((person) => person.id));
  const tiers = new Map();
  const add = (tier, row) => {
    if (!tiers.has(tier)) tiers.set(tier, []);
    tiers.get(tier).push(row);
  };
  for (const person of waiting) {
    const entry = person.league ?? {};
    add(Math.round(Number(entry.tier) || 0), {
      uid: person.id,
      weeklyXp: weeklyContributionTotal(entry, week, true),
      person,
      moved: false,
    });
  }
  for (const person of movedOn) {
    if (waitingIds.has(person.id)) continue;
    const entry = person.league ?? {};
    const prev = entry.prev ?? {};
    add(Math.round(Number(prev.tier) || 0), {
      uid: person.id,
      weeklyXp: weeklyContributionTotal(prev, week, true),
      person,
      moved: true,
    });
  }

  const counts = { promoted: 0, stays: 0, relegated: 0, corrected: 0 };
  const newTables = new Map();
  const writes = [];
  const mutations = [];
  for (const [tier, rows] of tiers) {
    const places = leagueFinalPlaces(rows);
    for (const row of places.values()) counts[row.outcome] += 1;
    for (const row of rows) {
      const place = places.get(row.uid);
      if (row.moved) {
        const fix = settledLeagueFix(row.person.league, week, place);
        if (!fix) continue;
        counts.corrected += 1;
        writes.push({ uid: row.uid, league: { tier: fix.tier, prev: fix.prev } });
        mutations.push({ ref: row.person.ref, changes: { 'league.tier': fix.tier, 'league.prev': fix.prev, updatedAt: Date.now() } });
        continue;
      }

      const entry = row.person.league ?? {};
      const since = entry.nextWeek === newWeek && typeof entry.nextXp === 'number'
        ? Math.max(0, Math.round(entry.nextXp))
        : null;
      const league = {
        week: newWeek,
        tier: nextLeagueTier(tier, place.outcome),
        startXp: Math.max(0, Number(entry.startXp) || 0) + place.weeklyXp,
        ...(since !== null ? { weeklyXp: since, xpWeek: newWeek } : {}),
        prev: { week, tier, weeklyXp: place.weeklyXp, position: place.position, size: place.size, outcome: place.outcome, rechecked: true },
      };
      writes.push({ uid: row.uid, league });
      if (!newTables.has(league.tier)) newTables.set(league.tier, []);
      newTables.get(league.tier).push({ uid: row.uid, username: row.person.username ?? null, weeklyXp: since ?? 0 });
      mutations.push({ ref: row.person.ref, changes: { league, updatedAt: Date.now() } });
    }
  }

  let tableWrites = 0;
  if (!dry) {
    for (let i = 0; i < mutations.length; i += 25) {
      await Promise.all(mutations.slice(i, i + 25).map(({ ref, changes }) => ref.update(changes)));
    }
    for (const [tier, rows] of newTables) {
      const ref = admin.db.doc(`leagueTables/${newWeek}_${tier}`);
      if (!(await ref.get()).exists) await ref.set({ week: newWeek, tier, rows: {} });
      const changes = { week: newWeek, tier };
      for (const row of rows) changes[`rows.${row.uid}`] = { username: row.username, weeklyXp: Math.max(0, Math.round(row.weeklyXp) || 0) };
      await ref.update(changes);
      tableWrites += 1;
    }
  }
  return {
    week,
    newWeek,
    learners: waiting.length,
    alreadyMoved: movedOn.length,
    ...counts,
    written: dry ? 0 : writes.length + tableWrites,
    skipped: 0,
    dry,
    source: 'live-fallback',
    ...(dry ? { changes: writes } : {}),
  };
}

/**
 * GET /api/leagues?sync=1 (cron secret only; `dry=1` counts): copies every learner's current
 * league from the main project into the backups' `leagueEntries`, for this week and last week, so
 * an app reading a backup shows the league the learner is really in. Never replaces a newer week
 * or a same-week tier (see putLeagueEntry); safe to run again.
 */
export async function syncLeaguesToBackups(call, backups, dry, now = Date.now()) {
  const weeks = [leagueWeek(now), leagueWeek(now - 7 * 86_400_000)];
  const found = (await Promise.all(weeks.map((week) => usersWhere(call, 'league.week', week)))).flat();
  const newest = new Map();
  for (const person of found) {
    const known = newest.get(person.id);
    if (!known || String(person.league.week) > String(known.league.week)) newest.set(person.id, person);
  }
  const people = [...newest.values()];
  const report = { learners: people.length, projects: 0, written: 0, kept: 0, failed: 0, dry };
  for (const admin of backups.filter(Boolean)) {
    report.projects += 1;
    for (let i = 0; i < people.length; i += 25) {
      await Promise.all(people.slice(i, i + 25).map(async (person) => {
        try {
          if (dry) { report.written += 1; return; }
          const result = await putLeagueEntry(admin, person.id, person.username, person.league);
          if (result.written) report.written += 1; else report.kept += 1;
        } catch {
          report.failed += 1;
        }
      }));
    }
  }
  return report;
}

function isQuotaError(error) {
  return /429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(error?.code ?? '') + ' ' + String(error?.message ?? error));
}

async function liveFailoverActive() {
  if (!liveAdmin) return false;
  return (await liveAdmin.db.doc('systemStatus/database').get()).data?.()?.failover === true;
}

async function activateLiveFailover(reason) {
  if (!liveAdmin) throw new Error('The Live project service account is not configured.');
  await liveAdmin.db.doc('systemStatus/database').set({ failover: true, reason, activatedAt: Date.now(), activatedBy: 'league-cron' });
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only.' });
  const authorization = await isAuthorized(req);
  if (!authorization) return res.status(401).json({ error: 'Not allowed.' });
  const account = serviceAccount();
  if (!account && !process.env.FIRESTORE_EMULATOR_HOST) return res.status(503).json({ error: 'Set FIREBASE_SERVICE_ACCOUNT in Vercel first.' });

  const syncNow = async (dry) => {
    const backupAccount = serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT');
    const tertiaryAdmin = backupAccount ? restAdmin(backupAccount) : null;
    // Only the project the app reads leagues from now gets the daily correction; the other backup
    // is no longer kept as a copy (owner, 2026-12-12).
    // Leagues live in grate-apex-3 (2026-12-13), so that is the one project corrected.
    const syncRoute = tertiaryAdmin ? { learningRoute: 'grate-apex-3' } : await appDataRoute({ liveAdmin, backupAdmin: tertiaryAdmin });
    const targets = syncRoute.learningRoute === 'grate-apex-3' ? [tertiaryAdmin] : syncRoute.learningRoute === 'live' ? [liveAdmin] : [];
    if (!targets.some(Boolean)) return { learners: 0, projects: 0, written: 0, kept: 0, failed: 0, dry, skipped: 'main-route' };
    const report = await syncLeaguesToBackups(firestore(account ? await adminToken(account) : ''), targets, dry);
    console.log('Leagues copied to the backups:', JSON.stringify(report));
    return report;
  };
  // The daily 09:00 run (no extra schedule needed: the plan allows three) first gives the backups
  // every learner's current league, so a copy left on an old tier is put right within a day.
  const daily = authorization.role === 'cron' && req.query?.retry === '1';
  const leagueHome = serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT') ? restAdmin(serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT')) : null;
  const endedWeek = leagueWeek(Date.now() - 7 * 86_400_000);
  if (daily && !(await dailyRunNeeded(leagueHome, endedWeek).catch(() => true))) return res.status(200).json({ week: endedWeek, skipped: 'settled-already' });
  if (daily) await syncNow(false).catch((problem) => console.warn('League sync skipped:', problem));
  if (req.query?.sync === '1') {
    if (authorization.role !== 'cron') return res.status(403).json({ error: 'Only the scheduled job can sync leagues.' });
    try {
      return res.status(200).json(await syncNow(req.query?.dry === '1'));
    } catch (problem) {
      console.error('League sync failed:', problem);
      return res.status(500).json({ error: problem instanceof Error ? problem.message : 'League sync failed.' });
    }
  }

  const now = Date.now();
  const newWeek = leagueWeek(now);
  const asked = typeof req.query?.week === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.query.week) ? req.query.week : null;
  if (authorization.role === 'learner' && asked) return res.status(403).json({ error: 'Learners can only settle the most recently ended week.' });
  const week = asked ?? leagueWeek(now - 7 * 86_400_000);
  if (week >= newWeek) return res.status(400).json({ error: `The week of ${week} has not ended yet.` });
  let activeRoute = null;
  try {
    const liveAccount = serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT');
    const backupAccount = serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT');
    const liveAdmin = liveAccount ? restAdmin(liveAccount) : null;
    const backupAdmin = backupAccount ? restAdmin(backupAccount) : null;
    // Leagues live in grate-apex-3 (owner, 2026-12-13, plan step 5): the week is settled there,
    // without reading the route marker, and a quota error never moves leagues elsewhere (the daily
    // 09:00 run settles a week the midnight run could not). Without that account the older shared
    // route still decides.
    const route = backupAdmin ? { learningRoute: 'grate-apex-3' } : await appDataRoute({ liveAdmin, backupAdmin });
    activeRoute = route;
    const backup = route.learningRoute === 'grate-apex-3' ? backupAdmin : route.learningRoute === 'live' ? liveAdmin : null;
    if (authorization.role === 'learner') {
      let mayRun;
      try {
        mayRun = await claimLearnerSettlement(backup ?? (account ? restAdmin(account) : null), week);
      } catch (problem) {
        // Out of reads already: a settlement would fail too, and only the cron moves the route on.
        console.warn('League settlement ask skipped:', problem instanceof Error ? problem.message : problem);
        return res.status(503).json({ error: 'The league is busy. Your place is kept; it will be settled soon.', code: 'busy' });
      }
      if (!mayRun) return res.status(200).json({ week, newWeek, skipped: 'recently-settled' });
    }
    if (route.learningRoute !== 'main') {
      if (!backup) return res.status(503).json({ error: 'The active league backup is not connected.' });
      // The active backup holds the freshest XP (the app saves there, not in main), so it settles the
      // week; the main project then gets the same result, because the app also reads the learner's
      // league from the main profile. The other backup is no longer kept as a copy (owner, 2026-12-12).
      const report = await settleBackupLeagueWeek(backup, week, newWeek, req.query?.dry === '1', [account ? { main: restAdmin(account) } : null], [liveAdmin].filter((other) => other && other !== backup));
      console.log('Backup league week settled:', JSON.stringify(report));
      // Learners the backup never held for that week (their app never saved there) are still waiting
      // in the main project: a learner promoted that week kept the old league, and a copy made when they
      // opened the new week sat at the old tier with no result (owner, 2026-12-06: promoted to Ruby,
      // still Sapphire). Settle those from the main project and copy the result into the backups.
      let leftovers = null;
      if (req.query?.dry !== '1' && account) {
        try {
          const settledIds = new Set((await backup.db.collection('leagueEntries').where('league.prev.week', '==', week).get()).docs.map((item) => item.id));
          leftovers = await settleLeagueWeek(firestore(await adminToken(account)), week, newWeek, false, [backup], { skipIds: settledIds });
          console.log('Main-project leftovers settled:', JSON.stringify(leftovers));
        } catch (problem) {
          console.warn('Main-project leftovers not settled:', problem);
        }
      }
      if (daily && leftovers && !asked) await noteDailyRun(backup, week).catch((problem) => console.warn('League run not noted:', problem));
      return res.status(200).json(leftovers ? { ...report, leftovers } : report);
    }

    const call = firestore(account ? await adminToken(account) : '');
    const dry = req.query?.dry === '1';
    let report;
    if (await liveFailoverActive().catch(() => false)) {
      report = await settleLeagueWeekFromLive(liveAdmin, week, newWeek, dry);
    } else {
      try {
        // On the main route nothing is copied into the backups any more (owner, 2026-12-12).
        report = await settleLeagueWeek(call, week, newWeek, dry, []);
      } catch (error) {
        if (!isQuotaError(error) || !liveAdmin) throw error;
        await activateLiveFailover('primary-firestore-quota-exceeded');
        report = await settleLeagueWeekFromLive(liveAdmin, week, newWeek, dry);
      }
    }
    console.log('League week settled:', JSON.stringify(report));
    return res.status(200).json(report);
  } catch (problem) {
    if (/429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(problem?.message ?? problem))
      && activeRoute?.learningRoute !== 'grate-apex-3') {
      try {
        const liveAccount = serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT');
        const backupAccount = serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT');
        const liveAdmin = liveAccount ? restAdmin(liveAccount) : null;
        const backupAdmin = backupAccount ? restAdmin(backupAccount) : null;
        const route = await activateAppDataFallback({
          mainAdmin: restAdmin(account),
          liveAdmin,
          backupAdmin,
          uid: authorization.uid || 'league-cron',
          from: activeRoute?.learningRoute === 'live' ? 'live' : 'main',
          scope: 'learning',
          reason: 'main-league-settlement-firestore-quota-exceeded',
        });
        const backup = route.learningRoute === 'grate-apex-3' ? backupAdmin : liveAdmin;
        if (backup) {
          const report = await settleBackupLeagueWeek(backup, week, newWeek, req.query?.dry === '1', [], [liveAdmin].filter((other) => other && other !== backup));
          return res.status(200).json(report);
        }
      } catch (fallbackError) {
        console.error('League settlement backup failed:', fallbackError);
      }
    }
    console.error('League settling failed:', problem);
    return res.status(500).json({ error: problem instanceof Error ? problem.message : 'League settling failed.' });
  }
}
