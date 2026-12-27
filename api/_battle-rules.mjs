// XP battle rules (owner, 2026-10-26). Pure: no network, no database, so
// tests/battle-race.test.mjs can play whole battles with them. The server
// (api/battle.mjs) is the only one that applies them; the app only shows the result.
//
//   - The challenger picks 10, 20 or 30 questions, a difficulty and the topics.
//   - Three match types (owner, 2026-12-27): one on one, triple threat (three players, each
//     for themselves) and tag team (two against two). A team scores the average of its two answers
//     to each question (pairPoints): both right 5, one right and one skipped 2.5.
//   - The challenge expires if everyone invited has not accepted within 5 minutes; then all
//     press Ready in the live room and start together after a 3-2-1.
//   - Every question at once, one after another: a tap is marked straight away and the
//     next question follows. Right +5 XP, wrong −2, skip 0. Combo: from the 3rd right
//     answer in a row each is worth +6, from the 5th +8. A wrong answer or a skip ends it.
//   - Most XP wins. Level on XP: sudden death, one extra question, first right answer wins.
//     If nobody gets it, another follows (3 at most), then it is a draw. Someone who left can't
//     play it, so they lose a level battle. With no question to spare, whoever answered every
//     question first wins. Leaving, or going quiet for 90 seconds, finishes you where you are.
//   - No question twice in a battle. Nobody's XP is taken: each keeps what they earned
//     (never below 0), and winners get a bonus, more for revenge or for ending a win streak.
//   - Wins move you up the battle tiers (Bronze → Apex), faster against a higher tier.
//   - Extra rules (owner, 2026-12-27), each off unless the challenger picks it and shown before
//     anyone accepts: a stake in XP or Apex Coins (winner takes all), raise or fold, and all in.
//     Coins are never bought with money, and only answers decide who wins them.
// Files starting with "_" are not routes.

export const RIGHT_XP = 5;
export const WRONG_XP = -2;
export const SKIP_XP = 0;
export const WIN_BONUS_XP = 20;
/** Right answers in a row, counting this one, and what each is then worth. Highest first. */
export const COMBO = [{ from: 5, xp: 8 }, { from: 3, xp: 6 }];
export const REVENGE_XP = 10;
export const REVENGE_MS = 24 * 60 * 60_000;
export const BREAKER_XP = 10;
/** Wins in a row: from here a flame shows, and ending the run pays the breaker bonus. */
export const FLAME_FROM = 3;
/** Every this many wins in a row pays Apex Coins, once a day at most. */
export const COIN_STREAK = 5;
export const STREAK_COINS = 10;
export const GIANT_POINTS = 2;
export const SUDDEN_ROUNDS = 3;
export const SUDDEN_MS = 20_000;
export const SUDDEN_PAUSE_MS = 4_000;
export const FORM_LENGTH = 5;
/** Match types: how many are invited, and the team of each player (the challenger comes first). */
export const MODES = {
  duel: { invited: 1, teams: ['a', 'b'] },
  triple: { invited: 2, teams: ['a', 'b', 'c'] },
  tag: { invited: 3, teams: ['a', 'a', 'b', 'b'] }, // the first one invited is the teammate
};
/** What each player may put in, in XP or Apex Coins (STAKE_KINDS). At most 50 a battle, a raise included, and 100 a day. */
export const STAKES = [10, 25, 50];
export const STAKE_KINDS = ['coins', 'xp'];
export const MOST_STAKE = 50;
export const DAILY_STAKE = 100;
/** Staked battles a day between the same two people, so coins can't be passed on by losing. */
export const STAKED_WITH_SAME = 3;
export const RAISE_MS = 30_000;
export const ALL_IN_RIGHT = 15;
export const ALL_IN_WRONG = -10;
/** Bounties: how many people may put one on the same player, and when an unclaimed one can be taken back. */
export const MOST_BOUNTIES = 10;
export const BOUNTY_BACK_MS = 7 * 24 * 60 * 60_000;
export const COUNTS = [10, 20, 30];
export const DIFFICULTIES = ['easy', 'medium', 'hard', 'mixed'];
export const INVITE_MS = 5 * 60_000;
export const LOBBY_MS = 5 * 60_000;
export const COUNTDOWN_MS = 4_000;
export const IDLE_MS = 90_000;
export const LONGEST_MS = 20 * 60_000;
export const FASTEST_ANSWER_MS = 250;

/** Battle tiers, by battle points: a win 3 (+1 on Hard, +1 for 30 questions, +2 over a higher tier), a draw 1. */
export const TIERS = [
  { id: 'bronze', name: 'Bronze', from: 0 },
  { id: 'silver', name: 'Silver', from: 10 },
  { id: 'gold', name: 'Gold', from: 25 },
  { id: 'platinum', name: 'Platinum', from: 50 },
  { id: 'diamond', name: 'Diamond', from: 90 },
  { id: 'apex', name: 'Apex', from: 150 },
];

