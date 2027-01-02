import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Confetti } from '@/components/confetti';
import { Rule } from '@/components/learning/apex-arena';
import { Answers, CORNERS, LETTERS, panel, Portrait, RaceBar, Versus } from '@/components/social/battle-arena-parts';
import { useHoldBoostOffer } from '@/components/boost-offer';
import { ShareWin } from '@/components/social/battle-share-win';
import { arena, ArenaCount, ArenaText, BattlePicture, BattleStage, VictoryRays } from '@/components/social/battle-stage';
import { useUsernames } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Disclosure } from '@/components/ui/disclosure';
import { LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { setPendingXpReward } from '@/components/xp-toast';
import { canHover, webData, webStyle } from '@/components/ui/web';
import { ARENA_COLORS, GOLD } from '@/data/battle-arena-colors';
import { type BattleMusic, comboCall, comboSound, heat, raceMusic } from '@/data/battle-mood';
import { BATTLE_RULES, battleSummary, difficultyName, modeName, pointsByQuestion, stakeWord, streakLine } from '@/data/battle-race-rules';
import {
  acceptRace, type AnswerResult, answerRace, answerRaise, answerSudden, createRace, declineRace, getRace, goAllIn, leaveRace, leaveRaceSoon, placeBounty, type RaceBonus, raceHold, raceMode, type RacePlayer,
  type RaceRoom, type RaceSide, raceStake, type RaceTeam, raceView, raiseRace, readyRace, samePlayers, serverNow, watchRace,
} from '@/data/battle-rooms';
import { winCard } from '@/data/battle-win-rules';
import { boostTag } from '@/data/learning/powerups';
import { awardXp } from '@/data/progress';
import { useAuth } from '@/hooks/use-auth';
import { battleSound, useBattleMusic } from '@/lib/battle-sound';
import { answerBuzz } from '@/lib/feedback';
import { friendlyError } from '@/lib/errors';
import { announceRace } from '@/lib/web-push';

// /social/battle?room=… — an XP battle (owner, 2026-10-26): a live room for
// two, three (triple threat) or four (tag team, owner 2026-12-27).
// Invite (5 minutes for everyone to accept) → lobby (all press Ready, each player's last
// 5 battles under their name) → 3 · 2 · 1 → race through the same questions: a tap is
// marked by the server at once and the next question follows. Right +5 (more in a combo),
// wrong −2, skip 0 → level on XP: sudden death → results, the answers, XP earned, a rematch.
// The look (owner, 2026-12-30) is the arena: battle-stage.tsx (the stage), battle-arena-parts.tsx (fighters,
// race, answers), lib/battle-sound.ts (music and sounds).

const FEEDBACK_MS = 650;
const CALL_MS = 1_250;

/** Re-renders every `ms` while `on` (for countdowns). */
function useTicker(on: boolean, ms = 250) {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!on) return;
    const timer = setInterval(() => setTick((tick) => tick + 1), ms);
    return () => clearInterval(timer);
  }, [on, ms]);
}

const clock = (ms: number) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

const at = (name: string | null | undefined) => (name ? `@${name}` : 'your rival');
/** "25 XP" or "25 coins". */
const inStake = (room: RaceRoom, amount: number) => `${amount} ${stakeWord(room.stakeIn)}`;
/** "@ama", "@ama and @kofi". */
const list = (people: readonly RacePlayer[]) => people.map((person) => at(person.name)).join(' and ');
const others = (room: RaceRoom, uid: string) => room.players.filter((player) => player !== uid);

/** Tells every other player's phone (best effort). */
function announceAll(kind: 'race' | 'race-result', room: RaceRoom, to: readonly string[]) {
  for (const uid of to) void announceRace(kind, room.id, uid);
}

export function BattleRoomScreen({ roomId }: { roomId: string }) {
  const { user } = useAuth();
  const uid = user?.uid ?? '';
  const [room, setRoom] = useState<RaceRoom | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  // A name the challenge did not carry is read from that player's profile, so nobody shows as "opponent".
  const people = useMemo(() => (room ? raceView(room, uid).people : []), [room, uid]);
  const nameOf = useUsernames(people);
  useBattleMusic(room?.players.includes(uid) ? musicFor(room, uid) : 'off');
  // A boost is offered before the race (the invitation, the lobby), never over it or on its result.
  useHoldBoostOffer(room?.status === 'live' || room?.status === 'done');

  // One live listener on the room, only while this page is on screen.
  useFocusEffect(useCallback(() => {
    if (!uid) return;
    setError(null);
    return watchRace(roomId, (next) => setRoom((current) => newer(current, next)), (problem) => setError(friendlyError(problem, 'The battle could not be loaded.')));
  }, [roomId, uid]));

  const act = useCallback(async (name: string, run: () => Promise<RaceRoom | void>) => {
    setBusy(name);
    setError(null);
    try {
      const next = await run();
      if (next) setRoom((current) => newer(current, next));
    } catch (problem) {
      setError(friendlyError(problem, 'That did not work. Try again.'));
    } finally {
      setBusy(null);
    }
  }, []);

  if (!uid) return <LoadingState label="Signing in…" />;
  if (!room) {
    return (
      <BattleStage mood="calm">
        {error ? (
          <View style={styles.center}>
            <ArenaText size={30}>Battle unavailable</ArenaText>
            <Text style={styles.muted}>{error}</Text>
            <Button label="Back to Connect" variant="apex" onPress={() => router.replace('/social')} />
          </View>
        ) : <Text style={styles.muted}>Opening the battle room…</Text>}
      </BattleStage>
    );
  }
  if (!room.players.includes(uid)) {
    return (
      <BattleStage mood="calm">
        <View style={styles.center}>
          <ArenaText size={30}>This battle is not yours</ArenaText>
          <Button label="Back to Connect" variant="apex" onPress={() => router.replace('/social')} />
        </View>
      </BattleStage>
    );
  }

  const apply = (next: RaceRoom) => setRoom((current) => newer(current, next));
  const named: RaceRoom = { ...room, names: Object.fromEntries(people.map((person) => [person.uid, nameOf(person.uid, person.name) ?? (person.uid === uid ? user?.profile?.username ?? null : null)])) };
  const shared = { room: named, uid, busy, error, act, apply };
  if (room.status === 'invited') return <Invite {...shared} />;
  if (room.status === 'lobby') return <Lobby {...shared} />;
  if (room.status === 'live') return <Live {...shared} />;
  if (room.status === 'done') return <Results {...shared} />;
  return <Closed {...shared} />;
}

/** The strings while people gather, the drums once the race is on, everything on a combo and at the end. */
function musicFor(room: RaceRoom, uid: string): BattleMusic {
  if (room.status === 'invited' || room.status === 'lobby') return 'lobby';
  if (room.status !== 'live') return 'off';
  if (room.sudden) return 'blaze';
  const mine = room.sides[uid];
  return mine.finishedAt ? 'race' : raceMusic(mine.streak, mine.pos, room.count);
}

