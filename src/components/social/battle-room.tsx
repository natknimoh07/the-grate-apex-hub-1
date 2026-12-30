import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useHoldBoostOffer } from '@/components/boost-offer';
import { Arena, Countdown, Rule } from '@/components/learning/apex-arena';
import { flame, LastFive } from '@/components/social/battle-form';
import { ShareWin } from '@/components/social/battle-share-win';
import { PersonAvatar, useUsernames } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { setPendingXpReward } from '@/components/xp-toast';
import { Type, type ThemeColors } from '@/constants/theme';
import { BATTLE_RULES, battleSummary, difficultyName, modeName, pointsByQuestion, stakeWord, streakLine, tierName } from '@/data/battle-race-rules';
import {
  acceptRace, type AnswerResult, answerRace, answerRaise, answerSudden, createRace, declineRace, getRace, goAllIn, leaveRace, leaveRaceSoon, placeBounty, type RaceBonus, raceHold, raceMode, type RacePlayer,
  type RaceRoom, type RaceSide, raceStake, type RaceTeam, raceView, raiseRace, readyRace, samePlayers, serverNow, watchRace,
} from '@/data/battle-rooms';
import { winCard } from '@/data/battle-win-rules';
import { boostTag } from '@/data/learning/powerups';
import { awardXp } from '@/data/progress';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';
import { friendlyError } from '@/lib/errors';
import { announceRace } from '@/lib/web-push';

// /social/battle?room=… — an XP battle (owner, 2026-10-26): a live room for
// two, three (triple threat) or four (tag team, owner 2026-12-27).
// Invite (5 minutes for everyone to accept) → lobby (all press Ready, each player's last
// 5 battles under their name) → 3 · 2 · 1 → race through the same questions: a tap is
// marked by the server at once and the next question follows. Right +5 (more in a combo),
// wrong −2, skip 0 → level on XP: sudden death → results, the answers, XP earned, a rematch.

const FEEDBACK_MS = 650;
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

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
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { user } = useAuth();
  const uid = user?.uid ?? '';
  const [room, setRoom] = useState<RaceRoom | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  // A name the challenge did not carry is read from that player's profile, so nobody shows as "opponent".
  const people = useMemo(() => (room ? raceView(room, uid).people : []), [room, uid]);
  const nameOf = useUsernames(people);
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
      <Arena>
        {error ? (
          <View style={styles.center}>
            <Text style={styles.title}>Battle unavailable</Text>
            <Text style={styles.muted}>{error}</Text>
            <Button label="Back to Connect" variant="apex" onPress={() => router.replace('/social')} />
          </View>
        ) : <Text style={styles.muted}>Opening the battle room…</Text>}
      </Arena>
    );
  }
  if (!room.players.includes(uid)) {
    return (
      <Arena>
        <View style={styles.center}>
          <Text style={styles.title}>This battle is not yours</Text>
          <Button label="Back to Connect" variant="apex" onPress={() => router.replace('/social')} />
        </View>
      </Arena>
    );
  }

  const apply = (next: RaceRoom) => setRoom((current) => newer(current, next));
  const named: RaceRoom = { ...room, names: Object.fromEntries(people.map((person) => [person.uid, nameOf(person.uid, person.name)])) };
  const shared = { room: named, uid, busy, error, act, apply, styles, colors };
  if (room.status === 'invited') return <Invite {...shared} />;
  if (room.status === 'lobby') return <Lobby {...shared} />;
  if (room.status === 'live') return <Live {...shared} />;
  if (room.status === 'done') return <Results {...shared} />;
  return <Closed {...shared} />;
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
  styles: ReturnType<typeof createStyles>;
  colors: ThemeColors;
};

type Status = 'accepted' | 'ready';

