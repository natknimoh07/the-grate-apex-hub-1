import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { CourseCoverImage } from '@/components/learning/course-cover';
import { flame, LastFive } from '@/components/social/battle-form';
import { useUsernames } from '@/components/social/profile-card';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive, PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text, TextInput } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { acceptBattle, type Battle, battleRecord, battleStatus, type BattleStatus, declineBattle, watchBattles } from '@/data/battles';
import { available, BATTLE_RULES, type BankCourse, type BattleCount, type BattleDifficulty, type BattleMode, DIFFICULTY_OPTIONS, difficultyName, MODE_OPTIONS, modeName, rivalOfWeek, type StakeKind, stakeWord, tierFor } from '@/data/battle-race-rules';
import { acceptRace, createRace, declineRace, loadBattleIndex, placeBounty, raceMode, type RacePlayer, raceView, seedBattleBlockListToLive, type RaceRoom, type RaceStats, serverNow, setStakesOff, takeBountyBack, watchMyRaces } from '@/data/battle-rooms';
import { takeBattlePlan } from '@/data/battle-start';
import { readApexCoinBalance } from '@/data/apex-coins';
import { announceBattleResult, announceRace } from '@/lib/web-push';
import { readClassSelection } from '@/data/class-curriculum';
import { BATTLE_COVER } from '@/data/course-covers';
import { locallyBlockedLearners } from '@/data/community';
import { HB2_COURSES } from '@/data/hb2-study';
import { legacyCoursesForClass } from '@/data/legacy-study';
import { useProgress } from '@/data/progress';
import { personName, predictLearners, refreshFriendPresence, searchLearners, useSocial, type SocialPerson } from '@/data/social';
import { rankAndFilterCandidates } from '@/data/social-search';
import { useAuth } from '@/hooks/use-auth';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

// Connect → Battles: XP battles (owner, 2026-10-26). The card opens a panel with your
// battle tier and record and "Challenge someone": who, which course and topics, 10/20/30
// questions and a difficulty. A battle is a live room refereed by the server
// (components/social/battle-room.tsx, data/battle-rooms.ts). Battles from before then
// (each played in your own time) are kept under "Earlier".
/** Every class can race on medical terms (questions from Med Term Scramble). */
const MEDICAL_TERMS = { id: 'med-terms', name: 'Medical terms' };