/** The listener and the server's replies can arrive in any order: keep the one further along. */
function newer(current: RaceRoom | null, next: RaceRoom) {
  if (!current || current.id !== next.id) return next;
  const order = ['invited', 'lobby', 'live', 'done'];
  const rank = (room: RaceRoom) => (order.includes(room.status) ? order.indexOf(room.status) : 9);
  if (rank(next) < rank(current) && rank(current) !== 9) return current;
  const sudden = (room: RaceRoom) => (room.sudden ? 1000 + room.sudden.round * 10 + Object.keys(room.sudden.picks).length : 0);
  const progress = (room: RaceRoom) => sudden(room) + room.players.reduce((sum, player) => sum + (room.sides[player]?.pos ?? 0) + (room.sides[player]?.finishedAt ? 1 : 0), 0)
    + Object.values(room.ready ?? {}).filter(Boolean).length + Object.values(room.accepted ?? {}).filter(Boolean).length + (room.rematch ? 1 : 0)
    + (room.raise ? (room.raise.status === 'waiting' ? 1 : 2) : 0) + room.players.filter((player) => Number.isInteger(room.sides[player]?.allIn)).length + (room.claims ? 1 : 0) + (room.paidOut ? 1 : 0);
  return rank(next) === rank(current) && progress(next) < progress(current) ? current : next;
}

type Shared = {
  room: RaceRoom;
  uid: string;
  busy: string | null;
  error: string | null;
  act: (name: string, run: () => Promise<RaceRoom | void>) => Promise<void>;
  /** A room the server just sent back (newer than the listener's, often). */
  apply: (room: RaceRoom) => void;
};

/** This week's one-on-one score, and what is at stake before the first question. */
function Stakes({ room, uid }: Pick<Shared, 'room' | 'uid'>) {
  const { rivals, iAmChallenger } = raceView(room, uid);
  const lines: string[] = [];
  if (room.stake) lines.push(`${room.stake} ${room.stakeIn === 'xp' ? 'XP' : 'Apex Coins'} each. ${raceMode(room) === 'tag' ? 'The winning team shares' : 'The winner takes'} all ${room.stake * room.players.length}`);
  for (const rival of rivals) {
    const bounty = room.form?.[rival.uid]?.bounty;
    if (bounty) lines.push(`Bounty on ${at(rival.name)}: ${bounty} Apex Coins for beating them`);
  }
  if (room.week) {
    const [mine, theirs] = iAmChallenger ? [room.week.wins, room.week.losses] : [room.week.losses, room.week.wins];
    lines.push(`This week: You ${mine}, ${at(rivals[0].name)} ${theirs}`);
  }
  for (const player of room.revenge ?? []) {
    lines.push(player === uid ? `Revenge match: win for +${BATTLE_RULES.revenge} XP more` : `${at(rivals.find((rival) => rival.uid === player)?.name)} is here for revenge`);
  }
  const onFire = rivals.find((rival) => (room.form?.[rival.uid]?.streak ?? 0) >= BATTLE_RULES.flameFrom);
  if (onFire) lines.push(`${at(onFire.name)} has won ${room.form![onFire.uid].streak} in a row. End it for +${BATTLE_RULES.breaker} XP`);
  if (!lines.length) return null;
  return <View {...arena('up', { '--d': '.55s' })}><View style={styles.stakes}>{lines.map((line) => <Text key={line} style={styles.stake}>{line}</Text>)}</View></View>;
}

/** What this battle is, at a glance. */
function MatchChips({ room }: Pick<Shared, 'room'>) {
  const topics = room.course.topicNames ?? [];
  const chips = [
    `${room.count} questions`,
    difficultyName(room.difficulty),
    topics.length ? (topics.length > 2 ? `${topics.length} topics` : topics.join(', ')) : 'All topics',
    room.stake ? `${inStake(room, room.stake)} each` : null,
    room.canRaise ? 'Raise or fold' : null,
    room.allInRule ? 'All in' : null,
  ].filter((chip): chip is string => Boolean(chip));
  return <View style={styles.chips}>{chips.map((chip) => <View key={chip} style={styles.chip}><Text style={styles.chipText}>{chip}</Text></View>)}</View>;
}

/** What it is about, over everything else on the page. */
function Banner({ over, title }: { over: string; title: string }) {
  return (
    <View style={styles.banner}>
      <Text style={styles.kicker}>{over}</Text>
      <ArenaText size={title.length > 16 ? 25 : 32} glow>{title.toUpperCase()}</ArenaText>
    </View>
  );
}

function RulesList({ room }: Pick<Shared, 'room'>) {
  const mode = raceMode(room);
  const [five, three] = BATTLE_RULES.combo;
  return (
    <Disclosure title="How it works" style={styles.rules}>
     <View style={styles.rulesInner}>
      <Rule text={`${room.count} questions · ${difficultyName(room.difficulty)} · ${room.course.name}${room.course.topicNames?.length ? ` (${room.course.topicNames.slice(0, 4).join(', ')}${room.course.topicNames.length > 4 ? '…' : ''})` : ''}`} />
      {mode === 'triple' ? <Rule text="Triple threat: everyone for themselves, one winner" /> : null}
      {mode === 'tag' ? <Rule text="Tag team: each question scores your team the average of your two answers. Both right 5, one right and one skip 2.5, one right and one wrong 2, both skip 0, both wrong −2" /> : null}
      <Rule text={`Right +${BATTLE_RULES.right} XP, wrong −${-BATTLE_RULES.wrong}, skip 0. Answers are marked at once and the next one follows`} />
      <Rule text={`Combo: from ${three.from} right in a row each is worth +${three.xp}, from ${five.from} it is +${five.xp}. A wrong answer or a skip ends it`} />
      <Rule text="Most XP wins. Level on XP? Sudden death: one more question, first right answer wins" />
      <Rule text={`Leaving the room, or ${BATTLE_RULES.idleSeconds} seconds without answering, finishes you where you are`} />
      <Rule text={`Keep the XP from your own answers. ${mode === 'tag' ? 'Each winner' : 'The winner'} gets +${BATTLE_RULES.winBonus} more`} />
      {room.stake ? <Rule text={`Winner takes all: ${inStake(room, room.stake)} each. A draw gives everyone theirs back`} /> : null}
      {room.canRaise ? <Rule text={`Raise or fold: once, from halfway, either of you can double the stake to ${room.stake! * 2}. The other has ${BATTLE_RULES.raiseSeconds} seconds to match it, or folds and loses the first ${room.stake}. ${inStake(room, room.stake! * 2)} are set aside at the start, and what is not used comes back`} /> : null}
      {room.allInRule ? <Rule text={`All in: once, before you see your next question. Right +${BATTLE_RULES.allInRight} XP, wrong −${-BATTLE_RULES.allInWrong}, and no skipping it`} /> : null}
      {room.note ? <Rule text={room.note} /> : null}
     </View>
    </Disclosure>
  );
}

