// The questions on the feed, one to a screen (owner, 2026-12-28; phones only): tap a Stamp a friend
// question and swipe from one to the next, like Instagram. Friends' stamps come first (older posts are
// loaded as you go), then the questions they got wrong while studying. Double tap likes a stamp, or stars a review
// question. Suggested friends and the team's short videos take turns between questions. Right moves on by itself, wrong waits. Nothing here earns XP. Rules: data/question-reel-rules.ts.
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Atmosphere } from '@/components/atmosphere/atmosphere';
import { LegacyBackground } from '@/components/experience/legacy-background';
import { AiExplain } from '@/components/learning/ai-explain';
import { QuestionFigure, QuestionImage } from '@/components/learning/figure-view';
import { QuestionReportLink } from '@/components/learning/question-report';
import { explainItem } from '@/components/question-card';
import { PersonAvatar } from '@/components/social/profile-card';
import { ReelVideoPage } from '@/components/social/reel-video';
import { ReelShareSheet } from '@/components/social/reel-share';
import { StumpComposer } from '@/components/social/stump-card';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { Type, type ThemeColors } from '@/constants/theme';
import { aiLessonForQuestion, courseNameForQuestion } from '@/data/ai-context';
import type { CommunityPost } from '@/data/community';
import { findLesson } from '@/data/curriculum';
import { withAlpha } from '@/data/experience-style';
import type { FeedSuggestions } from '@/data/feed-suggestions';
import { countPicks, stumpOptionPercentages } from '@/data/feed-suggestion-rules';
import { recordAnswer } from '@/data/learning/actions';
import { useLearning } from '@/data/learning/use-learning';
import { reviewReel } from '@/data/question-reel';
import { FEED_PAGE, MIN_ANSWERS, NEXT_AFTER_SECONDS, OLDER_POSTS_MAX, pageInView, pageTops, PEOPLE_ON_PAGE, peopleDue, pickVideo, type ReelAnswer, reelScore, saysSomething, scrollToExplanation, stampQueue, videoDue } from '@/data/question-reel-rules';
import type { ChoiceQuestion } from '@/data/questions';
import { loadShownVideos, REEL_VIDEOS, type ReelVideo, saveShownVideos } from '@/data/reel-videos';
import { personName, type SocialPerson } from '@/data/social';
import { toggleStar, useStarredIds } from '@/data/starred-questions';
import { answerStump, LETTERS, listStumpAnswers, loadStumpQuestion, stampCounts, stumpOptionOrder, type StumpAnswer } from '@/data/stumps';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { useCloseOnBack } from '@/lib/close-on-back';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';
import { routes } from '@/lib/routes';

type StampItem = { key: string; post: CommunityPost; question: ChoiceQuestion; before: StumpAnswer | null; /** Answers saved the old public way: the server's counts leave them out. */ old: number[] };
type Item = StampItem | { key: string; post: null; question: ChoiceQuestion };
/** Suggested friends between two questions. Chosen when the page is added, so nobody moves while someone is adding them. */
type PeoplePage = { key: string; people: FeedSuggestions['people'] };
/** One of the team's short videos between two questions. `shown`: the round so far, saved once it is on screen. */
type VideoPage = { key: string; video: ReelVideo; shown: string[] };
type Page = Item | PeoplePage | VideoPage;
const isQuestion = (page: Page): page is Item => 'question' in page;
const isVideo = (page: Page): page is VideoPage => 'video' in page;
type Reply = { pick: number; ok: boolean; counts: number[] | null; problem?: boolean; /** Answered before this opening. */ earlier?: boolean };

/** Loads the next older page of the feed: the posts I may see, how many were read, and whether there are more. */
export type LoadOlder = () => Promise<{ posts: CommunityPost[]; more: boolean }>;

