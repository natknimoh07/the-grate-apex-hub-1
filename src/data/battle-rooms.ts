// XP battles (owner, 2026-10-26): a live room for two, three or four players, refereed by the server.
// The app never writes a score. It asks the server (api/battle.mjs) to create, accept,
// start and mark each tap, and watches the room the server writes (battleRooms/{id}).
// Rules: api/_battle-rules.mjs (shown in the app by data/battle-race-rules.ts).
//
// Battle data lives in grate-apex-4 (owner, 2026-12-12), beside scheduled mocks: one room
// listener while a battle page is open, and room plus stats listeners while Connect is open.
// If rules refuse a listener, the page asks the server for the data only while that screen
// is open. Without the grate-apex-4 web config, battles follow the older Live / grate-apex-3 route.
import { signInWithCustomToken } from 'firebase/auth';
import { collection, doc, onSnapshot, query, where, type Unsubscribe } from 'firebase/firestore';

import { type BankCourse, type BattleCount, type BattleDifficulty, type BattleMode, sideScore, type StakeKind, type WeekScore } from '@/data/battle-race-rules';
import { auth, db } from '@/lib/firebase';
import { activateAppDataFailover, ensureAppDataSignIn, watchAppDataRoute, type BattleDataRoute } from '@/data/app-data-failover';
import { liveQuizDb, liveQuizFirebaseConfigured } from '@/lib/live-quiz-firebase';
import { grateApex3Db } from '@/lib/grate-apex-3-firebase';
import { grateApex4Auth, grateApex4Db, grateApex4FirebaseConfigured } from '@/lib/grate-apex-4-firebase';
import { API_BASE, LIVE_SITE_LABEL, SITE_BASE } from '@/lib/live-site';

export type RaceStatus = 'invited' | 'lobby' | 'live' | 'done' | 'declined' | 'expired' | 'cancelled';
export type RaceSide = { pos: number; score: number; right: number; wrong: number; skipped: number; streak: number; best: number; marks: string; lastAt: number; finishedAt: number; completed: boolean; left: boolean; allIn?: number | null };
export type RaceQuestion = { id: string; topic: string; level: 'easy' | 'medium' | 'hard' | null; prompt: string; options: string[] };
export type RaceCourse = { kind: 'hb'; id: string; name: string; topicIds: string[]; topicNames: string[] };
export type RacePlayer = { uid: string; name: string | null };
export type RaceResult = 'win' | 'loss' | 'draw';
/** A player as the battle was made: the last 5 results (newest first) and their wins in a row. */
export type RaceForm = { last: RaceResult[]; streak: number; bounty?: number; crown?: boolean };
export type RaceBonus = { kind: 'win' | 'revenge' | 'breaker' | 'giant' | 'streak'; xp?: number; points?: number; coins?: number; against?: string; streak?: number };
/** Sudden death: one question, the first right answer wins. `past` keeps the ones played, with answers. */
export type RaceSudden = {
  round: number;
  players: string[];
  question: RaceQuestion;
  startAt: number;
  endsAt: number;
  picks: Record<string, { pick: number; right: boolean; at: number }>;
  past: { question: RaceQuestion; answer: number; winner: string | null }[];
};

// The optional fields are missing on battles from before 2026-12-27 (one on one only).
export type RaceRoom = {
  id: string;
  v?: number;
  mode?: BattleMode;
  teams?: Record<string, string>;
  names?: Record<string, string | null>;
  accepted?: Record<string, boolean>;
  declinedBy?: string | null;
  sudden?: RaceSudden | null;
  winners?: string[] | null;
  level?: string[] | null;
  bonuses?: Record<string, RaceBonus[]> | null;
  form?: Record<string, RaceForm> | null;
  /** One on one: this week's score before this battle, from the challenger's side. */
  week?: WeekScore | null;
  /** Who is playing for revenge. */
  revenge?: string[] | null;
  /** Extra rules the challenger picked: XP or Apex Coins each, raise or fold, all in. */
  stake?: number;
  stakeIn?: StakeKind;
  canRaise?: boolean;
  allInRule?: boolean;
  raise?: { by: string; to: string; answerBy: number; status: 'waiting' | 'matched' | 'folded' | 'off' } | null;
  folded?: string | null;
  /** XP or coins each player gets back at the end, their own set aside included. */
  pot?: Record<string, number> | null;
  /** Bounties the winners collect. */
  claims?: { target: string; total: number; each: number }[] | null;
  paidOut?: boolean;
  /** Cancelled at Ready: whose coins could not be set aside. */
  closedFor?: { reason: 'coins' | 'xp' | 'move' | 'day' | 'same'; uid: string } | null;
  players: string[];
  challenger: RacePlayer;
  opponent: RacePlayer;
  course: RaceCourse;
  count: BattleCount;
  difficulty: BattleDifficulty;
  note: string | null;
  status: RaceStatus;
  open: boolean;
  createdAt: number;
  expiresAt: number;
  acceptedAt: number;
  startAt: number;
  endedAt: number;
  ready: Record<string, boolean>;
  questions: RaceQuestion[];
  sides: Record<string, RaceSide>;
  winner: string | 'draw' | null;
  xp: Record<string, number> | null;
  answers: number[] | null;
  tiers: Record<string, string> | null;
  rematchOf: string | null;
  rematch: string | null;
};