function Invite({ room, uid, busy, error, act }: Shared) {
  useTicker(true, 500);
  const { mates, rivals, iAmChallenger } = raceView(room, uid);
  const mode = raceMode(room);
  const left = room.expiresAt - serverNow();
  const waiting = raceView(room, uid).people.filter((person) => person.uid !== room.challenger.uid && !room.accepted?.[person.uid]);
  const inAlready = iAmChallenger || room.accepted?.[uid] === true;
  const host = at(room.names?.[room.challenger.uid]);
  const lead = inAlready
    ? `Waiting for ${list(waiting)} to accept.`
    : mode === 'tag'
      ? (mates.some((mate) => mate.uid === room.challenger.uid) ? `${host} wants you on their team against ${list(rivals)}.` : `${host} and ${list(rivals.filter((rival) => rival.uid !== room.challenger.uid))} want to battle you and ${list(mates)}.`)
      : mode === 'triple' ? `${host} wants a triple threat with you and ${list(rivals.filter((rival) => rival.uid !== room.challenger.uid))}.` : `${host} wants to battle you.`;
  const share = Math.max(0, Math.min(1, left / (BATTLE_RULES.inviteMinutes * 60_000)));
  return (
    <BattleStage footer={(
      <>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {inAlready ? (
          <Button label={iAmChallenger ? 'Withdraw challenge' : 'Pull out'} onDark variant="ghost" fullWidth loading={busy === 'decline'} onPress={() => void act('decline', () => declineRace(room.id))} />
        ) : (
          <>
            <Button label={room.stake ? `Accept for ${inStake(room, room.stake)}` : 'Accept the challenge'} variant="apex" size="lg" fullWidth loading={busy === 'accept'} onPress={() => { battleSound('ready'); void act('accept', async () => {
              const next = await acceptRace(room.id);
              void announceRace('race-accepted', room.id, room.challenger.uid);
              return next;
            }); }} />
            <Button label="Decline" onDark variant="ghost" fullWidth loading={busy === 'decline'} onPress={() => void act('decline', () => declineRace(room.id))} />
          </>
        )}
      </>
    )}>
      <Banner over={`${iAmChallenger ? 'Challenge sent' : 'You have been challenged'}${mode === 'duel' ? '' : ` · ${modeName(mode)}`}`} title={room.course.name} />
      <Versus room={room} uid={uid} status={mode === 'duel' ? undefined : 'accepted'} />
      <MatchChips room={room} />
      <Stakes room={room} uid={uid} />
      <View style={styles.wait}>
        <Text style={styles.lead}>{lead}</Text>
        <View style={styles.fuse}><View style={[styles.fuseLeft, { width: `${share * 100}%` }]} /></View>
        <Text style={styles.muted} accessibilityLiveRegion="polite">{left > 0 ? `Expires in ${clock(left)}` : 'Expiring…'}</Text>
      </View>
      <RulesList room={room} />
    </BattleStage>
  );
}

function Lobby({ room, uid, busy, error, act }: Shared) {
  useTicker(true, 1000);
  const iAmReady = room.ready?.[uid] === true;
  const waiting = raceView(room, uid).people.filter((person) => !room.ready?.[person.uid]);
  const mode = raceMode(room);
  // A gong for each player who is set.
  const set = room.players.filter((player) => room.ready?.[player]).length;
  const heard = useRef(set);
  useEffect(() => {
    if (set > heard.current) battleSound('ready');
    heard.current = set;
  }, [set]);
  return (
    <BattleStage footer={(
      <>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {!iAmReady ? <Button label="I'm ready" variant="apex" size="lg" fullWidth trailing="⚔" loading={busy === 'ready'} onPress={() => void act('ready', () => readyRace(room.id))} /> : null}
        <Button label="Leave room" onDark variant="ghost" fullWidth loading={busy === 'leave'} onPress={() => void act('leave', async () => {
          await leaveRace(room.id);
          router.replace('/social');
        })} />
      </>
    )}>
      <Banner over={mode === 'duel' ? 'Battle room' : modeName(mode)} title={room.course.name} />
      <Versus room={room} uid={uid} status="ready" />
      <MatchChips room={room} />
      <Stakes room={room} uid={uid} />
      <View style={styles.wait}><Text style={styles.lead}>{iAmReady ? `Waiting for ${list(waiting)} to press Ready.` : 'Press Ready when you are set. You start together.'}</Text></View>
      <RulesList room={room} />
    </BattleStage>
  );
}

/**
 * Nobody writes to the room when a player goes quiet or a sudden death question times out, so the
 * players still here ask the server once that moment has passed (again every 5 seconds until it moves on).
 */
function useOverdue(room: RaceRoom, waiting: boolean, apply: Shared['apply']) {
  const due = room.sudden
    ? room.sudden.endsAt
    : room.raise?.status === 'waiting'
      ? room.raise.answerBy
    : waiting
      ? Math.min(...room.players.map((player) => room.sides[player]).filter((side) => !side.finishedAt).map((side) => Math.max(side.lastAt, room.startAt) + BATTLE_RULES.idleSeconds * 1000))
      : Infinity;
  const latest = useRef(apply);
  useEffect(() => { latest.current = apply; });
  useEffect(() => {
    if (!Number.isFinite(due)) return;
    let timer: ReturnType<typeof setTimeout>;
    let live = true;
    const ask = () => {
      void getRace(room.id).then((next) => { if (live) latest.current(next); }).catch(() => undefined);
      timer = setTimeout(ask, 5_000);
    };
    timer = setTimeout(ask, Math.max(0, due - serverNow()) + 400 + Math.random() * 800);
    return () => { live = false; clearTimeout(timer); };
  }, [due, room.id]);
}

function Live(props: Shared) {
  const { room, uid, apply } = props;
  const before = serverNow() < room.startAt;
  useTicker(before, 100);
  const { mine } = raceView(room, uid);
  const mountedAt = useRef(Date.now());

  // Leaving the page mid-battle finishes you where you are (owner's rule). Going to
  // another app is covered by the server: 90 seconds without an answer finishes you too.
  const finished = Boolean(mine?.finishedAt);
  const playing = useRef(false);
  playing.current = !finished || Boolean(room.sudden?.players.includes(uid));
  useOverdue(room, finished, apply);
  useFocusEffect(useCallback(() => {
    const leaveOnClose = () => leaveRaceSoon(room.id);
    if (Platform.OS === 'web' && typeof window !== 'undefined') window.addEventListener('pagehide', leaveOnClose);
    return () => {
      if (Platform.OS === 'web' && typeof window !== 'undefined') window.removeEventListener('pagehide', leaveOnClose);
      if (playing.current && Date.now() - mountedAt.current > 1500) leaveRaceSoon(room.id);
    };
  }, [room.id]));

  // The countdown ends with a gong; joining late does not.
  const counted = useRef(before);
  useEffect(() => {
    if (before) counted.current = true;
    else if (counted.current) { counted.current = false; battleSound('go'); }
  }, [before]);

  if (before) {
    const left = room.startAt - serverNow();
    return (
      <BattleStage>
        <ArenaCount count={Math.min(3, Math.max(1, Math.ceil(left / 1000)))} onCount={() => battleSound('tick')} />
        <Text style={styles.lead}>Answer fast. Answers lock instantly.</Text>
      </BattleStage>
    );
  }
  if (room.sudden) return <Sudden key={room.sudden.round} {...props} />;
  if (room.raise?.status === 'waiting' && room.raise.to === uid) return <Raised {...props} />;
  if (finished) return <Waiting room={props.room} uid={props.uid} />;
  return <Play {...props} />;
}

