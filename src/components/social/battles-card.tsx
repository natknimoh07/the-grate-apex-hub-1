import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { CourseCoverImage } from '@/components/learning/course-cover';
import { flame, LastFive } from '@/components/social/battle-form';
import { ArenaText, battleArt, BattlePicture } from '@/components/social/battle-stage';
import { useUsernames } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive, PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text, TextInput } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { acceptBattle, type Battle, battleRecord, battleStatus, type BattleStatus, declineBattle, watchBattles } from '@/data/battles';
import { BATTLE_RULES, difficultyName, modeName, rivalOfWeek, stakeWord, tierFor } from '@/data/battle-race-rules';
import { acceptRace, declineRace, placeBounty, raceMode, type RacePlayer, raceView, seedBattleBlockListToLive, type RaceRoom, type RaceStats, serverNow, setStakesOff, takeBountyBack, watchMyRaces } from '@/data/battle-rooms';
import { keepBattleStats } from '@/data/battle-setup';
import type { Chosen } from '@/data/battle-setup-rules';
import { startBattle } from '@/data/battle-start';
import { ARENA_COLORS, GOLD } from '@/data/battle-arena-colors';
import { readApexCoinBalance } from '@/data/apex-coins';
import { announceBattleResult, announceRace } from '@/lib/web-push';
import { BATTLE_COVER } from '@/data/course-covers';
import { locallyBlockedLearners } from '@/data/community';
import { personName, predictLearners, searchLearners, useSocial, type SocialPerson } from '@/data/social';
import { rankAndFilterCandidates } from '@/data/social-search';
import { useAuth } from '@/hooks/use-auth';
import { useExperience } from '@/hooks/use-experience';
import { FixedPalette, useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

// Connect → Battles: XP battles (owner, 2026-10-26). The card opens a panel with your battle tier and record,
// who to battle again, and the open and finished battles. A new one is set up on its own page
// (battle-setup.tsx, owner 2026-12-30). A battle is a live room refereed by the server
// (components/social/battle-room.tsx, data/battle-rooms.ts). Battles from before then
// (each played in your own time) are kept under "Earlier".
export function BattlesCard() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const originals = useExperience() === 'originals';
  const { user } = useAuth();
  const uid = user?.uid ?? '';
  const social = useSocial();
  const [open, setOpen] = useState(false);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [friendSearch, setFriendSearch] = useState('');
  const [remoteResults, setRemoteResults] = useState<SocialPerson[]>([]);
  const [coins, setCoins] = useState<number | null>(null);
  const [bountyOpen, setBountyOpen] = useState(false);
  const [bountyFor, setBountyFor] = useState<Chosen | null>(null);
  const [bountyNote, setBountyNote] = useState<string | null>(null);
  const [rooms, setRooms] = useState<RaceRoom[]>([]);
  const [stats, setStats] = useState<RaceStats | null>(null);
  const refreshRooms = useRef<(() => void) | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Links to `/social?battle=<course id>` (shared wins, older links) turn into the new battle page, so Back does not open it again.
  const { battle: wanted } = useLocalSearchParams<{ battle?: string }>();
  useEffect(() => {
    if (!wanted) return;
    router.setParams({ battle: '' });
    router.replace(`/social/new-battle?t=${Date.now()}${wanted === 'new' ? '' : `&course=${encodeURIComponent(wanted)}`}` as never);
  }, [wanted]);

  // Live only while Connect is on screen: the listeners follow every opponent's
  // profile, and Connect stays open in the background once visited.
  useFocusEffect(useCallback(() => {
    if (!uid) {
      setBattles([]);
      return;
    }
    void locallyBlockedLearners()
      .then((blocked) => seedBattleBlockListToLive([...blocked]))
      .catch(() => undefined);
    const stopOlder = watchBattles(uid, (next) => {
      setBattles(next);
    }, () => undefined);
    const races = watchMyRaces(uid, (next) => {
      setRooms(next);
      setError(null);
    }, (next) => { setStats(next); keepBattleStats(uid, next); }, (problem) => setError(friendlyError(problem, 'Battles could not be loaded.')));
    refreshRooms.current = races.refresh;
    return () => {
      stopOlder();
      races.stop();
      refreshRooms.current = null;
    };
  }, [uid]));

  // Open invites count down: redraw every few seconds while the panel is open.
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!open || !rooms.length) return;
    const timer = setInterval(() => setTick((tick) => tick + 1), 5_000);
    return () => clearInterval(timer);
  }, [open, rooms.length]);

  // Search across the app for someone to put a bounty on, once the typing pauses.
  useEffect(() => {
    const words = friendSearch.trim().replace(/^@+/, '');
    if (!words) {
      setRemoteResults([]);
      return;
    }
    let live = true;
    const timer = setTimeout(() => {
      searchLearners(words).then((found) => { if (live) setRemoteResults(found); }).catch(() => undefined);
    }, 250);
    return () => { live = false; clearTimeout(timer); };
  }, [friendSearch]);

  const defaultPeople = useMemo(() => {
    const friends = social.people.filter((person) => person.relationship === 'friends');
    return friends.length ? friends : social.people;
  }, [social.people]);

  const visiblePeople = useMemo(() => {
    const trimmed = friendSearch.trim().replace(/^@+/, '');
    if (!trimmed) return defaultPeople;
    const local = predictLearners(trimmed, social.people);
    return rankAndFilterCandidates([...local, ...remoteResults], trimmed, 20);
  }, [friendSearch, defaultPeople, social.people, remoteResults]);

  // The balance is read once each time the coin choices are opened.
  useEffect(() => { if (bountyOpen) void readApexCoinBalance().then(setCoins); }, [bountyOpen]);

  /** A change to my coin settings or bounties: the reply holds my record as it now is. */
  async function change(run: () => Promise<{ stats: RaceStats; note: string }>) {
    setBusy(true);
    setBountyNote(null);
    try {
      const { stats: next, note } = await run();
      setStats(next);
      setBountyNote(note);
      setBountyFor(null);
      void readApexCoinBalance().then(setCoins);
    } catch (problem) {
      setBountyNote(friendlyError(problem, 'That did not work. Try again.'));
    } finally {
      setBusy(false);
    }
  }

  const record = battleRecord(battles, uid);
  const tier = tierFor(stats?.points ?? 0);
  const openRooms = rooms.filter((room) => room.open && !(room.status === 'invited' && serverNow() > room.expiresAt));
  const waitingOnMe = openRooms.filter((room) => (room.status === 'invited' && room.challenger.uid !== uid && !room.accepted?.[uid]) || (room.status === 'lobby' && !room.ready?.[uid]) || room.status === 'live').length;
  const yourTurn = waitingOnMe + battles.filter((battle) => battleStatus(battle, uid) === 'waiting-for-you').length;
  // Open battles first; finished ones and the older battles are one switch away
  // (owner, 2026-10-24: not everything at once).
  const [view, setView] = useState<BattleView>('open');
  const recent = stats?.recent ?? [];
  const rival = rivalOfWeek(stats?.week, serverNow());
  const revenges = Object.entries(stats?.revenge ?? {}).filter(([, item]) => item.until > serverNow()).sort(([, a], [, b]) => a.until - b.until);
  const nameOf = useUsernames([
    ...openRooms.flatMap((room) => raceView(room, uid).people),
    ...recent.flatMap((entry) => entry.against ?? [{ uid: entry.with, name: entry.withName }]),
    ...(rival ? [{ uid: rival.uid, name: rival.name }] : []),
    ...Object.entries(stats?.placed ?? {}).map(([id, item]) => ({ uid: id, name: item.name })),
    ...revenges.map(([id, item]) => ({ uid: id, name: item.name })),
  ]);
  const handle = (id: string, name?: string | null) => `@${nameOf(id, name) ?? '…'}`;
  const handles = (people: readonly RacePlayer[]) => people.map((person) => handle(person.uid, person.name)).join(' and ');
  /** Sets up a battle, with this person already chosen. */
  const challenge = (id?: string, name?: string | null) => {
    const known = social.people.find((person) => person.userId === id);
    setOpen(false);
    startBattle(id ? { person: { userId: id, name: known ? personName(known) : handle(id, name), avatarUrl: known?.avatarUrl ?? null } } : {});
  };
  const olderOpen = battles.filter((battle) => OPEN.has(battleStatus(battle, uid)));

  const enter = (room: RaceRoom) => {
    setOpen(false);
    router.push({ pathname: '/social/battle', params: { room: room.id } } as never);
  };

  return (
    <>
      <PressableCard onPress={() => setOpen(true)} accessibilityLabel="Battles" style={styles.entry}>
        {/* Laid out and sized like the Games card (owner, 2026-12-24). */}
        <CourseCoverImage cover={BATTLE_COVER} style={styles.cover} />
        <View style={styles.entryBody}>
          <Text style={styles.entryTitle}>Battles</Text>
          <Text style={styles.entryText}>Race friends through the same questions, live. One on one, triple threat or tag team.</Text>
        </View>
        {yourTurn ? <Pill label={`${yourTurn} your turn`} tone="gold" /> : <Icon name="chevronRight" size={18} color={colors.textTertiary} />}
      </PressableCard>

      <Sheet visible={open} onClose={() => setOpen(false)} title={originals ? '⚔️ Battles' : 'Battles'} subtitle={`Race friends through the same questions. Right +${BATTLE_RULES.right} XP, wrong −${-BATTLE_RULES.wrong}. Most XP wins.`}>
        <FixedPalette value={ARENA_COLORS}>
          <View style={styles.hero}>
            <Image source={{ uri: battleArt('arena-wide') }} style={StyleSheet.absoluteFill} resizeMode="cover" />
            <View style={styles.heroShade} />
            <BattlePicture name={`tier-${tier.id}`} width={112} />
            <View style={styles.flex}>
              <ArenaText size={27} color={GOLD} style={styles.left}>{tier.name.toUpperCase()}</ArenaText>
              <Text style={styles.heroText}>{tier.next ? `${tier.next.needed} points to ${tier.next.name}` : `${tier.points} points · the top tier`}</Text>
              <Text style={styles.heroRecord}>{stats?.wins ?? 0} won · {stats?.losses ?? 0} lost · {stats?.draws ?? 0} drawn</Text>
              <LastFive last={recent.map((entry) => entry.result)} size={20} onDark />
            </View>
          </View>
        </FixedPalette>
        <Button label="Challenge someone" size="lg" fullWidth trailing="⚔" onPress={() => challenge()} style={styles.challenge} />
        {(stats?.streak ?? 0) >= BATTLE_RULES.flameFrom ? (
          <Text style={styles.onFire}>{flame(stats?.streak).trim()} wins in a row{(stats!.streak! % BATTLE_RULES.coinStreak) ? ` · ${BATTLE_RULES.coinStreak - (stats!.streak! % BATTLE_RULES.coinStreak)} more for +${BATTLE_RULES.streakCoins} Apex Coins` : ''}</Text>
        ) : null}
        {stats?.bounty?.length ? <Text style={styles.onFire}>There is a bounty of {stats.bounty.reduce((sum, item) => sum + item.amount, 0)} Apex Coins on you</Text> : null}
        {rival ? (
          <View style={[styles.item, styles.rival]}>
            <View style={styles.flex}>
              <Text style={styles.statLabel}>RIVAL OF THE WEEK</Text>
              <Text style={styles.itemTitle}>You {rival.wins}, {handle(rival.uid, rival.name)} {rival.losses}</Text>
              <Text style={styles.itemNote}>Starts again on Monday</Text>
            </View>
            <Button label="Battle" size="sm" onPress={() => challenge(rival.uid, rival.name)} />
          </View>
        ) : null}
        {revenges.slice(0, 3).map(([id, item]) => (
          <View key={id} style={[styles.item, styles.rival]}>
            <View style={styles.flex}>
              <Text style={styles.itemTitle}>Take revenge on {handle(id, item.name)}</Text>
              <Text style={styles.itemNote}>{`${Math.max(1, Math.ceil((item.until - serverNow()) / 3_600_000))} h left · win for +${BATTLE_RULES.revenge} XP more`}</Text>
            </View>
            <Button label="Revenge" size="sm" onPress={() => challenge(id, item.name)} />
          </View>
        ))}

        {bountyOpen ? (
          <View style={styles.extras}>
            <Text style={styles.chipText}>Bounties</Text>
            <Text style={styles.itemNote}>Put Apex Coins on someone who has won {BATTLE_RULES.flameFrom} or more in a row. Whoever beats them first collects. You can take an unclaimed one back after {BATTLE_RULES.bountyDays} days. {coins === null ? '' : `You have ${coins.toLocaleString()} coins.`}</Text>
            {Object.entries(stats?.placed ?? {}).map(([id, item]) => (
              <View key={id} style={styles.item}>
                <Text style={[styles.itemTitle, styles.flex]}>{item.amount} coins on {handle(id, item.name)}</Text>
                <Button label="Take back" size="sm" variant="ghost" disabled={busy} onPress={() => void change(async () => { const { stats: next, back } = await takeBountyBack(id); return { stats: next, note: back ? `${back} coins are back.` : 'Someone already collected that one.' }; })} />
              </View>
            ))}
            {!stats?.noStakes ? (
              <>
                <TextInput value={friendSearch} onChangeText={setFriendSearch} placeholder="Find someone by name or username" placeholderTextColor={colors.textTertiary} autoCapitalize="none" autoCorrect={false} style={styles.searchInput} accessibilityLabel="Search for someone to put a bounty on" />
                <View style={styles.chips}>
                  {visiblePeople.slice(0, 12).map((person) => (
                    <Interactive key={person.userId} onPress={() => setBountyFor({ userId: person.userId, name: personName(person), avatarUrl: person.avatarUrl })} accessibilityRole="radio" accessibilityState={{ checked: bountyFor?.userId === person.userId }} style={[styles.chip, bountyFor?.userId === person.userId && styles.chipOn]}>
                      <Text style={styles.chipText}>{personName(person)}</Text>
                    </Interactive>
                  ))}
                </View>
                {bountyFor ? (
                  <View style={styles.chips}>
                    {BATTLE_RULES.stakes.map((amount) => <Button key={amount} label={`Put ${amount} on ${bountyFor.name}`} size="sm" variant="secondary" disabled={busy || (coins !== null && coins < amount)} onPress={() => void change(async () => { const { stats: next, bounty } = await placeBounty(bountyFor.userId, amount, bountyFor.name); return { stats: next, note: `Placed. ${bounty} coins now wait for whoever beats ${bountyFor.name}.` }; })} />)}
                  </View>
                ) : null}
              </>
            ) : null}
            <Interactive onPress={() => void change(async () => { const off = !stats?.noStakes; return { stats: await setStakesOff(off), note: off ? 'Nobody can ask you to play for a stake or put a bounty on you.' : 'You can play staked battles again.' }; })} disabled={busy} accessibilityRole="switch" accessibilityState={{ checked: !stats?.noStakes }} style={[styles.extra, !stats?.noStakes && styles.chipOn]}>
              <Text style={styles.chipText}>Staked battles: {stats?.noStakes ? 'off' : 'on'}</Text>
              <Text style={styles.itemNote}>Off: no stakes and no new bounties on you.</Text>
            </Interactive>
            {bountyNote ? <Text style={styles.muted}>{bountyNote}</Text> : null}
          </View>
        ) : null}
        <Button label={bountyOpen ? 'Hide stakes and bounties' : 'Stakes and bounties'} variant="ghost" size="sm" onPress={() => { setBountyOpen((now) => !now); setBountyNote(null); setFriendSearch(''); }} />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        <View style={styles.viewSwitch}>
          <SegmentedControl
            label="Show"
            value={view}
            onChange={setView}
            options={[
              { value: 'open', label: 'Open', count: openRooms.length },
              { value: 'recent', label: 'Recent', count: recent.length },
              ...(battles.length ? [{ value: 'earlier' as const, label: 'Earlier', count: olderOpen.length || undefined }] : []),
            ]}
          />
        </View>

        {view === 'open' ? (
          <View style={styles.list}>
            {openRooms.length === 0 ? <Text style={styles.muted}>No open battles. Challenge a friend to get started.</Text> : null}
            {openRooms.map((room) => {
              const { rivals, mates, people, iAmChallenger } = raceView(room, uid);
              const left = room.expiresAt - serverNow();
              const minutes = Math.max(0, Math.ceil(left / 60_000));
              const invitedMe = room.status === 'invited' && !iAmChallenger && !room.accepted?.[uid];
              const waiting = people.filter((person) => person.uid !== room.challenger.uid && !room.accepted?.[person.uid]);
              const facing = `${mates.length ? `with ${handles(mates)} ` : ''}against ${handles(rivals)}`;
              const line = room.status === 'invited'
                ? (invitedMe ? `From ${handle(room.challenger.uid, room.challenger.name)} · ${minutes} min left to accept` : `Waiting for ${handles(waiting)} · expires in ${minutes} min`)
                : room.status === 'lobby' ? `Room open ${facing} · ${room.ready?.[uid] ? 'you are ready' : 'press Ready'}` : `Live ${facing}`;
              return (
                <View key={room.id} style={styles.item}>
                  <View style={styles.flex}>
                    <Text style={styles.itemTitle}>{raceMode(room) === 'duel' ? '' : `${modeName(raceMode(room))} · `}{room.course.name} · {room.count} · {difficultyName(room.difficulty)}{room.stake ? ` · ${room.stake} ${stakeWord(room.stakeIn)} each` : ''}</Text>
                    <Text style={styles.muted}>{line}</Text>
                  </View>
                  {invitedMe ? (
                    <View style={styles.row}>
                      <Button label={room.stake ? `Accept for ${room.stake} ${stakeWord(room.stakeIn)}` : 'Accept & join'} size="sm" onPress={() => { void acceptRace(room.id).then(() => { void announceRace('race-accepted', room.id, room.challenger.uid); enter(room); }).catch((problem) => setError(friendlyError(problem, 'The battle could not be joined.'))); }} />
                      <Button label="Decline" size="sm" variant="ghost" onPress={() => { void declineRace(room.id).then(() => refreshRooms.current?.()).catch((problem) => setError(friendlyError(problem, 'The challenge could not be declined.'))); }} />
                    </View>
                  ) : (
                    <Button label={room.status === 'live' ? 'Back to battle' : 'Open room'} size="sm" onPress={() => enter(room)} />
                  )}
                </View>
              );
            })}
          </View>
        ) : view === 'recent' ? (
          <View style={styles.list}>
            {recent.length === 0 ? <Text style={styles.muted}>Finished battles show here, with the score and the XP you earned.</Text> : null}
            {recent.map((entry) => (
              <Interactive key={entry.id} onPress={() => { setOpen(false); router.push({ pathname: '/social/battle', params: { room: entry.id } } as never); }} style={styles.item} accessibilityLabel={`${entry.course} against ${handles(entry.against ?? [{ uid: entry.with, name: entry.withName }])}: ${entry.result}`}>
                <View style={styles.flex}>
                  <Text style={styles.itemTitle}>{(entry.mode ?? 'duel') === 'duel' ? '' : `${modeName(entry.mode)} · `}{entry.course} · {entry.count} · {difficultyName(entry.difficulty)}</Text>
                  <Text style={styles.muted}>{entry.mates?.length ? `With ${handles(entry.mates)} against` : 'Against'} {handles(entry.against ?? [{ uid: entry.with, name: entry.withName }])} · {entry.mine}–{entry.theirs} XP · +{entry.xp} XP earned</Text>
                </View>
                <Pill label={entry.result === 'win' ? 'Won' : entry.result === 'loss' ? 'Lost' : 'Draw'} tone={entry.result === 'win' ? 'success' : entry.result === 'loss' ? 'error' : 'gold'} />
              </Interactive>
            ))}
          </View>
        ) : (
          <View style={styles.list}>
            <Text style={styles.muted}>Battles from before live rooms, each played in your own time. Record: {record.wins}W · {record.losses}L · {record.draws}D.</Text>
            {battles.map((battle) => {
              const status = battleStatus(battle, uid);
              const incoming = battle.opponentId === uid;
              const other = incoming ? battle.challengerName : battle.opponentName;
              const mine = incoming ? battle.opponent : battle.challenger;
              const theirs = incoming ? battle.challenger : battle.opponent;
              return (
                <View key={battle.id} style={styles.item}>
                  <View style={styles.flex}>
                    <Text style={styles.itemTitle}>{battle.course.name}</Text>
                    <Text style={styles.muted}>
                      {incoming ? `From @${other ?? 'someone'}` : `With @${other ?? 'someone'}`}
                      {battle.course.topicNames?.length ? ` · ${battle.course.topicNames.join(', ')}` : ''}
                      {mine && theirs ? ` · ${mine.score}–${theirs.score}` : mine ? ` · you ${mine.score}/${mine.total}` : ''}
                    </Text>
                  </View>
                  {status === 'incoming-challenge' ? (
                    <View style={styles.row}>
                      <Button label="Accept & join" size="sm" onPress={() => { void acceptBattle(battle).then(() => { setOpen(false); router.push({ pathname: '/social/battle', params: { id: battle.id } } as never); }).catch((problem) => setError(friendlyError(problem, 'The battle could not be joined.'))); }} />
                      <Button label="Decline" size="sm" variant="ghost" onPress={() => { void declineBattle(battle).then(() => announceBattleResult(battle.id, battle.challengerId)).catch((problem) => setError(friendlyError(problem, 'The challenge could not be declined.'))); }} />
                    </View>
                  ) : status === 'waiting-for-you' ? (
                    <View style={styles.row}>
                      <Button label="Play" size="sm" onPress={() => { setOpen(false); router.push({ pathname: '/social/battle', params: { id: battle.id } } as never); }} />
                    </View>
                  ) : (
                    <Pill
                      label={status === 'won' ? 'Won' : status === 'lost' ? 'Lost' : status === 'draw' ? 'Draw' : status === 'declined' ? 'Declined' : status === 'waiting-for-response' ? 'Waiting for response' : 'Waiting'}
                      tone={status === 'won' ? 'success' : status === 'lost' ? 'error' : status === 'draw' ? 'gold' : 'neutral'}
                    />
                  )}
                </View>
              );
            })}
          </View>
        )}
      </Sheet>
    </>
  );
}

