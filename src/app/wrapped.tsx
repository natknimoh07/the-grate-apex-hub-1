import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Href, router } from 'expo-router';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, type LayoutChangeEvent, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { BounceIn, FadeInDown, FlipInEasyY, LightSpeedInRight, ZoomIn } from 'react-native-reanimated';

import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Screen } from '@/components/ui/screen';
import { Text, TextInput } from '@/components/ui/text';
import { Aurora, AURORA_PALETTES } from '@/components/wrapped/aurora';
import { Bars, CountUp, SparkBurst } from '@/components/wrapped/bursts';
import { LeagueGem } from '@/components/league-gem';
import { ElectricLogo } from '@/components/wrapped/electric-logo';
import { GlassShatter } from '@/components/wrapped/glass-shatter';
import { GlitchText } from '@/components/wrapped/glitch-text';
import { Type } from '@/constants/theme';
import { computeMetrics, NO_LEGACY } from '@/data/achievements';
import { useAchievements, useAchievementStore } from '@/data/achievements-store';
import { syncedValue } from '@/data/account-sync';
import { getTopic } from '@/data/curriculum';
import { useChatListPrefs } from '@/data/chat-list-prefs';
import { useExamDate } from '@/data/exam-plan';
import { backfillCounts, combinedCounts, type Feature, FEATURES, rankFeatures, spottableUnused, useFeatureUseTotals } from '@/data/feature-use';
import { focusTotals, loadFocusLog } from '@/data/focus';
import { useLearning } from '@/data/learning/use-learning';
import { LEAGUE_TIERS } from '@/data/leagues';
import { useSocial } from '@/data/social';
import { legacyCourse } from '@/data/legacy-study';
import { useStampShortcuts } from '@/data/stamp-shortcuts';
import { useStarredCountIfLoaded } from '@/data/starred-questions';
import { useSeenStories } from '@/data/story-views';
import { badgeSummary, biggestDay, climbLine, focusComparison, focusTime, friendsSummary, leaguesClimbed, RATING_MAX, ratingEmail, ratingRequest, ratingWord, SUGGESTION_MAX } from '@/data/wrapped-extra-rules';
import { ALTER_EGOS, alterEgo, hourName, MONTHS, studyRhythm, WEEKDAYS } from '@/data/wrapped-persona-rules';
import { guessChoices, type GuessVerdict, guessVerdict, nameChoices, scoreLine, verdictLine } from '@/data/wrapped-game-rules';
import { grouped, hasWrapped, topicResults, type WrappedStats, wrappedSeason, wrappedShareCard, wrappedStats } from '@/data/wrapped-rules';
import { wrappedPicture } from '@/data/wrapped-picture-rules';
import { songCredit, WRAPPED_SONG } from '@/data/wrapped-song';
import { useAuth } from '@/hooks/use-auth';
import { useTheme } from '@/hooks/use-theme';
import { CONTACT_EMAIL } from '@/lib/contact';
import { auth } from '@/lib/firebase';
import { API_BASE, LIVE_SITE } from '@/lib/live-site';
import { shareCardOutside, shareNotice } from '@/lib/share-card';
import { drawWrappedPicture } from '@/lib/wrapped-share-image';
import { playWrappedEffect, setWrappedSound, soundAvailable, startWrappedMusic, stopWrappedMusic, useWrappedSoundOn } from '@/lib/wrapped-sound';

// /wrapped — Apex Wrapped (owner, 2026-12-12): the learner's year as story pages, the
// features they use most and the ones they have not tried, and a picture to share.
// Hidden; reached from the Study card (Dec 16 – Jan 10) and from Profile. The numbers
// are worked out on the device from what the app already keeps (data/wrapped-rules.ts,
// data/feature-use-rules.ts): no extra Firebase reads.
//
// Second round (owner, 2026-12-12: "add music, make it interactive ... guess your stat",
// "electric logo stuff, Aurora, shattering glass and those wild animations"): the
// learner guesses three stats before they are shown (data/wrapped-game-rules.ts), the
// question pane shatters and the number counts up; music and effects are made in the
// browser (lib/wrapped-sound.ts); the backgrounds are an aurora and the intro has the
// mark with electricity around it (components/wrapped/).
//
// Fourth round (owner, 2026-12-12): a real song can play with the beat under it
// (data/wrapped-song.ts); new pages for the biggest day, focus time, badges and XP, and
// friends made (data/wrapped-extra-rules.ts); "Not spotted yet" lists only what the app
// can vouch for (the learner no longer marks features as used); and the last page rates the app, with a
// suggestion, emailed to the team (api/question-report.mjs, kind "app-rating").

type PageId =
  | 'intro' | 'study' | 'streak' | 'bigDay' | 'clock' | 'months' | 'focus' | 'topics' | 'badges' | 'league'
  | 'friends' | 'mostUsed' | 'alterEgo' | 'notTried' | 'share' | 'rate';

const FLASHCARDS_KEY = 'grateapex_flashcards';

/** Older use that the tally did not see: focus sessions and scheduled flashcards. */
function useOlderUse() {
  const [value, setValue] = useState({ focusSessions: 0, focusMinutes: 0, flashcards: 0 });
  useEffect(() => {
    let live = true;
    void (async () => {
      const log = await loadFocusLog().catch(() => null);
      const focusSessions = log ? Object.values(log.sessions ?? {}).reduce((sum, n) => sum + (Number(n) || 0), 0) : 0;
      const focusMinutes = log ? focusTotals(log, Date.now()).total : 0;
      const local = await AsyncStorage.getItem(FLASHCARDS_KEY).then((raw) => (raw ? (JSON.parse(raw) as Record<string, unknown>) : {})).catch(() => ({}));
      const remote = (await syncedValue<Record<string, unknown>>('flashcards').catch(() => undefined)) ?? {};
      const flashcards = new Set([...Object.keys(local), ...Object.keys(remote)]).size;
      if (live) setValue({ focusSessions, focusMinutes, flashcards });
    })();
    return () => { live = false; };
  }, []);
  return value;
}