export function QuestionReel({ tappedId, posts, ownId, people, suggestions, loadOlder, onLike, onComments, onAnswered, onClose, waiting }: {
  tappedId: string;
  posts: readonly CommunityPost[];
  ownId: string | null;
  people: readonly SocialPerson[];
  suggestions: FeedSuggestions;
  loadOlder: LoadOlder;
  onLike: (post: CommunityPost) => void;
  onComments: (post: CommunityPost) => void;
  /** An answer given here, so the card on the feed shows it too. */
  onAnswered: (postId: string, answer: StumpAnswer) => void;
  onClose: () => void;
  /** Something is open on top (the comments): do not move on by itself. */
  waiting: boolean;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const experience = useExperience();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const { bankIdeas } = useLearning();
  const starred = useStarredIds();
  useCloseOnBack(true, onClose);

  const [items, setItems] = useState<Page[]>([]);
  const [finished, setFinished] = useState(false);
  const [round, setRound] = useState(0);
  const [page, setPage] = useState(0);
  const [height, setHeight] = useState(0);
  const [replies, setReplies] = useState<Record<string, Reply>>({});
  /** Options tapped but not checked yet: they can still be changed. */
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [given, setGiven] = useState<ReelAnswer[]>([]);
  const [held, setHeld] = useState<ReadonlySet<string>>(new Set());
  const [aiOpen, setAiOpen] = useState<string | null>(null);
  const [sending, setSending] = useState<ChoiceQuestion | null>(null);
  const [heart, setHeart] = useState(0);

  /** The team's videos seen this time round, so each comes once before any comes again. */
  const videosShown = useRef<string[]>([]);
  useEffect(() => { void loadShownVideos().then((shown) => { videosShown.current = shown; }); }, []);
  /** Sound is off until it is turned on, then stays on for the next videos of this opening. */
  const [videoSound, setVideoSound] = useState(false);
  const [sharing, setSharing] = useState<ReelVideo | null>(null);

  const scroller = useRef<ScrollView>(null);
  const heights = useRef(new Map<string, number>());
  const scrolled = useRef(0);
  const pool = useRef<CommunityPost[]>(stampQueue(posts, tappedId, ownId));
  const older = useRef({ left: OLDER_POSTS_MAX, more: true });
  const filling = useRef(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  // ─── What comes next ───────────────────────────────────────────────
  // A few at a time, so an answer or an older post is only read when someone swipes that far.
  const shown = useRef(new Set<string>());
  const fill = useCallback(async () => {
    if (filling.current) return;
    filling.current = true;
    try {
      for (let added = 0; added < 3 && alive.current;) {
        const post = pool.current.shift();
        if (post?.stump) {
          const question = await loadStumpQuestion(post.stump.qid);
          if (!question || shown.current.has(question.id)) continue;
          const answers = await listStumpAnswers(post.id, post.author_id).catch(() => [] as StumpAnswer[]);
          const before = answers.find((answer) => answer.userId === ownId) ?? null;
          if (before && post.id !== tappedId) continue;
          shown.current.add(question.id);
          added += 1;
          if (alive.current) setItems((list) => [...list, { key: post.id, post, question, before, old: answers.filter((answer) => answer.old).map((answer) => answer.pick) }]);
        } else if (older.current.more && older.current.left > 0) {
          const next = await loadOlder().catch(() => ({ posts: [], more: false }));
          older.current = { left: older.current.left - FEED_PAGE, more: next.more };
          pool.current.push(...next.posts.filter((item) => item.stump && item.author_id !== ownId));
        } else {
          const reviews = await reviewReel({ bankIdeas, skip: shown.current }).catch(() => []);
          if (alive.current) {
            setItems((list) => [...list, ...reviews.map((question) => ({ key: `review:${question.id}`, post: null, question }))]);
            setFinished(true);
          }
          return;
        }
      }
    } finally {
      filling.current = false;
      if (alive.current) setRound((count) => count + 1); // someone may already be at the end
    }
  }, [bankIdeas, loadOlder, ownId, tappedId]);
  useEffect(() => {
    if (!finished && items.length - page <= 2) void fill();
  }, [fill, finished, items.length, page, round]);

  // ─── Answering ─────────────────────────────────────────────────────
  const here = items[page];
  const current = here && isQuestion(here) ? here : undefined;
  const friendsPage = here && 'people' in here ? here : undefined;
  const videoPage = here && isVideo(here) ? here : undefined;
  useEffect(() => { if (videoPage) void saveShownVideos(videoPage.shown); }, [videoPage]);
  const reply = current ? replies[current.key] : undefined;

  const loadCounts = useCallback(async (item: StampItem) => {
    if (!ownId) return;
    const size = item.question.options.length;
    const counts = await stampCounts(ownId, { postId: item.post.id }, size, false).catch(() => null);
    if (!counts || !alive.current) return;
    const old = countPicks(item.old, size);
    setReplies((all) => (all[item.key] ? { ...all, [item.key]: { ...all[item.key], counts: counts.map((count, index) => count + old[index]) } } : all));
  }, [ownId]);

  const save = useCallback(async (item: Item, pick: number) => {
    try {
      if (!item.post) {
        await recordAnswer(item.question, pick, 'review');
        return;
      }
      const answer = await answerStump(item.post.id, item.question, pick, item.post.author_id);
      onAnswered(item.post.id, answer);
      if (alive.current) setReplies((all) => ({ ...all, [item.key]: { pick: answer.pick, ok: answer.ok, counts: null } }));
      await loadCounts(item);
    } catch {
      if (alive.current) setReplies((all) => ({ ...all, [item.key]: { ...all[item.key], problem: true } }));
    }
  }, [loadCounts, onAnswered]);

  const putAfter = (key: string, page: Page) => setItems((list) => {
    const at = list.findIndex((entry) => entry.key === key);
    return [...list.slice(0, at + 1), page, ...list.slice(at + 1)];
  });

  function check(item: Item) {
    const pick = picked[item.key];
    if (replies[item.key] || pick === undefined) return;
    const ok = pick === item.question.answer;
    (ok ? correctFeedback : wrongFeedback)();
    setReplies((all) => ({ ...all, [item.key]: { pick, ok, counts: null } }));
    setGiven((all) => [...all, { key: item.key, ok, review: !item.post }]);
    void save(item, pick);
    // Suggested friends: asked for at the first answer (the list is kept for three days), then a page of them now and then.
    suggestions.want();
    const answered = given.length + 1;
    if (Platform.OS === 'web' && videoDue(answered)) {
      const next = pickVideo(REEL_VIDEOS.map((video) => video.id), videosShown.current);
      const video = REEL_VIDEOS.find((entry) => entry.id === next?.id);
      if (next && video) {
        videosShown.current = next.shown;
        putAfter(item.key, { key: `video:${answered}`, video, shown: next.shown });
      }
    }
    if (!peopleDue(answered)) return;
    setItems((list) => {
      const seen = new Set(list.flatMap((entry) => ('people' in entry ? entry.people.map((person) => person.userId) : [])));
      const next = suggestions.people.filter((person) => !seen.has(person.userId) && !suggestions.followed.includes(person.userId)).slice(0, PEOPLE_ON_PAGE);
      const at = list.findIndex((entry) => entry.key === item.key);
      return next.length ? [...list.slice(0, at + 1), { key: `people:${answered}`, people: next }, ...list.slice(at + 1)] : list;
    });
  }

  // The tapped question may have been answered before: it opens with its answer showing.
  const first = items[0];
  useEffect(() => {
    if (!first || !isQuestion(first) || !first.post || !first.before) return;
    const { pick, ok } = first.before;
    queueMicrotask(() => {
      setReplies((all) => (all[first.key] ? all : { ...all, [first.key]: { pick, ok, counts: null, earlier: true } }));
      void loadCounts(first);
    });
  }, [first, loadCounts]);

  // ─── Moving between questions ──────────────────────────────────────
  // By key, because a page of friends can be put in between.
  const topsOf = useCallback(() => pageTops([...items.map((item) => heights.current.get(item.key) ?? 0), 0]), [items]);
  const goTo = useCallback((index: number) => {
    const y = topsOf()[index];
    if (y !== undefined) scroller.current?.scrollTo({ y, animated: !reduceMotion });
  }, [reduceMotion, topsOf]);
  /** Brings the Check button or the explanation into view. */
  function reveal(index: number, optionsTop: number, boxBottom: number) {
    const y = scrollToExplanation({ pageTop: topsOf()[index] ?? 0, optionsTop, boxBottom, height });
    if (index === page && y > scrolled.current) scroller.current?.scrollTo({ y, animated: !reduceMotion });
  }
  const counting = Boolean(current && reply?.ok && !reply.earlier && !reply.problem && !held.has(current.key) && !waiting && !sending && aiOpen !== current.key);
  const hold = () => { if (counting && current) setHeld((all) => new Set(all).add(current.key)); };

  const score = reelScore(given);
  const missed = items.filter(isQuestion).filter((item) => given.some((answer) => answer.key === item.key && !answer.ok));
  const friend = current?.post ? people.find((person) => person.userId === current.post.author_id) : undefined;
  const live = current?.post ? posts.find((post) => post.id === current.post.id) ?? current.post : null;
  const from = !current ? '' : !current.post ? 'Time to review' : friend ? personName(friend) : current.post.author_name ? `@${current.post.author_name}` : 'A learner';

  function doubleTap(item: Item) {
    setHeart((count) => count + 1);
    if (!item.post) { if (!starred.has(item.question.id)) void toggleStar(item.question.id).catch(() => undefined); }
    else if (live && !live.my_reaction) onLike(live);
  }

  return (
    <Modal visible animationType={reduceMotion ? 'none' : 'slide'} onRequestClose={onClose} statusBarTranslucent>
      <View style={[styles.root, { paddingTop: insets.top }]} onTouchStart={hold} accessibilityViewIsModal>
        {/* The same page background as the rest of the app, in the theme the learner chose. */}
        {experience === 'originate' ? <Atmosphere mood="calm" /> : <LegacyBackground />}
        <View style={styles.top}>
          <Interactive onPress={onClose} accessibilityRole="button" accessibilityLabel="Back to the feed" style={styles.close}><Icon name="close" size={22} color={colors.text} /></Interactive>
          {current ? (
            <>
              {current.post ? <PersonAvatar uid={current.post.author_id} uri={friend?.avatarUrl ?? null} name={from.replace('@', '')} size={38} /> : <View style={styles.reviewMark}><Icon name="reinforce" size={18} color={colors.onPrimary} /></View>}
              <View style={styles.who}>
                <Text style={styles.name} numberOfLines={1}>{from}</Text>
                <Text style={styles.concept} numberOfLines={1}>{current.question.concept}</Text>
              </View>
              <Text style={styles.streak} accessibilityLabel={`${score.streak} right in a row`}>🔥 {score.streak}</Text>
            </>
          ) : null}
          {friendsPage ? <View style={styles.who}><Text style={styles.name}>Suggested friends</Text><Text style={styles.concept}>More friends, more questions</Text></View> : null}
          {videoPage ? <View style={styles.who}><Text style={styles.name}>From the GrAte Apex team</Text><Text style={styles.concept} numberOfLines={1}>{videoPage.video.title}</Text></View> : null}
        </View>

        <View style={styles.stage} onLayout={(event) => setHeight(event.nativeEvent.layout.height)}>
          {height > 0 ? (
            <ScrollView
              ref={scroller}
              style={[styles.scroll, SNAP]}
              showsVerticalScrollIndicator={false}
              scrollEventThrottle={32}
              keyboardShouldPersistTaps="handled"
              onScroll={(event) => {
                scrolled.current = event.nativeEvent.contentOffset.y;
                setPage(pageInView(topsOf(), scrolled.current, height));
              }}
            >
              {items.map((item, index) => (
                <View key={item.key} style={[{ minHeight: height }, SNAP_PAGE]} onLayout={(event) => { heights.current.set(item.key, event.nativeEvent.layout.height); }}>
                  {isQuestion(item) ? <QuestionPage
                    item={item}
                    reply={replies[item.key]}
                    wide={aiOpen === item.key}
                    picked={picked[item.key]}
                    onChoose={(pick) => setPicked((all) => ({ ...all, [item.key]: pick }))}
                    onDoubleTap={() => doubleTap(item)}
                    onRetry={() => { const last = replies[item.key]; if (last) { setReplies((all) => ({ ...all, [item.key]: { ...last, problem: false } })); void save(item, last.pick); } }}
                    onAi={(open) => setAiOpen(open ? item.key : null)}
                    onLesson={onClose}
                    onCheck={() => check(item)}
                    onReveal={(optionsTop, boxBottom) => reveal(index, optionsTop, boxBottom)}
                  /> : isVideo(item) ? <ReelVideoPage video={item.video} height={height} active={index === page && !waiting && !sharing} near={Math.abs(index - page) <= 1} sound={videoSound} onSound={setVideoSound} signedIn={Boolean(ownId)} onShare={() => setSharing(item.video)} onHeart={() => setHeart((count) => count + 1)} /> : <FriendsPage people={item.people} suggestions={suggestions} />}
                </View>
              ))}
              {/* A new page each time questions arrive: they go in above it, and a browser that is resting on it (while the
                  first question loads, always) keeps showing the page it snapped to, so it skipped them (owner, 2026-12-28). */}
              <View key={`end:${items.length}`} style={[styles.end, { minHeight: height }, SNAP_PAGE]}>
                {finished ? <CaughtUp score={score} missed={missed} onClose={onClose} /> : <Text style={styles.hint}>Finding your next question…</Text>}
              </View>
            </ScrollView>
          ) : null}
          {current && aiOpen !== current.key ? (
            <View style={styles.rail} pointerEvents="box-none">
              {live ? (
                <>
                  <RailButton icon="heart" on={Boolean(live.my_reaction)} colour={colors.error} text={String(live.reactions)} label={live.my_reaction ? 'Unlike this question' : 'Like this question'} onPress={() => onLike(live)} />
                  <RailButton icon="comment" text={String(live.comments)} label={`Comments, ${live.comments}`} onPress={() => onComments(live)} />
                </>
              ) : (
                <RailButton icon="star" on={starred.has(current.question.id)} colour={colors.accentText} text={starred.has(current.question.id) ? 'Saved' : 'Save'} label={starred.has(current.question.id) ? 'Remove the star from this question' : 'Star this question'} onPress={() => void toggleStar(current.question.id).catch(() => undefined)} />
              )}
              <RailButton icon="share" text="Send" label="Send this question to a friend" onPress={() => setSending(current.question)} />
            </View>
          ) : null}
          <Burst count={heart} star={Boolean(current && !current.post)} />
        </View>

        <View style={[styles.foot, { paddingBottom: 12 + insets.bottom }]}>
          {counting && current ? <Countdown key={current.key} onDone={() => goTo(page + 1)} /> : friendsPage || videoPage ? <Text style={styles.hint}>Swipe up for the next question</Text> : current ? <Text style={styles.hint}>{reply ? 'Swipe up for the next question' : 'Swipe up to skip'}</Text> : null}
        </View>
      </View>
      <StumpComposer question={sending} onClose={() => setSending(null)} />
      <ReelShareSheet video={sharing} onClose={() => setSharing(null)} />
    </Modal>
  );
}

/** One question. Longer than the screen, it scrolls to its end first and the next swipe moves on. */
function QuestionPage({ item, reply, picked, wide, onChoose, onDoubleTap, onRetry, onAi, onLesson, onCheck, onReveal }: {
  item: Item; reply: Reply | undefined; /** Tapped, not checked yet. */ picked: number | undefined; /** The AI explanation takes the whole width. */ wide: boolean;
  onChoose: (pick: number) => void; onDoubleTap: () => void; onRetry: () => void; onAi: (open: boolean) => void; onLesson: () => void;
  onCheck: () => void;
  /** The Check button or the explanation has appeared: where the options start and where it ends, on this page. */
  onReveal: (optionsTop: number, boxBottom: number) => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { question } = item;
  const order = useMemo(() => stumpOptionOrder(question), [question]);
  const lastTap = useRef(0);
  const optionsTop = useRef(0);
  const explained = useRef(false);
  const tap = () => {
    const now = Date.now();
    if (now - lastTap.current < 320) { lastTap.current = 0; onDoubleTap(); } else lastTap.current = now;
  };
  const total = reply?.counts?.reduce((sum, count) => sum + count, 0) ?? 0;
  const shares = reply?.counts && total >= MIN_ANSWERS ? stumpOptionPercentages(reply.counts) : null;
  const lessonId = question.lessonId;
  const lessonLink = lessonId ? (findLesson(lessonId) ? routes.lesson(lessonId) : routes.legacyLesson(lessonId)) : null;
  return (
    <View style={styles.page}>
      <Pressable onPress={tap} accessible={false} style={NO_SELECT}>
        {item.post?.stump?.note ? <Text style={styles.note}>“{item.post.stump.note}”</Text> : null}
        <Text style={styles.prompt} accessibilityRole="header">{question.prompt}</Text>
      </Pressable>
      {question.figure ? <View style={styles.picture}><QuestionFigure figure={question.figure} revealed={Boolean(reply)} /></View> : question.image ? <View style={styles.picture}><QuestionImage src={question.image} label={question.prompt} credit={question.imageCredit} /></View> : null}
      <View style={[styles.column, wide && styles.columnWide]} onLayout={(event) => { optionsTop.current = event.nativeEvent.layout.y; }}>
        {order.map((index, position) => {
          const right = Boolean(reply) && index === question.answer;
          const wrong = Boolean(reply) && reply?.pick === index && !right;
          const share = shares?.[index];
          return (
            <Interactive
              key={index}
              disabled={Boolean(reply)}
              dimDisabled={false}
              onPress={() => onChoose(index)}
              accessibilityRole="radio"
              accessibilityState={{ checked: reply ? reply.pick === index : picked === index }}
              accessibilityLabel={`Option ${LETTERS[position]}: ${question.options[index]}${right ? '. Correct answer' : wrong ? '. Your answer, wrong' : !reply && picked === index ? '. Chosen' : ''}${share === undefined ? '' : `. ${share}% chose this`}`}
              style={[styles.option, !reply && picked === index && styles.optionPicked, right && styles.optionRight, wrong && styles.optionWrong]}
            >
              {reply ? <View style={[styles.bar, right && styles.barRight, wrong && styles.barWrong, { width: share === undefined ? (right || wrong ? '100%' : 0) : `${share}%` }]} /> : null}
              <Text style={styles.letter}>{LETTERS[position]}</Text>
              <Text style={styles.optionText}>{withoutLetter(question.options[index], LETTERS[position])}</Text>
              {share === undefined ? null : <Text style={styles.share}>{share}%</Text>}
              {right || wrong ? <Icon name={right ? 'check' : 'close'} size={16} color={right ? colors.successText : colors.error} /> : null}
            </Interactive>
          );
        })}
        {!reply && picked !== undefined ? (
          <View onLayout={(event) => { const { y, height } = event.nativeEvent.layout; onReveal(optionsTop.current, optionsTop.current + y + height); }}>
            <Button label="Check answer" fullWidth onPress={onCheck} />
          </View>
        ) : null}
        {reply && item.post && reply.counts ? <Text style={styles.answers}>{total >= MIN_ANSWERS ? `${total} people have answered` : 'You’re one of the first to answer'}</Text> : null}
        {reply?.problem ? (
          <View style={styles.box}>
            <Text style={styles.boxText}>Your answer was not saved. Check your connection.</Text>
            <Button label="Try again" size="sm" variant="secondary" onPress={onRetry} style={styles.start} />
          </View>
        ) : null}
        {reply ? (
          <View
            style={styles.box}
            accessibilityLiveRegion="polite"
            onLayout={(event) => {
              if (explained.current || reply.earlier) return;
              explained.current = true;
              const { y, height } = event.nativeEvent.layout;
              onReveal(optionsTop.current, optionsTop.current + y + height);
            }}
          >
            <Text style={[styles.verdict, reply.ok ? styles.rightText : styles.wrongText]}>{reply.ok ? 'Correct.' : 'Not quite.'}</Text>
            {reply.ok ? null : (
              <>
                <Text style={styles.boxText}><Text style={styles.boxLabel}>You answered: </Text>{question.options[reply.pick]}</Text>
                <Text style={styles.boxText}><Text style={styles.boxLabel}>Correct answer: </Text>{question.options[question.answer]}</Text>
              </>
            )}
            {saysSomething(question.explanation) ? <Text style={styles.boxText}>{question.explanation}</Text> : null}
            {question.takeaway ? <Text style={styles.boxText}><Text style={styles.boxLabel}>Remember: </Text>{question.takeaway}</Text> : null}
            <AiExplain item={explainItem(question, reply.pick)} getLesson={() => aiLessonForQuestion(question)} label="Explain with AI" onOpenChange={onAi} />
            {lessonLink ? (
              <Interactive onPress={() => { onLesson(); router.push(lessonLink); }} accessibilityRole="link" style={styles.link}><Text style={styles.linkText}>Read this in the lesson</Text></Interactive>
            ) : null}
            <QuestionReportLink question={question} place={courseNameForQuestion(question) ?? 'Feed questions'} />
          </View>
        ) : null}
      </View>
      <Pressable onPress={tap} accessible={false} style={styles.empty} />
    </View>
  );
}

/** Some options are written with their letter ("A. Both are true"), which is already beside them. */
const withoutLetter = (option: string, letter: string) => (option.startsWith(`${letter}. `) ? option.slice(3) : option);

function RailButton({ icon, text, label, on = false, colour, onPress }: { icon: IconName; text: string; label: string; on?: boolean; colour?: string; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <Interactive onPress={onPress} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: on }} style={styles.railButton}>
      <Icon name={icon} size={27} color={on && colour ? colour : colors.text} filled={on} />
      <Text style={styles.railText}>{text}</Text>
    </Interactive>
  );
}

/** People to follow, between two questions. */
function FriendsPage({ people, suggestions }: { people: FeedSuggestions['people']; suggestions: FeedSuggestions }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.friends}>
      <Text style={styles.caughtTitle} accessibilityRole="header">People you may know</Text>
      <Text style={styles.hint}>Add some, or swipe up to carry on.</Text>
      {people.map((person) => {
        const name = personName(person);
        const done = suggestions.followed.includes(person.userId);
        return (
          <View key={person.userId} style={styles.friend}>
            <PersonAvatar uid={person.userId} uri={person.avatarUrl} name={name} size={46} />
            <View style={styles.who}>
              <Text style={styles.name} numberOfLines={1}>{name}</Text>
              <Text style={styles.concept} numberOfLines={1}>{person.reason ?? 'Suggested for you'}</Text>
            </View>
            <Button
              label={done ? 'Following' : person.relationship === 'incoming' ? 'Follow back' : 'Follow'}
              size="sm"
              variant={done ? 'secondary' : 'primary'}
              disabled={done}
              onPress={() => void suggestions.follow(person.userId)}
              accessibilityLabel={done ? `Following ${name}` : `Follow ${name}`}
            />
          </View>
        );
      })}
    </View>
  );
}