export class BattleError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function tierFor(points = 0) {
  let index = 0;
  TIERS.forEach((tier, i) => { if (points >= tier.from) index = i; });
  const next = TIERS[index + 1] ?? null;
  return { ...TIERS[index], points, next: next ? { ...next, needed: next.from - points } : null };
}

export function pointsFor(result, room) {
  if (result === 'draw') return 1;
  if (result !== 'win') return 0;
  return 3 + (room.difficulty === 'hard' ? 1 : 0) + (room.count >= 30 ? 1 : 0);
}

// ── Choosing the questions ────────────────────────────────────────

function seeded(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// For each difficulty, where to look when there are not enough of it.
const FALLBACK = {
  easy: ['easy', null, 'medium', 'hard'],
  medium: ['medium', null, 'easy', 'hard'],
  hard: ['hard', 'medium', null, 'easy'],
};
const LEVEL_NAME = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

/**
 * A battle's questions from a course bank (public/battle-bank/<course>.json): only the
 * chosen topics (none chosen = all), the chosen difficulty first and topped up from the
 * nearest one when there are too few, never the same question twice, options shuffled
 * (unless their order matters). Deterministic for a seed. Returns what the players see,
 * the answers (kept by the server) and a note when the difficulty had to be topped up.
 */
export function pickQuestions(bank, { topicIds = [], difficulty = 'mixed', count = 10, seed = 'seed' }) {
  const random = seeded(seed);
  const chosen = new Set(topicIds);
  const pool = (bank?.questions ?? []).filter((question) => !chosen.size || chosen.has(question.topic));
  if (pool.length < count) {
    throw new BattleError(409, pool.length
      ? `These topics have only ${pool.length} questions. Choose more topics or fewer questions.`
      : 'There are no questions on these topics yet. Choose other topics.');
  }
  let picked;
  let note = null;
  if (difficulty === 'mixed' || !FALLBACK[difficulty]) {
    picked = shuffle(pool, random).slice(0, count);
  } else {
    picked = [];
    for (const level of FALLBACK[difficulty]) {
      if (picked.length >= count) break;
      picked.push(...shuffle(pool.filter((question) => (question.level ?? null) === level), random).slice(0, count - picked.length));
    }
    const exact = picked.filter((question) => question.level === difficulty).length;
    if (exact < count) note = `${exact ? `Only ${exact}` : 'No'} ${LEVEL_NAME[difficulty]} questions on these topics, so the rest are the nearest level.`;
    picked = shuffle(picked, random);
  }
  const questions = [];
  const answers = [];
  for (const question of picked) {
    const order = question.fixed ? question.options.map((_, i) => i) : shuffle(question.options.map((_, i) => i), random);
    questions.push({ id: question.id, topic: question.topic, level: question.level ?? null, prompt: question.prompt, options: order.map((i) => question.options[i]) });
    answers.push(order.indexOf(question.answer));
  }
  return { questions, answers, note };
}

/**
 * Up to 3 more questions for sudden death, from the same topics and none of them in the battle.
 * May be fewer, or none, on a small topic. The server keeps them until they are played.
 */
export function pickSpares(bank, { topicIds = [], difficulty = 'mixed', seed = 'seed', used = [] }) {
  const taken = new Set(used);
  const chosen = new Set(topicIds);
  const left = (bank?.questions ?? []).filter((question) => !taken.has(question.id) && (!chosen.size || chosen.has(question.topic)));
  const count = Math.min(SUDDEN_ROUNDS, left.length);
  if (!count) return [];
  const { questions, answers } = pickQuestions({ questions: left }, { difficulty, count, seed: `${seed}:sudden` });
  return questions.map((question, i) => ({ question, answer: answers[i] }));
}

// ── Players and sides ─────────────────────────────────────────────

// Rooms from before match types have only a challenger and an opponent, so these fill the gaps.
export const modeOf = (room) => (Object.hasOwn(MODES, room.mode ?? '') ? room.mode : 'duel');
export const teamOf = (room, uid) => room.teams?.[uid] ?? (uid === room.players[0] ? 'a' : 'b');
export const nameIn = (room, uid) => room.names?.[uid] ?? (room.challenger?.uid === uid ? room.challenger.name : room.opponent?.uid === uid ? room.opponent.name : null) ?? null;
const teamIds = (room) => [...new Set(room.players.map((uid) => teamOf(room, uid)))];
const membersOf = (room, team) => room.players.filter((uid) => teamOf(room, uid) === team);
const rivalsOf = (room, uid) => room.players.filter((player) => teamOf(room, player) !== teamOf(room, uid));

/**
 * Tag team (owner, 2026-12-27): what a question is worth to the team, from each teammate's own
 * points for it (null: skipped). The average of the two, except that one right and one wrong is
 * 2, as the owner set it: the wrong answer weighs 1 there, not 2.
 *   both right 5 · right and skip 2.5 · right and wrong 2 · both skip 0 · wrong and skip -1 · both wrong -2
 */
export function pairPoints(a, b) {
  const [high, low] = [Math.max(a ?? 0, b ?? 0), Math.min(a ?? 0, b ?? 0)];
  return high > 0 && low === WRONG_XP ? (high - 1) / 2 : (high + low) / 2;
}

/** Each question's points from a player's marks ("rrws"), combos and their all in question included. */
export function pointsByQuestion(marks, allIn = null) {
  let streak = 0;
  return [...marks].map((mark, i) => {
    streak = mark === 'r' ? streak + 1 : 0;
    if (i === allIn) return mark === 'r' ? ALL_IN_RIGHT : ALL_IN_WRONG;
    return mark === 'r' ? rightXp(streak) : mark === 'w' ? WRONG_XP : null;
  });
}

/**
 * A side's score. A team's counts a question once both have answered it. One who left has
 * skipped the rest.
 */
export function teamScore(room, team) {
  const sides = membersOf(room, team).map((uid) => room.sides[uid]);
  if (sides.length === 1) return sides[0].score;
  const [a, b] = sides.map((side) => pointsByQuestion(side.marks, side.allIn));
  const settled = Math.min(...sides.map((side) => (side.finishedAt ? room.count : side.pos)));
  let score = 0;
  for (let i = 0; i < settled; i++) score += pairPoints(a[i], b[i]);
  return score;
}

/** What a right answer is worth when it makes `streak` in a row. */
export const rightXp = (streak) => COMBO.find((step) => streak >= step.from)?.xp ?? RIGHT_XP;

/** win, loss or draw for one player of a finished battle. */
export function resultFor(room, uid) {
  if (room.winner === 'draw') return !room.level || room.level.includes(uid) ? 'draw' : 'loss';
  return (room.winners ?? [room.winner]).includes(uid) ? 'win' : 'loss';
}

// ── A battle room ─────────────────────────────────────────────────

export function emptySide() {
  return { pos: 0, score: 0, right: 0, wrong: 0, skipped: 0, streak: 0, best: 0, marks: '', lastAt: 0, finishedAt: 0, completed: false, left: false, allIn: null };
}

/**
 * A new room (status "invited"): what every player can read. `invited` is in the order of
 * MODES[mode].teams. `form` is each player's record as the battle was made (formOf).
 */
export function newRoom({ id, now, mode = 'duel', challenger, invited, course, count, difficulty, questions, note, tiers, form, week, revenge, rematchOf, stake = 0, stakeIn = 'coins', canRaise = false, allInRule = false }) {
  const people = [challenger, ...invited];
  const players = people.map((person) => person.uid);
  const each = (value) => Object.fromEntries(players.map((uid, i) => [uid, value(people[i], i)]));
  const opponent = invited[MODES[mode].teams.indexOf('b') - 1];
  return {
    v: 2,
    id,
    mode,
    players,
    teams: each((_, i) => MODES[mode].teams[i]),
    names: each((person) => person.name ?? null),
    challenger: { uid: challenger.uid, name: challenger.name ?? null },
    opponent: { uid: opponent.uid, name: opponent.name ?? null },
    course,
    count,
    difficulty,
    note: note ?? null,
    status: 'invited',
    open: true,
    createdAt: now,
    expiresAt: now + INVITE_MS,
    acceptedAt: 0,
    startAt: 0,
    endedAt: 0,
    accepted: each((_, i) => i === 0),
    declinedBy: null,
    ready: each(() => false),
    questions,
    sides: each(() => emptySide()),
    sudden: null,
    winner: null,
    winners: null,
    level: null,
    xp: null,
    bonuses: null,
    answers: null,
    tiers: tiers ?? null,
    form: form ?? null,
    week: week ?? null,
    revenge: revenge ?? null,
    rematchOf: rematchOf ?? null,
    rematch: null,
    stake,
    stakeIn,
    canRaise,
    allInRule,
    raise: null,
    folded: null,
    pot: null,
    claims: null,
    paidOut: false,
    closedFor: null,
  };
}

function assertPlayer(room, uid) {
  if (!room.players.includes(uid)) throw new BattleError(403, 'This is not your battle.');
}

function finishSide(side, now, { completed = false, left = false } = {}) {
  if (side.finishedAt) return side;
  return { ...side, finishedAt: now, completed, left };
}

/** The teams level on the most XP (one team: it won). */
function leaders(room) {
  const scores = teamIds(room).map((team) => ({ team, score: teamScore(room, team) }));
  const most = Math.max(...scores.map((item) => item.score));
  return scores.filter((item) => item.score === most).map((item) => item.team);
}

/** Level, with no sudden death to play: the team that answered everything first, or null for a draw. */
function firstToFinish(room, teams) {
  const complete = teams
    .filter((team) => membersOf(room, team).every((uid) => room.sides[uid].completed))
    .map((team) => ({ team, at: Math.max(...membersOf(room, team).map((uid) => room.sides[uid].finishedAt)) }))
    .sort((a, b) => a.at - b.at);
  if (!complete.length || (complete[1] && complete[0].at === complete[1].at)) return null;
  return complete[0].team;
}

const RANK = TIERS.map((tier) => tier.id);

/** Why each player gets more than they scored: a list of { kind, xp } or { kind, points } or { kind, coins }. */
export function bonusesFor(room, winners) {
  return Object.fromEntries(room.players.map((uid) => {
    if (!winners.includes(uid)) return [uid, []];
    const list = [{ kind: 'win', xp: WIN_BONUS_XP }];
    const beaten = rivalsOf(room, uid);
    if (room.revenge?.includes(uid)) list.push({ kind: 'revenge', xp: REVENGE_XP });
    const ended = beaten.filter((rival) => (room.form?.[rival]?.streak ?? 0) >= FLAME_FROM);
    if (ended.length) list.push({ kind: 'breaker', xp: BREAKER_XP, against: ended[0], streak: room.form[ended[0]].streak });
    const rank = (player) => RANK.indexOf(room.tiers?.[player] ?? 'bronze');
    const giant = beaten.find((rival) => rank(rival) > rank(uid));
    if (giant) list.push({ kind: 'giant', points: GIANT_POINTS, against: giant });
    const streak = (room.form?.[uid]?.streak ?? 0) + 1;
    if (room.form?.[uid] && streak % COIN_STREAK === 0 && !room.form[uid].coinsToday) list.push({ kind: 'streak', coins: STREAK_COINS, streak });
    return [uid, list];
  }));
}

// ── Stakes ────────────────────────────────────────────────────────

/** What the server sets aside from each player at the start: the stake, and room for one raise. */
export const holdOf = (room) => (room.stake ?? 0) * (room.canRaise ? 2 : 1);
/** What each player is really playing for: doubled once a raise was matched. */
export const stakeNow = (room) => (room.stake ?? 0) * (room.raise?.status === 'matched' ? 2 : 1);

/** The XP or coins each player gets at the end, what was set aside and not used included. A draw returns everything. */
export function potFor(room, winners) {
  if (!room.stake) return null;
  const [hold, each] = [holdOf(room), stakeNow(room)];
  if (!winners.length) return Object.fromEntries(room.players.map((uid) => [uid, hold]));
  const won = (each * room.players.length) / winners.length;
  return Object.fromEntries(room.players.map((uid) => [uid, hold - each + (winners.includes(uid) ? won : 0)]));
}

/** From halfway, one on one: double the stake. The other player must match it or fold. */
export function raise(room, uid, now) {
  assertPlayer(room, uid);
  if (room.status !== 'live' || room.sudden || now < room.startAt) throw new BattleError(409, 'You can’t raise now.');
  if (!room.canRaise) throw new BattleError(409, 'This battle is not played with raises.');
  if (room.raise) throw new BattleError(409, 'The stake can be raised once a battle.');
  const [me, them] = [room.sides[uid], room.sides[rivalsOf(room, uid)[0]]];
  if (me.pos * 2 < room.count) throw new BattleError(409, 'You can raise from halfway.');
  if (me.finishedAt || them.finishedAt) throw new BattleError(409, 'It is too late to raise.');
  return { ...room, raise: { by: uid, to: rivalsOf(room, uid)[0], answerBy: now + RAISE_MS, status: 'waiting' } };
}

export function answerRaise(room, uid, match, now, key) {
  assertPlayer(room, uid);
  if (room.status !== 'live' || room.raise?.status !== 'waiting') throw new BattleError(409, 'There is no raise to answer.');
  if (room.raise.to !== uid) throw new BattleError(403, 'The other player answers your raise.');
  if (!match) return fold(room, now, key);
  // Thinking about it does not count as going quiet.
  return { ...room, raise: { ...room.raise, status: 'matched' }, sides: { ...room.sides, [uid]: { ...room.sides[uid], lastAt: now } } };
}

/** Folding ends the battle: the raiser wins the first stake. */
function fold(room, now, key) {
  const { by, to } = room.raise;
  const sides = Object.fromEntries(room.players.map((uid) => [uid, finishSide(room.sides[uid], now)]));
  const team = teamOf(room, by);
  return conclude({ ...room, sides, folded: to, raise: { ...room.raise, status: 'folded' } }, team, [team], now, key?.answers);
}

/** Before seeing the next question: right pays 15, anything else costs 10. Once a battle, and it stays. */
export function goAllIn(room, uid, { index }, now) {
  assertPlayer(room, uid);
  if (!room.allInRule) throw new BattleError(409, 'This battle is not played with all in.');
  if (room.status !== 'live' || now < room.startAt) throw new BattleError(409, 'The battle is not running.');
  const side = room.sides[uid];
  if (side.finishedAt) throw new BattleError(409, 'You have finished this battle.');
  if (Number.isInteger(side.allIn)) throw new BattleError(409, 'You have already gone all in.');
  if (index !== side.pos + 1 || index >= room.count) throw new BattleError(409, 'You can only go all in on your next question.');
  return { ...room, sides: { ...room.sides, [uid]: { ...side, allIn: index } } };
}

/** The room once `team` has won, or a draw between the `level` teams when it is null. */
function conclude(room, team, level, now, answers) {
  const winners = team ? membersOf(room, team) : [];
  const bonuses = bonusesFor(room, winners);
  // Everyone keeps what they scored (never below 0), plus any bonus.
  const xp = Object.fromEntries(room.players.map((uid) => [uid, Math.max(0, room.sides[uid].score) + bonuses[uid].reduce((sum, bonus) => sum + (bonus.xp ?? 0), 0)]));
  return {
    ...room,
    status: 'done',
    open: false,
    endedAt: now,
    winner: winners[0] ?? 'draw',
    winners,
    level: team ? null : level.flatMap((id) => membersOf(room, id)),
    pot: potFor(room, winners),
    bonuses,
    xp,
    answers: answers ?? room.answers,
  };
}

/** `key` is what only the server holds: { answers, spare }. */
function finish(room, now, key) {
  if (room.status !== 'live' || room.sudden) return room;
  if (!room.players.every((uid) => room.sides[uid].finishedAt)) return room;
  const level = leaders(room);
  if (level.length === 1) return conclude(room, level[0], level, now, key?.answers);
  // Level: only those still here can play on.
  const here = level.filter((team) => membersOf(room, team).some((uid) => !room.sides[uid].left));
  if (here.length === 1) return conclude(room, here[0], level, now, key?.answers);
  if (!here.length) return conclude(room, null, level, now, key?.answers);
  if (!key?.spare?.length) return conclude(room, firstToFinish(room, level), level, now, key?.answers);
  const players = here.flatMap((team) => membersOf(room, team)).filter((uid) => !room.sides[uid].left);
  return { ...room, sudden: suddenRound({ round: 0, level: here, players, past: [] }, key.spare, now) };
}

// ── Sudden death ──────────────────────────────────────────────────

const suddenRound = (sudden, spare, now) => ({
  ...sudden,
  question: spare[sudden.round].question,
  startAt: now + SUDDEN_PAUSE_MS,
  endsAt: now + SUDDEN_PAUSE_MS + SUDDEN_MS,
  picks: {},
});

/** Keeps the question just played, with its answer, for the results. */
const played = (sudden, spare, winner) => [...sudden.past, { question: sudden.question, answer: spare[sudden.round].answer, winner }];

/** Nobody got this one: the next question, or a draw after the last. */
function nextSudden(room, now, key) {
  const { sudden } = room;
  const past = played(sudden, key.spare, null);
  const round = sudden.round + 1;
  if (round >= Math.min(SUDDEN_ROUNDS, key.spare.length)) return conclude({ ...room, sudden: { ...sudden, past } }, null, sudden.level, now, key.answers);
  return { ...room, sudden: suddenRound({ ...sudden, round, past }, key.spare, now) };
}

const allPicked = (sudden) => sudden.players.every((uid) => sudden.picks[uid]);

/** One pick on the sudden death question. The first right answer to reach the server wins. */
export function suddenAnswer(room, uid, { round, pick }, now, key) {
  assertPlayer(room, uid);
  const { sudden } = room;
  if (room.status !== 'live' || !sudden) throw new BattleError(409, room.status === 'done' ? 'The battle is over.' : 'There is no sudden death to answer.');
  if (!sudden.players.includes(uid)) throw new BattleError(403, 'You are not in this sudden death.');
  if (round !== sudden.round) throw new BattleError(409, 'That question is over.');
  if (now < sudden.startAt) throw new BattleError(409, 'Wait for the countdown.');
  if (sudden.picks[uid]) throw new BattleError(409, 'You have already answered.');
  if (!(Number.isInteger(pick) && pick >= 0 && pick < sudden.question.options.length)) throw new BattleError(400, 'Pick an option.');
  const correct = key.spare[sudden.round].answer;
  const right = pick === correct;
  const next = { ...room, sudden: { ...sudden, picks: { ...sudden.picks, [uid]: { pick, right, at: now } } } };
  const reply = { right, correct };
  if (right) return { room: conclude({ ...next, sudden: { ...next.sudden, past: played(sudden, key.spare, uid) } }, teamOf(room, uid), sudden.level, now, key.answers), reply };
  return { room: allPicked(next.sudden) ? nextSudden(next, now, key) : next, reply };
}

function leaveSudden(room, uid, now, key) {
  const { sudden } = room;
  if (!sudden.players.includes(uid)) return room;
  const players = sudden.players.filter((player) => player !== uid);
  const next = { ...room, sides: { ...room.sides, [uid]: { ...room.sides[uid], left: true } }, sudden: { ...sudden, players } };
  const teams = [...new Set(players.map((player) => teamOf(room, player)))];
  if (teams.length <= 1) return conclude(next, teams[0] ?? null, sudden.level, now, key?.answers);
  return allPicked(next.sudden) ? nextSudden(next, now, key) : next;
}

/**
 * Time-based changes that need no one to act: an invite or lobby running out, the
 * countdown ending, a player gone quiet, a battle running far too long. Applied before
 * every action and on every read, so the room is always up to date.
 */
export function settle(room, now, key) {
  if (room.status === 'invited' && now > room.expiresAt) return { ...room, status: 'expired', open: false, endedAt: now };
  if (room.status === 'lobby' && now > room.acceptedAt + LOBBY_MS) return { ...room, status: 'expired', open: false, endedAt: now };
  if (room.status !== 'live') return room;
  if (room.sudden) {
    if (now <= room.sudden.endsAt) return room;
    // Everyone gone: no more questions for an empty room.
    if (now > room.sudden.endsAt + IDLE_MS || !key?.spare?.length) return conclude(room, null, room.sudden.level, now, key?.answers);
    return nextSudden(room, now, key);
  }
  // No answer to a raise is a fold, so waiting it out is no way round it.
  if (room.raise?.status === 'waiting' && now > room.raise.answerBy) return fold(room, now, key);
  let next = room;
  const tooLong = now > room.startAt + LONGEST_MS;
  for (const uid of room.players) {
    const side = next.sides[uid];
    if (side.finishedAt || (room.raise?.status === 'waiting' && room.raise.to === uid)) continue;
    const quietSince = Math.max(side.lastAt, room.startAt);
    if (tooLong || now - quietSince > IDLE_MS) next = { ...next, sides: { ...next.sides, [uid]: finishSide(side, now, { left: true }) } };
  }
  return finish(next, now, key);
}

export function accept(room, uid, now) {
  assertPlayer(room, uid);
  if (uid === room.challenger.uid) throw new BattleError(403, 'Only a challenged player can accept.');
  if (room.status !== 'invited') throw new BattleError(409, room.status === 'expired' ? 'This challenge expired after 5 minutes.' : 'This challenge is no longer waiting for you.');
  const accepted = { ...room.accepted, [room.challenger.uid]: true, [uid]: true };
  if (!room.players.every((player) => accepted[player])) return { ...room, accepted };
  return { ...room, accepted, status: 'lobby', acceptedAt: now };
}

export function decline(room, uid, now) {
  assertPlayer(room, uid);
  if (room.status !== 'invited') throw new BattleError(409, 'This challenge is no longer waiting for an answer.');
  // The challenger withdrawing it is a cancel; a challenged player saying no is a decline.
  // The match needs everyone, so one no ends the invite.
  const withdrawn = uid === room.challenger.uid;
  return { ...room, status: withdrawn ? 'cancelled' : 'declined', declinedBy: withdrawn ? null : uid, open: false, endedAt: now };
}

export function ready(room, uid, now) {
  assertPlayer(room, uid);
  if (room.status !== 'lobby') throw new BattleError(409, room.status === 'live' ? 'The battle has started.' : 'The room is not open.');
  const readyNow = { ...room.ready, [uid]: true };
  const all = room.players.every((player) => readyNow[player]);
  return all ? { ...room, ready: readyNow, status: 'live', startAt: now + COUNTDOWN_MS } : { ...room, ready: readyNow };
}

/**
 * One answer (a picked option, or "skip") to the player's current question. Marked
 * at once; the reply tells the app if it was right, which option was, and what it earned.
 */
export function answer(room, uid, { index, pick }, now, key) {
  assertPlayer(room, uid);
  if (room.status !== 'live') throw new BattleError(409, room.status === 'done' ? 'The battle is over.' : 'The battle has not started.');
  if (now < room.startAt) throw new BattleError(409, 'Wait for the countdown.');
  const side = room.sides[uid];
  if (side.finishedAt) throw new BattleError(409, 'You have finished this battle.');
  if (room.raise?.status === 'waiting' && room.raise.to === uid) throw new BattleError(409, 'Match the raise or fold first.');
  if (index !== side.pos) throw new BattleError(409, 'That question has already been answered.');
  if (side.lastAt && now - side.lastAt < FASTEST_ANSWER_MS) throw new BattleError(429, 'Too fast.');
  const correct = key.answers[index];
  const allIn = side.allIn === index;
  // Skipping an all in question is no way out of it.
  const skip = pick === 'skip' && !allIn;
  if (pick !== 'skip' && !(Number.isInteger(pick) && pick >= 0 && pick < room.questions[index].options.length)) throw new BattleError(400, 'Pick an option or skip.');
  const right = !skip && pick === correct;
  const streak = right ? side.streak + 1 : 0;
  const gained = allIn ? (right ? ALL_IN_RIGHT : ALL_IN_WRONG) : skip ? SKIP_XP : right ? rightXp(streak) : WRONG_XP;
  let next = {
    ...side,
    pos: side.pos + 1,
    score: side.score + gained,
    right: side.right + (right ? 1 : 0),
    wrong: side.wrong + (!skip && !right ? 1 : 0),
    skipped: side.skipped + (skip ? 1 : 0),
    streak,
    best: Math.max(side.best, streak),
    marks: side.marks + (skip ? 's' : right ? 'r' : 'w'),
    lastAt: now,
  };
  if (next.pos >= room.count) next = finishSide(next, now, { completed: true });
  const updated = finish({ ...room, sides: { ...room.sides, [uid]: next } }, now, key);
  return { room: updated, reply: { right, skip, correct, gained, score: next.score, streak } };
}

/** Leaving the room: before the start it cancels or declines; during the battle it finishes you where you are. */
export function leave(room, uid, now, key) {
  assertPlayer(room, uid);
  if (room.status === 'invited') return decline(room, uid, now);
  if (room.status === 'lobby') return { ...room, status: 'cancelled', open: false, endedAt: now };
  if (room.status !== 'live') return room;
  if (room.sudden) return leaveSudden(room, uid, now, key);
  if (room.raise?.status === 'waiting') {
    if (room.raise.to === uid) return fold(room, now, key);
    room = { ...room, raise: { ...room.raise, status: 'off' } }; // the raiser left: nothing to match
  }
  const side = room.sides[uid];
  if (side.finishedAt) return room;
  return finish({ ...room, sides: { ...room.sides, [uid]: finishSide(side, now, { left: true }) } }, now, key);
}

/** The room as a player should see it: the answers only once the battle is over. */
export function publicRoom(room) {
  return room.status === 'done' ? room : { ...room, answers: null };
}

// ── Records ───────────────────────────────────────────────────────

/** Wins in a row, newest first. A draw neither adds to a run nor ends it. */
export function runOfWins(recent = []) {
  let run = 0;
  for (const { result } of recent) {
    if (result === 'loss') break;
    if (result === 'win') run += 1;
  }
  return run;
}
/** Records from before win streaks work theirs out from the last battles. */
export const streakOf = (stats) => (Number.isFinite(stats?.streak) ? stats.streak : runOfWins(stats?.recent));

const DAY_MS = 86_400_000;
export const dayOf = (now) => new Date(now).toISOString().slice(0, 10);
/** The Monday of this week (Ghana time is UTC). */
export const weekOf = (now) => dayOf(now - ((new Date(now).getUTCDay() + 6) % 7) * DAY_MS);

/** Coins waiting for whoever beats this player next. */
export const bountyOn = (stats) => (stats?.bounty ?? []).reduce((sum, item) => sum + item.amount, 0);

/** What a room shows of a player before the battle: the last 5 results (newest first) and their win streak. */
export function formOf(stats, now) {
  return { last: (stats?.recent ?? []).slice(0, FORM_LENGTH).map((item) => item.result), streak: streakOf(stats), coinsToday: stats?.coinDay === dayOf(now), bounty: bountyOn(stats) };
}

/** This week's one-on-one score between a player and someone else: { wins, losses, draws } or null. */
export function weekAgainst(stats, uid, now) {
  return stats?.week?.of === weekOf(now) ? stats.week.with?.[uid] ?? null : null;
}

/** Is a revenge match against `uid` still open? */
export const revengeOpen = (stats, uid, now) => (stats?.revenge?.[uid]?.until ?? 0) > now;

// ── The weekly board: most wins since Monday, by class (owner, 2026-12-27) ──

/** Wins over the same person that count on the board each week, so two friends can't trade wins for the crown. */
export const BOARD_WINS_EACH = 5;
export const BOARD_TOP = 20;

/** The board (`battleBoards/{Monday}`) with a finished battle added. `classOf`: uid → class, for players new on it. */
export function addToBoard(board, room, classOf = {}) {
  const rows = { ...(board?.rows ?? {}) };
  for (const uid of room.players) {
    const { result } = historyEntry(room, uid);
    const old = rows[uid] ?? { wins: 0, losses: 0, draws: 0, beat: {}, cls: classOf[uid] ?? null };
    const row = { ...old, name: room.names?.[uid] ?? old.name ?? null, at: room.endedAt };
    if (result === 'loss') row.losses += 1;
    else if (result === 'draw') row.draws += 1;
    else {
      const rivals = rivalsOf(room, uid);
      if (rivals.some((rival) => (old.beat?.[rival] ?? 0) < BOARD_WINS_EACH)) {
        row.wins += 1;
        row.wonAt = room.endedAt;
      }
      row.beat = { ...(old.beat ?? {}), ...Object.fromEntries(rivals.map((rival) => [rival, (old.beat?.[rival] ?? 0) + 1])) };
    }
    rows[uid] = row;
  }
  return { of: weekOf(room.endedAt), rows };
}

/** Everyone with a win, best first: most wins, then fewest losses, then whoever got there first. */
export function rankBoard(board, cls = null) {
  return Object.entries(board?.rows ?? {})
    .filter(([, row]) => row.wins > 0 && (!cls || row.cls === cls))
    .sort(([a, x], [b, y]) => y.wins - x.wins || x.losses - y.losses || (x.wonAt ?? 0) - (y.wonAt ?? 0) || (a < b ? -1 : 1))
    .map(([uid, row], i) => ({ uid, name: row.name ?? null, wins: row.wins, losses: row.losses, draws: row.draws, place: i + 1 }));
}

/** Number 1 in their class right now: they wear the crown. */
export const wearsCrown = (board, uid) => {
  const cls = board?.rows?.[uid]?.cls;
  return Boolean(cls) && rankBoard(board, cls)[0]?.uid === uid;
};

/** The board as one learner sees it: a table per class with anyone on it, and one for everyone. */
export function boardFor(board, uid) {
  const classes = [...new Set(Object.values(board?.rows ?? {}).filter((row) => row.wins > 0 && row.cls).map((row) => row.cls))].sort();
  const table = (id, ranked) => ({ id, total: ranked.length, top: ranked.slice(0, BOARD_TOP), mine: ranked.find((row) => row.uid === uid) ?? null });
  return { myClass: board?.rows?.[uid]?.cls ?? null, tables: [...classes.map((id) => table(id, rankBoard(board, id))), table('all', rankBoard(board))] };
}

/** A finished battle, as one line of each player's history. `mine` and `theirs` are the sides' scores. */
export function historyEntry(room, uid) {
  const rivals = rivalsOf(room, uid);
  // Three players: the score to beat is the better of the other two.
  const best = [...rivals].sort((a, b) => teamScore(room, teamOf(room, b)) - teamScore(room, teamOf(room, a)))[0];
  const mates = membersOf(room, teamOf(room, uid)).filter((player) => player !== uid);
  const person = (player) => ({ uid: player, name: nameIn(room, player) });
  const them = modeOf(room) === 'duel' ? rivals[0] : best;
  return {
    id: room.id, at: room.endedAt, course: room.course?.name ?? '', count: room.count, difficulty: room.difficulty, mode: modeOf(room),
    with: them, withName: nameIn(room, them), against: rivals.map(person), mates: mates.map(person),
    mine: teamScore(room, teamOf(room, uid)), theirs: teamScore(room, teamOf(room, best)), result: resultFor(room, uid), xp: room.xp?.[uid] ?? 0,
  };
}

const MOST_RIVALS = 40;

/** A player's battle record after one more finished battle. */
export function addToStats(stats, room, uid) {
  const entry = historyEntry(room, uid);
  const base = { wins: 0, losses: 0, draws: 0, points: 0, played: 0, recent: [], ...(stats ?? {}) };
  if ((base.recent ?? []).some((item) => item.id === room.id)) return base;
  const now = room.endedAt;
  const bonuses = room.bonuses?.[uid] ?? [];
  const points = base.points + pointsFor(entry.result, room) + bonuses.reduce((sum, bonus) => sum + (bonus.points ?? 0), 0);
  const streak = entry.result === 'win' ? streakOf(base) + 1 : entry.result === 'loss' ? 0 : streakOf(base);
  const next = {
    ...base,
    played: base.played + 1,
    wins: base.wins + (entry.result === 'win' ? 1 : 0),
    losses: base.losses + (entry.result === 'loss' ? 1 : 0),
    draws: base.draws + (entry.result === 'draw' ? 1 : 0),
    points,
    tier: tierFor(points).id,
    streak,
    bestStreak: Math.max(base.bestStreak ?? 0, streak),
    // Whoever beat them collects it (server/battle-referee.mjs pays it from the record before this one).
    bounty: entry.result === 'loss' ? [] : base.bounty ?? [],
    recent: [entry, ...(base.recent ?? [])].slice(0, 15),
  };
  if (bonuses.some((bonus) => bonus.coins)) next.coinDay = dayOf(now);
  // Rival of the week and revenge are between two people, so only one-on-one battles count.
  if (entry.mode !== 'duel') return next;
  const them = entry.with;
  const of = weekOf(now);
  const others = base.week?.of === of ? base.week.with ?? {} : {};
  const before = others[them] ?? { wins: 0, losses: 0, draws: 0 };
  const line = {
    name: entry.withName ?? before.name ?? null,
    wins: before.wins + (entry.result === 'win' ? 1 : 0),
    losses: before.losses + (entry.result === 'loss' ? 1 : 0),
    draws: before.draws + (entry.result === 'draw' ? 1 : 0),
    at: now,
  };
  const kept = Object.entries({ ...others, [them]: line }).sort(([, a], [, b]) => b.at - a.at).slice(0, MOST_RIVALS);
  next.week = { of, with: Object.fromEntries(kept) };
  const open = Object.fromEntries(Object.entries(base.revenge ?? {}).filter(([, item]) => item.until > now));
  if (entry.result === 'win') delete open[them];
  // A revenge win settles it: losing to someone who was taking revenge opens no new one, so two
  // friends can't trade wins for the bonus all day.
  if (entry.result === 'loss' && !room.revenge?.includes(them)) open[them] = { name: entry.withName, until: now + REVENGE_MS };
  next.revenge = open;
  return next;
}
