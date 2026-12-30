// Apex Coins that are earned are paid here, by the server (owner, 2026-12-24). Before, the app wrote
// its own reward and the rules could only check its shape, so a made-up lesson id also paid.
//
//   lesson  +10  a lesson that exists, once ever
//   apex    +10  an Apex Challenge saved on the account, at least a second a question, once each
//   topic   +5   a topic that exists, with its lessons done
//   quest   +5   one of the daily quests, today (a day either side), at most five a day
//   bag     +5 at three quests, +10 at five: the doctor's bag, only once that many of the day's quests
//                were paid here (owner, 2026-12-30)
//   friend  +20  the weekly quest with a friend, for both. Only server/friend-quest.mjs asks for it
//                (payFriendQuest)
//   battle  +10  every 5th XP battle won in a row, once a day. Only the battle referee asks for it
//                (payBattleStreak); an app that sends this kind is refused.
//
// Battle stakes and bounties (owner, 2026-12-27) move coins between learners: setAside takes them
// from a balance (stake_<room>, bounty_<ref>) and payBack gives them to whoever they belong to
// (pot_<room>, bountywon_<ref>, bountyback_<ref>). Each entry is written once, so a retry never
// takes or pays twice, and no coins are made: what comes out is what was put in.
//
// Each kind also has a daily limit. Gifts, spending and refunds stay in the app: the rules can
// check those completely. The entries are the same as before (users/{uid}/coinLog/{kind}_{ref}).
import { DAILY_STAKE, STAKED_WITH_SAME, STREAK_COINS } from '../api/_battle-rules.mjs';
import { COIN_LESSONS, COIN_TOPICS } from './coin-catalog.mjs';

export const COIN_AMOUNT = { lesson: 10, apex: 10, topic: 5, quest: 5, bag: 5 };
export const COIN_DAILY_LIMIT = { lesson: 40, apex: 15, topic: 10, quest: 5, bag: 2 };
/** The two openings of the doctor's bag (src/data/learning/quest-rules.ts shows the same amounts). */
export const BAG_COINS = { 3: 5, 5: 10 };
export const FRIEND_QUEST_COINS = 20;
export const QUESTS = ['daily', 'review', 'weakest', 'label', 'lesson', 'quiz', 'sprint', 'stamp', 'row', 'fix', 'past'];
const DAY_MS = 86_400_000;
const lessons = new Set(COIN_LESSONS);

const no = (status, error, code) => ({ status, body: { error, code } });
const dayOf = (now) => new Date(now).toISOString().slice(0, 10);
const coinsOf = (data) => Math.max(0, Math.floor(Number(data?.coins ?? data?.apexCoins ?? 0) || 0));

/** Why this reward can't be paid, or null. */
async function problemWith({ kind, ref, mainAdmin, liveAdmin, uid, now }) {
  if (kind === 'lesson') {
    if (lessons.has(ref)) return null;
    // A lesson added in the database and not in the app's own list.
    if (/^[a-z0-9-]{1,120}$/.test(ref) && (await mainAdmin.db.doc(`lessons/${ref}`).get()).exists) return null;
    return no(400, 'That lesson does not exist.', 'unknown');
  }
  if (kind === 'quest' || kind === 'bag') {
    const [day, what, extra] = ref.split('_');
    const at = Date.parse(`${day}T00:00:00Z`);
    if (extra !== undefined || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !(kind === 'bag' ? Object.hasOwn(BAG_COINS, what) : QUESTS.includes(what))) return no(400, 'That quest does not exist.', 'unknown');
    if (!Number.isFinite(at) || at > now + DAY_MS || now >= at + 3 * DAY_MS) return no(400, 'That quest is not from today.', 'unknown');
    return null;
  }
  if (kind === 'apex') {
    if (!/^[0-9a-fA-F-]{36}$/.test(ref)) return no(400, 'That challenge does not exist.', 'unknown');
    for (const [admin, root] of [[liveAdmin, 'xpLedgers'], [mainAdmin, 'progress']]) {
      const attempt = admin ? (await admin.db.doc(`${root}/${uid}/attempts/${ref}`).get()).data() : null;
      if (!attempt) continue;
      const real = attempt.attemptType === 'apex_challenge' && Number(attempt.total) >= 1 && Number(attempt.timeSeconds) >= Number(attempt.total);
      return real ? null : no(400, 'That is not a finished Apex Challenge.', 'unknown');
    }
    return no(409, 'That challenge has not been saved yet.', 'not-yet');
  }
  const wanted = Object.hasOwn(COIN_TOPICS, ref) ? COIN_TOPICS[ref] : null;
  if (!wanted) return no(400, 'That topic does not exist.', 'unknown');
  const done = new Set();
  const live = liveAdmin ? (await liveAdmin.db.doc(`xpLedgers/${uid}`).get()).data() : null;
  Object.keys(live?.lessonProgress ?? {}).forEach((id) => done.add(id));
  if (wanted.filter((id) => !done.has(id)).length > 1) {
    const { docs } = await mainAdmin.db.collection(`progress/${uid}/completions`).list(1000);
    docs.forEach((item) => done.add(item.id));
  }
  // The lesson that finished the topic may still be on its way to the account.
  return wanted.filter((id) => !done.has(id)).length <= 1 ? null : no(409, 'Finish the lessons of this topic first.', 'not-yet');
}

