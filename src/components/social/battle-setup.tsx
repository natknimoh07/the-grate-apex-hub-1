import { router, useFocusEffect, useIsFocused } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { CourseCoverImage } from '@/components/learning/course-cover';
import { CORNERS, EmptyCorner, Fighter, panel, Portrait } from '@/components/social/battle-arena-parts';
import { arena, ArenaText, BattlePicture, BattleStage } from '@/components/social/battle-stage';
import { useUsernames } from '@/components/social/profile-card';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Disclosure } from '@/components/ui/disclosure';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text, TextInput } from '@/components/ui/text';
import { readApexCoinBalance } from '@/data/apex-coins';
import { ARENA_COLORS, GOLD } from '@/data/battle-arena-colors';
import { available, BATTLE_RULES, type BankCourse, type BattleCount, type BattleDifficulty, type BattleMode, DIFFICULTY_OPTIONS, difficultyName, MODE_OPTIONS, rivalOfWeek, type StakeKind, stakeWord, tierFor } from '@/data/battle-race-rules';
import { createRace, loadBattleIndex, serverNow } from '@/data/battle-rooms';
import { saveLastSetup, useKeptBattleStats, useSavedSetup } from '@/data/battle-setup';
import { battleAgain, type Chosen, nextStep, parseLastSetup, placePerson, placesFor, PLACES, type SetupStep, toggleTopic } from '@/data/battle-setup-rules';
import { battlePlanFor } from '@/data/battle-start';
import { readClassSelection } from '@/data/class-curriculum';
import { courseCover, type CourseCover } from '@/data/course-covers';
import { getStudyGame } from '@/data/games';
import { HB2_COURSES } from '@/data/hb2-study';
import { legacyCoursesForClass } from '@/data/legacy-study';
import { useProgress } from '@/data/progress';
import { personName, predictLearners, refreshFriendPresence, searchLearners, type SocialPerson, useSocial } from '@/data/social';
import { rankAndFilterCandidates } from '@/data/social-search';
import { useAuth } from '@/hooks/use-auth';
import { useBattleMusic } from '@/lib/battle-sound';
import { useCloseOnBack } from '@/lib/close-on-back';
import { friendlyError } from '@/lib/errors';
import { announceRace } from '@/lib/web-push';

// Set up an XP battle (owner, 2026-12-30: the old picker, everything in one long sheet of pills, was "too ugly
// and inefficient"). One question a page, the fight card at the top filling up as you choose: who, what,
// rules. In a one on one a tap on a friend moves on by itself, and "Same as last time" skips to the end, so a
// battle is three taps. The choices are the same as before; the server still decides everything.

/** Every class can race on medical terms (questions from Med Term Scramble). */
const MEDICAL_TERMS = { id: 'med-terms', name: 'Medical terms' };
const TITLES: Record<SetupStep, string> = { 1: 'Who are you battling?', 2: 'On what?', 3: 'Set the rules' };

