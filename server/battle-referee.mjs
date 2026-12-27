// The XP battle referee (api/battle.mjs runs it on Vercel). The app never writes a
// score: it sends each tap here, this marks it against answers only the server holds,
// and writes the room that every player watches. So nobody can fake a score.
//
// Firestore (written only with the service account; firestore.grate-apex-4.rules lets a room's
// players read it and everyone signed in read battle records):
//   battleRooms/{id}   the room: players, questions (no answers), every player's live
//                      progress and score, the result (answers revealed once it is over)
//   battleKeys/{id}    { answers, spare }: the answers and the sudden death questions, never readable by the app
//   battleBoards/{Monday}  everyone's wins that week (server only; read through the `board` action)
//   battleStats/{uid}  a player's record, battle points, tier, win streak, last 15 battles, this
//                      week's score against each one-on-one opponent, and open revenge matches
//
// Everything here goes through a small `store` (tests pass an in-memory one) and
// `loadBank` (the course's public/battle-bank file), so the whole referee is tested
// by tests/battle-race.test.mjs without a network.
import {
  accept, addToBoard, addToStats, answer, answerRaise, BattleError, boardFor, BOUNTY_BACK_MS, COUNTS, decline, DIFFICULTIES, FLAME_FROM, formOf, goAllIn, holdOf, leave, MODES, MOST_BOUNTIES, MOST_STAKE, newRoom, pickQuestions, pickSpares, publicRoom,
  raise, ready, revengeOpen, settle, STAKE_KINDS, STAKES, streakOf, suddenAnswer, tierFor, weekAgainst, wearsCrown, weekOf,
} from '../api/_battle-rules.mjs';

export { BattleError };

// One place that says why coins could not be set aside. `who`: null for the person asking.
const whyNot = (reason, who) => {
  const [they, their] = who ? [`@${who}`, 'their'] : ['You', 'your'];
  if (reason === 'move') return `${who ? `@${who}’s` : 'Your'} XP can’t be staked yet. Play for Apex Coins, or without a stake.`;
  if (reason === 'xp') return `${they} ${who ? 'does' : 'do'} not have enough XP for this.`;
  if (reason === 'coins') return `${they} ${who ? 'does' : 'do'} not have enough Apex Coins for this.`;
  if (reason === 'day') return `${they} ${who ? 'has' : 'have'} reached ${their} staking limit for today.`;
  return 'You have played enough staked battles with each other today. Play this one without a stake.';
};
const needCoins = (store) => {
  if (!store.coins) throw new BattleError(503, 'Battles for coins are not available right now.');
  return store.coins;
};

/** Where a battle's stake is held: XP or Apex Coins. */
const purse = (store, kind) => {
  if (kind !== 'xp') return needCoins(store);
  if (!store.xp) throw new BattleError(503, 'Battles for XP are not available right now.');
  return store.xp;
};
/** Why this player can't cover `amount`, or null. */
const cannotCover = async (store, kind, uid, amount) => {
  const has = await purse(store, kind).balance(uid);
  return has === null ? 'move' : has < amount ? kind : null;
};

const ID = /^r[a-z0-9]{8,24}$/;
const USER = /^[A-Za-z0-9]{6,64}$/;
const COURSE = /^[a-z0-9-]{2,40}$/;
const TOPIC = /^[A-Za-z0-9 &:,.'()/+-]{1,80}$/;
const ATTEMPTS = 4;

const text = (value, max) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '');

