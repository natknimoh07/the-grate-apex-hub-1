// The weekly quest with a friend (owner, 2026-12-30): two friends earn XP towards one target, Monday to
// Sunday, and both get Apex Coins when they reach it together.
//
//   friend-quest { step: 'view' }           → { quest } (null when there is none this week)
//   friend-quest { step: 'start', friend }  → { quest }
//
// Everything is kept in grate-apex-8 and touched only by this server, so no rules need publishing:
//   friendQuests/{uid}            which quest a learner is in: { week, id }
//   friendQuestPairs/{week}_{a}_{b}   { week, players, names, target, xp, startedAt, savedAt, doneAt, paid }
// Nobody reports their own progress: it is each learner's XP in the ledger (grate-apex-live), read when
// one of them looks. The coins are paid by server/coin-bank.mjs, once a week each.
import { isQuotaError } from '../api/_admin-rest.mjs';
import { FRIEND_QUEST_COINS, payFriendQuest } from './coin-bank.mjs';

export const FRIEND_QUEST_ACTIONS = new Set(['friend-quest']);
/** Both must take part: the least XP each adds before the quest counts as done. */
export const LEAST_EACH = 50;
export const LEAST_TARGET = 300;
export const MOST_TARGET = 3000;
const USUAL_FOR_NEW = 150; // a week's XP for someone with no weeks behind them
const DAY_MS = 86_400_000;
const WEEK_MS = 7 * DAY_MS;
const SAVE_EVERY_MS = 30 * 60_000; // progress is worked out from the ledgers, so it is written down rarely
const KEEP_MS = 60_000;

const no = (status, error, code) => ({ status, body: { error, code } });
const ID = /^[A-Za-z0-9_-]{1,120}$/;

/** Monday of the week, Ghana time (YYYY-MM-DD). */
export function weekOf(now) {
  const day = new Date(now);
  return new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate() - ((day.getUTCDay() + 6) % 7))).toISOString().slice(0, 10);
}

const earned = (ledger) => Object.entries(ledger?.xpEvents ?? {})
  .filter(([key, event]) => !key.startsWith('_') && !key.startsWith('quiz:battle-stake:') && Number.isFinite(event?.at) && event?.amount > 0)
  .map(([, event]) => event);

/** XP earned by studying and playing in a week (battle stakes are not earned). */
export function xpInWeek(ledger, week) {
  const start = Date.parse(`${week}T00:00:00Z`);
  return Math.round(earned(ledger).filter((event) => event.at >= start && event.at < start + WEEK_MS).reduce((sum, event) => sum + event.amount, 0));
}

/** A usual week for this learner: the average of up to four weeks before `week` that their ledger covers. */
export function usualXp(ledger, week) {
  const start = Date.parse(`${week}T00:00:00Z`);
  const events = earned(ledger).filter((event) => event.at < start);
  if (!events.length) return USUAL_FOR_NEW;
  const first = events.reduce((least, event) => Math.min(least, event.at), Infinity);
  const weeks = Math.max(1, Math.min(4, Math.ceil((start - first) / WEEK_MS)));
  return events.filter((event) => event.at >= start - weeks * WEEK_MS).reduce((sum, event) => sum + event.amount, 0) / weeks;
}

/** A little more than the two of them usually earn, in round fifties. */
export const targetFor = (a, b) => Math.max(LEAST_TARGET, Math.min(MOST_TARGET, Math.round(((a + b) * 1.1) / 50) * 50));

const shown = (pair, uid) => {
  const friend = pair.players.find((id) => id !== uid);
  return {
    id: pair.id, week: pair.week, target: pair.target, coins: FRIEND_QUEST_COINS, leastEach: LEAST_EACH,
    friend: { uid: friend, name: pair.names?.[friend] ?? '' },
    mine: pair.xp?.[uid] ?? 0, theirs: pair.xp?.[friend] ?? 0,
    done: Boolean(pair.doneAt),
  };
};

const recent = new Map(); // pair id → { at, pair }: two friends looking at once cost one read of the ledgers

/** The pair brought up to date from both ledgers; coins are paid the moment the target is met. */
async function settle({ pair, version, mainAdmin, liveAdmin, homeDb, now }) {
  if (pair.doneAt && pair.paid) return pair;
  const ledgers = await Promise.all(pair.players.map((id) => liveAdmin.db.doc(`xpLedgers/${id}`).get().then((snap) => snap.data?.() ?? null)));
  // Never less than was written down: a full ledger drops its oldest entries.
  const xp = Object.fromEntries(pair.players.map((id, i) => [id, Math.max(pair.xp?.[id] ?? 0, xpInWeek(ledgers[i], pair.week))]));
  const met = pair.players.every((id) => xp[id] >= LEAST_EACH) && pair.players.reduce((sum, id) => sum + xp[id], 0) >= pair.target;
  const next = { ...pair, xp };
  if (met) {
    next.doneAt = pair.doneAt ?? now;
    const paid = await Promise.all(pair.players.map((uid) => payFriendQuest({ mainAdmin, uid, week: pair.week, now })
      .then((result) => result.status !== 503, (error) => { if (!isQuotaError(error)) console.warn('Friend quest coins not paid yet:', String(error?.message ?? error).slice(0, 120)); return false; })));
    next.paid = paid.every(Boolean); // otherwise the next look tries again (each is paid once)
  }
  const moved = pair.players.some((id) => xp[id] !== (pair.xp?.[id] ?? 0));
  if (met || (moved && now - (pair.savedAt ?? 0) >= SAVE_EVERY_MS)) {
    next.savedAt = now;
    const { id, ...data } = next;
    // Lost a race with the friend's look: theirs says the same.
    await homeDb.doc(`friendQuestPairs/${id}`).set(data, { updateTime: version }).catch((error) => { if (error?.code !== 9 && !isQuotaError(error)) throw error; });
  }
  return next;
}