export function BattleSetup({ course: wantedCourse, planKey }: { course?: string; planKey?: string }) {
  const { user } = useAuth();
  const uid = user?.uid ?? '';
  const progress = useProgress();
  const social = useSocial();
  const stats = useKeptBattleStats(uid);
  const saved = useSavedSetup();
  // Someone, or a topic, chosen on another page (data/battle-start.ts).
  const [plan] = useState(() => battlePlanFor(planKey));

  const [mode, setMode] = useState<BattleMode>('duel');
  const [places, setPlaces] = useState<(Chosen | null)[]>([plan?.person ? { userId: plan.person.userId, name: plan.person.name, avatarUrl: plan.person.avatarUrl ?? null } : null]);
  const [courseId, setCourseId] = useState<string | null>(plan?.on?.courseId ?? wantedCourse ?? null);
  /** null: every topic. */
  const [topics, setTopics] = useState<string[] | null>(plan?.on?.topicIds ?? null);
  const [count, setCount] = useState<BattleCount>(10);
  const [difficulty, setDifficulty] = useState<BattleDifficulty>('mixed');
  const [step, setStep] = useState<SetupStep>(plan?.person ? (plan.on || wantedCourse ? 3 : 2) : 1);
  const [stake, setStake] = useState(0);
  const [stakeIn, setStakeIn] = useState<StakeKind>('coins');
  const [raiseOn, setRaiseOn] = useState(false);
  const [allInOn, setAllInOn] = useState(false);
  const [coins, setCoins] = useState<number | null>(null);
  const [bank, setBank] = useState<BankCourse[] | null>(null);
  useBattleMusic('lobby');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { void refreshFriendPresence(); }, []); // online dots (read at most every 10 minutes)
  useEffect(() => {
    let live = true;
    loadBattleIndex()
      .then((index) => { if (live) setBank(index); })
      .catch((problem) => { if (live) setError(friendlyError(problem, 'Topics could not be loaded.')); });
    return () => { live = false; };
  }, []);
  // The balance is read once, when the rules are shown.
  useEffect(() => { if (step === 3) void readApexCoinBalance().then(setCoins); }, [step]);

  // Coming back here from the battle that was sent: ready for another one.
  const sent = useRef(false);
  useFocusEffect(useCallback(() => {
    if (!sent.current) return;
    sent.current = false;
    setPlaces((current) => current.map(() => null));
    setStep(1);
  }, []));

  // The phone's Back goes one step back, like the arrow.
  const goBack = () => (step > 1 ? setStep((step - 1) as SetupStep) : router.canGoBack() ? router.back() : router.replace('/social'));
  // Only while on screen: the page stays loaded behind the battle it opened.
  useCloseOnBack(useIsFocused() && step > 1, () => setStep((now) => Math.max(1, now - 1) as SetupStep));

  // The learner's class courses, else HB2's three (this app's own topics).
  const courses = useMemo(() => {
    const mine = legacyCoursesForClass(readClassSelection(user?.user_metadata));
    const list = [...(mine.length ? mine : HB2_COURSES), MEDICAL_TERMS].map((item) => ({ id: item.id, name: item.name }));
    // A course outside my class's list, when the battle was started from one of its lessons.
    return plan?.on && !list.some((item) => item.id === plan.on!.courseId) ? [{ id: plan.on.courseId, name: plan.on.courseName }, ...list] : list;
  }, [user?.user_metadata, plan]);
  const course = courses.find((item) => item.id === courseId) ?? null;
  const bankCourse = bank?.find((item) => item.id === course?.id) ?? null;
  const bankTopics = bankCourse?.topics ?? [];
  const supply = bankCourse ? available(bankCourse.topics, topics ?? [], difficulty) : null;
  const rated = bankCourse ? bankCourse.topics.some((topic) => topic.easy + topic.medium + topic.hard > 0) : true;
  const last = parseLastSetup(saved, courses.map((item) => item.id));
  const everyone = places.every(Boolean);
  const enough = !supply || supply.total >= BATTLE_RULES.counts[0];

  const canRaise = mode === 'duel' && stake > 0 && stake * 2 <= BATTLE_RULES.mostStake;
  /** What must be there at the start: the stake, and room for one raise. */
  const hold = stake * (canRaise && raiseOn ? 2 : 1);
  const have = stakeIn === 'xp' ? progress.xp : coins;
  const short = have !== null && hold > have;

  const choose = (person: Chosen) => {
    // One on one: a tap chooses and moves on, also on the person already chosen.
    if (mode === 'duel') {
      setPlaces([person]);
      setStep(nextStep(true, Boolean(course)));
    } else setPlaces(placePerson(places, person));
  };
  const chooseMode = (next: BattleMode) => {
    setMode(next);
    setPlaces(placesFor(next, places));
  };
  const chooseCourse = (id: string | null) => {
    setCourseId(id);
    setTopics(null);
  };
  const sameAgain = () => {
    if (!last) return;
    setCourseId(last.courseId);
    setTopics(last.topics);
    setCount(last.count);
    setDifficulty(last.difficulty);
    setStep(3);
  };

  async function send() {
    if (!everyone || !course || !bankCourse || busy) return;
    setBusy(true);
    setError(null);
    try {
      const chosen = topics ? bankCourse.topics.filter((topic) => topics.includes(topic.id)) : [];
      const invite = places.map((person) => ({ uid: person!.userId }));
      const room = await createRace({
        mode,
        ...(mode === 'duel' ? { opponent: invite[0] } : mode === 'triple' ? { opponents: invite } : { partner: invite[0], opponents: invite.slice(1) }),
        // Every topic is sent as an empty list, so the room just names the course.
        course: { kind: 'hb', id: course.id, name: course.name, topicIds: chosen.map((topic) => topic.id), topicNames: chosen.map((topic) => topic.title) },
        count,
        difficulty: rated ? difficulty : 'mixed',
        stake,
        stakeIn,
        canRaise: canRaise && raiseOn,
        allIn: allInOn,
      });
      for (const person of invite) void announceRace('race', room.id, person.uid); // their phones are alerted (best effort)
      saveLastSetup({ courseId: course.id, courseName: course.name, topics: topics && chosen.length ? chosen.map((topic) => topic.id) : null, count, difficulty });
      sent.current = true;
      router.replace({ pathname: '/social/battle', params: { room: room.id } } as never);
    } catch (problem) {
      setError(friendlyError(problem, 'The challenge could not be sent.'));
    } finally {
      setBusy(false);
    }
  }

  const topicWords = !topics ? 'All topics' : topics.length === 1 ? (bankTopics.find((topic) => topic.id === topics[0])?.title ?? '1 topic') : `${topics.length} topics`;
  const footer = step === 1 ? (
    mode === 'duel' && !everyone ? null : <Button label={everyone ? 'Next' : `Choose ${places.filter((person) => !person).length} more`} variant="apex" size="lg" fullWidth trailing={everyone ? '→' : undefined} disabled={!everyone} onPress={() => setStep(nextStep(true, Boolean(course)))} />
  ) : step === 2 ? (
    course ? <Button label={supply ? `Next · ${supply.total.toLocaleString()} questions to draw from` : 'Next'} variant="apex" size="lg" fullWidth disabled={!bankCourse || !enough} onPress={() => setStep(3)} /> : null
  ) : (
    <>
      <Button label={stake ? `Send challenge for ${stake} ${stakeWord(stakeIn)}` : 'Send challenge'} variant="apex" size="lg" fullWidth trailing="⚔" loading={busy} disabled={!everyone || !bankCourse || short || Boolean(supply && supply.total < count)} onPress={() => void send()} />
      <Text style={styles.note}>{mode === 'duel' ? `They have ${BATTLE_RULES.inviteMinutes} minutes to accept.` : `Everyone has ${BATTLE_RULES.inviteMinutes} minutes to accept.`}</Text>
    </>
  );

  return (
    <BattleStage mood={step === 1 ? 'calm' : 'focus'} center={false} onBack={goBack} top={<Steps step={step} reach={nextStep(everyone, Boolean(course))} onGo={setStep} />} footer={footer}>
      <FightCard uid={uid} myName={user?.displayName ?? 'You'} mode={mode} places={places} tier={stats ? tierFor(stats.points).id : null} compact={step > 1} onRemove={(person) => { setPlaces(placePerson(places, person)); setStep(1); }} />
      <View key={step} {...arena('up')}>
        <View style={styles.step}>
          <ArenaText size={26} style={styles.title}>{TITLES[step]}</ArenaText>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {step === 1 ? (
            <WhoStep mode={mode} onMode={chooseMode} places={places} onChoose={choose} people={social.people} again={battleAgain(stats, rivalOfWeek(stats?.week, serverNow()), serverNow())} />
          ) : step === 2 ? (
            <>
              {last && !course ? (
                <Interactive onPress={sameAgain} accessibilityLabel={`Same as last time: ${last.courseName}`} style={({ hovered }) => [styles.same, hovered && styles.hover]}>
                  <Icon name="timer" size={22} color={GOLD} />
                  <View style={styles.flex}>
                    <Text style={styles.rowTitle}>Same as last time</Text>
                    <Text style={styles.rowNote} numberOfLines={1}>{last.courseName} · {last.topics ? `${last.topics.length} topic${last.topics.length === 1 ? '' : 's'}` : 'all topics'} · {last.count} questions</Text>
                  </View>
                  <Icon name="chevronRight" size={20} color={GOLD} />
                </Interactive>
              ) : null}
              {course ? (
                <>
                  <CourseTile course={course} total={bankCourse?.total ?? null} chosen onPress={() => chooseCourse(null)} />
                  <TopicList key={course.id} topics={bankTopics} loading={!bank} chosen={topics} onChange={setTopics} />
                </>
              ) : (
                <View style={styles.grid}>
                  {courses.map((item) => <CourseTile key={item.id} course={item} total={bank?.find((entry) => entry.id === item.id)?.total ?? null} onPress={() => chooseCourse(item.id)} />)}
                </View>
              )}
            </>
          ) : (
            <>
              <Interactive onPress={() => setStep(2)} accessibilityLabel={`Playing on ${course?.name}, ${topicWords}. Change`} style={({ hovered }) => [styles.same, hovered && styles.hover]}>
                <View style={styles.flex}>
                  <Text style={styles.rowTitle}>{course?.name}</Text>
                  <Text style={styles.rowNote} numberOfLines={2}>{topicWords}</Text>
                </View>
                <Text style={styles.change}>Change</Text>
              </Interactive>
              <Label>How many questions?</Label>
              <View style={styles.tiles}>
                {BATTLE_RULES.counts.map((option) => {
                  const off = Boolean(supply && supply.total < option);
                  return (
                    <Tile key={option} on={count === option} disabled={off} label={`${option} questions`} onPress={() => setCount(option)}>
                      <ArenaText size={34} color={count === option ? GOLD : '#FFFFFF'}>{option}</ArenaText>
                    </Tile>
                  );
                })}
              </View>
              <Label>How hard?</Label>
              <View style={styles.tiles}>
                {DIFFICULTY_OPTIONS.map((option) => (
                  <Tile key={option.value} wide on={(rated ? difficulty : 'mixed') === option.value} disabled={!rated && option.value !== 'mixed'} label={`${option.label}: ${option.hint}`} onPress={() => setDifficulty(option.value)}>
                    <Text style={styles.tileTitle}>{option.label}</Text>
                    <Text style={styles.tileNote}>{option.hint}</Text>
                  </Tile>
                ))}
              </View>
              {supply ? (
                <Text style={[styles.note, supply.total < count && styles.warn]}>
                  {supply.total < count
                    ? `These topics have ${supply.total} questions: choose more topics or fewer questions.`
                    : !rated
                      ? 'This course’s questions have no difficulty set yet, so its battles are Mixed.'
                      : difficulty !== 'mixed' && supply.exact < count
                        ? `${supply.exact} ${difficultyName(difficulty)} questions on these topics; the rest will be the nearest level.`
                        : `${(difficulty === 'mixed' ? supply.total : supply.exact).toLocaleString()} questions to draw from. None repeat in a battle.`}
                </Text>
              ) : null}
              <Disclosure title={`Extra rules: ${[stake ? `${stake} ${stakeWord(stakeIn)} each` : '', canRaise && raiseOn ? 'raise or fold' : '', allInOn ? 'all in' : ''].filter(Boolean).join(', ') || 'none'}`} style={styles.extras}>
                <View style={styles.step}>
                  <Label>Winner takes all</Label>
                  <Text style={styles.rowNote}>Everyone puts in the same and the winner gets it all.{have === null ? '' : ` You have ${have.toLocaleString()} ${stakeWord(stakeIn)}.`}</Text>
                  {stats?.noStakes ? <Text style={styles.rowNote}>You turned off staked battles. Turn them on under Stakes and bounties in Battles.</Text> : (
                    <>
                      <View style={styles.tiles}>
                        {(['coins', 'xp'] as const).map((kind) => <Tile key={kind} on={stakeIn === kind} label={kind === 'xp' ? 'Stake XP' : 'Stake Apex Coins'} onPress={() => setStakeIn(kind)}><Text style={styles.tileTitle}>{kind === 'xp' ? 'XP' : 'Apex Coins'}</Text></Tile>)}
                      </View>
                      <View style={styles.tiles}>
                        {[0, ...BATTLE_RULES.stakes].map((amount) => <Tile key={amount} on={stake === amount} label={amount ? `${amount} ${stakeWord(stakeIn)}` : 'No stake'} onPress={() => setStake(amount)}><Text style={styles.tileTitle}>{amount || 'None'}</Text></Tile>)}
                      </View>
                    </>
                  )}
                  <Switch on={canRaise && raiseOn} disabled={!canRaise} title="Raise or fold" note={canRaise ? `From halfway either of you can double the stake. ${stake * 2} ${stakeWord(stakeIn)} are set aside at the start and what is not used comes back.` : 'For one on one with a stake of 10 or 25.'} onPress={() => setRaiseOn((now) => !now)} />
                  <Switch on={allInOn} title="All in" note={`Once each, before you see the next question: right +${BATTLE_RULES.allInRight} XP, wrong −${-BATTLE_RULES.allInWrong}. No stake needed.`} onPress={() => setAllInOn((now) => !now)} />
                </View>
              </Disclosure>
              {short ? <Text style={[styles.note, styles.warn]}>You need {hold} {stakeWord(stakeIn)} for this.</Text> : null}
            </>
          )}
        </View>
      </View>
    </BattleStage>
  );
}