/** The heart (or star) of a double tap. */
function Burst({ count, star }: { count: number; star: boolean }) {
  const styles = useThemedStyles(createStyles);
  const reduceMotion = useReducedMotion();
  const size = useSharedValue(0);
  useEffect(() => {
    if (!count) return;
    size.value = reduceMotion
      ? withSequence(withTiming(1, { duration: 1 }), withDelay(500, withTiming(0, { duration: 1 })))
      : withSequence(withSpring(1, { damping: 9, stiffness: 220 }), withDelay(300, withTiming(0, { duration: 180 })));
  }, [count, size, reduceMotion]);
  const motion = useAnimatedStyle(() => ({ opacity: Math.min(1, size.value * 2), transform: [{ scale: size.value }] }));
  return <Animated.View pointerEvents="none" style={[styles.burst, motion]}><Text style={styles.burstText}>{star ? '⭐' : '❤️'}</Text></Animated.View>;
}

/** The line that fills before the next question comes. */
function Countdown({ onDone }: { onDone: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [left, setLeft] = useState(NEXT_AFTER_SECONDS);
  const line = useSharedValue(0);
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; }, [onDone]);
  useEffect(() => { line.value = withTiming(1, { duration: NEXT_AFTER_SECONDS * 1000, easing: Easing.linear }); }, [line]);
  useEffect(() => {
    const timer = setTimeout(() => (left > 1 ? setLeft(left - 1) : done.current()), 1000);
    return () => clearTimeout(timer);
  }, [left]);
  const fill = useAnimatedStyle(() => ({ width: `${line.value * 100}%` }));
  return (
    <View style={styles.countdown}>
      <View style={styles.track}><Animated.View style={[styles.trackFill, fill]} /></View>
      <Text style={styles.hint}>Next question in {left}s · touch to stay</Text>
    </View>
  );
}