/** Everyone in the battle, side by side: name, tier, last 5 battles, and who has accepted or is ready. */
function Versus({ room, uid, styles, status }: Pick<Shared, 'room' | 'uid' | 'styles'> & { status?: Status }) {
  const { teams } = raceView(room, uid);
  const mode = raceMode(room);
  const small = mode !== 'duel';
  const person = (player: RacePlayer) => {
    const form = room.form?.[player.uid];
    const done = status === 'ready' ? room.ready?.[player.uid] : room.accepted?.[player.uid];
    const label = player.uid === uid ? 'You' : at(player.name);
    return (
      <View key={player.uid} style={[styles.side, small && styles.sideSmall]}>
        <PersonAvatar uid={player.uid} name={player.name ?? label} size={small ? 56 : 76} ring="gold" />
        <Text style={[styles.name, small && styles.nameSmall]} numberOfLines={1}>{form?.crown ? '👑 ' : ''}{label}{flame(form?.streak)}</Text>
        {form ? <LastFive last={form.last} size={small ? 15 : 21} onDark /> : null}
        {room.tiers?.[player.uid] ? <Text style={styles.tier}>{tierName(room.tiers[player.uid])} tier</Text> : null}
        {status ? <View style={styles.statusPill}><Pill label={status === 'ready' ? (done ? 'Ready' : 'Not ready') : done ? 'Accepted' : 'Invited'} tone={done ? 'success' : 'neutral'} /></View> : null}
      </View>
    );
  };
  return (
    <View style={[styles.versus, small && styles.versusSmall]}>
      {teams.map((team, i) => (
        <View key={team.id} style={styles.versusTeam}>
          {i > 0 ? <Text style={[styles.vs, small && styles.vsMini]}>VS</Text> : null}
          <View style={styles.teamColumn}>
            {mode === 'tag' ? <Text style={styles.teamLabel}>{team.mine ? 'YOUR TEAM' : 'AGAINST'}</Text> : null}
            {team.players.map(person)}
          </View>
        </View>
      ))}
    </View>
  );
}

/** This week's one-on-one score, and what is at stake before the first question. */
function Stakes({ room, uid, styles }: Pick<Shared, 'room' | 'uid' | 'styles'>) {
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
  return <View style={styles.stakes}>{lines.map((line) => <Text key={line} style={styles.stake}>{line}</Text>)}</View>;
}

function RulesList({ room, styles }: Pick<Shared, 'room' | 'styles'>) {
  const mode = raceMode(room);
  const [five, three] = BATTLE_RULES.combo;
  return (
    <View style={styles.rules}>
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
  );
}

function Invite({ room, uid, busy, error, act, styles }: Shared) {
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
  return (
    <Arena>
      <Text style={styles.kicker}>{iAmChallenger ? 'CHALLENGE SENT' : 'YOU HAVE BEEN CHALLENGED'}{mode === 'duel' ? '' : ` · ${modeName(mode).toUpperCase()}`} · {room.course.name.toUpperCase()}</Text>
      <Versus room={room} uid={uid} styles={styles} status={mode === 'duel' ? undefined : 'accepted'} />
      <Stakes room={room} uid={uid} styles={styles} />
      <Text style={styles.lead}>{lead}</Text>
      <Text style={styles.timer} accessibilityLiveRegion="polite">{left > 0 ? `Expires in ${clock(left)}` : 'Expiring…'}</Text>
      <RulesList room={room} styles={styles} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.actions}>
        {inAlready ? (
          <Button label={iAmChallenger ? 'Withdraw challenge' : 'Pull out'} onDark variant="ghost" loading={busy === 'decline'} onPress={() => void act('decline', () => declineRace(room.id))} />
        ) : (
          <>
            <Button label={room.stake ? `Accept for ${inStake(room, room.stake)}` : 'Accept & join room'} variant="apex" size="lg" loading={busy === 'accept'} onPress={() => void act('accept', async () => {
              const next = await acceptRace(room.id);
              void announceRace('race-accepted', room.id, room.challenger.uid);
              return next;
            })} />
            <Button label="Decline" onDark variant="ghost" loading={busy === 'decline'} onPress={() => void act('decline', () => declineRace(room.id))} />
          </>
        )}
      </View>
    </Arena>
  );
}