const teamName = (team: RaceTeam) => (team.mine ? (team.players.length > 1 ? 'Your team' : 'You') : team.players.length > 1 ? 'Their team' : at(team.players[0].name));

/** Level on XP: one extra question at a time, the first right answer wins. */
function Sudden({ room, uid, apply }: Shared) {
  useTicker(true, 100);
  const sudden = room.sudden!;
  const { mates } = raceView(room, uid);
  const [picked, setPicked] = useState<number | null>(null);
  const [reply, setReply] = useState<{ right: boolean; correct: number } | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const now = serverNow();
  const before = now < sudden.startAt;
  const playing = sudden.players.includes(uid);
  const mine = picked ?? sudden.picks[uid]?.pick ?? null;
  const last = sudden.past.at(-1);
  const facing = raceView(room, uid).people.filter((person) => person.uid !== uid && sudden.players.includes(person.uid));
  useEffect(() => { battleSound('sudden'); }, []);

  async function pick(choice: number) {
    if (mine !== null || !playing || before) return;
    setPicked(choice);
    setProblem(null);
    try {
      const { room: next, result } = await answerSudden(room.id, sudden.round, choice);
      setReply(result);
      answerBuzz(result.right);
      battleSound(result.right ? 'combo5' : 'wrong');
      setTimeout(() => apply(next), FEEDBACK_MS);
    } catch (failure) {
      setPicked(null);
      setProblem(friendlyError(failure, 'That answer did not reach the server. Try again.'));
    }
  }

  if (before) {
    return (
      <BattleStage heat={2}>
        <Text style={styles.kicker}>{sudden.round ? 'Nobody got it' : 'Level on XP'}</Text>
        <View {...arena('slam')}><ArenaText size={48} color="#FF7A4D" glow>SUDDEN DEATH</ArenaText></View>
        {last ? <Text style={styles.muted}>The answer was: {last.question.options[last.answer]}</Text> : null}
        <Text style={styles.lead}>{playing ? 'One question. First right answer wins.' : `${list(facing)} play one more question. First right answer wins.`}</Text>
        <ArenaCount count={Math.min(3, Math.max(1, Math.ceil((sudden.startAt - now) / 1000)))} onCount={() => battleSound('tick')} />
      </BattleStage>
    );
  }
  const seconds = Math.max(0, Math.ceil((sudden.endsAt - now) / 1000));
  const wrong = reply ? !reply.right : sudden.picks[uid]?.right === false;
  return (
    <BattleStage mood="focus" heat={2} center={false}>
      <View style={styles.suddenHead}>
        <ArenaText size={26} color="#FF7A4D" glow>SUDDEN DEATH</ArenaText>
        <ArenaText size={44} color={seconds <= 5 ? '#FF7A73' : GOLD} label={`${seconds} seconds left`}>{seconds}</ArenaText>
      </View>
      <View {...webData({ arena: 'question' })} style={styles.questionCard}>
        <Text style={styles.prompt}>{sudden.question.prompt}</Text>
        <Answers name={`sudden${sudden.round}`} options={sudden.question.options} disabled={mine !== null || !playing} onPick={(i) => void pick(i)} tone={(i) => (mine === i ? (reply?.right ? 'right' : wrong ? 'wrong' : 'chosen') : mine !== null ? 'dim' : null)} />
      </View>
      {problem ? <Text style={styles.error}>{problem}</Text> : null}
      <Text style={styles.lead}>
        {!playing ? `${list(facing)} are playing for the win.` : reply?.right ? 'Right!' : wrong ? (mates.some((mate) => sudden.players.includes(mate.uid) && !sudden.picks[mate.uid]) ? 'Wrong. It is up to your teammate now.' : 'Wrong. If nobody gets it, there is another question.') : 'You get one answer.'}
      </Text>
    </BattleStage>
  );
}

/** The other player doubled the stake: match it or fold. */
function Raised({ room, uid, busy, error, act }: Shared) {
  useTicker(true, 250);
  const { rivals, teams } = raceView(room, uid);
  const left = Math.max(0, Math.ceil((room.raise!.answerBy - serverNow()) / 1000));
  useEffect(() => { battleSound('combo3'); }, []);
  return (
    <BattleStage heat={1} footer={(
      <>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button label={`Match ${room.stake! * 2}`} variant="apex" size="lg" fullWidth loading={busy === 'match'} onPress={() => void act('match', () => answerRaise(room.id, true))} />
        <Button label="Fold" onDark variant="ghost" fullWidth loading={busy === 'fold'} onPress={() => void act('fold', () => answerRaise(room.id, false))} />
      </>
    )}>
      <Text style={styles.kicker}>{at(rivals[0].name)} raised · {left}s</Text>
      <View {...arena('slam')}><ArenaText size={52} color={GOLD} glow>{inStake(room, room.stake! * 2).toUpperCase()}</ArenaText></View>
      <Text style={styles.lead}>{teams.map((team) => `${teamName(team)} ${team.score} XP`).join(', ')}. Match it and the winner takes {inStake(room, room.stake! * 4)}. Fold and you lose {room.stake}.</Text>
      <Text style={styles.muted}>No answer is a fold.</Text>
    </BattleStage>
  );
}

type Feedback = { index: number; pick: number | 'skip'; result: AnswerResult | null };

function StakeLine({ room }: Pick<Shared, 'room'>) {
  return room.stake ? <Text style={styles.muted}>{inStake(room, raceStake(room))} each{room.raise?.status === 'waiting' ? ` · waiting for them to match your raise` : room.raise?.status === 'matched' ? ' · raise matched' : ''}</Text> : null;
}

/** The buttons of the extra rules this battle is played with: all in, and raising the stake. */
function ExtraPlays({ room, uid, busy, act, index, locked }: Pick<Shared, 'room' | 'uid' | 'busy' | 'act'> & { index: number; locked: boolean }) {
  const [raising, setRaising] = useState(false);
  const { mine, rivals } = raceView(room, uid);
  const canGoAllIn = room.allInRule && !Number.isInteger(mine.allIn) && index + 1 < room.count;
  const canRaise = room.canRaise && !room.raise && mine.pos * 2 >= room.count && !room.sides[rivals[0].uid].finishedAt;
  return (
    <>
        {canGoAllIn ? <Button label="All in on the next one" onDark variant="secondary" loading={busy === 'allin'} disabled={locked} onPress={() => void act('allin', () => goAllIn(room.id, index + 1))} /> : null}
        {canRaise ? (raising ? (
          <>
            <Button label={`Yes, ${inStake(room, room.stake! * 2)} each`} variant="apex" size="sm" loading={busy === 'raise'} onPress={() => void act('raise', () => raiseRace(room.id))} />
            <Button label="Don’t raise" onDark variant="ghost" size="sm" onPress={() => setRaising(false)} />
          </>
        ) : <Button label={`Raise to ${inStake(room, room.stake! * 2)}`} onDark variant="secondary" onPress={() => setRaising(true)} />) : null}
    </>
  );
}

