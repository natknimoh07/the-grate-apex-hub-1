// The XP battle referee (api/battle.mjs runs it on Vercel). The app never writes a
// score: it sends each tap here, this marks it against answers only the server holds,
// and writes the room that every player watches. So nobody can fake a score.
//
// Firestore (written only with the service account; firestore.grate-apex-4.rules lets a room's
// players read it and everyone signed in read battle records):
//   battleRooms/{id}   the room: players, questions (no answers), every player's live
//                      progress and score, the result (answers revealed once it is over)
//   battleKeys/{id}    { answers, spare }: the answers and the sudden death questions, never readable by the app
//   battleStats/{uid}  a player's record, battle points, tier, win streak, last 15 battles, this
//                      week's score against each one-on-one opponent, and open revenge matches
//
// Everything here goes through a small `store` (tests pass an in-memory one) and
// `loadBank` (the course's public/battle-bank file), so the whole referee is tested
// by tests/battle-race.test.mjs without a network.
import {
  accept, addToStats, answer, BattleError, COUNTS, decline, DIFFICULTIES, formOf, leave, MODES, newRoom, pickQuestions, pickSpares, publicRoom,
  ready, revengeOpen, settle, suddenAnswer, tierFor, weekAgainst,
} from '../api/_battle-rules.mjs';

export { BattleError };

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
  if (room.status !== 'done' || before?.status === 'done') return;
  await Promise.all(room.players.map(async (uid) => {
    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
      const found = await store.getStats(uid);
      try {
        await store.saveStats(uid, addToStats(found?.stats, room, uid), found?.version ?? null);
        break;
      } catch (error) {
        if (error?.code !== 9 || attempt === ATTEMPTS - 1) throw error;
      }
    }
    // The battle is already saved: a problem in the coins' project must not spoil the result.
    const coins = room.bonuses?.[uid]?.find((bonus) => bonus.coins);
    if (coins) await store.payCoins?.(uid, room.id).catch((error) => console.error('Battle streak coins failed:', error));
  }));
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
 * Actions: create, accept, decline, ready, answer, sudden, leave, get, mine.
 */
export async function handleBattle({ uid, body, store, loadBank, now = () => Date.now() }) {
  const action = String(body?.action ?? '');

  if (action === 'create') {
    const { mode, invited } = invitedTo(body, uid);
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
    const records = await Promise.all(players.map((player) => store.getStats(player).then((found) => found?.stats ?? null)));
    const each = (value) => Object.fromEntries(players.map((player, i) => [player, value(records[i], i)]));
    const duel = mode === 'duel';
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
      form: each((stats) => formOf(stats, at)),
      // One on one: this week's score so far, and who is here for revenge.
      week: duel ? weekAgainst(records[0], players[1], at) : null,
      revenge: duel ? players.filter((_, i) => revengeOpen(records[i], players[1 - i], at)) : null,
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
      await recordResult(store, saved.before, saved.room);
      return { room: publicRoom(saved.room), now: now() };
    }
    return { room: publicRoom(found.room), now: at };
  }

  const steps = {
    accept: (room, at) => accept(room, uid, at),
    decline: (room, at) => decline(room, uid, at),
    ready: (room, at) => ready(room, uid, at),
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
  });
  await recordResult(store, saved.before, saved.room);
  return { room: publicRoom(saved.room), result: saved.reply ?? null, now: now() };
}