/** Action coin-earn { kind, ref } → { balance } (null when it was paid before). */
export async function handleCoinAction({ mainAdmin, liveAdmin, uid, body, now = Date.now() }) {
  const kind = String(body.kind ?? '');
  const ref = String(body.ref ?? '');
  if (!Object.hasOwn(COIN_AMOUNT, kind) || !/^[A-Za-z0-9_-]{1,120}$/.test(ref)) return no(400, 'That reward does not exist.', 'unknown');
  const bag = kind === 'bag' ? Number(ref.split('_')[1]) : 0;
  return pay({
    mainAdmin, uid, kind, ref, most: COIN_DAILY_LIMIT[kind], now,
    amount: bag ? BAG_COINS[bag] ?? 0 : COIN_AMOUNT[kind],
    check: () => problemWith({ kind, ref, mainAdmin, liveAdmin, uid, now }),
    // The bag opens on quests that were paid here, not on the app's word.
    needs: bag ? { counter: `quest-${ref.slice(0, 10)}`, count: bag } : null,
  });
}

/** The coins for winning XP battles in a row (server/battle-referee.mjs decides when). */
export const payBattleStreak = ({ mainAdmin, uid, roomId, now = Date.now() }) => pay({ mainAdmin, uid, kind: 'battle', ref: roomId, amount: STREAK_COINS, most: 1, now });

/** The weekly quest with a friend: once a week each (server/friend-quest.mjs has checked it). */
export const payFriendQuest = ({ mainAdmin, uid, week, now = Date.now() }) => pay({ mainAdmin, uid, kind: 'friend', ref: week, amount: FRIEND_QUEST_COINS, most: 2, now });

/** What was counted today. Quest and bag counts are kept for the days a quest can still be claimed; the rest start again daily. */
function countsToday(daySnap, now) {
  const saved = daySnap.exists ? daySnap.data() : {};
  const today = dayOf(now);
  return { today, counts: Object.fromEntries(Object.entries(saved.counts ?? {}).filter(([name]) => { const own = /^(?:quest|bag)-(.+)$/.exec(name); return own ? own[1] >= dayOf(now - 3 * DAY_MS) : saved.day === today; })) };
}