function Play({ room, uid, busy, error, act, apply }: Shared) {
  const { mine } = raceView(room, uid);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [call, setCall] = useState<{ key: string; text: string; run: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (!call) return;
    const done = setTimeout(() => setCall(null), CALL_MS);
    return () => clearTimeout(done);
  }, [call]);
  const index = feedback?.index ?? mine.pos;
  const question = room.questions[index];

  const pick = useCallback(async (choice: number | 'skip') => {
    if (feedback || !question) return;
    setProblem(null);
    setFeedback({ index, pick: choice, result: null });
    try {
      const { result, room: marked } = await answerRace(room.id, index, choice);
      if (choice === 'skip') battleSound('skip');
      else {
        answerBuzz(result.right);
        battleSound(result.right ? 'right' : 'wrong', { combo: result.streak });
        const big = result.right ? comboSound(result.streak) : null;
        const words = big && comboCall(result.streak);
        if (big && words) {
          battleSound(big);
          setCall({ key: `${index}`, text: words, run: result.streak });
        }
      }
      setFeedback({ index, pick: choice, result });
      timer.current = setTimeout(() => {
        apply(marked);
        setFeedback(null);
      }, choice === 'skip' ? 250 : FEEDBACK_MS);
    } catch (failure) {
      setFeedback(null);
      setProblem(friendlyError(failure, 'That answer did not reach the server. Try again.'));
    }
  }, [feedback, question, index, room.id, apply]);

  // Keyboard on a computer: 1–4 or A–D to answer, S to skip.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || !question) return;
      const key = event.key.toLowerCase();
      if (key === 's') return mine.allIn === index ? undefined : void pick('skip'); // an all in question can't be skipped
      const number = /^[1-6]$/.test(key) ? Number(key) - 1 : LETTERS.map((letter) => letter.toLowerCase()).indexOf(key);
      if (number >= 0 && number < question.options.length) {
        event.preventDefault();
        void pick(number);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pick, question, mine.allIn, index]);

  if (!question) return <Waiting room={room} uid={uid} />;
  const allIn = mine.allIn === index;
  const run = feedback?.result?.streak ?? mine.streak;
  const streak = index + 1 < room.count || run >= 5 ? streakLine(run) : null;

  const answered = feedback?.result && feedback.pick !== 'skip' ? feedback.result : null;

  return (
    <BattleStage mood="focus" heat={heat(run)} center={false} overlay={(
      <>
        {answered ? <View key={`flash${index}`} {...webData({ arena: 'flash' })} style={[StyleSheet.absoluteFill, answered.right ? styles.flashRight : styles.flashWrong]} /> : null}
        {call ? (
          <View style={styles.call}>
            <View key={call.key} {...webData({ arena: 'call' })} style={styles.callBand}>
              <ArenaText size={call.text.length > 8 ? 34 : 44} color={GOLD} glow>{call.text}</ArenaText>
              <ArenaText size={34} glow>×{call.run}</ArenaText>
            </View>
          </View>
        ) : null}
      </>
    )}>
      <RaceBar room={room} uid={uid} middle={<><ArenaText size={20} label={`Question ${index + 1} of ${room.count}`}>{index + 1}<ArenaText size={13} color="#B4C4F4">/{room.count}</ArenaText></ArenaText>{question.level ? <Text style={styles.level}>{difficultyName(question.level)}</Text> : null}</>} />
      {allIn || streak || room.stake ? (
        <View style={styles.questionHead}>
          {allIn ? <Text style={styles.streak}>All in: right +{BATTLE_RULES.allInRight}, wrong −{-BATTLE_RULES.allInWrong}</Text> : streak ? <Text key={run} {...webData({ arena: 'up' })} style={styles.streak}>{streak}</Text> : null}
          <StakeLine room={room} />
        </View>
      ) : null}
      <View key={index} {...webData({ arena: 'question' })}>
        <View {...webData(answered && !answered.right ? { arena: 'shake' } : {})} style={styles.questionCard}>
          <Text style={styles.prompt}>{question.prompt}</Text>
          <Answers
            name={`${index}`}
            options={question.options}
            disabled={Boolean(feedback)}
            onPick={(i) => void pick(i)}
            tone={(i) => {
              const chosen = feedback?.pick === i;
              return feedback?.result ? (feedback.result.correct === i ? 'right' : chosen ? 'wrong' : 'dim') : chosen ? 'chosen' : null;
            }}
            note={(i) => (!answered || feedback?.pick !== i ? null : answered.right ? `+${answered.gained ?? BATTLE_RULES.right}` : `−${-(answered.gained ?? BATTLE_RULES.wrong)}`)}
          />
        </View>
      </View>
      {problem ?? error ? <Text style={styles.error}>{problem ?? error}</Text> : null}
      {Number.isInteger(mine.allIn) && mine.allIn! > index ? <Text style={styles.stake}>You are all in on the next question</Text> : null}
      <View style={styles.playActions}>
        <ExtraPlays room={room} uid={uid} busy={busy} act={act} index={index} locked={Boolean(feedback)} />
        <Button label="Skip (0 XP)" onDark variant="secondary" disabled={Boolean(feedback) || allIn} onPress={() => void pick('skip')} />
        {leaving ? (
          <>
            <Text style={styles.muted}>Leave? You finish with {mine.score} XP.</Text>
            <Button label="Leave battle" variant="danger" size="sm" onPress={() => void act('leave', async () => {
              await leaveRace(room.id);
            })} />
            <Button label="Keep playing" onDark variant="ghost" size="sm" onPress={() => setLeaving(false)} />
          </>
        ) : <Button label="Leave" onDark variant="ghost" size="sm" onPress={() => setLeaving(true)} />}
      </View>
      {canHover() ? <Text style={styles.hint}>Keys: 1–{question.options.length} or A–{LETTERS[question.options.length - 1]} to answer · S to skip</Text> : null}
    </BattleStage>
  );
}

function Waiting({ room, uid }: Pick<Shared, 'room' | 'uid'>) {
  useTicker(true, 1000);
  const { people, mine } = raceView(room, uid);
  const still = people.filter((person) => !room.sides[person.uid].finishedAt);
  const quiet = still.map((person) => ({ person, seconds: Math.round((serverNow() - Math.max(room.sides[person.uid].lastAt, room.startAt)) / 1000) })).filter((item) => item.seconds > 30);
  return (
    <BattleStage mood="calm">
      <Text style={styles.kicker}>{mine.left ? 'You left the battle' : 'You finished'}</Text>
      <View {...arena('slam')}><ArenaText size={64} color={GOLD} glow>{mine.score} XP</ArenaText></View>
      <RaceBar room={room} uid={uid} />
      <Text style={styles.lead}>{still.length ? `Waiting for ${list(still)} to finish. Stay here: if you are level, sudden death decides it.` : 'Working out the result…'}</Text>
      {quiet.map(({ person, seconds }) => <Text key={person.uid} style={styles.muted}>{at(person.name)} has not answered for {seconds} seconds. After {BATTLE_RULES.idleSeconds} they finish where they are.</Text>)}
    </BattleStage>
  );
}