const STEP_NAMES: Record<SetupStep, string> = { 1: 'Who', 2: 'What', 3: 'Rules' };
function Steps({ step, reach, onGo }: { step: SetupStep; reach: SetupStep; onGo: (step: SetupStep) => void }) {
  return (
    <View style={styles.steps}>
      {([1, 2, 3] as const).map((item) => (
        <Interactive key={item} onPress={() => onGo(item)} disabled={item > reach || item === step} dimDisabled={false} accessibilityLabel={`Step ${item} of 3: ${STEP_NAMES[item]}`} accessibilityState={{ selected: item === step }} style={styles.stepItem}>
          <View style={[styles.stepLine, item <= step && styles.stepLineOn]} />
          <Text style={[styles.stepName, item === step && styles.stepNameOn]}>{STEP_NAMES[item]}</Text>
        </Interactive>
      ))}
    </View>
  );
}

/** You in your corner, and whoever you have chosen in theirs. */
function FightCard({ uid, myName, mode, places, tier, compact, onRemove }: { uid: string; myName: string; mode: BattleMode; places: readonly (Chosen | null)[]; tier: string | null; compact: boolean; onRemove: (person: Chosen) => void }) {
  if (compact) {
    return (
      <View style={styles.cardSmall}>
        <Portrait uid={uid} name={myName} corner={CORNERS[0]} size={44} />
        <Text style={styles.cardName}>You{mode === 'tag' && places[0] ? ` and ${places[0].name}` : ''}</Text>
        <BattlePicture name="vs" width={40} height={45} />
        <Text style={[styles.cardName, styles.right]} numberOfLines={2}>{places.slice(mode === 'tag' ? 1 : 0).map((person) => person?.name ?? '?').join(' and ')}</Text>
        {places.slice(mode === 'tag' ? 1 : 0).map((person, i) => (person ? <Portrait key={person.userId} name={person.name} uri={person.avatarUrl} corner={CORNERS[mode === 'triple' ? i + 1 : 1]} size={44} /> : null))}
      </View>
    );
  }
  const size = mode === 'duel' ? 88 : 62;
  const seat = (i: number, corner: string) => {
    const person = places[i];
    return person ? (
      <Interactive key={person.userId} onPress={() => onRemove(person)} accessibilityLabel={`${PLACES[mode][i]}: ${person.name}. Tap to remove`}>
        <Fighter name={person.name} label={person.name} uri={person.avatarUrl} corner={corner} size={size} enter="from-right" />
      </Interactive>
    ) : <EmptyCorner key={i} label={PLACES[mode][i]} corner={corner} size={size} />;
  };
  const vs = <BattlePicture name="vs" width={mode === 'duel' ? 98 : 40} height={mode === 'duel' ? 110 : 45} style={mode === 'duel' ? styles.vs : styles.vsSmall} />;
  return (
    <View style={styles.card}>
      <Fighter uid={uid} name={myName} label="You" corner={CORNERS[0]} size={size} tier={mode === 'duel' ? tier : null} />
      {mode === 'tag' ? seat(0, CORNERS[0]) : null}
      {vs}
      {mode === 'tag' ? <>{seat(1, CORNERS[1])}{seat(2, CORNERS[1])}</> : mode === 'triple' ? <>{seat(0, CORNERS[1])}{vs}{seat(1, CORNERS[2])}</> : seat(0, CORNERS[1])}
    </View>
  );
}