export type RaceHistoryEntry = { id: string; at: number; course: string; count: number; difficulty: string; with: string; withName: string | null; mine: number; theirs: number; result: RaceResult; xp: number; mode?: BattleMode; against?: RacePlayer[]; mates?: RacePlayer[] };
export type RaceStats = { wins: number; losses: number; draws: number; points: number; played: number; tier?: string; recent: RaceHistoryEntry[]; streak?: number; bestStreak?: number; week?: { of: string; with: Record<string, WeekScore> }; revenge?: Record<string, { name: string | null; until: number }>; noStakes?: boolean; bounty?: { amount: number }[]; placed?: Record<string, { amount: number; at: number; name: string | null }> };
export type AnswerResult = { right: boolean; skip: boolean; correct: number; gained?: number; score: number; streak: number };

export class BattleServerError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// The server's clock minus this device's: the countdown and the 5-minute expiry use the server's time.
let clockOffset = 0;
export const serverNow = () => Date.now() + clockOffset;

async function call<T>(action: string, body: Record<string, unknown> = {}): Promise<T> {
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) throw new BattleServerError(401, 'Sign in to battle.');
  let response: Response;
  const sentAt = Date.now();
  try {
    response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action, ...body }),
    });
  } catch {
    throw new BattleServerError(0, 'No connection to the battle server. Check your internet and try again.');
  }
  const data = await response.json().catch(() => null);
  if (!data) {
    // A local preview (expo start) has no api/ functions.
    throw new BattleServerError(response.status, `Battles are refereed by the server, which runs on the live app (${LIVE_SITE_LABEL}).`);
  }
  if (typeof data.now === 'number') clockOffset = data.now - (sentAt + Date.now()) / 2;
  if (!response.ok) throw new BattleServerError(response.status, String(data.error ?? 'The battle server had a problem. Try again.'));
  return data as T;
}

export type CreateRace = {
  mode?: BattleMode;
  /** One on one. */
  opponent?: { uid: string };
  /** Tag team: my teammate. */
  partner?: { uid: string };
  /** Triple threat and tag team: the two against me. */
  opponents?: { uid: string }[];
  course: RaceCourse;
  count: BattleCount;
  difficulty: BattleDifficulty;
  rematchOf?: string | null;
  stake?: number;
  stakeIn?: StakeKind;
  canRaise?: boolean;
  allIn?: boolean;
};

export const createRace = (input: CreateRace) => call<{ room: RaceRoom }>('create', input).then((reply) => reply.room);
// Invites answered on this device, wherever that was, so the pop-up does not offer them again.
let answered: readonly string[] = [];
const answeredListeners = new Set<() => void>();
export const answeredInvites = () => answered;
export const watchAnsweredInvites = (listener: () => void) => { answeredListeners.add(listener); return () => { answeredListeners.delete(listener); }; };
const answerInvite = (action: 'accept' | 'decline') => (id: string) => call<{ room: RaceRoom }>(action, { id }).then((reply) => {
  answered = [...answered, id];
  answeredListeners.forEach((listener) => listener());
  return reply.room;
});
export const acceptRace = answerInvite('accept');
export const declineRace = answerInvite('decline');
export const readyRace = (id: string) => call<{ room: RaceRoom }>('ready', { id }).then((reply) => reply.room);
export const leaveRace = (id: string) => call<{ room: RaceRoom }>('leave', { id }).then((reply) => reply.room);
export const getRace = (id: string) => call<{ room: RaceRoom }>('get', { id }).then((reply) => reply.room);
export const myRaces = () => call<{ rooms: RaceRoom[]; stats: RaceStats | null }>('mine');
export const syncBattleBlockListToLive = (blockedIds: readonly string[]) =>
  call<{ saved: boolean }>('sync-block-list', { blockedIds });