/** One line for each extra a winner earned. */
function bonusLine(bonus: RaceBonus, nameOf: (uid: string | undefined) => string) {
  if (bonus.kind === 'win') return `+${bonus.xp} XP for the win`;
  if (bonus.kind === 'revenge') return `+${bonus.xp} XP for taking your revenge`;
  if (bonus.kind === 'breaker') return `+${bonus.xp} XP for ending ${nameOf(bonus.against)}’s run of ${bonus.streak} wins`;
  if (bonus.kind === 'giant') return `Giant killer: +${bonus.points} battle points for beating ${nameOf(bonus.against)}, a tier above you`;
  return `+${bonus.coins} Apex Coins for ${bonus.streak} wins in a row`;
}

/** What the coins came to for this player, one line each. */
function coinLines(room: RaceRoom, uid: string, nameOf: (uid: string | undefined) => string) {
  const lines: string[] = [];
  if (room.stake && room.pot) {
    const net = (room.pot[uid] ?? 0) - raceHold(room);
    const kind = room.stakeIn === 'xp' ? 'XP' : 'Apex Coins';
    lines.push(net > 0 ? `+${net} ${kind} from the stake` : net < 0 ? `−${-net} ${kind}: the winner takes the stake` : 'Your stake came back');
  }
  for (const claim of room.claims ?? []) {
    if (claim.target === uid) lines.push('The bounty on you was collected');
    else if (room.winners?.includes(uid) && claim.each) lines.push(`+${claim.each} Apex Coins: the bounty on ${nameOf(claim.target)}`);
  }
  return lines;
}

/** Someone on a run just beat you: put coins on them for whoever beats them next. */
function BountyOffer({ rival }: { rival: RacePlayer }) {
  const [state, setState] = useState<{ busy?: boolean; note?: string; done?: boolean }>({});
  const place = async (amount: number) => {
    setState({ busy: true });
    try {
      const { bounty } = await placeBounty(rival.uid, amount, rival.name ?? '');
      setState({ done: true, note: `Bounty placed. ${bounty} Apex Coins wait for whoever beats ${at(rival.name)}.` });
    } catch (problem) {
      setState({ note: friendlyError(problem, 'The bounty could not be placed.') });
    }
  };
  return (
    <View style={styles.stakes}>
      {state.done ? null : <Text style={styles.muted}>{at(rival.name)} is on a run. Put a bounty of Apex Coins on them?</Text>}
      {state.done ? null : <View style={styles.actions}>{BATTLE_RULES.stakes.map((amount) => <Button key={amount} label={`${amount} coins`} onDark variant="secondary" size="sm" disabled={state.busy} onPress={() => void place(amount)} />)}</View>}
      {state.note ? <Text style={styles.muted}>{state.note}</Text> : null}
    </View>
  );
}