function CaughtUp({ score, missed, onClose }: { score: ReturnType<typeof reelScore>; missed: readonly Item[]; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.caught}>
      <Text style={styles.party}>🎉</Text>
      <Text style={styles.caughtTitle} accessibilityRole="header">You’re all caught up</Text>
      <Text style={styles.concept}>{score.done === 1 ? '1 question done' : `${score.done} questions done`}</Text>
      {score.done ? (
        <View style={styles.stats}>
          {[[String(score.right), 'right'], [`🔥 ${score.best}`, 'best streak'], [String(score.reviews), 'reviews done']].map(([value, label]) => (
            <View key={label} style={styles.stat}><Text style={styles.statValue}>{value}</Text><Text style={styles.railText}>{label}</Text></View>
          ))}
        </View>
      ) : null}
      <Button label="Back to the feed" variant="gold" onPress={onClose} style={styles.stretch} />
      {missed.length ? (
        <Interactive onPress={() => setOpen(!open)} accessibilityRole="button" accessibilityState={{ expanded: open }} style={styles.missedButton}><Text style={styles.name}>{open ? 'Hide' : 'See'} the {missed.length === 1 ? 'one' : missed.length} you missed</Text></Interactive>
      ) : null}
      {open ? missed.map(({ key, question }) => (
        <View key={key} style={[styles.box, styles.stretch]}>
          <Text style={styles.boxLabel}>{question.prompt}</Text>
          <Text style={[styles.boxText, styles.rightText]}>{question.options[question.answer]}</Text>
          {saysSomething(question.explanation) ? <Text style={styles.boxText}>{question.explanation}</Text> : null}
        </View>
      )) : null}
    </View>
  );
}