// Fixed colours: the story is always a dark sky (or gold at the end), whatever theme.
const INK = '#FFFFFF';
const INK_MUTED = 'rgba(255,255,255,0.74)';
const NEON = '#8FF7FF';
const GOLD = '#FFD54A';
const ON_GOLD = '#1B1400';

const PALETTE: Record<PageId, keyof typeof AURORA_PALETTES> = {
  intro: 'night', study: 'ocean', streak: 'ember', bigDay: 'gold', clock: 'night', months: 'ocean', focus: 'ocean', topics: 'night',
  badges: 'gold', alterEgo: 'ember', league: 'ember', friends: 'ember', mostUsed: 'ocean', notTried: 'night', share: 'gold', rate: 'night',
};
const RATED_KEY = 'grateapex_wrapped_rated';
const CREDIT = songCredit(WRAPPED_SONG);
// A different way in for each page.
const ENTERING = [ZoomIn.duration(520), LightSpeedInRight.duration(520), FlipInEasyY.duration(520), FadeInDown.duration(520), BounceIn.duration(620)];

type Guess = { question: string; kind: 'number' | 'name'; answer: number | string; choices: (number | string)[] };
type GuessResult = { pick: number | string; verdict: GuessVerdict } | 'skipped';
type Shatter = { page: PageId; x: number; y: number; width: number; height: number; key: number };