function WhoStep({ mode, onMode, places, onChoose, people, again }: { mode: BattleMode; onMode: (mode: BattleMode) => void; places: readonly (Chosen | null)[]; onChoose: (person: Chosen) => void; people: SocialPerson[]; again: ReturnType<typeof battleAgain> }) {
  const [search, setSearch] = useState('');
  const [found, setFound] = useState<SocialPerson[]>([]);
  const [searching, setSearching] = useState(false);
  const words = search.trim().replace(/^@+/, '');
  // Learners across the app, once the typing pauses.
  useEffect(() => {
    if (!words) {
      setFound([]);
      setSearching(false);
      return;
    }
    let live = true;
    setSearching(true);
    const timer = setTimeout(() => {
      searchLearners(words)
        .then((next) => { if (live) setFound(next); })
        .catch(() => undefined)
        .finally(() => { if (live) setSearching(false); });
    }, 250);
    return () => { live = false; clearTimeout(timer); };
  }, [words]);

  const friends = people.filter((person) => person.relationship === 'friends');
  const base = friends.length ? friends : people;
  const results = useMemo(() => (words ? rankAndFilterCandidates([...predictLearners(words, people), ...found], words, 20) : []), [words, people, found]);
  const nameOf = useUsernames(again.map(({ uid, name }) => ({ uid, name })));
  const isChosen = (id: string) => places.some((place) => place?.userId === id);
  const row = (person: SocialPerson) => (
    <PersonRow key={person.userId} person={person} single={mode === 'duel'} chosen={isChosen(person.userId)} onPress={() => onChoose({ userId: person.userId, name: personName(person), avatarUrl: person.avatarUrl })} />
  );
  // Online friends can accept within the 5 minutes, so they come first.
  const online = base.filter((person) => person.isOnline);
  const rest = base.filter((person) => !person.isOnline);

  return (
    <>
      <View style={styles.tiles} accessibilityRole="radiogroup" accessibilityLabel="Match type">
        {MODE_OPTIONS.map((option) => (
          <Tile key={option.value} on={mode === option.value} label={`${option.label}: ${option.hint}`} onPress={() => onMode(option.value)}>
            <Text style={styles.tileTitle}>{option.label}</Text>
          </Tile>
        ))}
      </View>
      {mode !== 'duel' ? <Text style={styles.note}>{MODE_OPTIONS.find((option) => option.value === mode)!.hint}</Text> : null}
      <View style={styles.search}>
        <Icon name="search" size={18} color={ARENA_COLORS.textTertiary} />
        <TextInput value={search} onChangeText={setSearch} placeholder="Search by name or username" placeholderTextColor={ARENA_COLORS.textTertiary} autoCapitalize="none" autoCorrect={false} style={styles.input} accessibilityLabel="Search for someone to battle" />
        {search ? <Interactive onPress={() => setSearch('')} accessibilityLabel="Clear the search" style={styles.clear}><Icon name="close" size={16} color="#FFFFFF" /></Interactive> : null}
      </View>
      {words ? (
        results.length ? <View style={styles.list}>{results.map(row)}</View> : <Text style={styles.note}>{searching ? `Searching for “${words}”…` : `No learners match “${words}”.`}</Text>
      ) : (
        <>
          {again.length ? (
            <>
              <Label>Battle again</Label>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.againRow} contentContainerStyle={styles.again}>
                {again.map((item) => {
                  const known = people.find((person) => person.userId === item.uid);
                  const name = known ? personName(known) : `@${nameOf(item.uid, item.name) ?? '…'}`;
                  return (
                    <Interactive key={item.uid} onPress={() => onChoose({ userId: item.uid, name, avatarUrl: known?.avatarUrl ?? null })} accessibilityState={{ selected: isChosen(item.uid) }} accessibilityLabel={`${name}${item.why === 'revenge' ? ', take revenge' : item.why === 'rival' ? ', rival of the week' : ''}`} style={styles.againItem}>
                      <Avatar uri={known?.avatarUrl} name={name} size={58} ring={item.why === 'again' ? 'subtle' : 'gold'} />
                      <Text style={styles.againName} numberOfLines={1}>{name}</Text>
                      {item.why !== 'again' ? <Text style={styles.againWhy}>{item.why === 'revenge' ? `Revenge +${BATTLE_RULES.revenge}` : 'Rival'}</Text> : null}
                    </Interactive>
                  );
                })}
              </ScrollView>
            </>
          ) : null}
          {online.length ? <><Label>Online now</Label><View style={styles.list}>{online.map(row)}</View></> : null}
          {rest.length ? <><Label>{friends.length ? (online.length ? 'Other friends' : 'Friends') : 'Learners'}</Label><View style={styles.list}>{rest.map(row)}</View></> : null}
          {!base.length ? <Text style={styles.note}>Search a name or username to challenge them.</Text> : null}
        </>
      )}
    </>
  );
}