/** Seeds this signed-in learner's known blocks in the battle database without clearing existing entries. */
export const seedBattleBlockListToLive = (blockedIds: readonly string[]) =>
  call<{ saved: boolean }>('seed-block-list', { blockedIds });

export type BoardRow = { uid: string; name: string | null; wins: number; losses: number; draws: number; place: number };
/** One table of the weekly board: a class ("HB2"), or "all". */
export type BoardTable = { id: string; total: number; top: BoardRow[]; mine: BoardRow | null };
/** Most battle wins since Monday. Asked for only when the board is opened. */
export const loadBattleBoard = () => call<{ of: string; myClass: string | null; tables: BoardTable[] }>('board');

export type BattleForm = { last: RaceResult[]; streak: number; tier: string; played: number; crown: boolean; week: { wins: number; losses: number } | null };
const forms = new Map<string, { at: number; form: Promise<BattleForm> }>();
/** Someone's battle form for their profile (kept for two minutes). */
export function battleFormOf(uid: string): Promise<BattleForm> {
  const kept = forms.get(uid);
  if (kept && Date.now() - kept.at < 120_000) return kept.form;
  const form = call<BattleForm>('record', { uid });
  forms.set(uid, { at: Date.now(), form });
  form.catch(() => forms.delete(uid));
  return form;
}

/** Marks one answer (an option index, or 'skip') to my current question. */
export const answerRace = (id: string, index: number, pick: number | 'skip') =>
  call<{ room: RaceRoom; result: AnswerResult }>('answer', { id, index, pick });

/** Raise or fold: double the stake, then match it or fold. */
export const raiseRace = (id: string) => call<{ room: RaceRoom }>('raise', { id }).then((reply) => reply.room);
export const answerRaise = (id: string, match: boolean) => call<{ room: RaceRoom }>(match ? 'match' : 'fold', { id }).then((reply) => reply.room);
/** All in on my next question, before I see it. */
export const goAllIn = (id: string, index: number) => call<{ room: RaceRoom }>('allin', { id, index }).then((reply) => reply.room);

/** Whether others may ask me to play for coins or put a bounty on me. */
export const setStakesOff = (off: boolean) => call<{ stats: RaceStats }>('stakes', { off }).then((reply) => reply.stats);
export const placeBounty = (uid: string, amount: number, name: string) => call<{ stats: RaceStats; bounty: number }>('bounty', { uid, amount, name });
export const takeBountyBack = (uid: string) => call<{ stats: RaceStats; back: number }>('bounty-back', { uid });

/** What each player had set aside at the start: the stake, and room for one raise. */
export const raceHold = (room: RaceRoom) => (room.stake ?? 0) * (room.canRaise ? 2 : 1);
/** What each player is playing for now. */
export const raceStake = (room: RaceRoom) => (room.stake ?? 0) * (room.raise?.status === 'matched' ? 2 : 1);

/** My one pick on a sudden death question. */
export const answerSudden = (id: string, round: number, pick: number) =>
  call<{ room: RaceRoom; result: { right: boolean; correct: number } }>('sudden', { id, round, pick });

/** Leaving the page mid-battle (best effort, also when the tab is closing). */
export function leaveRaceSoon(id: string) {
  void leaveRace(id).catch(() => undefined);
}

const denied = (error: unknown) => (error as { code?: string })?.code === 'permission-denied';

type BattleTarget = 'primary' | BattleDataRoute | 'grate-apex-4';

let battleSignIn: { uid: string; done: Promise<void> } | null = null;

/** Signs this learner in to grate-apex-4 (once per account) so the battle listeners can read. */
async function ensureBattleSignIn(): Promise<void> {
  await auth.authStateReady();
  const uid = auth.currentUser?.uid;
  if (!uid) throw new BattleServerError(401, 'Sign in to battle.');
  if (battleSignIn?.uid === uid) return battleSignIn.done;
  const done = (async () => {
    await grateApex4Auth.authStateReady();
    if (grateApex4Auth.currentUser?.uid === uid) return;
    const { customToken } = await call<{ customToken: string }>('grate-apex-4-client-token');
    await signInWithCustomToken(grateApex4Auth, customToken);
  })();
  battleSignIn = { uid, done };
  done.catch(() => { if (battleSignIn?.done === done) battleSignIn = null; });
  return done;
}

const battleDb = (target: BattleTarget) => target === 'grate-apex-4'
  ? grateApex4Db
  : target === 'grate-apex-3' ? grateApex3Db : target === 'live' ? liveQuizDb : db;