export function BattlesCard() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const originals = useExperience() === 'originals';
  const { user } = useAuth();
  const uid = user?.uid ?? '';
  const progress = useProgress();
  const social = useSocial();
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState(false);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [mode, setMode] = useState<BattleMode>('duel');
  // One place for each person to invite, in the order of PLACES[mode].
  const [places, setPlaces] = useState<(Chosen | null)[]>([null]);
  const [friendSearchOpen, setFriendSearchOpen] = useState(false);
  const [friendSearch, setFriendSearch] = useState('');
  const [remoteResults, setRemoteResults] = useState<SocialPerson[]>([]);
  const [searchingRemote, setSearchingRemote] = useState(false);
  const [courseKey, setCourseKey] = useState<string | null>(null);
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([]);
  const [topicSearch, setTopicSearch] = useState('');
  // A course outside my class's list, when the battle was started from one of its lessons.
  const [planned, setPlanned] = useState<{ kind: 'hb'; id: string; name: string } | null>(null);
  const chooseCourse = useCallback((key: string, topicIds: string[] = []) => {
    setCourseKey(key);
    setSelectedTopicIds(topicIds);
    setTopicSearch('');
  }, []);
  const [bankIndex, setBankIndex] = useState<BankCourse[] | null>(null);
  const [topicsLoading, setTopicsLoading] = useState(false);
  const [count, setCount] = useState<BattleCount>(10);
  const [difficulty, setDifficulty] = useState<BattleDifficulty>('mixed');
  // Extra rules: all off unless picked for this battle.
  const [extras, setExtras] = useState(false);
  const [stake, setStake] = useState(0);
  const [stakeIn, setStakeIn] = useState<StakeKind>('coins');
  const [raiseOn, setRaiseOn] = useState(false);
  const [allInOn, setAllInOn] = useState(false);
  const [coins, setCoins] = useState<number | null>(null);
  const [bountyOpen, setBountyOpen] = useState(false);
  const [bountyFor, setBountyFor] = useState<Chosen | null>(null);
  const [bountyNote, setBountyNote] = useState<string | null>(null);
  const [rooms, setRooms] = useState<RaceRoom[]>([]);
  const [stats, setStats] = useState<RaceStats | null>(null);
  const refreshRooms = useRef<(() => void) | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // `/social?battle=<course id>`: straight to a new battle on that course (Med Term Scramble's race button);
  // `battle=new` leaves the course to choose.
  const { battle: wanted } = useLocalSearchParams<{ battle?: string }>();
  useEffect(() => {
    if (!wanted) return;
    const plan = takeBattlePlan(); // someone, or a topic, chosen on another page (data/battle-start.ts)
    if (wanted !== 'new') chooseCourse(`hb:${wanted}`);
    if (plan?.on) {
      setPlanned({ kind: 'hb', id: plan.on.courseId, name: plan.on.courseName });
      chooseCourse(`hb:${plan.on.courseId}`, plan.on.topicIds);
    }
    if (plan) {
      setMode('duel');
      setPlaces([plan.person ? { userId: plan.person.userId, name: plan.person.name, avatarUrl: plan.person.avatarUrl ?? null } : null]);
    }
    setPicking(true);
    setOpen(true);
    router.setParams({ battle: '' });
  }, [wanted, chooseCourse]);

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
    }, setStats, (problem) => setError(friendlyError(problem, 'Battles could not be loaded.')));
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

  // Debounced search for learners across the app when searching for battle opponents
  useEffect(() => {
    const trimmed = friendSearch.trim().replace(/^@+/, '');
    if (!trimmed) {
      setRemoteResults([]);
      setSearchingRemote(false);
      return;
    }
    let cancelled = false;
    setSearchingRemote(true);
    const timer = setTimeout(() => {
      searchLearners(trimmed)
        .then((found) => {
          if (!cancelled) {
            setRemoteResults(found);
            setSearchingRemote(false);
          }
        })
        .catch(() => {
          if (!cancelled) setSearchingRemote(false);
        });
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [friendSearch]);

  // Courses to battle on: the learner's class courses, else HB2's three (this app's own topics).
  const courses = useMemo(() => {
    const mine = legacyCoursesForClass(readClassSelection(user?.user_metadata));
    const list = [...(mine.length ? mine : HB2_COURSES), MEDICAL_TERMS].map((course) => ({ kind: 'hb' as const, id: course.id, name: course.name }));
    return planned && !list.some((course) => course.id === planned.id) ? [planned, ...list] : list;
  }, [user?.user_metadata, planned]);

  const defaultPeople = useMemo(() => {
    // Friends who are online come first: they can accept within the 5 minutes.
    const friends = social.people.filter((person) => person.relationship === 'friends').sort((a, b) => Number(b.isOnline) - Number(a.isOnline));
    return friends.length ? friends : social.people;
  }, [social.people]);

  const visiblePeople = useMemo(() => {
    const trimmed = friendSearch.trim().replace(/^@+/, '');
    if (!trimmed) return defaultPeople;
    const local = predictLearners(trimmed, social.people);
    return rankAndFilterCandidates([...local, ...remoteResults], trimmed, 20);
  }, [friendSearch, defaultPeople, social.people, remoteResults]);
  // Online dots are read again when the picker opens (at most every 10 minutes).
  useEffect(() => { if (picking) void refreshFriendPresence(); }, [picking]);

  // The balance is read once each time the coin choices are opened.
  useEffect(() => { if (extras || bountyOpen) void readApexCoinBalance().then(setCoins); }, [extras, bountyOpen]);
  const canRaise = mode === 'duel' && stake > 0 && stake * 2 <= BATTLE_RULES.mostStake;
  /** What must be there at the start: the stake, and room for one raise. */
  const hold = stake * (canRaise && raiseOn ? 2 : 1);
  const have = stakeIn === 'xp' ? progress.xp : coins;
  const short = have !== null && hold > have;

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

  const chooseMode = (next: BattleMode) => {
    setMode(next);
    // Whoever is already chosen stays, as an opponent.
    const kept = places.filter((person): person is Chosen => Boolean(person));
    setPlaces(PLACES[next].map((_, i) => kept[next === 'tag' ? i - 1 : i] ?? null));
  };
  /** Tapping someone puts them in the next free place, or takes them out again. */
  const choose = (person: Chosen) => setPlaces((current) => {
    if (current.some((item) => item?.userId === person.userId)) return current.map((item) => (item?.userId === person.userId ? null : item));
    const free = current.indexOf(null);
    const at = free === -1 ? current.length - 1 : free;
    return current.map((item, i) => (i === at ? person : item));
  });
  const everyone = places.every(Boolean);

  const selectedCourse = courses.find((item) => `${item.kind}:${item.id}` === courseKey) ?? null;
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
  /** Opens the picker with this person already chosen, one on one. */
  const challenge = (id: string, name?: string | null) => {
    const known = social.people.find((person) => person.userId === id);
    setMode('duel');
    setPlaces([{ userId: id, name: known ? personName(known) : handle(id, name), avatarUrl: known?.avatarUrl ?? null }]);
    setPicking(true);
  };
  const olderOpen = battles.filter((battle) => OPEN.has(battleStatus(battle, uid)));

  const bankCourse = bankIndex?.find((course) => course.id === selectedCourse?.id) ?? null;
  const topicOptions = useMemo(() => (bankCourse?.topics ?? []).map((topic) => ({ id: topic.id, name: topic.title })), [bankCourse]);
  const allTopics = topicOptions.length > 0 && selectedTopicIds.length === topicOptions.length;
  const supply = bankCourse && selectedTopicIds.length ? available(bankCourse.topics, selectedTopicIds, difficulty) : null;
  const rated = bankCourse ? bankCourse.topics.some((topic) => topic.easy + topic.medium + topic.hard > 0) : true;

  // The topics come from the battle bank, the same file the server picks questions from,
  // so every topic with questions shows (e.g. Fatty Acid Biosynthesis in Biochemistry).
  useEffect(() => {
    if (!picking || bankIndex) return;
    let live = true;
    setTopicsLoading(true);
    loadBattleIndex()
      .then((index) => { if (live) setBankIndex(index); })
      .catch((problem) => { if (live) setError(friendlyError(problem, 'Topics could not be loaded.')); })
      .finally(() => { if (live) setTopicsLoading(false); });
    return () => { live = false; };
  }, [picking, bankIndex]);

  async function send() {
    const course = selectedCourse;
    if (!everyone || !course || !selectedTopicIds.length || busy) return;
    setBusy(true);
    setError(null);
    try {
      const selectedTopics = topicOptions.filter((topic) => selectedTopicIds.includes(topic.id));
      const invite = places.map((person) => ({ uid: person!.userId }));
      const room = await createRace({
        mode,
        ...(mode === 'duel' ? { opponent: invite[0] } : mode === 'triple' ? { opponents: invite } : { partner: invite[0], opponents: invite.slice(1) }),
        // Every topic is sent as an empty list, so the room just names the course.
        course: { kind: 'hb', id: course.id, name: course.name, topicIds: allTopics ? [] : selectedTopicIds, topicNames: allTopics ? [] : selectedTopics.map((topic) => topic.name) },
        count,
        difficulty,
        stake,
        stakeIn,
        canRaise: canRaise && raiseOn,
        allIn: allInOn,
      });
      for (const person of invite) void announceRace('race', room.id, person.uid); // their phones are alerted (best effort)
      refreshRooms.current?.();
      setOpen(false);
      setPicking(false);
      router.push({ pathname: '/social/battle', params: { room: room.id } } as never);
    } catch (problem) {
      setError(friendlyError(problem, 'The challenge could not be sent.'));
    } finally {
      setBusy(false);
    }
  }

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

      <Sheet visible={open} onClose={() => { setOpen(false); setPicking(false); }} title={originals ? '⚔️ Battles' : 'Battles'} subtitle={`Race friends through the same questions. Right +${BATTLE_RULES.right} XP, wrong −${-BATTLE_RULES.wrong}. Most XP wins.`}>
        <View style={styles.stats}>
          <View>
            <Text style={styles.statLabel}>BATTLE TIER</Text>
            <Text style={styles.statValue}>{tier.name}</Text>
            <Text style={styles.tierNext}>{tier.next ? `${tier.points} points · ${tier.next.needed} to ${tier.next.name}` : `${tier.points} points · the top tier`}</Text>
          </View>
          <View style={styles.statRight}>
            <Text style={styles.statLabel}>RECORD</Text>
            <Text style={styles.statRecord}>{stats?.wins ?? 0}W · {stats?.losses ?? 0}L · {stats?.draws ?? 0}D</Text>
            <Text style={styles.tierNext}>{progress.xp.toLocaleString()} XP in all</Text>
            <View style={styles.formRow}><LastFive last={recent.map((entry) => entry.result)} size={19} /></View>
          </View>
        </View>
        {(stats?.streak ?? 0) >= BATTLE_RULES.flameFrom ? (
          <Text style={styles.onFire}>{flame(stats?.streak).trim()} wins in a row{(stats!.streak! % BATTLE_RULES.coinStreak) ? ` · ${BATTLE_RULES.coinStreak - (stats!.streak! % BATTLE_RULES.coinStreak)} more for +${BATTLE_RULES.streakCoins} Apex Coins` : ''}</Text>
        ) : null}
        {stats?.bounty?.length ? <Text style={styles.onFire}>There is a bounty of {stats.bounty.reduce((sum, item) => sum + item.amount, 0)} Apex Coins on you</Text> : null}
        {rival && !picking ? (
          <View style={[styles.item, styles.rival]}>
            <View style={styles.flex}>
              <Text style={styles.statLabel}>RIVAL OF THE WEEK</Text>
              <Text style={styles.itemTitle}>You {rival.wins}, {handle(rival.uid, rival.name)} {rival.losses}</Text>
              <Text style={styles.itemNote}>Starts again on Monday</Text>
            </View>
            <Button label="Battle" size="sm" onPress={() => challenge(rival.uid, rival.name)} />
          </View>
        ) : null}
        {!picking ? revenges.slice(0, 3).map(([id, item]) => (
          <View key={id} style={[styles.item, styles.rival]}>
            <View style={styles.flex}>
              <Text style={styles.itemTitle}>Take revenge on {handle(id, item.name)}</Text>
              <Text style={styles.itemNote}>{`${Math.max(1, Math.ceil((item.until - serverNow()) / 3_600_000))} h left · win for +${BATTLE_RULES.revenge} XP more`}</Text>
            </View>
            <Button label="Revenge" size="sm" onPress={() => challenge(id, item.name)} />
          </View>
        )) : null}

        {picking ? (
          <View style={styles.picker}>
            <Text style={styles.pickLabel}>Match type</Text>
            <SegmentedControl label="Match type" value={mode} onChange={chooseMode} options={MODE_OPTIONS} />
            <Text style={styles.itemNote}>{MODE_OPTIONS.find((option) => option.value === mode)!.hint}</Text>
            {mode !== 'duel' ? (
              <View style={styles.places}>
                {PLACES[mode].map((label, i) => (
                  <Interactive key={label} onPress={() => { const person = places[i]; if (person) choose(person); }} disabled={!places[i]} dimDisabled={false} accessibilityLabel={places[i] ? `${label}: ${places[i]!.name}. Tap to remove` : `${label}: not chosen yet`} style={[styles.place, places[i] && styles.chipOn]}>
                    <Text style={styles.placeLabel}>{label}</Text>
                    <Text style={places[i] ? styles.chipText : styles.placeEmpty} numberOfLines={1}>{places[i]?.name ?? 'Choose'}</Text>
                  </Interactive>
                ))}
              </View>
            ) : null}
            <View style={styles.sectionHeading}>
              <Text style={styles.pickLabel}>Who?</Text>
              <Button label={friendSearchOpen ? 'Close search' : 'Search friends'} variant="ghost" size="sm" icon={<Icon name="search" size={14} color={colors.textSecondary} />} onPress={() => { setFriendSearchOpen((open) => !open); setFriendSearch(''); }} />
            </View>
            {friendSearchOpen ? (
              <TextInput
                value={friendSearch}
                onChangeText={setFriendSearch}
                placeholder="Search friends or classmates by name or username"
                placeholderTextColor={colors.textTertiary}
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.searchInput}
                accessibilityLabel="Search friends or classmates for a battle"
              />
            ) : null}
            {visiblePeople.length ? (
              <View style={styles.chips}>
                {visiblePeople.map((person) => {
                  const isSelected = places.some((item) => item?.userId === person.userId);
                  const isFriend = person.relationship === 'friends';
                  return (
                    <Interactive
                      key={person.userId}
                      onPress={() => choose({ userId: person.userId, name: personName(person), avatarUrl: person.avatarUrl })}
                      accessibilityRole={mode === 'duel' ? 'radio' : 'checkbox'}
                      accessibilityState={{ checked: isSelected }}
                      accessibilityLabel={`${personName(person)}${person.isOnline ? ', online' : ''}`}
                      style={[styles.chip, isSelected && styles.chipOn]}
                    >
                      <Avatar uri={person.avatarUrl} name={personName(person)} size={22} />
                      <Text style={styles.chipText}>{personName(person)}</Text>
                      {person.isOnline ? <View style={styles.online} /> : null}
                      {isFriend ? (
                        <Text style={styles.chipTag}>Friend</Text>
                      ) : person.username ? (
                        <Text style={styles.chipTag}>@{person.username}</Text>
                      ) : null}
                    </Interactive>
                  );
                })}
              </View>
            ) : searchingRemote ? (
              <Text style={styles.muted}>Searching for “{friendSearch.trim()}”…</Text>
            ) : friendSearch.trim() ? (
              <Text style={styles.muted}>No learners match “{friendSearch.trim()}”.</Text>
            ) : (
              <Text style={styles.muted}>Search a name or username to challenge them.</Text>
            )}
            {/* Someone chosen from a rival or revenge card may not be in the list below. */}
            {mode === 'duel' && places[0] && !visiblePeople.some((person) => person.userId === places[0]!.userId) ? <Text style={styles.muted}>Chosen: {places[0].name}</Text> : null}
            <Text style={styles.pickLabel}>On what?</Text>
            <View style={styles.chips}>
              {courses.map((course) => {
                const key = `${course.kind}:${course.id}`;
                return (
                  <Interactive key={key} onPress={() => { if (key !== courseKey) chooseCourse(key); }} accessibilityRole="radio" accessibilityState={{ checked: courseKey === key }} style={[styles.chip, courseKey === key && styles.chipOn]}>
                    <Text style={styles.chipText}>{course.name}</Text>
                  </Interactive>
                );
              })}
            </View>
            {selectedCourse ? (
              <>
                <View style={styles.sectionHeading}>
                  <Text style={styles.pickLabel}>Topics{topicOptions.length ? ` (${selectedTopicIds.length} of ${topicOptions.length} chosen)` : ''}</Text>
                  {topicOptions.length ? <Button label={allTopics ? 'Clear all' : 'All topics'} size="sm" variant={allTopics ? 'ghost' : 'secondary'} onPress={() => setSelectedTopicIds(allTopics ? [] : topicOptions.map((topic) => topic.id))} /> : null}
                </View>
                {topicsLoading ? <Text style={styles.muted}>Loading topics…</Text> : topicOptions.length ? (
                  <>
                    {topicOptions.length > 8 ? <TextInput value={topicSearch} onChangeText={setTopicSearch} placeholder="Find a topic" placeholderTextColor={colors.textTertiary} style={styles.searchInput} accessibilityLabel="Search battle topics" /> : null}
                    <ScrollView style={styles.topicList} nestedScrollEnabled>
                      <View style={styles.chips}>
                        {topicOptions.filter((topic) => topic.name.toLowerCase().includes(topicSearch.trim().toLowerCase())).map((topic) => {
                          const selected = selectedTopicIds.includes(topic.id);
                          return (
                            <Interactive
                              key={topic.id}
                              onPress={() => setSelectedTopicIds((current) => (current.includes(topic.id) ? current.filter((id) => id !== topic.id) : [...current, topic.id]))}
                              accessibilityRole="checkbox"
                              accessibilityState={{ checked: selected }}
                              style={[styles.chip, selected && styles.chipOn]}
                            >
                              <Text style={styles.chipText}>{topic.name}</Text>
                            </Interactive>
                          );
                        })}
                      </View>
                    </ScrollView>
                    {!selectedTopicIds.length ? <Text style={styles.muted}>Tap the topics you want, or All topics.</Text> : null}
                  </>
                ) : bankIndex ? <Text style={styles.muted}>This course has no battle questions yet.</Text> : null}

                <Text style={styles.pickLabel}>How many questions?</Text>
                <View style={styles.chips}>
                  {BATTLE_RULES.counts.map((option) => {
                    const enough = !supply || supply.total >= option;
                    return (
                      <Interactive key={option} onPress={() => setCount(option)} disabled={!enough} accessibilityRole="radio" accessibilityState={{ checked: count === option, disabled: !enough }} style={[styles.chip, count === option && styles.chipOn]}>
                        <Text style={styles.chipText}>{option}</Text>
                      </Interactive>
                    );
                  })}
                </View>

                <Text style={styles.pickLabel}>Difficulty</Text>
                <View style={styles.chips}>
                  {DIFFICULTY_OPTIONS.map((option) => (
                    <Interactive key={option.value} onPress={() => setDifficulty(option.value)} disabled={!rated && option.value !== 'mixed'} accessibilityRole="radio" accessibilityState={{ checked: difficulty === option.value }} accessibilityHint={option.hint} style={[styles.chip, difficulty === option.value && styles.chipOn]}>
                      <Text style={styles.chipText}>{option.label}</Text>
                      <Text style={styles.chipTag}>{option.hint}</Text>
                    </Interactive>
                  ))}
                </View>
                {supply ? (
                  <Text style={[styles.muted, supply.total < count && styles.warn]}>
                    {supply.total < count
                      ? `These topics have ${supply.total} questions: choose more topics or fewer questions.`
                      : difficulty !== 'mixed' && supply.exact < count
                        ? `${supply.exact} ${difficultyName(difficulty)} questions on these topics; the rest will be the nearest level.`
                        : `${supply.total.toLocaleString()} questions to draw from${difficulty !== 'mixed' ? ` (${supply.exact.toLocaleString()} ${difficultyName(difficulty)})` : ''}. None repeat in a battle.`}
                  </Text>
                ) : null}
                {!rated ? <Text style={styles.muted}>This course's questions have no difficulty set yet, so its battles are Mixed.</Text> : null}
              </>
            ) : null}
            <View style={styles.sectionHeading}>
              <View style={styles.flex}>
                <Text style={styles.pickLabel}>Extra rules (optional)</Text>
                <Text style={styles.itemNote}>{[stake ? `${stake} ${stakeWord(stakeIn)} each` : '', canRaise && raiseOn ? 'raise or fold' : '', allInOn ? 'all in' : ''].filter(Boolean).join(', ') || 'None. A normal battle.'}</Text>
              </View>
              <Button label={extras ? 'Hide' : 'Choose'} size="sm" variant="ghost" onPress={() => setExtras((now) => !now)} />
            </View>
            {extras ? (
              <View style={styles.extras}>
                <Text style={styles.chipText}>Winner takes all</Text>
                <Text style={styles.itemNote}>Everyone puts in the same amount and the winner gets it all. {have === null ? '' : `You have ${have.toLocaleString()} ${stakeWord(stakeIn)}.`}</Text>
                {stats?.noStakes ? <Text style={styles.muted}>You turned off staked battles. Turn them on under Stakes and bounties, at the bottom of Battles.</Text> : (
                  <>
                  <SegmentedControl label="Stake" value={stakeIn} onChange={setStakeIn} options={[{ value: 'coins', label: 'Apex Coins' }, { value: 'xp', label: 'XP' }]} />
                  <View style={styles.chips}>
                    {[0, ...BATTLE_RULES.stakes].map((amount) => (
                      <Interactive key={amount} onPress={() => setStake(amount)} accessibilityRole="radio" accessibilityState={{ checked: stake === amount }} style={[styles.chip, stake === amount && styles.chipOn]}>
                        <Text style={styles.chipText}>{amount ? `${amount} ${stakeWord(stakeIn)}` : 'No stake'}</Text>
                      </Interactive>
                    ))}
                  </View>
                  </>
                )}
                <Interactive onPress={() => setRaiseOn((now) => !now)} disabled={!canRaise} accessibilityRole="checkbox" accessibilityState={{ checked: canRaise && raiseOn, disabled: !canRaise }} style={[styles.extra, canRaise && raiseOn && styles.chipOn]}>
                  <Text style={styles.chipText}>Raise or fold</Text>
                  <Text style={styles.itemNote}>{canRaise ? `From halfway either of you can double the stake. ${stake * 2} ${stakeWord(stakeIn)} are set aside at the start and what is not used comes back.` : 'For one on one with a stake of 10 or 25.'}</Text>
                </Interactive>
                <Interactive onPress={() => setAllInOn((now) => !now)} accessibilityRole="checkbox" accessibilityState={{ checked: allInOn }} style={[styles.extra, allInOn && styles.chipOn]}>
                  <Text style={styles.chipText}>All in</Text>
                  <Text style={styles.itemNote}>Once each, before you see the next question: right +{BATTLE_RULES.allInRight} XP, wrong −{-BATTLE_RULES.allInWrong}. No stake needed.</Text>
                </Interactive>
                {short ? <Text style={[styles.muted, styles.warn]}>You need {hold} {stakeWord(stakeIn)} for this.</Text> : null}
              </View>
            ) : null}
            <Text style={styles.muted}>{mode === 'duel' ? `They have ${BATTLE_RULES.inviteMinutes} minutes to accept. Then you both press Ready and start together.` : `Everyone has ${BATTLE_RULES.inviteMinutes} minutes to accept. Then you all press Ready and start together.`}</Text>
            <View style={styles.row}>
              <Button label="Cancel" variant="ghost" onPress={() => setPicking(false)} />
              <Button label="Send challenge" onPress={() => void send()} loading={busy} disabled={!everyone || !selectedCourse || !selectedTopicIds.length || topicsLoading || short || Boolean(supply && supply.total < count)} />
            </View>
          </View>
        ) : (
          <Button label="+ Challenge someone" size="lg" fullWidth onPress={() => setPicking(true)} />
        )}

        {!picking && bountyOpen ? (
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
        {!picking ? <Button label={bountyOpen ? 'Hide stakes and bounties' : 'Stakes and bounties'} variant="ghost" size="sm" onPress={() => { setBountyOpen((now) => !now); setBountyNote(null); setFriendSearch(''); }} /> : null}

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
            {openRooms.length === 0 ? <Text style={styles.muted}>{picking ? 'No open battles.' : 'No open battles. Challenge a friend to get started.'}</Text> : null}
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

type Chosen = { userId: string; name: string; avatarUrl: string | null };
const PLACES: Record<BattleMode, string[]> = { duel: ['Opponent'], triple: ['Opponent 1', 'Opponent 2'], tag: ['Your teammate', 'Opponent 1', 'Opponent 2'] };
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
    stats: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted, marginBottom: 14 },
    statRight: { alignItems: 'flex-end' },
    statLabel: { ...Type.overline, color: colors.textTertiary },
    statValue: { ...Type.title1, color: colors.text },
    statRecord: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 4 },
    tierNext: { fontSize: 12, color: colors.textTertiary, marginTop: 2 },
    formRow: { marginTop: 8 },
    onFire: { fontSize: 13.5, fontWeight: '800', color: colors.text, marginBottom: 10 },
    rival: { marginBottom: 10 },
    itemNote: { fontSize: 12.5, color: colors.textTertiary },
    places: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    place: { flexGrow: 1, flexBasis: 100, gap: 2, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    extras: { gap: 8, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted, marginTop: 8 },
    extra: { gap: 2, padding: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    placeLabel: { fontSize: 11.5, fontWeight: '700', color: colors.textTertiary },
    placeEmpty: { fontSize: 13, color: colors.textTertiary },
    online: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#22C55E' },
    warn: { color: colors.error },
    picker: { gap: 8 },
    sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    searchInput: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surface, color: colors.text, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
    topicList: { maxHeight: 180 },
    pickLabel: { fontSize: 13, fontWeight: '800', color: colors.text, marginTop: 6 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 13, fontWeight: '700', color: colors.text },
    chipTag: { fontSize: 11, color: colors.textTertiary, fontWeight: '500' },
    row: { flexDirection: 'row', gap: 8, justifyContent: 'flex-end' },
    error: { fontSize: 13, color: colors.error, marginTop: 8 },
    muted: { fontSize: 12.5, color: colors.textTertiary, marginTop: 8 },
    list: { gap: 8, marginTop: 12 },
    viewSwitch: { marginTop: 14 },
    item: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    itemTitle: { fontSize: 14, fontWeight: '800', color: colors.text },
  });
}