function PersonRow({ person, chosen, single, onPress }: { person: SocialPerson; chosen: boolean; single: boolean; onPress: () => void }) {
  const name = personName(person);
  return (
    <Interactive onPress={onPress} accessibilityRole={single ? 'button' : 'checkbox'} accessibilityState={single ? { selected: chosen } : { checked: chosen }} accessibilityLabel={`${name}${person.isOnline ? ', online' : ''}`} style={({ hovered }) => [styles.person, hovered && styles.hover, chosen && styles.personOn]}>
      <View>
        <Avatar uri={person.avatarUrl} name={name} size={46} />
        {person.isOnline ? <View style={styles.dot} /> : null}
      </View>
      <View style={styles.flex}>
        <Text style={styles.rowTitle} numberOfLines={1}>{name}</Text>
        <Text style={styles.rowNote} numberOfLines={1}>{[person.username ? `@${person.username}` : null, person.isOnline ? 'online' : null].filter(Boolean).join(' · ')}</Text>
      </View>
      {single ? <Text style={styles.change}>Battle</Text> : <Check on={chosen} />}
    </Interactive>
  );
}

const coverOf = (id: string): CourseCover | null => courseCover(id) ?? (id === MEDICAL_TERMS.id ? getStudyGame('med-term-scramble')?.cover ?? null : null);
function CourseTile({ course, total, chosen = false, onPress }: { course: { id: string; name: string }; total: number | null; chosen?: boolean; onPress: () => void }) {
  const cover = coverOf(course.id);
  return (
    <Interactive onPress={onPress} accessibilityLabel={chosen ? `${course.name}. Change course` : course.name} style={({ hovered }) => [styles.course, chosen && styles.courseOn, hovered && !chosen && styles.courseHover]}>
      {cover ? <CourseCoverImage cover={cover} style={StyleSheet.absoluteFill} /> : null}
      <View style={styles.courseShade} />
      <View style={styles.courseWords}>
        <View style={styles.flex}>
          <Text style={styles.courseName}>{course.name}</Text>
          {total ? <Text style={styles.courseTotal}>{total.toLocaleString()} questions</Text> : null}
        </View>
        {chosen ? <Text style={styles.change}>Change</Text> : null}
      </View>
    </Interactive>
  );
}