function roomId(now) {
  return `r${now.toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Reads a room, applies `change` (which may throw a BattleError) and writes it back only
 * if nobody wrote it in between; on a lost race it reads again and retries. Returns the
 * room as saved and whatever `change` returned beside it.
 */
async function update(store, id, change) {
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const found = await store.getRoom(id);
    if (!found) throw new BattleError(404, 'This battle could not be found.');
    const outcome = await change(found.room);
    const next = outcome?.room ?? outcome;
    if (next === found.room) return { room: found.room, reply: outcome?.reply };
    try {
      await store.saveRoom(next, found.version);
      return { room: next, reply: outcome?.reply, before: found.room };
    } catch (error) {
      if (error?.code !== 9 || attempt === ATTEMPTS - 1) throw error;
    }
  }
  throw new BattleError(503, 'The battle is busy. Try again.');
}

/** Every player's record and tier, updated once a battle has just ended, and any streak coins paid. */
async function recordResult(store, before, room) {
  if (room.status !== 'done' || before?.status === 'done') return room;
  const claims = [];
  await Promise.all(room.players.map(async (uid) => {
    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
      const found = await store.getStats(uid);
      try {
        const next = addToStats(found?.stats, room, uid);
        await store.saveStats(uid, next, found?.version ?? null);
        // They lost with a bounty on them: the winners share it.
        const bounty = next.bounty?.length ? [] : found?.stats?.bounty ?? [];
        const total = bounty.reduce((sum, item) => sum + item.amount, 0);
        if (total) claims.push({ target: uid, total, each: Math.floor(total / room.winners.length) });
        break;
      } catch (error) {
        if (error?.code !== 9 || attempt === ATTEMPTS - 1) throw error;
      }
    }
    // The battle is already saved: a problem in the coins' project must not spoil the result.
    const coins = room.bonuses?.[uid]?.find((bonus) => bonus.coins);
    if (coins) await store.payCoins?.(uid, room.id).catch((error) => console.error('Battle streak coins failed:', error));
  }));
  // The board is a bonus: a problem with it must not spoil the result.
  await recordOnBoard(store, room).catch((error) => console.error('Battle board failed:', error));
  // Written on the room before anything is paid, so a payment that fails is tried again later.
  return claims.length ? (await update(store, room.id, (current) => ({ ...current, claims }))).room : room;
}

/** This week's board with the battle added: one read and one write a battle, and a class looked up once a week. */
async function recordOnBoard(store, room) {
  if (!store.getBoard) return;
  const week = weekOf(room.endedAt);
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const found = await store.getBoard(week);
    const fresh = room.players.filter((uid) => !found?.board?.rows?.[uid]);
    const classOf = Object.fromEntries(await Promise.all(fresh.map(async (uid) => [uid, await store.classOf(uid).catch(() => null)])));
    try {
      return await store.saveBoard(week, addToBoard(found?.board, room, classOf), found?.version ?? null);
    } catch (error) {
      if (![6, 9].includes(error?.code) || attempt === ATTEMPTS - 1) throw error;
    }
  }
}

/** A finished or cancelled battle that still has coins to hand over. */
const coinsWaiting = (room) => !room.paidOut && (
  (room.status === 'done' && Boolean(room.pot || room.claims))
  || (['cancelled', 'expired'].includes(room.status) && room.stake > 0 && room.acceptedAt > 0));

/** Pays the pot and any bounties, once. If the coins' project can't be reached, the next read tries again. */
async function handOver(store, room) {
  if (!coinsWaiting(room)) return room;
  try {
    for (const uid of room.stake ? room.players : []) {
      // A cancelled battle returns what was set aside, if anything was.
      const amount = room.status === 'done' ? room.pot?.[uid] ?? 0 : holdOf(room);
      await purse(store, room.stakeIn).payBack({ uid, kind: 'pot', ref: room.id, amount, needs: `stake_${room.id}` });
    }
    for (const claim of room.claims ?? []) {
      for (const uid of room.winners) await needCoins(store).payBack({ uid, kind: 'bountywon', ref: `${room.id}-${claim.target}`, amount: claim.each });
    }
    return (await update(store, room.id, (current) => (current.paidOut ? current : { ...current, paidOut: true }))).room;
  } catch (error) {
    console.error('Battle coins wait for another try:', error);
    return room;
  }
}

/** Everything that follows a change to a room: records, then coins. Returns the room as it now stands. */
const afterwards = async (store, saved) => handOver(store, await recordResult(store, saved.before, saved.room));

/** The last player is ready: every stake is set aside, or the battle is off and nobody loses a coin. */
async function collectStakes(store, room, live, now) {
  for (const uid of room.players) {
    const reason = await purse(store, room.stakeIn).setAside({ uid, kind: 'stake', ref: room.id, amount: holdOf(room), rivals: room.players.filter((player) => player !== uid), now });
    if (reason) return { ...room, status: 'cancelled', open: false, endedAt: now, closedFor: { reason, uid } };
  }
  return live;
}

/** Saves one learner's record after `change`, trying again if it changed in between. */
async function changeStats(store, uid, change) {
  for (let attempt = 0; ; attempt++) {
    const found = await store.getStats(uid);
    const next = change(found?.stats ?? { wins: 0, losses: 0, draws: 0, points: 0, played: 0, recent: [] });
    try {
      await store.saveStats(uid, next, found?.version ?? null);
      return next;
    } catch (error) {
      if (error?.code !== 9 || attempt >= ATTEMPTS - 1) throw error;
    }
  }
}

/** Coins on a player who is on a run: whoever beats them first collects. */
async function placeBounty({ store, uid, body, now }) {
  const target = text(body.uid, 64);
  const amount = Number(body.amount);
  if (!USER.test(target) || target === uid) throw new BattleError(400, 'Choose someone else.');
  if (!STAKES.includes(amount)) throw new BattleError(400, 'Choose 10, 25 or 50 coins.');
  const coins = needCoins(store);
  const allowed = (stats) => {
    if (stats?.noStakes) throw new BattleError(409, 'This learner does not take bounties.');
    if (streakOf(stats) < FLAME_FROM) throw new BattleError(409, `A bounty goes on someone with ${FLAME_FROM} or more wins in a row.`);
    if ((stats.bounty ?? []).some((item) => item.by === uid)) throw new BattleError(409, 'You already have a bounty on this learner.');
    if ((stats.bounty ?? []).length >= MOST_BOUNTIES) throw new BattleError(409, 'This learner has all the bounties they can carry.');
  };
  allowed((await store.getStats(target))?.stats);
  const ref = `${target}-${now.toString(36)}`;
  const reason = await coins.setAside({ uid, kind: 'bounty', ref, amount, now });
  if (reason) throw new BattleError(409, whyNot(reason, null));
  let stats;
  try {
    stats = await changeStats(store, target, (current) => {
      allowed(current);
      return { ...current, bounty: [...(current.bounty ?? []), { by: uid, amount, ref, at: now }] };
    });
  } catch (error) {
    await coins.payBack({ uid, kind: 'bountyback', ref, amount, needs: `bounty_${ref}` });
    throw error;
  }
  const mine = await changeStats(store, uid, (current) => ({ ...current, placed: { ...(current.placed ?? {}), [target]: { amount, ref, at: now, name: text(body.name, 40) || null } } }));
  return { stats: mine, bounty: stats.bounty.reduce((sum, item) => sum + item.amount, 0), now };
}

/** An unclaimed bounty after a week. A claimed one just leaves the list. */
async function takeBountyBack({ store, uid, body, now }) {
  const target = text(body.uid, 64);
  const coins = needCoins(store);
  const placed = (await store.getStats(uid))?.stats?.placed?.[target];
  if (!placed) throw new BattleError(404, 'You have no bounty on this learner.');
  const still = ((await store.getStats(target))?.stats?.bounty ?? []).some((item) => item.ref === placed.ref);
  if (still && now < placed.at + BOUNTY_BACK_MS) throw new BattleError(409, 'A bounty stays for 7 days before you can take it back.');
  let taken = false;
  if (still) {
    await changeStats(store, target, (current) => {
      taken = (current.bounty ?? []).some((item) => item.ref === placed.ref);
      return { ...current, bounty: (current.bounty ?? []).filter((item) => item.ref !== placed.ref) };
    });
  }
  if (taken) await coins.payBack({ uid, kind: 'bountyback', ref: placed.ref, amount: placed.amount, needs: `bounty_${placed.ref}` });
  const stats = await changeStats(store, uid, ({ placed: list, ...current }) => ({ ...current, placed: Object.fromEntries(Object.entries(list ?? {}).filter(([id]) => id !== target)) }));
  return { stats, back: taken ? placed.amount : 0, now };
}

function checkCourse(course) {
  const kind = course?.kind === 'hb' ? 'hb' : null;
  const id = text(course?.id, 40);
  if (!kind || !COURSE.test(id)) throw new BattleError(400, 'Choose a course.');
  const topicIds = Array.isArray(course.topicIds) ? course.topicIds.map((item) => text(item, 80)).filter((item) => TOPIC.test(item)).slice(0, 120) : [];
  const topicNames = Array.isArray(course.topicNames) ? course.topicNames.map((item) => text(item, 80)).filter(Boolean).slice(0, 120) : [];
  return { kind, id, name: text(course.name, 60) || id, topicIds, topicNames };
}

/** Who is invited, in the order of MODES[mode].teams: { uid, name } each, all different and not the challenger. */
export function invitedTo(body, uid) {
  const mode = Object.hasOwn(MODES, String(body.mode ?? 'duel')) ? String(body.mode ?? 'duel') : null;
  if (!mode) throw new BattleError(400, 'Choose a match type.');
  const list = mode === 'duel' ? [body.opponent] : mode === 'tag' ? [body.partner, ...(Array.isArray(body.opponents) ? body.opponents : [])] : body.opponents;
  const invited = (Array.isArray(list) ? list : []).map((person) => ({ uid: text(person?.uid, 64), name: text(body.names?.[person?.uid] ?? person?.name, 40) || null }));
  if (invited.length !== MODES[mode].invited || invited.some((person) => !USER.test(person.uid))) {
    throw new BattleError(400, mode === 'duel' ? 'Choose who to battle.' : mode === 'triple' ? 'Choose two people to battle.' : 'Choose a teammate and two people to battle.');
  }
  if (invited.some((person) => person.uid === uid)) throw new BattleError(400, 'Challenge someone else.');
  if (new Set(invited.map((person) => person.uid)).size !== invited.length) throw new BattleError(400, 'Choose a different person for each place.');
  return { mode, invited };
}

/**
 * One request from a signed-in player: { action, ... }. Returns the JSON to send back.
 * Actions: create, accept, decline, ready, answer, sudden, leave, get, mine,
 * raise, match, fold, allin, board (this week's most wins), record (someone's form, for their profile), and stakes, bounty, bounty-back (about the player, not a room).
 */
export async function handleBattle({ uid, body, store, loadBank, now = () => Date.now() }) {
  const action = String(body?.action ?? '');
  if (action === 'stakes') return { stats: await changeStats(store, uid, (stats) => ({ ...stats, noStakes: body.off === true })), now: now() };
  if (action === 'bounty') return placeBounty({ store, uid, body, now: now() });
  if (action === 'bounty-back') return takeBountyBack({ store, uid, body, now: now() });

  if (action === 'board') {
    const at = now();
    const found = await store.getBoard?.(weekOf(at));
    return { ...boardFor(found?.board, uid), of: weekOf(at), now: at };
  }
  if (action === 'record') {
    const who = text(body.uid, 64);
    if (!USER.test(who)) throw new BattleError(400, 'Choose someone.');
    const at = now();
    const [found, board] = await Promise.all([store.getStats(who), store.getBoard?.(weekOf(at)).catch(() => null)]);
    const stats = found?.stats;
    const { last, streak } = formOf(stats, at);
    // Their score against me this week, turned round to my side.
    const week = weekAgainst(stats, uid, at);
    return { last, streak, tier: tierFor(stats?.points ?? 0).id, played: stats?.played ?? 0, crown: wearsCrown(board?.board, who), week: week ? { wins: week.losses, losses: week.wins } : null, now: at };
  }

  if (action === 'create') {
    const { mode, invited } = invitedTo(body, uid);
    const stake = Number(body.stake ?? 0);
    if (stake !== 0 && !STAKES.includes(stake)) throw new BattleError(400, 'Choose a stake of 10, 25 or 50, or none.');
    const stakeIn = body.stakeIn ?? 'coins';
    if (!STAKE_KINDS.includes(stakeIn)) throw new BattleError(400, 'Choose XP or Apex Coins.');
    const canRaise = body.canRaise === true;
    if (canRaise && (mode !== 'duel' || !stake || stake * 2 > MOST_STAKE)) throw new BattleError(400, 'Raise or fold is for one on one battles with a stake of 10 or 25.');
    const count = Number(body.count);
    if (!COUNTS.includes(count)) throw new BattleError(400, 'Choose 10, 20 or 30 questions.');
    const difficulty = DIFFICULTIES.includes(body.difficulty) ? body.difficulty : 'mixed';
    const course = checkCourse(body.course);
    const bank = await loadBank(course.id);
    if (!bank) throw new BattleError(404, 'This course has no battle questions yet.');
    const at = now();
    const id = roomId(at);
    const { questions, answers, note } = pickQuestions(bank, { topicIds: course.topicIds, difficulty, count, seed: id });
    const spare = pickSpares(bank, { topicIds: course.topicIds, difficulty, seed: id, used: questions.map((question) => question.id) });
    const players = [uid, ...invited.map((person) => person.uid)];
    const [board, ...records] = await Promise.all([
      Promise.resolve(store.getBoard?.(weekOf(at))).then((found) => found?.board ?? null).catch(() => null),
      ...players.map((player) => store.getStats(player).then((found) => found?.stats ?? null)),
    ]);
    const each = (value) => Object.fromEntries(players.map((player, i) => [player, value(records[i], i)]));
    const duel = mode === 'duel';
    if (stake) {
      const refuses = players.findIndex((_, i) => records[i]?.noStakes);
      if (refuses === 0) throw new BattleError(409, 'You have turned off staked battles. Turn it on in Battles first.');
      if (refuses > 0) throw new BattleError(409, `${invited[refuses - 1].name ? `@${invited[refuses - 1].name}` : 'This learner'} does not play staked battles. Send it without a stake.`);
      const reason = await cannotCover(store, stakeIn, uid, stake * (canRaise ? 2 : 1));
      if (reason) throw new BattleError(409, whyNot(reason, null));
    }
    const room = newRoom({
      id,
      now: at,
      mode,
      challenger: { uid, name: text(body.name, 40) || null },
      invited,
      course: { ...course, name: text(bank.name, 60) || course.name },
      count,
      difficulty,
      questions,
      note,
      tiers: each((stats) => tierFor(stats?.points ?? 0).id),
      form: Object.fromEntries(players.map((player, i) => [player, { ...formOf(records[i], at), ...(wearsCrown(board, player) ? { crown: true } : {}) }])),
      // One on one: this week's score so far, and who is here for revenge.
      week: duel ? weekAgainst(records[0], players[1], at) : null,
      revenge: duel ? players.filter((_, i) => revengeOpen(records[i], players[1 - i], at)) : null,
      stake,
      stakeIn,
      canRaise,
      allInRule: body.allIn === true,
      rematchOf: ID.test(String(body.rematchOf ?? '')) ? body.rematchOf : null,
    });
    await store.createRoom(room, { answers, spare, expiresAt: at + 60 * 60_000 });
    if (room.rematchOf) {
      // Point the old room at the new one so the other players are taken to the rematch.
      await update(store, room.rematchOf, (old) => (old.players.length === players.length && players.every((player) => old.players.includes(player)) && !old.rematch ? { ...old, rematch: id } : old)).catch(() => undefined);
    }
    await Promise.all(invited.map((person) => store.notify?.(person.uid, { from: uid, fromName: room.challenger.name ?? '', roomId: id, course: room.course.name, count, difficulty, mode }).catch(() => undefined)));
    return { room: publicRoom(room), now: at };
  }

  if (action === 'mine') {
    const [rooms, stats] = await Promise.all([store.openRooms(uid), store.getStats(uid)]);
    const at = now();
    const fresh = rooms.map((room) => settle(room, at)).filter((room) => room.open);
    return { rooms: fresh.map(publicRoom), stats: stats?.stats ?? null, now: at };
  }

  const id = String(body?.id ?? '');
  if (!ID.test(id)) throw new BattleError(400, 'Bad battle.');
  // Answers are needed to mark an answer and to reveal them at the end; spares for sudden death.
  let held = null;
  const key = async () => (held ??= await store.getKey(id));

  if (action === 'get') {
    const found = await store.getRoom(id);
    if (!found || !found.room.players.includes(uid)) throw new BattleError(404, 'This battle could not be found.');
    const at = now();
    const settled = settle(found.room, at, found.room.status === 'live' ? await key() : null);
    if (settled !== found.room) {
      const saved = await update(store, id, async (room) => settle(room, now(), room.status === 'live' ? await key() : null));
      return { room: publicRoom(await afterwards(store, saved)), now: now() };
    }
    return { room: publicRoom(await handOver(store, found.room)), now: at };
  }

  const steps = {
    accept: async (room, at) => {
      const next = accept(room, uid, at);
      const reason = room.stake ? await cannotCover(store, room.stakeIn, uid, holdOf(room)) : null;
      if (reason) throw new BattleError(409, whyNot(reason, null));
      return next;
    },
    decline: (room, at) => decline(room, uid, at),
    ready: async (room, at) => {
      const next = ready(room, uid, at);
      return next.status === 'live' && room.stake ? collectStakes(store, room, next, at) : next;
    },
    raise: (room, at) => raise(room, uid, at),
    match: async (room, at) => answerRaise(room, uid, true, at, await key()),
    fold: async (room, at) => answerRaise(room, uid, false, at, await key()),
    allin: (room, at) => goAllIn(room, uid, { index: Number(body.index) }, at),
    leave: async (room, at) => leave(room, uid, at, await key()),
    answer: async (room, at) => {
      const pick = body.pick === 'skip' ? 'skip' : Number(body.pick);
      const secret = await key();
      if (!secret?.answers) throw new BattleError(500, 'The answers for this battle are missing.');
      return answer(room, uid, { index: Number(body.index), pick }, at, secret);
    },
    sudden: async (room, at) => {
      const secret = await key();
      if (room.sudden && !secret?.spare?.length) throw new BattleError(500, 'The answers for this battle are missing.');
      return suddenAnswer(room, uid, { round: Number(body.round), pick: Number(body.pick) }, at, secret);
    },
  };
  const step = steps[action];
  if (!step) throw new BattleError(400, 'Unknown action.');
  const saved = await update(store, id, async (room) => {
    if (!room.players.includes(uid)) throw new BattleError(404, 'This battle could not be found.');
    const at = now();
    const current = settle(room, at, room.status === 'live' ? await key() : null);
    const outcome = await step(current, at);
    // A step that changes nothing still saves what settle() changed.
    if ((outcome?.room ?? outcome) === current && current !== room) return current;
    return outcome;
  }).catch(async (error) => {
    // Someone left while the last player's Ready was taking the stakes: they go back even if the
    // battle was already marked as settled.
    const closed = action === 'ready' ? (await store.getRoom(id).catch(() => null))?.room : null;
    if (closed && coinsWaiting({ ...closed, paidOut: false }) && closed.status !== 'done') await handOver(store, { ...closed, paidOut: false });
    throw error;
  });
  return { room: publicRoom(await afterwards(store, saved)), result: saved.reply ?? null, now: now() };
}