type BattleView = 'open' | 'recent' | 'earlier';
// Still needs someone: a challenge to accept or decline, a turn to play, or a reply to come.
const OPEN = new Set<BattleStatus>(['incoming-challenge', 'waiting-for-you', 'waiting-for-response', 'waiting-for-them']);

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    entry: { flexDirection: 'row', alignItems: 'center', gap: 14, flexWrap: 'wrap', borderColor: colors.accent + '66' },
    cover: { width: 120, height: 72, borderRadius: Radius.sm },
    entryBody: { flex: 1, minWidth: 140 },
    entryTitle: { ...Type.headline, color: colors.text },
    entryText: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
    left: { textAlign: 'left' },
    hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 18, overflow: 'hidden', backgroundColor: '#04060F', marginBottom: 12 },
    heroShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(5,9,26,0.66)' },
    heroText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
    heroRecord: { fontSize: 13, color: '#D5DFFF', marginTop: 2, marginBottom: 8 },
    challenge: { marginBottom: 14 },
    statLabel: { ...Type.overline, color: colors.textTertiary },
    onFire: { fontSize: 13.5, fontWeight: '800', color: colors.text, marginBottom: 10 },
    rival: { marginBottom: 10 },
    itemNote: { fontSize: 12.5, color: colors.textTertiary },
    extras: { gap: 8, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted, marginTop: 8 },
    extra: { gap: 2, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    searchInput: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surface, color: colors.text, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 13, fontWeight: '700', color: colors.text },
    row: { flexDirection: 'row', gap: 8, justifyContent: 'flex-end' },
    error: { fontSize: 13, color: colors.error, marginTop: 8 },
    muted: { fontSize: 12.5, color: colors.textTertiary, marginTop: 8 },
    list: { gap: 8, marginTop: 12 },
    viewSwitch: { marginTop: 14 },
    item: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    itemTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
  });
}