function Lobby({ room, uid, busy, error, act, styles }: Shared) {
  useTicker(true, 1000);
  const iAmReady = room.ready?.[uid] === true;
  const waiting = raceView(room, uid).people.filter((person) => !room.ready?.[person.uid]);
  const mode = raceMode(room);
  return (
    <Arena>
      <Text style={styles.kicker}>{mode === 'duel' ? 'BATTLE ROOM' : modeName(mode).toUpperCase()} · {room.course.name.toUpperCase()}</Text>
      <Versus room={room} uid={uid} styles={styles} status="ready" />
      <Stakes room={room} uid={uid} styles={styles} />
      <Text style={styles.lead}>{iAmReady ? `Waiting for ${list(waiting)} to press Ready.` : 'Press Ready when you are set. You start together.'}</Text>
      <RulesList room={room} styles={styles} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.actions}>
        {!iAmReady ? <Button label="I'm ready" variant="apex" size="lg" trailing="⚔" loading={busy === 'ready'} onPress={() => void act('ready', () => readyRace(room.id))} /> : null}
        <Button label="Leave room" onDark variant="ghost" loading={busy === 'leave'} onPress={() => void act('leave', async () => {
          await leaveRace(room.id);
          router.replace('/social');
        })} />
      </View>
    </Arena>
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

  if (before) {
    const left = room.startAt - serverNow();
    return (
      <Arena intensity="high">
        <Countdown count={Math.min(3, Math.max(1, Math.ceil(left / 1000)))} total={3} />
      </Arena>
    );
  }
  if (room.sudden) return <Sudden key={room.sudden.round} {...props} />;
  if (room.raise?.status === 'waiting' && room.raise.to === uid) return <Raised {...props} />;
  if (finished) return <Waiting room={props.room} uid={props.uid} styles={props.styles} />;
  return <Play {...props} />;
}

const teamName = (team: RaceTeam) => (team.mine ? (team.players.length > 1 ? 'Your team' : 'You') : team.players.length > 1 ? 'Their team' : at(team.players[0].name));

function RaceBar({ room, uid, styles }: Pick<Shared, 'room' | 'uid' | 'styles'>) {
  const colors = useTheme();
  const { teams } = raceView(room, uid);
  const row = (person: RacePlayer, side: RaceSide, mineRow: boolean, score: number) => {
    const label = person.uid === uid ? 'You' : at(person.name);
    return (
      <View key={person.uid} style={styles.raceRow}>
        <Text style={styles.raceName} numberOfLines={1}>{label}{flame(room.form?.[person.uid]?.streak)}</Text>
        <ProgressBar value={side.pos / room.count} height={10} color={mineRow ? colors.apexGlow : colors.apexMuted} style={styles.raceTrack} label={`${label}: ${side.pos} of ${room.count}`} />
        <Text style={styles.raceScore}>{score} XP</Text>
        <Text style={styles.raceCount}>{side.finishedAt ? (side.left ? 'left' : 'done') : `${side.pos}/${room.count}`}</Text>
      </View>
    );
  };
  return (
    <View style={styles.raceBar} accessibilityLiveRegion="polite">
      {teams.map((team) => (
        <View key={team.id} style={styles.raceTeam}>
          {team.players.length > 1 ? <Text style={[styles.raceTeamScore, team.mine && styles.goldText]}>{teamName(team)} · {team.score} XP</Text> : null}
          {team.players.map((person) => row(person, room.sides[person.uid], team.mine, room.sides[person.uid].score))}
        </View>
      ))}
    </View>
  );
}