function TopicList({ topics, loading, chosen, onChange }: { topics: BankCourse['topics']; loading: boolean; chosen: string[] | null; onChange: (next: string[] | null) => void }) {
  const [search, setSearch] = useState('');
  if (!topics.length) return <Text style={styles.note}>{loading ? 'Loading topics…' : 'This course has no battle questions yet.'}</Text>;
  const words = search.trim().toLowerCase();
  const shown = words ? topics.filter((topic) => topic.title.toLowerCase().includes(words)) : topics;
  const size = (topic: BankCourse['topics'][number]) => topic.easy + topic.medium + topic.hard + topic.unrated;
  return (
    <>
      {topics.length > 8 ? (
        <View style={styles.search}>
          <Icon name="search" size={18} color={ARENA_COLORS.textTertiary} />
          <TextInput value={search} onChangeText={setSearch} placeholder="Find a topic" placeholderTextColor={ARENA_COLORS.textTertiary} style={styles.input} accessibilityLabel="Find a topic" />
        </View>
      ) : null}
      <View style={styles.list}>
        {!words ? <TopicRow title="All topics" note={`${topics.reduce((sum, topic) => sum + size(topic), 0).toLocaleString()}`} on={chosen === null} onPress={() => onChange(null)} /> : null}
        {shown.map((topic) => <TopicRow key={topic.id} title={topic.title} note={size(topic).toLocaleString()} on={chosen !== null && chosen.includes(topic.id)} onPress={() => onChange(toggleTopic(chosen, topic.id, topics.length))} />)}
      </View>
      {words && !shown.length ? <Text style={styles.note}>No topic matches “{search.trim()}”.</Text> : null}
    </>
  );
}