/** grate-apex-4 when its web config is set; otherwise the older shared route. */
function followBattleData(start: (target: BattleTarget) => void): Unsubscribe {
  if (grateApex4FirebaseConfigured) {
    start('grate-apex-4');
    return () => {};
  }
  return watchAppDataRoute(({ battleRoute }) => start(liveQuizFirebaseConfigured ? battleRoute : 'primary'));
}

/** Only the older route switches to grate-apex-3 when it runs out of reads; grate-apex-4 waits for the reset. */
const reportQuota = (error: unknown, target: BattleTarget) => {
  if ((error as { code?: string })?.code === 'resource-exhausted' && target !== 'grate-apex-3' && target !== 'grate-apex-4') {
    void activateAppDataFailover('live', 'battle').catch(() => {});
  }
};

/** Signs in to the project a listener needs; grate-apex-4 falls back to the server if that fails. */
function signInFor(target: BattleTarget, subscribe: () => void, onServer: () => void, onFail: (error: unknown) => void) {
  if (target === 'grate-apex-4') void ensureBattleSignIn().then(subscribe).catch(onServer);
  else if (target !== 'primary') void ensureAppDataSignIn().then(subscribe).catch(onFail);
  else subscribe();
}

/**
 * Follows one room in the dedicated battle database. If its rules are not published yet, it asks
 * the server every 2.5 seconds instead (only while the battle page is open).
 */
export function watchRace(id: string, onRoom: (room: RaceRoom) => void, onError: (error: unknown) => void): Unsubscribe {
  let poll: ReturnType<typeof setInterval> | null = null;
  let stopped = false;
  let mode: BattleTarget | 'server' | null = null;
  let stopRoom: Unsubscribe | null = null;
  const stopCurrent = () => {
    stopRoom?.();
    stopRoom = null;
    if (poll) clearInterval(poll);
    poll = null;
  };
  const ask = () => getRace(id).then((room) => { if (!stopped) onRoom(room); }).catch((error) => { if (!stopped) onError(error); });
  const startServer = () => {
    if (stopped || mode === 'server') return;
    stopCurrent();
    mode = 'server';
    void ask();
    poll = setInterval(() => void ask(), 2_500);
  };
  const startDatabase = (target: BattleTarget) => {
    if (stopped || mode === target) return;
    stopCurrent();
    mode = target;
    const generation = target;
    const subscribe = () => {
      if (stopped || mode !== generation) return;
      const targetDb = battleDb(target);
      stopRoom = onSnapshot(doc(targetDb, 'battleRooms', id), (snap) => {
        if (snap.exists()) onRoom(snap.data() as RaceRoom);
      }, (error) => {
        reportQuota(error, target);
        if (!denied(error)) return onError(error);
        return startServer();
      });
    };
    signInFor(target, subscribe, startServer, (error) => { if (!stopped) onError(error); });
  };
  const stopRoute = followBattleData(startDatabase);
  return () => {
    stopped = true;
    stopCurrent();
    stopRoute();
  };
}

/**
 * My open rooms and my record, live while Connect is on screen. Without the published
 * rules it asks the server once (and again when `refresh` is called after an action).
 */
export function watchMyRaces(uid: string, onRooms: (rooms: RaceRoom[]) => void, onStats: (stats: RaceStats | null) => void, onError: (error: unknown) => void) {
  let stopped = false;
  let mode: BattleTarget | 'server' | null = null;
  let stopRooms: Unsubscribe | null = null;
  let stopStats: Unsubscribe | null = null;
  let poll: ReturnType<typeof setInterval> | null = null;
  let generation = 0;
  const stopCurrent = () => {
    generation += 1;
    stopRooms?.();
    stopStats?.();
    stopRooms = null;
    stopStats = null;
    if (poll) clearInterval(poll);
    poll = null;
  };
  const ask = () => myRaces().then(({ rooms, stats }) => {
    if (stopped) return;
    onRooms(rooms);
    onStats(stats);
  }).catch((error) => { if (!stopped) onError(error); });
  const startServer = () => {
    if (stopped || mode === 'server') return;
    stopCurrent();
    mode = 'server';
    void ask();
    poll = setInterval(() => void ask(), 2_500);
  };
  const startDatabase = (target: BattleTarget) => {
    if (stopped || mode === target) return;
    stopCurrent();
    mode = target;
    const currentGeneration = generation;
    const subscribe = () => {
      if (stopped || mode !== target || generation !== currentGeneration) return;
      const targetDb = battleDb(target);
      // Only the rooms still open: it used to read every battle this learner ever played each time the card
      // showed. A database that can't answer that without its own index refuses it (no reads), and is asked as before.
      const listen = (openOnly: boolean): (() => void) => onSnapshot(query(collection(targetDb, 'battleRooms'), where('players', 'array-contains', uid), ...(openOnly ? [where('open', '==', true)] : [])), (snap) => {
        onRooms(snap.docs.map((item) => item.data() as RaceRoom).filter((room) => room.open).sort((a, b) => b.createdAt - a.createdAt));
      }, (error) => {
        if (openOnly && (error as { code?: string }).code === 'failed-precondition' && !stopped && mode === target && generation === currentGeneration) {
          stopRooms = listen(false);
          return;
        }
        if (denied(error)) return startServer();
        reportQuota(error, target);
        onError(error);
      });
      stopRooms = listen(true);
      stopStats = onSnapshot(doc(targetDb, 'battleStats', uid), (snap) => onStats(snap.exists() ? (snap.data() as RaceStats) : null), (error) => {
        if (denied(error)) return startServer();
        reportQuota(error, target);
        onError(error);
      });
    };
    signInFor(target, subscribe, startServer, (error) => { if (!stopped) onError(error); });
  };
  const stopRoute = followBattleData(startDatabase);
  return {
    stop() {
      stopped = true;
      stopCurrent();
      stopRoute();
    },
    /** After an action: the listeners update themselves; the fallback asks again. */
    refresh() {
      if (mode === 'server') void ask();
    },
  };
}