export default function WrappedScreen() {
  const colors = useTheme();
  const { user } = useAuth();
  const { progress, attempts, quizzes, now } = useLearning();
  const { legacy, legacyFor } = useAchievementStore();
  const { totals, since: tallySince } = useFeatureUseTotals();
  const social = useSocial();
  const older = useOlderUse();
  const starred = useStarredCountIfLoaded();
  const seenStories = useSeenStories();
  const chatList = useChatListPrefs();
  const stumpShortcuts = useStampShortcuts();
  const examDate = useExamDate();
  const soundOn = useWrappedSoundOn();
  const [index, setIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const [suggestion, setSuggestion] = useState('');
  const [rating, setRating] = useState<{ state: 'idle' | 'sending' | 'sent' | 'failed'; error?: string }>({ state: 'idle' });
  const [results, setResults] = useState<Partial<Record<PageId, GuessResult>>>({});
  const [shatter, setShatter] = useState<Shatter | null>(null);
  const [egoShown, setEgoShown] = useState(false);
  const [egoSpin, setEgoSpin] = useState<string | null>(null);
  const pane = useRef({ width: 0, height: 0, choiceY: [] as number[] });

  const uid = auth.currentUser?.uid ?? null;
  const legacyStats = uid && legacyFor === uid && legacy ? legacy : NO_LEGACY;
  const battles = useMemo(() => progress.awardedKeys.filter((key) => key.startsWith('quiz:battle-room:')).length, [progress.awardedKeys]);

  const ranked = useMemo(() => {
    const backfill = backfillCounts({
      quizzes,
      awardKeys: progress.awardedKeys,
      lessonsCompleted: progress.lessonsCompleted,
      battles,
      focusSessions: older.focusSessions,
      flashcards: older.flashcards,
      signs: {
        starred,
        storiesSeen: seenStories.size,
        chatIds: [...chatList.pinned, ...chatList.archived, ...Object.keys(chatList.muted)],
        stumpShortcuts: stumpShortcuts.length,
        examDateSet: Boolean(examDate.date),
      },
    });
    return rankFeatures(combinedCounts(totals, backfill));
  }, [quizzes, progress.awardedKeys, progress.lessonsCompleted, battles, older, starred, seenStories, chatList, stumpShortcuts, examDate.date, totals]);

  const metrics = useMemo(() => computeMetrics(
    {
      answers: attempts,
      quizzes,
      xp: progress.xp,
      lessonsCompleted: progress.lessonsCompleted,
      lessonCompletedAt: Object.values(progress.lessonCompletedAt),
      topicsCompleted: 0,
      conceptsMastered: 0,
    },
    legacyStats
  ), [attempts, quizzes, progress.xp, progress.lessonsCompleted, progress.lessonCompletedAt, legacyStats]);
  // The same achievement levels as the Achievements page (worked out once and shared).
  const { states: achievementStates } = useAchievements();
  const badges = useMemo(() => badgeSummary(achievementStates), [achievementStates]);

  const stats: WrappedStats = useMemo(() => {
    const topics = topicResults(attempts, (id) => getTopic(id)?.title ?? legacyCourse(id)?.name);
    const tier = user?.profile?.league?.tier;
    const prevLeague = (user?.profile?.league as { prev?: { tier?: unknown; outcome?: unknown } } | undefined)?.prev ?? null;
    const league = typeof tier === 'number' && LEAGUE_TIERS[tier] ? { name: LEAGUE_TIERS[tier].name, emoji: LEAGUE_TIERS[tier].emoji, tier, climbed: leaguesClimbed(tier, prevLeague) } : null;
    return wrappedStats({
      year: wrappedSeason(now).year,
      lessons: metrics.lessonsStarted,
      answered: metrics.answered,
      correct: metrics.correct,
      longestStreak: metrics.longestStreak,
      studyDays: metrics.studyDays,
      bestDay: metrics.bestDay,
      xp: metrics.xp,
      strongest: topics.strongest,
      weakest: topics.weakest,
      league,
      battles,
      used: ranked.used,
    });
  }, [metrics, attempts, user?.profile?.league, now, battles, ranked.used]);

  const rhythm = useMemo(() => studyRhythm(attempts.map((a) => a.attemptedAt), stats.year), [attempts, stats.year]);
  const bigDay = useMemo(() => biggestDay(attempts.map((a) => a.attemptedAt), stats.year), [attempts, stats.year]);
  // The friends list is already loaded by the app (the coin gifts read it): no extra reads.
  const friends = useMemo(() => (social.status === 'ready' ? friendsSummary(social.people, stats.year) : null), [social.status, social.people, stats.year]);
  const focus = focusTime(older.focusMinutes);
  const notSpotted = useMemo(() => spottableUnused(ranked.unused, tallySince, now), [ranked.unused, tallySince, now]);
  const ego = useMemo(() => alterEgo({
    answered: stats.answered, accuracy: stats.accuracy, longestStreak: stats.longestStreak, studyDays: stats.studyDays,
    bestDay: stats.bestDay, lessons: stats.lessons, battles: stats.battles, featuresUsed: ranked.used.length,
    nightShare: rhythm.nightShare, morningShare: rhythm.morningShare,
  }), [stats, ranked.used.length, rhythm]);
  const opposite = ALTER_EGOS[ego.opposite];
  const climbed = stats.league?.climbed ?? [];

  // The stats to guess before they are shown. The choices stay the same for this learner.
  const guesses = useMemo(() => {
    const out: Partial<Record<PageId, Guess>> = {};
    const seed = uid ?? 'guest';
    if (stats.answered > 0) {
      out.study = { question: 'How many questions do you think you answered?', kind: 'number', answer: stats.answered, choices: guessChoices(stats.answered, `${seed}:answered`) };
    }
    if (stats.longestStreak > 0) {
      out.streak = { question: 'Your longest streak: how many days in a row?', kind: 'number', answer: stats.longestStreak, choices: guessChoices(stats.longestStreak, `${seed}:streak`) };
    }
    if (friends && friends.friends > 0) {
      out.friends = { question: 'How many friends do you have on GrAte Apex?', kind: 'number', answer: friends.friends, choices: guessChoices(friends.friends, `${seed}:friends`) };
    }
    if (stats.mostUsed.length >= 2) {
      const top = stats.mostUsed[0].name;
      const others = [...stats.mostUsed.slice(1).map((f) => f.name), ...FEATURES.map((f) => f.name)];
      out.mostUsed = { question: 'Which feature did you use the most?', kind: 'name', answer: top, choices: nameChoices(top, others.slice(0, 6), `${seed}:top`) };
    }
    return out;
  }, [stats, uid, friends]);

  const pages: PageId[] = useMemo(() => {
    const list: PageId[] = ['intro'];
    if (stats.lessons > 0 || stats.answered > 0) list.push('study');
    if (stats.studyDays > 0) list.push('streak');
    if (bigDay && bigDay.count >= 5) list.push('bigDay');
    if (rhythm.total >= 10 && rhythm.peakHour !== null) list.push('clock');
    if (rhythm.peakMonth !== null && rhythm.byMonth.filter((n) => n > 0).length >= 2) list.push('months');
    if (older.focusMinutes >= 5) list.push('focus');
    if (stats.strongest) list.push('topics');
    if (stats.xp > 0 || badges.levels > 0) list.push('badges');
    if (stats.league || stats.battles > 0) list.push('league');
    if (friends && friends.friends > 0) list.push('friends');
    if (stats.mostUsed.length) list.push('mostUsed');
    if (hasWrapped(stats)) list.push('alterEgo');
    if (notSpotted.list.length) list.push('notTried');
    list.push('share', 'rate');
    return list;
  }, [stats, notSpotted.list.length, rhythm, bigDay, older.focusMinutes, badges.levels, friends]);

  const page = pages[Math.min(index, pages.length - 1)];
  const last = index >= pages.length - 1;
  const guess = guesses[page];
  const result = results[page];
  const guessing = Boolean(guess && !result) || (page === 'alterEgo' && !egoShown);

  // The share poster (lib/wrapped-share-image.ts), drawn when the share page opens so it can be
  // shown before it is sent.
  const studyType = ego.id === 'risingStar' ? undefined : ego.name;
  const picture = useMemo(() => wrappedPicture({
    stats, studyType, focusMinutes: older.focusMinutes, friends: friends?.friends ?? null, biggestDay: bigDay?.count ?? null,
  }), [stats, studyType, older.focusMinutes, friends, bigDay]);
  const pictureBlob = useRef<Blob | null>(null);
  const [pictureUrl, setPictureUrl] = useState<string | null>(null);
  const onSharePage = page === 'share';
  useEffect(() => {
    if (!onSharePage || Platform.OS !== 'web' || typeof URL === 'undefined') return;
    let live = true;
    let url: string | null = null;
    void drawWrappedPicture(picture).then((blob) => {
      if (!live || !blob) return;
      pictureBlob.current = blob;
      url = URL.createObjectURL(blob);
      setPictureUrl(url);
    }).catch(() => undefined);
    return () => {
      live = false;
      pictureBlob.current = null;
      setPictureUrl(null);
      if (url) URL.revokeObjectURL(url);
    };
  }, [onSharePage, picture]);

  // Music stops when Wrapped closes or the tab is hidden, and starts again on the next tap.
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return stopWrappedMusic;
    const onHide = () => { if (document.visibilityState === 'hidden') stopWrappedMusic(); };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      stopWrappedMusic();
    };
  }, []);

  const turn = useCallback((to: number) => {
    startWrappedMusic();
    const nextIndex = Math.max(0, Math.min(pages.length - 1, index + (to < 0 ? -1 : 1)));
    if (nextIndex === index) return;
    playWrappedEffect('turn');
    setIndex(nextIndex);
    setShatter(null);
  }, [pages.length, index]);
  const next = () => {
    if (page === 'alterEgo' && !egoShown) { revealEgo(false); return; }
    if (guessing) {
      // "Skip": show the answer without a guess.
      startWrappedMusic();
      setResults((r) => ({ ...r, [page]: 'skipped' }));
      return;
    }
    turn(1);
  };
  const back = () => turn(-1);

  // The alter ego is revealed like a slot machine: the study types flash past, then stop.
  function revealEgo(spin = true) {
    startWrappedMusic();
    if (!spin) { setEgoShown(true); return; }
    const names = Object.values(ALTER_EGOS).map((type) => type.name);
    let n = 0;
    playWrappedEffect('zap');
    const timer = setInterval(() => {
      n += 1;
      setEgoSpin(names[n % names.length]);
      if (n % 3 === 0) playWrappedEffect('pick');
      if (n >= 14) {
        clearInterval(timer);
        setEgoSpin(null);
        setEgoShown(true);
        playWrappedEffect('right');
      }
    }, 90 + n * 4);
  }

  function pick(choice: number | string, at: number) {
    if (!guess) return;
    startWrappedMusic();
    const verdict = guessVerdict(choice, guess.answer);
    const { width, height, choiceY } = pane.current;
    setShatter({ page, width, height, x: width * (0.3 + Math.random() * 0.4), y: choiceY[at] ?? height / 2, key: Date.now() });
    setResults((r) => ({ ...r, [page]: { pick: choice, verdict } }));
    playWrappedEffect('shatter');
    setTimeout(() => playWrappedEffect(verdict === 'right' ? 'right' : 'wrong'), 260);
  }

  // A rating already sent this year shows as sent (on this device).
  useEffect(() => {
    let live = true;
    void AsyncStorage.getItem(`${RATED_KEY}:${stats.year}`).then((saved) => {
      const n = Number(saved);
      if (live && Number.isInteger(n) && n >= 1 && n <= RATING_MAX) { setStars(n); setRating({ state: 'sent' }); }
    }).catch(() => undefined);
    return () => { live = false; };
  }, [stats.year]);

  function rate(n: number) {
    if (rating.state === 'sending' || rating.state === 'sent') return;
    startWrappedMusic();
    setStars(n);
    setRating({ state: 'idle' });
    playWrappedEffect(n >= 4 ? 'right' : 'pick');
  }

  async function sendRating() {
    if (rating.state === 'sending' || rating.state === 'sent') return;
    const request = ratingRequest(stars, suggestion, stats.year);
    if ('error' in request) { setRating({ state: 'idle', error: request.error }); return; }
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (!token) { setRating({ state: 'failed', error: 'Sign in to send your rating.' }); return; }
    setRating({ state: 'sending' });
    try {
      const response = await fetch(`${API_BASE}/api/question-report`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
        body: JSON.stringify(request.body),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Your rating could not be sent.');
      await AsyncStorage.setItem(`${RATED_KEY}:${stats.year}`, String(stars)).catch(() => undefined);
      setRating({ state: 'sent' });
      playWrappedEffect('zap');
    } catch (caught) {
      setRating({ state: 'failed', error: caught instanceof Error ? caught.message : 'Your rating could not be sent.' });
    }
  }

  /** If the app could not send it, the learner can email it from their own email app. */
  function emailRating() {
    const { subject, text } = ratingEmail(stars, suggestion, `Apex Wrapped ${stats.year}`);
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    if (Platform.OS === 'web' && typeof window !== 'undefined') window.location.href = mailto;
    else void Linking.openURL(mailto).catch(() => undefined);
  }

  async function share() {
    if (sharing) return;
    setSharing(true);
    setNotice(null);
    try {
      const made = () => (pictureBlob.current ? Promise.resolve(pictureBlob.current) : drawWrappedPicture(picture));
      setNotice(shareNotice(await shareCardOutside(wrappedShareCard(stats, `${LIVE_SITE}/wrapped`, studyType), made)));
    } catch {
      setNotice('Could not share right now. Please try again.');
    } finally {
      setSharing(false);
    }
  }

  const played = Object.values(results).filter((r): r is { pick: number | string; verdict: GuessVerdict } => Boolean(r) && r !== 'skipped');
  const score = scoreLine(played.filter((r) => r.verdict === 'right').length, played.length);
  const unused = notSpotted.list;
  const open = (feature: Feature) => router.push(feature.href as Href);
  const empty = !hasWrapped(stats);
  const entering = ENTERING[index % ENTERING.length];
  const onGold = page === 'share';

  const onPane = (event: LayoutChangeEvent) => {
    pane.current.width = event.nativeEvent.layout.width;
    pane.current.height = event.nativeEvent.layout.height;
  };
  const onChoice = (at: number) => (event: LayoutChangeEvent) => {
    const { y, height } = event.nativeEvent.layout;
    pane.current.choiceY[at] = y + height / 2;
  };

  /** The guess for this page, or (once guessed) what it was and how it went. */
  const guessBlock = (reveal: ReactNode) => {
    if (!guess) return reveal;
    if (!result) {
      return (
        <View style={styles.pane} onLayout={onPane}>
          <Text style={styles.kicker}>GUESS FIRST</Text>
          <Text style={styles.question}>{guess.question}</Text>
          {guess.choices.map((choice, at) => (
            <Pressable key={String(choice)} onLayout={onChoice(at)} onPress={() => pick(choice, at)} style={({ pressed }) => [styles.choice, pressed && styles.choicePressed]} accessibilityRole="button">
              <Text style={styles.choiceText}>{typeof choice === 'number' ? grouped(choice) : choice}</Text>
            </Pressable>
          ))}
        </View>
      );
    }
    const verdict = result === 'skipped' ? null : result.verdict;
    const picked = result === 'skipped' ? '' : typeof result.pick === 'number' ? grouped(result.pick) : result.pick;
    return (
      <View>
        {reveal}
        {verdict ? (
          <Text style={[styles.verdict, verdict === 'right' && styles.verdictRight]}>
            {verdict === 'right' ? verdictLine(verdict, guess.kind) : `${verdictLine(verdict, guess.kind)} You picked ${picked}.`}
          </Text>
        ) : null}
        {verdict === 'right' && shatter?.page === page ? <SparkBurst burstKey={shatter.key} /> : null}
        {shatter?.page === page ? (
          <View style={[styles.shatterBox, { width: shatter.width, height: shatter.height }]} pointerEvents="none">
            <GlassShatter key={shatter.key} width={shatter.width} height={shatter.height} x={shatter.x} y={shatter.y} seed={`${page}:${shatter.key}`} />
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <Screen width="content" contentStyle={styles.page}>
      <View style={styles.top}>
        <BackLink fallback={'/profile' as Href} label="Close" />
        {soundAvailable() ? (
          <Pressable
            onPress={() => setWrappedSound(!soundOn)}
            style={styles.sound}
            accessibilityRole="button"
            accessibilityLabel={soundOn ? 'Turn the music off' : 'Turn the music on'}
          >
            <Icon name={soundOn ? 'volume' : 'volumeOff'} size={20} color={colors.text} />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.bars} accessibilityLabel={`Page ${index + 1} of ${pages.length}`}>
        {pages.map((id, i) => <View key={id} style={[styles.bar, i <= index && styles.barOn]} />)}
      </View>
      <View style={[styles.story, onGold && styles.storyGold]}>
        <Aurora palette={AURORA_PALETTES[PALETTE[page]]} />
        {/* Tap the left side to go back and the right side to go on, as in Stories. */}
        {page !== 'intro' && page !== 'notTried' && page !== 'share' && page !== 'rate' && !guessing ? (
          <View style={styles.tapZones}>
            <Pressable style={styles.tapBack} onPress={back} accessibilityRole="button" accessibilityLabel="Previous page" />
            <Pressable style={styles.tapNext} onPress={next} accessibilityRole="button" accessibilityLabel="Next page" />
          </View>
        ) : null}
        <Animated.View key={page} entering={entering} style={styles.body}>
          {page === 'intro' ? (
            <>
              <ElectricLogo size={150} />
              <Text style={styles.kicker}>APEX WRAPPED</Text>
              <GlitchText style={styles.huge}>{`Your ${stats.year} on GrAte Apex`}</GlitchText>
              <Text style={styles.lead}>{empty ? 'Finish a lesson or answer a few questions, and your Wrapped fills up.' : 'Guess your numbers before you see them, then find out how your year really went.'}</Text>
              <Button label="Start" variant="gold" trailing="chevronRight" onPress={() => { startWrappedMusic(); playWrappedEffect('zap'); turn(1); }} />
              {CREDIT ? <Text style={styles.small}>Music: {CREDIT}</Text> : null}
            </>
          ) : null}
          {page === 'study' ? (
            <>
              <Text style={styles.kicker}>YOU STUDIED</Text>
              {guessBlock(
                <>
                  <Big value={stats.lessons} label={stats.lessons === 1 ? 'lesson' : 'lessons'} />
                  <Big value={stats.answered} label={stats.answered === 1 ? 'question answered' : 'questions answered'} />
                  {stats.answered > 0 ? <Text style={styles.lead}>You got {stats.accuracy}% of them right.</Text> : null}
                </>
              )}
            </>
          ) : null}
          {page === 'streak' ? (
            <>
              <Text style={styles.kicker}>YOU KEPT GOING</Text>
              {guessBlock(
                <>
                  <Big value={stats.longestStreak} label={stats.longestStreak === 1 ? 'day: your longest streak' : 'days in a row: your longest streak'} />
                  <Text style={styles.lead}>You studied on {grouped(stats.studyDays)} {stats.studyDays === 1 ? 'day' : 'different days'}{stats.bestDay > 0 ? `, and your biggest day had ${grouped(stats.bestDay)} answers` : ''}.</Text>
                </>
              )}
            </>
          ) : null}
          {page === 'bigDay' && bigDay ? (
            <>
              <Text style={styles.kicker}>YOUR BIGGEST DAY</Text>
              <GlitchText style={styles.huge}>{`${bigDay.weekday}, ${bigDay.date}`}</GlitchText>
              <Big value={bigDay.count} label={bigDay.count === 1 ? 'answer in one day' : 'answers in one day'} />
              <Text style={styles.lead}>{bigDay.count >= 100 ? 'An exam week, maybe? Whatever it was, you went all in.' : 'Your best day of the year so far.'}</Text>
              <SparkBurst burstKey={`day:${bigDay.date}`} />
            </>
          ) : null}
          {page === 'clock' && rhythm.peakHour !== null ? (
            <>
              <Text style={styles.kicker}>WHEN YOU STUDY</Text>
              <GlitchText style={styles.huge}>{`Around ${hourName(rhythm.peakHour)}`}</GlitchText>
              <Bars values={rhythm.byHour} highlight={rhythm.peakHour} color={NEON} />
              <View style={styles.axis}>
                {['12 am', '6 am', '12 pm', '6 pm'].map((label) => <Text key={label} style={styles.small}>{label}</Text>)}
              </View>
              {rhythm.peakWeekday !== null ? <Text style={styles.lead}>Your favourite day to study was {WEEKDAYS[rhythm.peakWeekday]}.</Text> : null}
            </>
          ) : null}
          {page === 'months' && rhythm.peakMonth !== null ? (
            <>
              <Text style={styles.kicker}>YOUR BUSIEST MONTH</Text>
              <GlitchText style={styles.huge}>{MONTHS[rhythm.peakMonth]}</GlitchText>
              <Bars values={rhythm.byMonth} highlight={rhythm.peakMonth} color={GOLD} tall />
              <View style={styles.axis}>
                {MONTHS.map((month) => <Text key={month} style={styles.tiny}>{month[0]}</Text>)}
              </View>
              <Text style={styles.lead}>{grouped(rhythm.byMonth[rhythm.peakMonth])} answers in {MONTHS[rhythm.peakMonth]} alone.</Text>
            </>
          ) : null}
          {page === 'focus' ? (
            <>
              <Text style={styles.kicker}>YOU LOCKED IN</Text>
              <Big value={focus.value} label={`${focus.unit} with the focus timer`} />
              {focusComparison(older.focusMinutes) ? <Text style={styles.lead}>{focusComparison(older.focusMinutes)}</Text> : null}
            </>
          ) : null}
          {page === 'topics' && stats.strongest ? (
            <>
              <Text style={styles.kicker}>YOUR STRONGEST AREA</Text>
              <GlitchText style={styles.huge}>{stats.strongest.name}</GlitchText>
              <Text style={styles.lead}>{stats.strongest.accuracy}% right over {grouped(stats.strongest.answered)} answers.</Text>
              {stats.weakest ? (
                <View style={styles.note}>
                  <Text style={styles.noteTitle}>Worth another look: {stats.weakest.name}</Text>
                  <Text style={styles.noteText}>{stats.weakest.accuracy}% right so far. Only you see this.</Text>
                </View>
              ) : null}
            </>
          ) : null}
          {page === 'badges' ? (
            <>
              <Text style={styles.kicker}>YOU LEVELLED UP</Text>
              <Big value={stats.xp} label="XP earned" />
              {badges.levels > 0 ? (
                <Text style={styles.lead}>
                  {grouped(badges.levels)} achievement {badges.levels === 1 ? 'level' : 'levels'} across {grouped(badges.started)} {badges.started === 1 ? 'achievement' : 'achievements'}
                  {badges.mastered > 0 ? `, and ${grouped(badges.mastered)} mastered` : ''}.
                </Text>
              ) : null}
              {badges.top.map((badge, i) => (
                <View key={badge.name} style={[styles.row, i === 0 && styles.rowTop]}>
                  <Icon name="achievement" size={20} color={GOLD} />
                  <Text style={styles.rowName} numberOfLines={1}>{badge.name}</Text>
                  <Text style={styles.rowCount}>Level {badge.level}</Text>
                </View>
              ))}
            </>
          ) : null}
          {page === 'league' ? (
            <>
              <Text style={styles.kicker}>{climbed.length ? 'YOU CLIMBED' : 'YOU COMPETED'}</Text>
              {stats.league ? (
                <>
                  {climbed.length ? (
                    <View style={styles.climb}>
                      {climbed.map((t, i) => (
                        <Animated.View key={t} entering={ZoomIn.delay(150 + i * 220).springify().damping(10)} style={styles.climbStep}>
                          <LeagueGem tier={t} size={climbed.length > 5 ? 36 : 46} />
                          <Text style={styles.climbName}>{LEAGUE_TIERS[t].name}</Text>
                          <Icon name="check" size={14} color="#34D399" />
                        </Animated.View>
                      ))}
                    </View>
                  ) : null}
                  <View style={styles.big}>
                    <Animated.View entering={ZoomIn.delay(150 + climbed.length * 220).springify().damping(9)}><LeagueGem tier={stats.league.tier ?? 0} size={climbed.length ? 120 : 150} /></Animated.View>
                    <Text style={styles.bigLabel}>{climbed.length ? `Now in the ${stats.league.name} League` : `${stats.league.name} League`}</Text>
                  </View>
                  {climbLine(climbed.map((t) => LEAGUE_TIERS[t].name), stats.league.name) ? <Text style={styles.lead}>{climbLine(climbed.map((t) => LEAGUE_TIERS[t].name), stats.league.name)}</Text> : null}
                </>
              ) : null}
              {stats.battles > 0 ? <Text style={styles.lead}>You fought {grouped(stats.battles)} {stats.battles === 1 ? 'battle' : 'battles'} against classmates.</Text> : null}
            </>
          ) : null}
          {page === 'friends' && friends ? (
            <>
              <Text style={styles.kicker}>YOUR STUDY CREW</Text>
              {guessBlock(
                <>
                  <Big value={friends.friends} label={friends.friends === 1 ? 'friend on GrAte Apex' : 'friends on GrAte Apex'} />
                  {friends.newThisYear > 0 ? (
                    <Text style={styles.lead}>{friends.newThisYear === friends.friends ? `You made every one of them in ${stats.year}.` : `${grouped(friends.newThisYear)} of them you made in ${stats.year}.`}</Text>
                  ) : null}
                  <Text style={styles.small}>Friends are people you follow who follow you back.</Text>
                </>
              )}
            </>
          ) : null}
          {page === 'mostUsed' ? (
            <>
              <Text style={styles.kicker}>YOUR MOST-USED FEATURES</Text>
              {guessBlock(
                <>
                  {stats.mostUsed.map((feature, i) => (
                    <View key={feature.id} style={[styles.row, i === 0 && styles.rowTop]}>
                      <Text style={styles.rank}>{i + 1}</Text>
                      <Text style={styles.rowName} numberOfLines={1}>{feature.name}</Text>
                      <Text style={styles.rowCount}>{grouped(feature.count)}×</Text>
                    </View>
                  ))}
                  <Text style={styles.small}>Counted from your quizzes, rewards and the pages you opened. Messages, groups and AI chats count from December 2026.</Text>
                </>
              )}
            </>
          ) : null}
          {page === 'alterEgo' ? (
            <>
              <Text style={styles.kicker}>YOUR STUDY ALTER EGO</Text>
              {egoShown ? (
                <>
                  <View style={styles.egoBadge}>
                    <Icon name={ego.icon} size={44} color={GOLD} />
                  </View>
                  <GlitchText style={styles.huge}>{ego.name}</GlitchText>
                  <Text style={styles.lead}>{ego.tagline}</Text>
                  <View style={styles.note}>
                    <Text style={styles.noteTitle}>Why</Text>
                    <Text style={styles.noteText}>{ego.because}</Text>
                  </View>
                  <Text style={styles.small}>Your opposite: {opposite.name}. Worked out from your own habits only.</Text>
                  <SparkBurst burstKey={`ego:${ego.id}`} />
                </>
              ) : (
                <>
                  <Text style={[styles.huge, egoSpin ? styles.spinning : null]}>{egoSpin ?? 'Who are you when you study?'}</Text>
                  <Text style={styles.lead}>Your habits point to one of {Object.keys(ALTER_EGOS).length} study types.</Text>
                  {egoSpin ? null : <Button label="Reveal my alter ego" variant="gold" onPress={() => revealEgo()} />}
                </>
              )}
            </>
          ) : null}
          {page === 'notTried' ? (
            <>
              <Text style={styles.kicker}>NOT SPOTTED YET</Text>
              <Text style={styles.lead}>{unused.length === 1 ? 'One feature you have not used yet.' : `${unused.length} features you have not used yet.`} Only you see this.</Text>
              {(showAll ? unused : unused.slice(0, 5)).map((feature) => (
                <View key={feature.id} style={styles.tryRow}>
                  <View style={styles.tryCopy}>
                    <Text style={styles.rowName}>{feature.name}</Text>
                    <Text style={styles.noteText}>{feature.blurb}</Text>
                  </View>
                  <Button label="Try it" size="sm" variant="gold" onPress={() => open(feature)} />
                </View>
              ))}
              {!showAll && unused.length > 5 ? (
                <Pressable onPress={() => setShowAll(true)} accessibilityRole="button" style={styles.usedLink}>
                  <Text style={styles.usedText}>Show all {unused.length}</Text>
                </Pressable>
              ) : null}
              {notSpotted.unsure > 0 ? <Text style={styles.small}>Some features are only tracked from now on, so they show here once the app is sure you have not used them.</Text> : null}
            </>
          ) : null}
          {page === 'share' ? (
            <>
              {pictureUrl ? (
                <Animated.View entering={ZoomIn.springify().damping(12)} style={styles.pictureFrame}>
                  <Image source={{ uri: pictureUrl }} style={styles.picture} accessibilityLabel="Your Apex Wrapped picture" />
                </Animated.View>
              ) : <ElectricLogo size={110} letters={ON_GOLD} />}
              <Text style={[styles.kicker, styles.onGold]}>THAT WAS YOUR {stats.year}</Text>
              <GlitchText style={[styles.huge, styles.onGold]}>Share your Wrapped</GlitchText>
              {score ? <Text style={[styles.lead, styles.onGold, styles.bold]}>{score}</Text> : null}
              <Text style={[styles.lead, styles.onGold]}>Your poster with your highlights, your league gem and the GrAte Apex logo, sized for a status or story. What you have not tried yet and your weakest area stay off it.</Text>
              <Button label="Share" variant="primary" onPress={() => void share()} loading={sharing} icon={<Icon name="share" size={16} color={colors.onPrimary} />} />
              {notice ? <Text style={[styles.small, styles.onGold]}>{notice}</Text> : null}
              {CREDIT ? <Text style={[styles.small, styles.onGold]}>Music: {CREDIT}</Text> : null}
            </>
          ) : null}
          {page === 'rate' ? (
            <>
              <Text style={styles.kicker}>ONE LAST THING</Text>
              <GlitchText style={styles.huge}>{rating.state === 'sent' ? 'Thank you!' : 'How is GrAte Apex for you?'}</GlitchText>
              <View style={styles.stars} accessibilityRole="radiogroup" accessibilityLabel="Rate GrAte Apex">
                {Array.from({ length: RATING_MAX }, (_, i) => i + 1).map((n) => (
                  <Pressable
                    key={n}
                    onPress={() => rate(n)}
                    disabled={rating.state === 'sending' || rating.state === 'sent'}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: stars === n }}
                    accessibilityLabel={`${n} ${n === 1 ? 'star' : 'stars'}`}
                    style={({ pressed }) => [styles.star, pressed && styles.starPressed]}
                  >
                    <Animated.View key={`${n}:${n <= stars}`} entering={n <= stars ? ZoomIn.duration(260).delay(n * 50) : undefined}>
                      <Icon name="star" size={40} color={n <= stars ? GOLD : 'rgba(255,255,255,0.5)'} filled={n <= stars} />
                    </Animated.View>
                  </Pressable>
                ))}
              </View>
              {stars > 0 ? <Text style={[styles.lead, styles.center]}>{ratingWord(stars)}</Text> : null}
              {rating.state === 'sent' ? (
                <>
                  <Text style={styles.lead}>Your rating went straight to the GrAte Apex team. We read every one.</Text>
                  <SparkBurst burstKey="rated" />
                </>
              ) : (
                <>
                  <TextInput
                    value={suggestion}
                    onChangeText={setSuggestion}
                    placeholder="Any suggestions? What should we add or fix next?"
                    placeholderTextColor="rgba(255,255,255,0.55)"
                    multiline
                    maxLength={SUGGESTION_MAX}
                    style={styles.suggestion}
                    accessibilityLabel="Your suggestion"
                  />
                  <Button label="Send to the team" variant="gold" onPress={() => void sendRating()} loading={rating.state === 'sending'} disabled={stars === 0} />
                  {rating.error ? <Text style={styles.error}>{rating.error}</Text> : null}
                  {rating.state === 'failed' ? (
                    <Pressable onPress={emailRating} accessibilityRole="button" style={styles.usedLink}>
                      <Text style={styles.usedText}>Email it instead</Text>
                    </Pressable>
                  ) : null}
                  <Text style={styles.small}>Goes to the GrAte Apex team by email, with your account so we can follow up.</Text>
                </>
              )}
            </>
          ) : null}
        </Animated.View>
      </View>
      <View style={styles.nav}>
        <Button label="Back" variant="ghost" size="sm" onPress={back} disabled={index === 0} />
        {last ? (
          <Button label="Done" size="sm" onPress={() => { stopWrappedMusic(); router.replace('/learn' as Href); }} />
        ) : (
          <Button label={guessing ? 'Skip' : 'Next'} size="sm" trailing="chevronRight" onPress={next} />
        )}
      </View>
    </Screen>
  );
}

function Big({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.big}>
      <CountUp value={value} format={grouped} style={styles.bigValue} />
      <Text style={styles.bigLabel}>{label}</Text>
    </View>
  );
}

const webText = Platform.OS === 'web' ? ({ textShadow: '0 0 18px rgba(143,247,255,0.55)' } as object) : {};

const styles = StyleSheet.create({
  page: { gap: 14, paddingBottom: 32 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sound: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999 },
  bars: { flexDirection: 'row', gap: 4 },
  bar: { flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(127,127,127,0.3)' },
  barOn: { backgroundColor: NEON },
  story: { minHeight: 560, borderRadius: 24, backgroundColor: '#0A0822', overflow: 'hidden', position: 'relative' },
  storyGold: { backgroundColor: '#FFC93C' },
  tapZones: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row', zIndex: 1 },
  tapBack: { flex: 1 },
  tapNext: { flex: 2 },
  body: { flex: 1, padding: 28, gap: 14, justifyContent: 'center', zIndex: 2, pointerEvents: 'box-none' },
  kicker: { ...Type.overline, color: NEON, letterSpacing: 2 },
  huge: { ...Type.display, color: INK, ...webText },
  lead: { ...Type.body, color: INK },
  bold: { fontWeight: '800' },
  small: { ...Type.caption, color: INK_MUTED },
  tiny: { fontSize: 10, lineHeight: 12, color: INK_MUTED, flex: 1, textAlign: 'center' },
  axis: { flexDirection: 'row', justifyContent: 'space-between' },
  egoBadge: { width: 84, height: 84, borderRadius: 42, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,213,74,0.14)', borderWidth: 2, borderColor: GOLD },
  spinning: { color: GOLD, opacity: 0.9 },
  onGold: { color: ON_GOLD },
  big: { gap: 2 },
  bigValue: { ...Type.numeral, fontSize: 64, lineHeight: 70, color: INK, ...webText },
  pictureFrame: { borderRadius: 18, overflow: 'hidden', borderWidth: 2, borderColor: 'rgba(27,20,0,0.35)', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  picture: { width: 171, height: 304 },
  bigLabel: { ...Type.headline, color: INK },
  climb: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, maxWidth: 380 },
  climbStep: { alignItems: 'center', width: 66, gap: 2 },
  climbName: { ...Type.caption, color: INK, ...webText },
  note: { marginTop: 8, padding: 14, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.12)', gap: 2 },
  noteTitle: { ...Type.headline, color: INK },
  noteText: { ...Type.callout, color: INK_MUTED },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.18)' },
  rowTop: { borderBottomColor: GOLD },
  rank: { ...Type.numeral, fontSize: 22, width: 26, color: GOLD },
  rowName: { ...Type.headline, flex: 1, color: INK },
  rowCount: { ...Type.numeral, fontSize: 16, color: INK_MUTED },
  tryRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(143,247,255,0.25)' },
  tryCopy: { flex: 1, minWidth: 0, gap: 2 },
  usedLink: { alignSelf: 'flex-start', paddingVertical: 4 },
  usedText: { ...Type.caption, color: NEON, fontWeight: '700' },
  pane: { gap: 10, padding: 18, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  question: { ...Type.title2, color: INK },
  choice: { paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: 'rgba(10,8,34,0.55)', borderWidth: 1, borderColor: 'rgba(143,247,255,0.55)' },
  choicePressed: { backgroundColor: 'rgba(143,247,255,0.25)', transform: [{ scale: 0.98 }] },
  choiceText: { ...Type.headline, color: INK, textAlign: 'center' },
  verdict: { ...Type.headline, color: INK_MUTED, marginTop: 10 },
  verdictRight: { color: '#7CFFB2' },
  stars: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  star: { padding: 4, borderRadius: 999 },
  starPressed: { transform: [{ scale: 0.9 }] },
  center: { textAlign: 'center' },
  suggestion: { ...Type.body, color: INK, minHeight: 96, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(143,247,255,0.45)', backgroundColor: 'rgba(10,8,34,0.55)', textAlignVertical: 'top' },
  error: { ...Type.callout, color: '#FFB4A8' },
  shatterBox: { position: 'absolute', top: 0, left: 0, overflow: 'visible' },
  nav: { flexDirection: 'row', justifyContent: 'space-between' },
});