function Results({ room, uid, busy, error, act, apply }: Shared) {
  const { me, rivals, people, teams, mine, result } = raceView(room, uid);
  const mode = raceMode(room);
  const [reward, setReward] = useState(0);
  const earned = room.xp?.[uid] ?? 0;
  const [review, setReview] = useState(false);
  // An old result opened from the list stays calm.
  const [fresh] = useState(() => serverNow() - room.endedAt < 60_000);
  useEffect(() => { if (fresh && result !== 'draw') battleSound(result === 'win' ? 'win' : 'lose'); }, [fresh, result]);
  const leavers = others(room, uid).filter((player) => room.sides[player].left).join(',');

  // The XP the server worked out, added to my progress once (the same battle never pays twice).
  useEffect(() => {
    let live = true;
    void awardXp({ sourceType: 'quiz', sourceId: `battle-room:${room.id}`, amount: earned, label: `XP battle · ${room.course.name}`, countsAsActivity: 'first', startedAt: room.startAt })
      .then((xp) => {
        if (!live || xp <= 0) return;
        setPendingXpReward({ amount: xp, message: `${result === 'win' ? 'Battle won' : 'XP battle'} · ${room.course.name}${boostTag()}` });
        setReward(xp);
      })
      .catch(() => undefined);
    // Someone left: tell them how it ended (best effort, once).
    for (const player of leavers ? leavers.split(',') : []) void announceRace('race-result', room.id, player);
    return () => { live = false; };
  }, [room.id, earned, result, room.course.name, room.startAt, leavers]);

  // Coins that could not be handed over at the end are tried again when a player opens the result.
  const owed = !room.paidOut && Boolean(room.pot || room.claims);
  const latest = useRef(apply);
  useEffect(() => { latest.current = apply; });
  useEffect(() => {
    if (!owed) return;
    let live = true;
    const timer = setTimeout(() => void getRace(room.id).then((next) => { if (live) latest.current(next); }).catch(() => undefined), 4_000);
    return () => { live = false; clearTimeout(timer); };
  }, [owed, room.id]);

  const nameOf = (player: string | undefined) => at(people.find((person) => person.uid === player)?.name);
  const winners = people.filter((person) => (room.winners ?? [room.winner]).includes(person.uid));
  const level = teams.filter((team) => team.score === Math.max(...teams.map((item) => item.score))).length > 1;
  const suddenWinner = room.sudden?.past.find((item) => item.winner)?.winner;
  const headline = result === 'win' ? (mode === 'tag' ? 'Your team won' : 'You won') : room.winner === 'draw' ? 'Draw' : mode === 'tag' ? 'Their team won' : `${list(winners)} won`;
  const winnerWord = result === 'win' ? 'you' : list(winners);
  const best = Math.max(...teams.filter((team) => team.result !== 'win').map((team) => team.score));
  const why = room.folded
    ? `${room.folded === uid ? 'You' : nameOf(room.folded)} folded.`
    : room.winner === 'draw'
    ? (room.sudden ? 'Level on XP, and nobody got a sudden death question.' : 'Level on XP and nobody finished first.')
    : suddenWinner
      ? `Level on XP. ${suddenWinner === uid ? 'You' : nameOf(suddenWinner)} got the sudden death question first.`
      : level
        ? (room.v === 2 ? `Level on XP, and ${winnerWord} stayed to the end.` : `Level on XP: ${winnerWord} answered everything first.`)
        : `Won by ${teams.find((team) => team.result === 'win')!.score - best} XP.`;
  const bonuses = room.bonuses?.[uid] ?? [];
  const coins = coinLines(room, uid, nameOf);
  const points = pointsByQuestion(mine.marks, mine.allIn);
  // This week's score between the two of us, with this battle in it.
  const week = mode === 'duel' && room.v === 2 ? [me, rivals[0]].map((person, i) => {
    const before = room.week ? ((room.challenger.uid === uid) === (i === 0) ? room.week.wins : room.week.losses) : 0;
    return before + (room.winner === person.uid ? 1 : 0);
  }) : null;

  async function rematch(stake = room.stake ?? 0) {
    await act('rematch', async () => {
      const next = await createRace({
        ...samePlayers(room, uid),
        course: room.course,
        count: room.count,
        difficulty: room.difficulty,
        rematchOf: room.id,
        stake,
        stakeIn: room.stakeIn,
        canRaise: Boolean(stake && room.canRaise),
        allIn: room.allInRule,
      });
      announceAll('race', next, others(next, uid));
      router.replace({ pathname: '/social/battle', params: { room: next.id } } as never);
    });
  }

  const columns = teams.flatMap((team) => team.players);
  const stat = (label: string, value: (side: RaceSide) => string | number) => (
    <View style={styles.statRow} key={label}>
      <Text style={styles.statLabel}>{label}</Text>
      {columns.map((person) => <Text key={person.uid} style={styles.statValue}>{value(room.sides[person.uid])}</Text>)}
    </View>
  );

  const won = result === 'win';
  return (
    <BattleStage mood={won ? 'grand' : 'calm'} overlay={won && fresh ? <Confetti count={90} /> : null}>
      <View style={styles.crown}>
        {won ? <VictoryRays size={520} /> : null}
        {won ? <View {...arena('slam')}><BattlePicture name="cup" width={176} /></View> : null}
        <Text style={styles.kicker}>{room.course.name} · {room.count} questions · {difficultyName(room.difficulty)}</Text>
        <View {...arena('slam')}><ArenaText size={headline.length > 12 ? 32 : 50} color={won ? GOLD : '#FFFFFF'} glow={won}>{headline.startsWith('@') ? headline : headline.toUpperCase()}</ArenaText></View>
        <Text style={styles.lead}>{why}</Text>
      </View>
      <View style={styles.scoreLine}>
        {teams.map((team, i) => (
          <View key={team.id} style={styles.scoreTeam}>
            {i > 0 ? <ArenaText size={24} color="#B4C4F4">–</ArenaText> : null}
            <View style={[styles.scoreSide, teams.length > 2 && styles.scoreSideSmall]}>
              <View style={styles.scoreFaces}>
                {team.players.map((person) => <Portrait key={person.uid} uid={person.uid} name={person.name} corner={CORNERS[i]} size={team.players.length > 1 || teams.length > 2 ? 50 : 66} dim={!won && team.mine && room.winner !== 'draw'} />)}
              </View>
              <ArenaText size={46} color={CORNERS[i]} glow={team.result === 'win'}>{team.score}</ArenaText>
              <Text style={styles.muted}>{team.players.map((person) => `${person.uid === uid ? 'You' : at(person.name)}${room.sides[person.uid].left ? ' (left)' : ''}`).join(' and ')}</Text>
            </View>
          </View>
        ))}
      </View>
      {week ? <Text style={styles.stake}>This week: You {week[0]}, {at(rivals[0].name)} {week[1]}</Text> : null}
      <View style={styles.reward}>
        <Text style={styles.rewardText}>{reward > 0 ? `+${reward} XP added to your progress` : earned > 0 ? `+${earned} XP` : 'No XP this time: wrong answers cancelled out the right ones.'}{won && !bonuses.length ? ` (includes the +${BATTLE_RULES.winBonus} win bonus)` : ''}</Text>
        {bonuses.length && mine.score > 0 ? <Text style={styles.stake}>+{mine.score} XP from your answers</Text> : null}
        {bonuses.map((bonus) => <Text key={bonus.kind} style={styles.stake}>{bonusLine(bonus, nameOf)}</Text>)}
        {coins.map((line) => <Text key={line} style={styles.stake}>{line}</Text>)}
      </View>
      <View style={styles.stats}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel} />
          {columns.map((person) => <Text key={person.uid} style={styles.statHead} numberOfLines={1}>{person.uid === uid ? 'You' : at(person.name)}</Text>)}
        </View>
        {mode === 'tag' ? stat('Own XP', (side) => side.score) : null}
        {stat('Right', (side) => side.right)}
        {stat('Wrong', (side) => side.wrong)}
        {stat('Skipped', (side) => side.skipped)}
        {stat('Accuracy', (side) => `${battleSummary(side, room.startAt).accuracy}%`)}
        {stat('Best run', (side) => side.best)}
        {stat('Time', (side) => `${battleSummary(side, room.startAt).seconds}s`)}
        {stat('Per question', (side) => `${battleSummary(side, room.startAt).perQuestion}s`)}
      </View>
      {result === 'loss' && mode === 'duel' && (room.form?.[rivals[0].uid]?.streak ?? 0) + 1 >= BATTLE_RULES.flameFrom ? <BountyOffer rival={rivals[0]} /> : null}
      {result === 'loss' && mode === 'duel' && room.v === 2 && !room.revenge?.includes(rivals[0].uid) ? <Text style={styles.muted}>Beat {at(rivals[0].name)} within {BATTLE_RULES.revengeHours} hours and your revenge pays +{BATTLE_RULES.revenge} XP more.</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.actions}>
        {room.rematch ? (
          <Button label="Join the rematch" variant="apex" size="lg" onPress={() => router.replace({ pathname: '/social/battle', params: { room: room.rematch! } } as never)} />
        ) : (
          <>
            <Button label={room.stake ? `Rematch for ${inStake(room, room.stake)}` : 'Rematch'} variant="apex" size="lg" trailing="⚔" loading={busy === 'rematch'} onPress={() => void rematch()} />
            {room.stake ? <Button label="Rematch, no stake" onDark variant="secondary" disabled={busy === 'rematch'} onPress={() => void rematch(0)} /> : null}
          </>
        )}
        <Button label={review ? 'Hide answers' : 'See the answers'} onDark variant="secondary" onPress={() => setReview((open) => !open)} />
        <Button label="Back to Connect" onDark variant="ghost" onPress={() => router.replace('/social')} />
      </View>
      {result === 'win' ? <ShareWin courseId={room.course.id} card={winCard({ sides: teams.map((team) => ({ mine: team.mine, score: team.score, people: team.players })), course: room.course.name, count: room.count, ended: Math.max(0, ...rivals.map((rival) => room.form?.[rival.uid]?.streak ?? 0)) })} /> : null}
      {review ? (
        <View style={styles.review}>
          {room.questions.map((question, i) => {
            const mark = mine.marks[i];
            const answer = room.answers?.[i];
            return (
              <View key={question.id} style={styles.reviewItem}>
                <Text style={[styles.reviewMark, mark === 'r' ? styles.rightText : mark === 'w' ? styles.wrongText : null]}>{mark === 'r' ? `+${room.v === 2 ? points[i] : BATTLE_RULES.right}` : mark === 'w' ? `−${room.v === 2 ? -(points[i] ?? 0) : 1}` : mark === 's' ? 'skip' : '—'}</Text>
                <View style={styles.flex}>
                  <Text style={styles.reviewPrompt}>{i + 1}. {question.prompt}</Text>
                  {answer !== undefined && answer !== null ? <Text style={styles.reviewAnswer}>Answer: {question.options[answer]}</Text> : null}
                </View>
              </View>
            );
          })}
          {room.sudden?.past.map((item, i) => (
            <View key={item.question.id} style={styles.reviewItem}>
              <Text style={[styles.reviewMark, styles.goldText]}>SD{room.sudden!.past.length > 1 ? i + 1 : ''}</Text>
              <View style={styles.flex}>
                <Text style={styles.reviewPrompt}>Sudden death: {item.question.prompt}</Text>
                <Text style={styles.reviewAnswer}>Answer: {item.question.options[item.answer]}</Text>
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </BattleStage>
  );
}

function Closed({ room, uid, busy, error, act }: Shared) {
  const { people, rivals } = raceView(room, uid);
  const decliner = room.declinedBy ?? room.opponent.uid;
  const short = room.closedFor;
  const who = short?.uid === uid ? 'You' : at(people.find((person) => person.uid === short?.uid)?.name);
  const message = short
    ? `${short.reason === 'same' ? 'You have played enough staked battles with each other today.' : `${who} ${short.reason === 'coins' || short.reason === 'xp' ? (short.uid === uid ? 'do not have' : 'does not have') + ` enough ${short.reason === 'xp' ? 'XP' : 'Apex Coins'}.` : short.reason === 'move' ? 'can’t stake XP yet.' : (short.uid === uid ? 'have' : 'has') + ` reached the limit of ${BATTLE_RULES.dailyStake} staked a day.`}`} Anything set aside came back.`
    : room.status === 'expired'
    ? `The challenge expired: everyone has to accept it within ${BATTLE_RULES.inviteMinutes} minutes, then press Ready within 5.`
    : room.status === 'declined'
      ? (decliner === uid ? 'You declined this battle.' : `${at((people.find((person) => person.uid === decliner) ?? rivals[0]).name)} declined this battle.`)
      : 'This battle was cancelled.';
  return (
    <BattleStage mood="calm">
      <View style={styles.center}>
        <ArenaText size={34}>{room.status === 'expired' ? 'Challenge expired' : room.status === 'declined' ? 'Declined' : 'Cancelled'}</ArenaText>
        <Text style={styles.muted}>{message}</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <View style={styles.actions}>
          <Button label={short ? 'Play without a stake' : 'Challenge again'} variant="apex" loading={busy === 'again'} onPress={() => void act('again', async () => {
            const next = await createRace({ ...samePlayers(room, uid), course: room.course, count: room.count, difficulty: room.difficulty, stake: short ? 0 : room.stake, stakeIn: room.stakeIn, canRaise: !short && room.canRaise, allIn: room.allInRule });
            announceAll('race', next, others(next, uid));
            router.replace({ pathname: '/social/battle', params: { room: next.id } } as never);
          })} />
          <Button label="Back to Connect" onDark variant="ghost" onPress={() => router.replace('/social')} />
        </View>
      </View>
    </BattleStage>
  );
}

const colors = ARENA_COLORS;
const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  center: { alignItems: 'center', gap: 14 },
  banner: { alignItems: 'center', gap: 4 },
  kicker: { fontSize: 14, fontWeight: '700', color: GOLD, textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.9)', textShadowRadius: 8 },
  lead: { fontSize: 16.5, fontWeight: '700', textAlign: 'center', lineHeight: 24, color: colors.text, textShadowColor: 'rgba(0,0,0,0.9)', textShadowRadius: 8 },
  muted: { fontSize: 13.5, color: colors.textSecondary, textAlign: 'center', lineHeight: 20, textShadowColor: 'rgba(0,0,0,0.9)', textShadowRadius: 6 },
  hint: { fontSize: 12.5, color: colors.textTertiary, textAlign: 'center' },
  error: { fontSize: 14, color: colors.error, textAlign: 'center', fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: panel.backgroundColor, borderWidth: 1, borderColor: panel.borderColor },
  chipText: { fontSize: 13, fontWeight: '700', color: colors.text },
  stakes: { gap: 6, alignItems: 'center', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,198,61,0.45)', backgroundColor: 'rgba(40,29,6,0.86)' },
  stake: { fontSize: 14.5, fontWeight: '800', color: '#FFD877', textAlign: 'center', lineHeight: 21 },
  wait: { ...panel, gap: 8, alignItems: 'center' },
  fuse: { alignSelf: 'stretch', height: 6, borderRadius: 6, backgroundColor: colors.track, overflow: 'hidden' },
  fuseLeft: { height: 6, borderRadius: 6, backgroundColor: GOLD, ...webStyle({ boxShadow: '0 0 12px rgba(255,198,61,.9)' }) },
  rules: { backgroundColor: panel.backgroundColor, borderWidth: 1, borderColor: panel.borderColor },
  rulesInner: { gap: 10 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 6 },
  questionHead: { alignItems: 'center', gap: 2 },
  level: { fontSize: 11.5, fontWeight: '700', color: colors.textSecondary },
  streak: { fontSize: 15, fontWeight: '800', color: GOLD, textAlign: 'center' },
  questionCard: { ...panel, gap: 16, padding: 18 },
  prompt: { fontSize: 19, fontWeight: '700', lineHeight: 27, color: colors.text },
  playActions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10 },
  flashRight: webStyle({ boxShadow: 'inset 0 0 120px rgba(61,220,132,.75)' }),
  flashWrong: webStyle({ boxShadow: 'inset 0 0 130px rgba(255,70,60,.85)' }),
  call: { position: 'absolute', left: 0, right: 0, top: 150, alignItems: 'center' },
  callBand: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 30, paddingHorizontal: 60, ...webStyle({ background: 'radial-gradient(closest-side, rgba(4,6,15,.97) 55%, rgba(4,6,15,0))' }) },
  suddenHead: { alignItems: 'center' },
  crown: { alignItems: 'center', gap: 6 },
  scoreLine: { ...panel, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  scoreTeam: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  scoreFaces: { flexDirection: 'row', gap: 6 },
  scoreSide: { alignItems: 'center', gap: 6, minWidth: 116 },
  scoreSideSmall: { minWidth: 82, maxWidth: 100 },
  stats: { ...panel, gap: 8 },
  statRow: { flexDirection: 'row', alignItems: 'center' },
  statLabel: { flex: 1.3, fontSize: 13, color: colors.textSecondary },
  statHead: { flex: 1, fontSize: 13, fontWeight: '800', color: GOLD, textAlign: 'center' },
  statValue: { flex: 1, fontSize: 15, fontWeight: '800', color: colors.text, textAlign: 'center' },
  reward: { gap: 6, alignItems: 'center', padding: 14, borderRadius: 18, borderWidth: 1.5, borderColor: GOLD, backgroundColor: 'rgba(40,29,6,0.88)' },
  rewardText: { fontSize: 16, fontWeight: '800', color: colors.text, textAlign: 'center', lineHeight: 23 },
  review: { ...panel, gap: 10 },
  reviewItem: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  reviewMark: { width: 40, fontSize: 13, fontWeight: '800', color: colors.textSecondary },
  rightText: { color: colors.success },
  wrongText: { color: colors.error },
  goldText: { color: GOLD },
  reviewPrompt: { fontSize: 14, lineHeight: 20, color: colors.text },
  reviewAnswer: { fontSize: 13, color: GOLD, marginTop: 2 },
});