/** Level on XP: one extra question at a time, the first right answer wins. */
function Sudden({ room, uid, apply, styles }: Shared) {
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

  async function pick(choice: number) {
    if (mine !== null || !playing || before) return;
    setPicked(choice);
    setProblem(null);
    try {
      const { room: next, result } = await answerSudden(room.id, sudden.round, choice);
      setReply(result);
      (result.right ? correctFeedback : wrongFeedback)();
      setTimeout(() => apply(next), FEEDBACK_MS);
    } catch (failure) {
      setPicked(null);
      setProblem(friendlyError(failure, 'That answer did not reach the server. Try again.'));
    }
  }

  if (before) {
    return (
      <Arena intensity="high">
        <Text style={styles.kicker}>{sudden.round ? 'NOBODY GOT IT' : 'LEVEL ON XP'}</Text>
        <Text style={[styles.big, styles.goldText]}>Sudden death</Text>
        {last ? <Text style={styles.muted}>The answer was: {last.question.options[last.answer]}</Text> : null}
        <Text style={styles.lead}>{playing ? 'One question. First right answer wins.' : `${list(facing)} play one more question. First right answer wins.`}</Text>
        <Countdown count={Math.min(3, Math.max(1, Math.ceil((sudden.startAt - now) / 1000)))} total={3} />
      </Arena>
    );
  }
  const seconds = Math.max(0, Math.ceil((sudden.endsAt - now) / 1000));
  const wrong = reply ? !reply.right : sudden.picks[uid]?.right === false;
  return (
    <Arena intensity="low">
      <Text style={styles.kicker}>SUDDEN DEATH · {seconds}s</Text>
      <View style={styles.questionCard}>
        <Text style={styles.prompt}>{sudden.question.prompt}</Text>
        <View style={styles.options}>
          {sudden.question.options.map((option, i) => (
            <Interactive
              key={i}
              onPress={() => void pick(i)}
              disabled={mine !== null || !playing}
              dimDisabled={false}
              accessibilityLabel={`${LETTERS[i]}: ${option}`}
              style={[styles.option, mine === i ? (reply?.right ? styles.optionRight : wrong ? styles.optionWrong : styles.optionChosen) : mine !== null ? styles.optionDim : null]}
            >
              <View style={styles.letter}><Text style={styles.letterText}>{LETTERS[i]}</Text></View>
              <Text style={styles.optionText}>{option}</Text>
            </Interactive>
          ))}
        </View>
      </View>
      {problem ? <Text style={styles.error}>{problem}</Text> : null}
      <Text style={styles.lead}>
        {!playing ? `${list(facing)} are playing for the win.` : reply?.right ? 'Right!' : wrong ? (mates.some((mate) => sudden.players.includes(mate.uid) && !sudden.picks[mate.uid]) ? 'Wrong. It is up to your teammate now.' : 'Wrong. If nobody gets it, there is another question.') : 'You get one answer.'}
      </Text>
    </Arena>
  );
}

/** The other player doubled the stake: match it or fold. */
function Raised({ room, uid, busy, error, act, styles }: Shared) {
  useTicker(true, 250);
  const { rivals, teams } = raceView(room, uid);
  const left = Math.max(0, Math.ceil((room.raise!.answerBy - serverNow()) / 1000));
  return (
    <Arena intensity="high">
      <Text style={styles.kicker}>{at(rivals[0].name).toUpperCase()} RAISED · {left}s</Text>
      <Text style={[styles.big, styles.goldText]}>{inStake(room, room.stake! * 2)}</Text>
      <Text style={styles.lead}>{teams.map((team) => `${teamName(team)} ${team.score} XP`).join(', ')}. Match it and the winner takes {inStake(room, room.stake! * 4)}. Fold and you lose {room.stake}.</Text>
      <Text style={styles.muted}>No answer is a fold.</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <View style={styles.actions}>
        <Button label={`Match ${room.stake! * 2}`} variant="apex" size="lg" loading={busy === 'match'} onPress={() => void act('match', () => answerRaise(room.id, true))} />
        <Button label="Fold" onDark variant="ghost" loading={busy === 'fold'} onPress={() => void act('fold', () => answerRaise(room.id, false))} />
      </View>
    </Arena>
  );
}

type Feedback = { index: number; pick: number | 'skip'; result: AnswerResult | null };