function TopicRow({ title, note, on, onPress }: { title: string; note: string; on: boolean; onPress: () => void }) {
  return (
    <Interactive onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={`${title}, ${note} questions`} style={({ hovered }) => [styles.topic, hovered && styles.hover, on && styles.personOn]}>
      <Check on={on} />
      <Text style={[styles.rowTitle, styles.flex]}>{title}</Text>
      <Text style={styles.rowNote}>{note}</Text>
    </Interactive>
  );
}

const Label = ({ children }: { children: ReactNode }) => <Text style={styles.label} accessibilityRole="header">{children}</Text>;
const Check = ({ on }: { on: boolean }) => <View style={[styles.check, on && styles.checkOn]}>{on ? <Icon name="check" size={15} color="#06102B" /> : null}</View>;

function Tile({ on, disabled = false, wide = false, label, onPress, children }: { on: boolean; disabled?: boolean; wide?: boolean; label: string; onPress: () => void; children: ReactNode }) {
  return (
    <Interactive onPress={onPress} disabled={disabled} accessibilityRole="radio" accessibilityState={{ checked: on, disabled }} accessibilityLabel={label} style={({ hovered }) => [styles.tile, wide && styles.tileWide, hovered && !on && styles.hover, on && styles.tileOn]}>
      {children}
    </Interactive>
  );
}

function Switch({ on, disabled = false, title, note, onPress }: { on: boolean; disabled?: boolean; title: string; note: string; onPress: () => void }) {
  return (
    <Interactive onPress={onPress} disabled={disabled} accessibilityRole="checkbox" accessibilityState={{ checked: on, disabled }} style={[styles.topic, styles.boxed, on && styles.personOn]}>
      <Check on={on} />
      <View style={styles.flex}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowNote}>{note}</Text>
      </View>
    </Interactive>
  );
}