let bankIndex: Promise<BankCourse[]> | null = null;

/** Every course's battle topics and how many questions each has (public/battle-bank/index.json). */
export function loadBattleIndex(): Promise<BankCourse[]> {
  bankIndex ??= fetch(`${SITE_BASE}/battle-bank/index.json`)
    .then((response) => {
      if (!response.ok) throw new Error('The battle topics could not be loaded.');
      return response.json() as Promise<{ courses: BankCourse[] }>;
    })
    .then((index) => index.courses)
    .catch((error) => {
      bankIndex = null;
      throw error;
    });
  return bankIndex;
}

/** One side of a battle: a player, or a tag team. */
export type RaceTeam = { id: string; players: RacePlayer[]; score: number; mine: boolean; result: RaceResult | null };

export const raceMode = (room: RaceRoom): BattleMode => room.mode ?? 'duel';
const teamOf = (room: RaceRoom, uid: string) => room.teams?.[uid] ?? (uid === room.players[0] ? 'a' : 'b');

/** win, loss or draw for one player of a finished battle. */
export function raceResult(room: RaceRoom, uid: string): RaceResult | null {
  if (room.status !== 'done') return null;
  if (room.winner === 'draw') return !room.level || room.level.includes(uid) ? 'draw' : 'loss';
  return (room.winners ?? [room.winner]).includes(uid) ? 'win' : 'loss';
}

/** The room from one player's side: me, my teammates, my rivals, and every side with its score (mine first). */
export function raceView(room: RaceRoom, uid: string) {
  const people: RacePlayer[] = room.players.map((id) => ({ uid: id, name: room.names?.[id] ?? (room.challenger.uid === id ? room.challenger.name : room.opponent.uid === id ? room.opponent.name : null) }));
  const myTeam = teamOf(room, uid);
  const me = people.find((person) => person.uid === uid) ?? people[0];
  const mates = people.filter((person) => person.uid !== uid && teamOf(room, person.uid) === myTeam);
  const rivals = people.filter((person) => teamOf(room, person.uid) !== myTeam);
  const ids = [...new Set([myTeam, ...room.players.map((id) => teamOf(room, id))])];
  const teams: RaceTeam[] = ids.map((id) => {
    const players = id === myTeam ? [me, ...mates] : people.filter((person) => teamOf(room, person.uid) === id);
    return { id, players, score: sideScore(players.map((person) => room.sides[person.uid]), room.count), mine: id === myTeam, result: raceResult(room, players[0].uid) };
  });
  return { me, mates, rivals, people, teams, mine: room.sides[uid], iAmChallenger: room.challenger.uid === uid, result: raceResult(room, uid) };
}

/** The same people in the same places again, for a rematch. */
export function samePlayers(room: RaceRoom, uid: string): Pick<CreateRace, 'mode' | 'opponent' | 'partner' | 'opponents'> {
  const { mates, rivals } = raceView(room, uid);
  const only = ({ uid: id }: RacePlayer) => ({ uid: id });
  const mode = raceMode(room);
  if (mode === 'duel') return { mode, opponent: only(rivals[0]) };
  return { mode, opponents: rivals.map(only), ...(mode === 'tag' ? { partner: only(mates[0]) } : {}) };
}