/** The quest a learner's pointer leads to, or null. */
async function pairOf(homeDb, uid) {
  const pointer = await homeDb.doc(`friendQuests/${uid}`).get();
  const id = pointer.exists ? pointer.data()?.id : null;
  if (!id) return { pointer, pair: null };
  const snap = await homeDb.doc(`friendQuestPairs/${id}`).get();
  const data = snap.exists ? snap.data() : null;
  return { pointer, pair: data?.players?.includes(uid) ? { ...data, id } : null, version: snap.updateTime };
}

async function view({ uid, now, ...admins }) {
  const { pair, version } = await pairOf(admins.homeDb, uid);
  if (!pair) return null;
  const hit = recent.get(pair.id);
  if (hit && now - hit.at < KEEP_MS) return hit.pair;
  const fresh = await settle({ pair, version, now, ...admins });
  if (recent.size > 500) recent.clear();
  recent.set(pair.id, { at: now, pair: fresh });
  return fresh;
}

/** `notesDb`: where bell notes live now. `home`: grate-apex-8's admin, or null when it is not connected. */
export async function handleFriendQuest({ mainAdmin, liveAdmin, home, notesDb, uid, body, now = Date.now() }) {
  if (!home || !liveAdmin) return no(503, 'Quests with a friend are not connected yet.', 'not-configured');
  const homeDb = home.db;
  const admins = { mainAdmin, liveAdmin, homeDb };
  const week = weekOf(now);
  const step = body.step === 'start' ? 'start' : 'view';
  const mine = await view({ uid, now, ...admins });
  if (step === 'view') return { status: 200, body: { quest: mine && (mine.week === week || (mine.doneAt && mine.week === weekOf(now - WEEK_MS))) ? { ...shown(mine, uid), over: mine.week !== week } : null } };

  const friend = String(body.friend ?? '');
  if (!ID.test(friend) || friend === uid) return no(400, 'Choose a friend first.', 'bad-request');
  if (mine?.week === week) return no(409, 'You already have a quest with a friend this week.', 'mine-taken');
  const there = async (path) => (await mainAdmin.db.doc(path).get()).exists;
  const [a, b, blockedA, blockedB] = await Promise.all([there(`follows/${uid}_${friend}`), there(`follows/${friend}_${uid}`), there(`blocks/${uid}_${friend}`), there(`blocks/${friend}_${uid}`)]);
  if (!a || !b || blockedA || blockedB) return no(403, 'You can start a quest with a friend: you both need to follow each other.', 'not-friends');
  const theirs = await view({ uid: friend, now, ...admins });
  if (theirs?.week === week) return no(409, 'This friend already has a partner this week. Choose someone else.', 'theirs-taken');

  const [me, them, ledgerA, ledgerB, pointerA, pointerB] = await Promise.all([
    mainAdmin.db.doc(`users/${uid}`).get(), mainAdmin.db.doc(`users/${friend}`).get(),
    liveAdmin.db.doc(`xpLedgers/${uid}`).get(), liveAdmin.db.doc(`xpLedgers/${friend}`).get(),
    homeDb.doc(`friendQuests/${uid}`).get(), homeDb.doc(`friendQuests/${friend}`).get(),
  ]);
  const nameOf = (snap) => { const name = snap.data?.()?.username; return typeof name === 'string' ? name.slice(0, 40) : ''; };
  const [dataA, dataB] = [ledgerA.data?.() ?? null, ledgerB.data?.() ?? null];
  const players = [uid, friend].sort();
  const id = `${week}_${players.join('_')}`;
  const pair = {
    week, players, names: { [uid]: nameOf(me), [friend]: nameOf(them) },
    target: targetFor(usualXp(dataA, week), usualXp(dataB, week)),
    xp: { [uid]: xpInWeek(dataA, week), [friend]: xpInWeek(dataB, week) },
    startedAt: now, savedAt: now, doneAt: null, paid: false,
  };
  // What they earned before starting counts, so a quest started on Friday is not lost before it begins,
  // but there is always something left to do together.
  pair.target = Math.min(MOST_TARGET, Math.max(pair.target, Math.ceil((pair.xp[uid] + pair.xp[friend] + 100) / 50) * 50));
  const guard = (snap) => (snap.exists ? { updateTime: snap.updateTime } : { exists: false });
  try {
    await homeDb.commit([
      { path: `friendQuestPairs/${id}`, data: pair, precondition: { exists: false } },
      { path: `friendQuests/${uid}`, data: { week, id }, precondition: guard(pointerA) },
      { path: `friendQuests/${friend}`, data: { week, id }, precondition: guard(pointerB) },
    ]);
  } catch (error) {
    if (error?.code !== 9) throw error;
    return no(409, 'One of you just started another quest. Look again.', 'taken');
  }
  await notesDb.doc(`users/${friend}/notifications/friendquest_${week}_${uid}`).set({
    type: 'friendquest', from: uid, fromName: pair.names[uid], text: `Earn ${pair.target.toLocaleString('en-GB')} XP together by Sunday for ${FRIEND_QUEST_COINS} Apex Coins each.`, read: false, createdAt: new Date(now),
  }, { exists: false }).catch((error) => console.warn('Friend quest note not left:', String(error?.message ?? error).slice(0, 120)));
  return { status: 200, body: { quest: { ...shown({ ...pair, id }, uid), over: false } } };
}