const SNAP = Platform.OS === 'web' ? webStyle({ scrollSnapType: 'y mandatory', overscrollBehavior: 'contain', overflowAnchor: 'none', touchAction: 'pan-y' }) : null;
const SNAP_PAGE = Platform.OS === 'web' ? webStyle({ scrollSnapAlign: 'start', scrollSnapStop: 'always' }) : null;
const NO_SELECT = Platform.OS === 'web' ? webStyle({ userSelect: 'none', cursor: 'default' }) : null;

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    top: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 60, paddingHorizontal: 12 },
    close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    reviewMark: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    who: { flex: 1, minWidth: 0 },
    name: { fontSize: 15.5, lineHeight: 21, fontWeight: '700', color: colors.text },
    concept: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    streak: { fontSize: 17, fontWeight: '800', color: colors.accentText, paddingRight: 6 },
    stage: { flex: 1, minHeight: 0 },
    scroll: { flex: 1 },
    page: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 14 },
    note: { fontSize: 14.5, lineHeight: 21, color: colors.textSecondary, marginBottom: 8 },
    prompt: { ...Type.title2, color: colors.text, paddingBottom: 18 },
    picture: { borderRadius: 14, overflow: 'hidden', backgroundColor: colors.surfaceElevated, marginBottom: 14, marginRight: 62, padding: 8 },
    column: { gap: 10, paddingRight: 62 },
    columnWide: { paddingRight: 0 },
    option: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 11, borderWidth: 1.5, borderColor: colors.border, borderRadius: 14, backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 10, overflow: 'hidden' },
    optionPicked: { borderColor: colors.primaryText, borderWidth: 2, backgroundColor: withAlpha(colors.primary, 0.14) },
    optionRight: { borderColor: colors.success },
    optionWrong: { borderColor: colors.error },
    bar: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: withAlpha(colors.primary, 0.16) },
    barRight: { backgroundColor: withAlpha(colors.success, 0.26) },
    barWrong: { backgroundColor: withAlpha(colors.error, 0.22) },
    letter: { fontSize: 15, fontWeight: '700', color: colors.textSecondary },
    optionText: { flex: 1, fontSize: 15.5, lineHeight: 21, color: colors.text },
    share: { fontSize: 14, fontWeight: '700', color: colors.text },
    answers: { fontSize: 12.5, color: colors.textSecondary },
    box: { gap: 7, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceElevated },
    verdict: { ...Type.headline },
    rightText: { color: colors.successText },
    wrongText: { color: colors.error },
    boxText: { fontSize: 15, lineHeight: 22, color: colors.text },
    boxLabel: { fontSize: 15, lineHeight: 22, fontWeight: '700', color: colors.text },
    start: { alignSelf: 'flex-start' },
    link: { minHeight: 40, justifyContent: 'center', alignSelf: 'flex-start' },
    linkText: { fontSize: 14, fontWeight: '700', color: colors.primaryText },
    empty: { flexGrow: 1, minHeight: 60 },
    rail: { position: 'absolute', right: 6, bottom: 8, alignItems: 'center', gap: 8 },
    railButton: { width: 56, minHeight: 52, alignItems: 'center', justifyContent: 'center', gap: 2 },
    railText: { fontSize: 12, color: colors.text, textAlign: 'center' },
    burst: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
    burstText: { fontSize: 96, lineHeight: 120 },
    foot: { minHeight: 52, paddingTop: 8, paddingHorizontal: 18, justifyContent: 'center' },
    countdown: { gap: 7 },
    track: { height: 5, borderRadius: 3, overflow: 'hidden', backgroundColor: colors.track },
    trackFill: { height: 5, borderRadius: 3, backgroundColor: colors.accent },
    hint: { fontSize: 13.5, lineHeight: 19, textAlign: 'center', color: colors.textSecondary },
    friends: { flexGrow: 1, justifyContent: 'center', gap: 10, padding: 16 },
    friend: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 12 },
    end: { justifyContent: 'center', padding: 20 },
    caught: { alignItems: 'center', gap: 8 },
    party: { fontSize: 72, lineHeight: 92 },
    caughtTitle: { ...Type.title1, color: colors.text, textAlign: 'center' },
    stats: { flexDirection: 'row', gap: 9, marginVertical: 18, alignSelf: 'stretch' },
    stat: { flex: 1, alignItems: 'center', gap: 3, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingVertical: 14 },
    statValue: { fontSize: 21, fontWeight: '800', color: colors.text },
    stretch: { alignSelf: 'stretch' },
    missedButton: { minHeight: 48, justifyContent: 'center' },
  });
}