const colors = ARENA_COLORS;
const styles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  right: { textAlign: 'right' },
  step: { gap: 12 },
  title: { textAlign: 'left' },
  label: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 4 },
  note: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary, textAlign: 'center' },
  warn: { color: colors.error },
  error: { fontSize: 14, fontWeight: '700', color: colors.error },
  hover: { borderColor: GOLD },
  steps: { flexDirection: 'row', gap: 8, maxWidth: 320, width: '100%', alignSelf: 'center' },
  stepItem: { flex: 1, minHeight: 44, justifyContent: 'center', gap: 5 },
  stepLine: { height: 5, borderRadius: 5, backgroundColor: 'rgba(148,176,255,0.28)' },
  stepLineOn: { backgroundColor: GOLD },
  stepName: { fontSize: 12.5, fontWeight: '600', color: colors.textSecondary, textAlign: 'center' },
  stepNameOn: { color: '#FFFFFF' },
  card: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', paddingVertical: 4 },
  vs: { marginHorizontal: -8, marginTop: -8 },
  vsSmall: { marginHorizontal: -14, marginTop: 14, zIndex: 2 },
  cardSmall: { ...panel, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardName: { flex: 1, minWidth: 0, fontSize: 14, fontWeight: '700', color: colors.text },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { flexGrow: 1, flexBasis: 70, minHeight: 50, paddingVertical: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: 14, borderWidth: 1.5, borderColor: panel.borderColor, backgroundColor: panel.backgroundColor },
  tileWide: { flexBasis: 140 },
  tileOn: { borderColor: GOLD, backgroundColor: 'rgba(66,48,8,0.92)' },
  tileTitle: { fontSize: 14.5, fontWeight: '700', color: colors.text, textAlign: 'center' },
  tileNote: { fontSize: 12.5, color: colors.textSecondary, textAlign: 'center' },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 50, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: panel.borderColor, backgroundColor: panel.backgroundColor },
  input: { flex: 1, minWidth: 0, fontSize: 16, paddingVertical: 12, color: colors.text, backgroundColor: 'transparent', borderWidth: 0 },
  clear: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(148,176,255,0.2)' },
  list: { borderRadius: 18, borderWidth: 1, borderColor: panel.borderColor, backgroundColor: panel.backgroundColor, overflow: 'hidden' },
  person: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 66, paddingHorizontal: 14, paddingVertical: 9, borderWidth: 1, borderColor: 'transparent' },
  personOn: { backgroundColor: 'rgba(66,48,8,0.8)', borderColor: GOLD },
  dot: { position: 'absolute', right: 0, bottom: 1, width: 13, height: 13, borderRadius: 7, backgroundColor: '#3DDC84', borderWidth: 2, borderColor: '#0D1430' },
  rowTitle: { fontSize: 15.5, fontWeight: '700', color: colors.text },
  rowNote: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
  change: { fontSize: 14, fontWeight: '700', color: GOLD },
  againRow: { flexGrow: 0, marginHorizontal: -16 },
  again: { gap: 6, paddingHorizontal: 16 },
  againItem: { width: 82, alignItems: 'center', gap: 4, paddingVertical: 4 },
  againName: { fontSize: 12.5, fontWeight: '600', color: colors.text, maxWidth: '100%' },
  againWhy: { fontSize: 11.5, fontWeight: '700', color: GOLD },
  same: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16, borderWidth: 1.5, borderColor: 'rgba(255,198,61,0.55)', backgroundColor: 'rgba(40,29,6,0.88)' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  course: { flexGrow: 1, flexBasis: 150, height: 112, borderRadius: 18, overflow: 'hidden', borderWidth: 1.5, borderColor: panel.borderColor, backgroundColor: '#14205A', justifyContent: 'flex-end' },
  courseOn: { height: 84, flexGrow: 0, flexBasis: 'auto', borderColor: GOLD },
  courseHover: { borderColor: GOLD },
  courseShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(5,9,26,0.52)' },
  courseWords: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12 },
  courseName: { fontSize: 16, lineHeight: 20, fontWeight: '800', color: '#FFFFFF', textShadowColor: 'rgba(0,0,0,0.95)', textShadowRadius: 8 },
  courseTotal: { fontSize: 12.5, fontWeight: '600', color: '#E3EAFF', textShadowColor: 'rgba(0,0,0,0.95)', textShadowRadius: 6 },
  topic: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50, paddingHorizontal: 14, paddingVertical: 9, borderWidth: 1, borderColor: 'transparent' },
  boxed: { borderRadius: 14, borderColor: panel.borderColor },
  check: { width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: '#7F92CC', alignItems: 'center', justifyContent: 'center' },
  checkOn: { borderColor: GOLD, backgroundColor: GOLD },
  extras: { backgroundColor: panel.backgroundColor, borderWidth: 1, borderColor: panel.borderColor },
});