/** Pays a reward once, within its daily limit. */
async function pay({ mainAdmin, uid, kind, ref, amount, most, now, check = null, needs = null }) {
  const { db } = mainAdmin;
  const entry = `${kind}_${ref}`;
  const logPath = `users/${uid}/coinLog/${entry}`;
  if ((await db.doc(logPath).get()).exists) return { status: 200, body: { balance: null } };
  const problem = await check?.();
  if (problem) return problem;

  // Quests are counted by the day they belong to, so tomorrow's can't be taken today as well.
  const counter = kind === 'quest' || kind === 'bag' ? `${kind}-${ref.slice(0, 10)}` : kind;
  for (let attempt = 0; ; attempt++) {
    const [user, daySnap] = await Promise.all([db.doc(`users/${uid}`).get(), db.doc(`coinDays/${uid}`).get()]);
    if (!user.exists) return no(404, 'Your profile could not be found.', 'unknown');
    const { counts, today } = countsToday(daySnap, now);
    if (needs && (Number(counts[needs.counter]) || 0) < needs.count) return no(409, 'Finish more of today’s quests first.', 'not-yet');
    if ((Number(counts[counter]) || 0) >= most) return no(429, 'You have earned the most coins of this kind for today. The rest are added another day.', 'daily-limit');
    const balance = coinsOf(user.data()) + amount;
    try {
      await db.commit([
        { path: logPath, data: { kind, amount, ref, at: new Date(now) }, precondition: { exists: false } },
        { path: `users/${uid}`, changes: { coins: balance, coinEntry: entry }, precondition: { updateTime: user.updateTime } },
        { path: `coinDays/${uid}`, data: { day: today, counts: { ...counts, [counter]: (Number(counts[counter]) || 0) + 1 } }, precondition: daySnap.exists ? { updateTime: daySnap.updateTime } : { exists: false } },
      ]);
      return { status: 200, body: { balance } };
    } catch (error) {
      if (error?.code !== 9 || attempt >= 4) throw error;
      if ((await db.doc(logPath).get()).exists) return { status: 200, body: { balance: null } }; // another device was paid
    }
  }
}

export const balanceOf = async ({ mainAdmin, uid }) => coinsOf((await mainAdmin.db.doc(`users/${uid}`).get()).data());

/**
 * Takes `amount` from a balance to hold for a battle or a bounty. Returns null when done (or done
 * before), or why not: 'coins' (not enough), 'day' (the daily limit), 'same' (enough staked battles
 * with one of `rivals` today).
 */
export async function setAside({ mainAdmin, uid, kind, ref, amount, rivals = [], now = Date.now() }) {
  const { db } = mainAdmin;
  const entry = `${kind}_${ref}`;
  const logPath = `users/${uid}/coinLog/${entry}`;
  for (let attempt = 0; ; attempt++) {
    if ((await db.doc(logPath).get()).exists) return null;
    const [user, daySnap] = await Promise.all([db.doc(`users/${uid}`).get(), db.doc(`coinDays/${uid}`).get()]);
    const balance = user.exists ? coinsOf(user.data()) : 0;
    if (balance < amount) return 'coins';
    const { counts, today } = countsToday(daySnap, now);
    const staked = (Number(counts.staked) || 0) + amount;
    if (staked > DAILY_STAKE) return 'day';
    const met = Object.fromEntries(rivals.map((rival) => [`with-${rival}`, (Number(counts[`with-${rival}`]) || 0) + 1]));
    if (Object.values(met).some((times) => times > STAKED_WITH_SAME)) return 'same';
    try {
      await db.commit([
        { path: logPath, data: { kind, amount: -amount, ref, at: new Date(now) }, precondition: { exists: false } },
        { path: `users/${uid}`, changes: { coins: balance - amount, coinEntry: entry }, precondition: { updateTime: user.updateTime } },
        { path: `coinDays/${uid}`, data: { day: today, counts: { ...counts, ...met, staked } }, precondition: daySnap.exists ? { updateTime: daySnap.updateTime } : { exists: false } },
      ]);
      return null;
    } catch (error) {
      if (error?.code !== 9 || attempt >= 4) throw error;
    }
  }
}

/** Gives back or pays out coins that were set aside, once. `needs`: this learner's own setAside entry that must exist. */
export async function payBack({ mainAdmin, uid, kind, ref, amount, needs = null, now = Date.now() }) {
  if (!(amount > 0)) return false;
  const { db } = mainAdmin;
  const entry = `${kind}_${ref}`;
  const logPath = `users/${uid}/coinLog/${entry}`;
  if (needs && !(await db.doc(`users/${uid}/coinLog/${needs}`).get()).exists) return false;
  for (let attempt = 0; ; attempt++) {
    if ((await db.doc(logPath).get()).exists) return false;
    const user = await db.doc(`users/${uid}`).get();
    if (!user.exists) return false; // the account was deleted
    try {
      await db.commit([
        { path: logPath, data: { kind, amount, ref, at: new Date(now) }, precondition: { exists: false } },
        { path: `users/${uid}`, changes: { coins: coinsOf(user.data()) + amount, coinEntry: entry }, precondition: { updateTime: user.updateTime } },
      ]);
      return true;
    } catch (error) {
      if (error?.code !== 9 || attempt >= 4) throw error;
    }
  }
}