function StakeLine({ room, styles }: Pick<Shared, 'room' | 'styles'>) {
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

function Play({ room, uid, busy, error, act, apply, styles }: Shared) {
  const { mine } = raceView(room, uid);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const index = feedback?.index ?? mine.pos;
  const question = room.questions[index];

  const pick = useCallback(async (choice: number | 'skip') => {
    if (feedback || !question) return;
    setProblem(null);
    setFeedback({ index, pick: choice, result: null });
    try {
      const { result, room: marked } = await answerRace(room.id, index, choice);
      if (choice !== 'skip') (result.right ? correctFeedback : wrongFeedback)();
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

  if (!question) return <Waiting room={room} uid={uid} styles={styles} />;
  const allIn = mine.allIn === index;
  const run = feedback?.result?.streak ?? mine.streak;
  const streak = index + 1 < room.count || run >= 5 ? streakLine(run) : null;

  return (
    <Arena intensity="low">
      <RaceBar room={room} uid={uid} styles={styles} />
      <View style={styles.questionHead}>
        <Text style={styles.kicker}>QUESTION {index + 1} OF {room.count}{question.level ? ` · ${difficultyName(question.level).toUpperCase()}` : ''}</Text>
        {allIn ? <Text style={styles.streak}>ALL IN: right +{BATTLE_RULES.allInRight}, wrong −{-BATTLE_RULES.allInWrong}</Text> : streak ? <Text style={styles.streak}>{streak}</Text> : null}
        <StakeLine room={room} styles={styles} />
      </View>
      <View style={styles.questionCard}>
        <Text style={styles.prompt}>{question.prompt}</Text>
        <View style={styles.options}>
          {question.options.map((option, i) => {
            const chosen = feedback?.pick === i;
            const result = feedback?.result;
            const isCorrect = result && result.correct === i;
            const tone = result ? (isCorrect ? styles.optionRight : chosen ? styles.optionWrong : styles.optionDim) : chosen ? styles.optionChosen : null;
            return (
              <Interactive
                key={`${index}:${i}`}
                onPress={() => void pick(i)}
                disabled={Boolean(feedback)}
                dimDisabled={false}
                accessibilityLabel={`${LETTERS[i]}: ${option}`}
                style={[styles.option, tone]}
              >
                <View style={styles.letter}><Text style={styles.letterText}>{LETTERS[i]}</Text></View>
                <Text style={styles.optionText}>{option}</Text>
                {result && isCorrect ? <Text style={styles.mark}>{chosen ? `+${result.gained ?? BATTLE_RULES.right}` : '✓'}</Text> : result && chosen && !result.right ? <Text style={styles.markWrong}>−{-(result.gained ?? BATTLE_RULES.wrong)}</Text> : null}
              </Interactive>
            );
          })}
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
      {Platform.OS === 'web' ? <Text style={styles.hint}>Keys: 1–{question.options.length} or A–{LETTERS[question.options.length - 1]} to answer · S to skip</Text> : null}
    </Arena>
  );
}

function Waiting({ room, uid, styles }: Pick<Shared, 'room' | 'uid' | 'styles'>) {
  useTicker(true, 1000);
  const { people, mine } = raceView(room, uid);
  const still = people.filter((person) => !room.sides[person.uid].finishedAt);
  const quiet = still.map((person) => ({ person, seconds: Math.round((serverNow() - Math.max(room.sides[person.uid].lastAt, room.startAt)) / 1000) })).filter((item) => item.seconds > 30);
  return (
    <Arena intensity="low">
      <Text style={styles.kicker}>{mine.left ? 'YOU LEFT THE BATTLE' : 'YOU FINISHED'}</Text>
      <Text style={styles.big}>{mine.score} XP</Text>
      <Text style={styles.lead}>{still.length ? `Waiting for ${list(still)} to finish. Stay here: if you are level, sudden death decides it.` : 'Working out the result…'}</Text>
      <RaceBar room={room} uid={uid} styles={styles} />
      {quiet.map(({ person, seconds }) => <Text key={person.uid} style={styles.muted}>{at(person.name)} has not answered for {seconds} seconds. After {BATTLE_RULES.idleSeconds} they finish where they are.</Text>)}
    </Arena>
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
function BountyOffer({ rival, styles }: { rival: RacePlayer } & Pick<Shared, 'styles'>) {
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

function Results({ room, uid, busy, error, act, apply, styles }: Shared) {
  const { me, rivals, people, teams, mine, result } = raceView(room, uid);
  const mode = raceMode(room);
  const [reward, setReward] = useState(0);
  const earned = room.xp?.[uid] ?? 0;
  const [review, setReview] = useState(false);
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

  return (
    <Arena intensity={result === 'win' ? 'high' : 'low'}>
      <Text style={styles.kicker}>BATTLE OVER · {room.course.name.toUpperCase()} · {room.count} · {difficultyName(room.difficulty).toUpperCase()}</Text>
      <Text style={[styles.big, result === 'win' ? styles.goldText : null]}>{headline}</Text>
      <Text style={styles.lead}>{why}</Text>
      <View style={styles.scoreLine}>
        {teams.map((team, i) => (
          <View key={team.id} style={styles.versusTeam}>
            {i > 0 ? <Text style={styles.vsSmall}>–</Text> : null}
            <View style={[styles.scoreSide, teams.length > 2 && styles.scoreSideSmall]}>
              <View style={styles.scoreFaces}>
                {team.players.map((person) => <PersonAvatar key={person.uid} uid={person.uid} name={person.name ?? 'You'} size={team.players.length > 1 || teams.length > 2 ? 46 : 56} ring={team.result === 'win' ? 'gold' : undefined} />)}
              </View>
              <Text style={styles.scoreBig}>{team.score}</Text>
              <Text style={styles.muted}>{team.players.map((person) => `${person.uid === uid ? 'You' : at(person.name)}${room.sides[person.uid].left ? ' (left)' : ''}`).join(' and ')}</Text>
            </View>
          </View>
        ))}
      </View>
      {week ? <Text style={styles.stake}>This week: You {week[0]}, {at(rivals[0].name)} {week[1]}</Text> : null}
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
      <Text style={styles.reward}>{reward > 0 ? `+${reward} XP added to your progress` : earned > 0 ? `+${earned} XP` : 'No XP this time: wrong answers cancelled out the right ones.'}{result === 'win' && !bonuses.length ? ` (includes the +${BATTLE_RULES.winBonus} win bonus)` : ''}</Text>
      {bonuses.length ? (
        <View style={styles.stakes}>
          {mine.score > 0 ? <Text style={styles.stake}>+{mine.score} XP from your answers</Text> : null}
          {bonuses.map((bonus) => <Text key={bonus.kind} style={styles.stake}>{bonusLine(bonus, nameOf)}</Text>)}
        </View>
      ) : null}
      {coins.length ? <View style={styles.stakes}>{coins.map((line) => <Text key={line} style={styles.stake}>{line}</Text>)}</View> : null}
      {result === 'loss' && mode === 'duel' && (room.form?.[rivals[0].uid]?.streak ?? 0) + 1 >= BATTLE_RULES.flameFrom ? <BountyOffer rival={rivals[0]} styles={styles} /> : null}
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
    </Arena>
  );
}

function Closed({ room, uid, busy, error, act, styles }: Shared) {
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
    <Arena intensity="low">
      <View style={styles.center}>
        <Text style={styles.title}>{room.status === 'expired' ? 'Challenge expired' : room.status === 'declined' ? 'Declined' : 'Cancelled'}</Text>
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
    </Arena>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    center: { alignItems: 'center', gap: 14 },
    kicker: { ...Type.overline, letterSpacing: 1.4, color: colors.apexGlow, textAlign: 'center' },
    title: { ...Type.title2, color: colors.apexText, textAlign: 'center' },
    lead: { fontSize: 17, fontWeight: '700', textAlign: 'center', lineHeight: 25, color: colors.apexText },
    muted: { fontSize: 13.5, color: colors.apexMuted, textAlign: 'center', lineHeight: 20 },
    hint: { fontSize: 12, color: colors.apexMuted, textAlign: 'center', opacity: 0.8 },
    error: { fontSize: 14, color: colors.error, textAlign: 'center', fontWeight: '700' },
    timer: { ...Type.title3, color: colors.apexGlow, textAlign: 'center' },
    versus: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 22, marginVertical: 8 },
    side: { alignItems: 'center', gap: 8, width: 130 },
    name: { fontSize: 15, fontWeight: '800', textAlign: 'center', color: colors.apexText },
    sideSmall: { width: 90, gap: 6 },
    nameSmall: { fontSize: 13.5 },
    statusPill: { alignItems: 'center' },
    versusSmall: { gap: 3 },
    versusTeam: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 },
    teamColumn: { alignItems: 'center', gap: 16 },
    teamLabel: { ...Type.overline, letterSpacing: 1.2, color: colors.apexMuted },
    stakes: { gap: 6, alignItems: 'center' },
    stake: { fontSize: 14.5, fontWeight: '800', color: colors.apexGlow, textAlign: 'center', lineHeight: 21 },
    tier: { fontSize: 12, fontWeight: '700', color: colors.apexGlow },
    vs: { ...Type.numeral, fontSize: 48, lineHeight: 56, color: colors.apexGlow },
    vsMini: { fontSize: 20, lineHeight: 26 },
    vsSmall: { ...Type.numeral, fontSize: 36, color: colors.apexMuted },
    rules: { gap: 10, padding: 16, borderRadius: 18, backgroundColor: colors.apexSurface, borderWidth: 1, borderColor: colors.apexGlow + '33' },
    actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 6 },
    raceBar: { gap: 8, padding: 12, borderRadius: 16, backgroundColor: colors.apexSurface },
    raceTeam: { gap: 6 },
    raceTeamScore: { fontSize: 13.5, fontWeight: '900', color: colors.apexText },
    raceRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    raceName: { width: 92, fontSize: 13, fontWeight: '800', color: colors.apexText },
    raceTrack: { flex: 1, backgroundColor: colors.apexBackground },
    raceScore: { width: 58, textAlign: 'right', fontSize: 14, fontWeight: '800', color: colors.apexText },
    raceCount: { width: 44, textAlign: 'right', fontSize: 12, color: colors.apexMuted },
    goldText: { color: colors.apexGlow },
    questionHead: { alignItems: 'center', gap: 4 },
    streak: { fontSize: 14, fontWeight: '800', color: colors.apexGlow },
    questionCard: { gap: 14, padding: 18, borderRadius: 20, backgroundColor: colors.apexSurface, borderWidth: 1, borderColor: colors.apexGlow + '22' },
    prompt: { fontSize: 18, fontWeight: '700', lineHeight: 26, color: colors.apexText },
    options: { gap: 10 },
    option: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1.5, borderColor: colors.apexMuted + '44', backgroundColor: colors.apexBackground },
    optionChosen: { borderColor: colors.apexGlow },
    optionRight: { borderColor: colors.success, backgroundColor: colors.success + '33' },
    optionWrong: { borderColor: colors.error, backgroundColor: colors.error + '33' },
    optionDim: { opacity: 0.55 },
    letter: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.apexSurface },
    letterText: { fontSize: 13, fontWeight: '800', color: colors.apexGlow },
    optionText: { flex: 1, fontSize: 15.5, lineHeight: 22, fontWeight: '600', color: colors.apexText },
    mark: { fontSize: 14, fontWeight: '800', color: colors.success },
    markWrong: { fontSize: 14, fontWeight: '800', color: colors.error },
    playActions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 10 },
    big: { ...Type.numeral, fontSize: 52, lineHeight: 60, color: colors.apexText, textAlign: 'center' },
    scoreLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14 },
    scoreFaces: { flexDirection: 'row', gap: 6 },
    scoreSide: { alignItems: 'center', gap: 6, minWidth: 110 },
    scoreSideSmall: { minWidth: 84, maxWidth: 104 },
    scoreBig: { ...Type.numeral, fontSize: 40, lineHeight: 48, color: colors.apexText },
    stats: { padding: 14, borderRadius: 16, backgroundColor: colors.apexSurface, gap: 8 },
    statRow: { flexDirection: 'row', alignItems: 'center' },
    statLabel: { flex: 1.3, fontSize: 12.5, color: colors.apexMuted },
    statHead: { flex: 1, fontSize: 12.5, fontWeight: '800', color: colors.apexGlow, textAlign: 'center' },
    statValue: { flex: 1, fontSize: 15, fontWeight: '800', color: colors.apexText, textAlign: 'center' },
    reward: { fontSize: 15, fontWeight: '800', color: colors.apexGlow, textAlign: 'center' },
    review: { gap: 10, padding: 14, borderRadius: 16, backgroundColor: colors.apexSurface },
    reviewItem: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
    reviewMark: { width: 40, fontSize: 13, fontWeight: '800', color: colors.apexMuted },
    rightText: { color: colors.success },
    wrongText: { color: colors.error },
    reviewPrompt: { fontSize: 14, lineHeight: 20, color: colors.apexText },
    reviewAnswer: { fontSize: 13, color: colors.apexGlow, marginTop: 2 },
  });
}

