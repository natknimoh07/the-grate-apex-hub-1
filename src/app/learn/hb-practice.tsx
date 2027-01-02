import { type Href, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BoostChip } from '@/components/boost-chip';
import { useHoldBoostOffer } from '@/components/boost-offer';
import { BackLink } from '@/components/learning/nav-bits';
import { Arena, Countdown, Rule } from '@/components/learning/apex-arena';
import { ApexDone, ApexRun, type ApexStats } from '@/components/learning/apex-run';
import { ApexWordmark } from '@/components/motion/apex-wordmark';
import { type FeedbackMode, QuestionSession, type SessionProgress, type SessionResult } from '@/components/learning/question-session';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { ARENA_COLORS } from '@/data/battle-arena-colors';
import { deleteQuizDraft, getQuizDraft, type QuizDraft, saveQuizDraft } from '@/data/quiz-drafts';
import { Pill } from '@/components/ui/pill';
import { Screen } from '@/components/ui/screen';
import { ErrorScreen, LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { setPendingXpReward } from '@/components/xp-toast';
import { Type, type ThemeColors } from '@/constants/theme';
import { tickAnswerQuests } from '@/data/answer-quests';
import { markQuest } from '@/data/daily-quest';
import { APEX } from '@/data/learning/apex';
import { withBoost } from '@/data/learning/powerups';
import { XP_RULES } from '@/data/learning/xp-rules';
import { HB1_PAPER_MOCKS, PAPER_MOCK_MINUTES, pickHb1PaperMock } from '@/data/paper-mock-rules';
import { bankHasAll, bankQuestions, buildPractice, legacyCourse, lessonQuestionTest, loadLegacyBank, loadLegacyLessonList, toQuestion } from '@/data/legacy-study';
import { shuffleSeeded, isPracticeOnly } from '@/data/legacy-questions';
import { lessonSourceTest, modeSettings, modeTitle, parsePracticeMode, rotationPool } from '@/data/practice-modes';
import { baseIdsOf, drawFromPool, inDrawOrder, loadSeenPools, markSeen, missedBaseIds, poolState, recallDraw, rememberDraw, rotationNote, savePoolState } from '@/data/question-rotation';
import { getQuestionHistory } from '@/data/question-history';
import { pastTopicTitle } from '@/data/past-question-topics';
import { loadPastQuestions } from '@/data/past-questions';
import { loadPrePost, percentOf, savePrePost } from '@/data/prepost';
import { buildLocalPractice, hb2LessonById, hb2Sets } from '@/data/hb2-study';
import { legacyQuestionMemory, legacyReviewFor } from '@/data/legacy-review';
import { useQuestionHistory } from '@/data/question-history';
import { getLessonQuizBank } from '@/data/curriculum';
import { awardXp } from '@/data/progress';
import { isAnswerComplete, isAnswerCorrect, type Question } from '@/data/questions';
import { recordQuizAttempt } from '@/data/quiz-history';
import { useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';
import { friendlyError } from '@/lib/errors';

// /learn/hb-practice?course=…[&lesson=…|&set=…][&apex=1] — practice from an
// original course's question bank: a lesson's own questions, one of the
// original quiz sets, or the whole course. Questions come as multiple choice,
// type-the-answer, true/false and matching. Apex Challenge: 10 seconds a
// question, as in this app's Apex Challenge.
export default function LegacyPracticeScreen() {
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  return <LegacyPracticeAttempt key={param(params.attempt) ?? 'first'} />;
}

function LegacyPracticeAttempt() {
  const styles = useThemedStyles(createStyles);

  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const course = legacyCourse(param(params.course));
  const paramKey = JSON.stringify(params);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const practice = useMemo(() => parsePracticeMode((key) => param(params[key])), [paramKey]);
  const settings = modeSettings(practice);
  const apex = practice.kind === 'apex';
  const lessonId = practice.kind === 'lesson' ? practice.lessonId : undefined;
  const setId = practice.kind === 'set' ? practice.setId : undefined;
  const review = practice.kind === 'review' ? practice.which : null;
  const history = useQuestionHistory();
  const [reviewIds] = useState(() => (review && course ? new Set(legacyReviewFor(course.id, legacyQuestionMemory(history), Date.now())[review]) : null));
  // Where this practice was started, and goes back to: a past paper or topic to Apex High Yield, the rest to the course.
  const highYield = course && (practice.kind === 'pastTopic' || (practice.kind === 'set' && practice.exam));
  const home: Href = highYield ? routes.highYield(course.id) : routes.legacyCourse(course?.id);
  const homeLabel = highYield ? 'Back to Apex High Yield' : 'Back to the course';
  const attempt = param(params.attempt) ?? 'first';
  const [runId] = useState(() => `${Date.now().toString(36)}:${Math.random().toString(36).slice(2)}`);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<FeedbackMode>(settings.feedback);
  const [result, setResult] = useState<{ correct: number; total: number; xp: number; pre?: number | null; missed: Question[] } | null>(null);
  // "Review mistakes": a second round with only the questions just got wrong.
  const [reviewing, setReviewing] = useState<{ round: number; questions: Question[] } | null>(null);
  const [apexStats, setApexStats] = useState<ApexStats | null>(null);
  const [apexXp, setApexXp] = useState<number | null>(null);
  // "Pick up where you left off": which questions of this set you have already answered (data/question-rotation.ts).
  const [rotationText, setRotationText] = useState<string | null>(null);
  const rotation = useRef<{ key: string; poolIds: string[]; marked: Set<string> } | null>(null);
  const dealt = useRef<QuizDraft['draw']>(undefined);
  // Apex Challenge: the arena intro, then 3 · 2 · 1 · GO, then the run (as on the Apex Challenge screen).
  const [apexPhase, setApexPhase] = useState<'intro' | 'countdown' | 'run'>(apex ? 'intro' : 'run');
  const [count, setCount] = useState<number>(APEX.countdownSeconds);
  useHoldBoostOffer(apex && apexPhase !== 'intro');
  useEffect(() => {
    if (apexPhase !== 'countdown') return;
    const timer = setTimeout(() => {
      if (count <= 1) setApexPhase('run');
      else setCount(count - 1);
    }, 800);
    return () => clearTimeout(timer);
  }, [apexPhase, count]);
  // Mock exams are the same paper every time; everything else is new each attempt.
  const seed = useMemo(() => `${course?.id}:${settings.key}:${settings.fixed ? 'fixed' : attempt}`, [course?.id, settings.key, settings.fixed, attempt]);

  useEffect(() => {
    if (!course) return;
    let live = true;
    const fail = (message: string) => { if (live) setError(message); };
    (async () => {
      // The pre-test's questions are left out of the post-test.
      const before = practice.kind === 'prepost' && practice.phase === 'post' ? new Set((await loadPrePost(course.id)).pre?.ids ?? []) : null;
      const take = (size: number) => (settings.count === Infinity ? size : Math.min(settings.count, size));
      // Resuming: the questions dealt when the practice was saved.
      const resume = param(params.continue) === '1' && !apex ? (await getQuizDraft(`hb:${course.id}:${settings.key}`).catch(() => null))?.draw : undefined;
      // Questions you have not answered yet come first; when a whole set has been answered, a new round starts with the missed ones.
      const poolName = !reviewIds && !before ? rotationPool(practice) : null;
      const rotateKey = poolName ? `${course.id}:${poolName}` : null;
      const rotate = async <T,>(pool: readonly T[], size: number, idOf: (item: T) => string): Promise<T[] | null> => {
        if (!rotateKey) return null;
        await loadSeenPools();
        const asked = size >= pool.length ? Infinity : size;
        const recalled = resume?.ids ?? (await recallDraw(seed));
        const kept = recalled ? inDrawOrder(recalled, pool, idOf) : [];
        rotation.current = { key: rotateKey, poolIds: pool.map(idOf), marked: new Set() };
        if (kept.length) {
          setRotationText('Carrying on where you stopped.');
          return kept;
        }
        const missed = missedBaseIds(getQuestionHistory());
        const wrapped = pool.map((item) => ({ id: idOf(item), item }));
        const draw = drawFromPool({ pool: wrapped, size: asked, state: poolState(rotateKey), seed, missed: (id) => missed.has(id) });
        if (draw.next.round !== (poolState(rotateKey)?.round ?? 1)) savePoolState(rotateKey, draw.next);
        const picked = draw.picked.map((entry) => entry.item);
        await rememberDraw(seed, draw.picked.map((entry) => entry.id));
        setRotationText(rotationNote(draw));
        return picked;
      };
      // HB2 with a past-question set from the supplementary bank: skip to the legacy bank path.
      const isHb2SupplSet = course.subject && setId && !hb2Sets(course.id).find((s) => s.id === setId);
      if (course.subject && !isHb2SupplSet && practice.kind !== 'pastTopic') {
        // HB2: this app's questions (their ids feed spaced review).
        await loadPastQuestions(course.id).catch(() => undefined); // each lesson's own past exam questions
        const sets = hb2Sets(course.id);
        const all = sets.flatMap((item) => item.questions);
        const set = setId ? sets.find((item) => item.id === setId) : undefined;
        let source: Question[] = all;
        if (lessonId) source = getLessonQuizBank(lessonId).filter(lessonSourceTest(practice.kind === 'lesson' ? practice.source : undefined));
        else if (set) source = set.questions;
        else if (practice.kind === 'custom') {
          const chosen = [...practice.custom.lessons.flatMap((id) => getLessonQuizBank(id)), ...sets.filter((item) => practice.custom.sets.includes(item.id)).flatMap((item) => item.questions)];
          source = chosen.length ? [...new Map(chosen.map((question) => [question.id, question])).values()] : all;
        }
        if (before) source = source.filter((question) => !before.has(question.id));
        if (apex) source = source.filter((question) => question.type === 'choice');
        if (!live) return;
        if (source.length === 0) return fail('There are no questions here yet.');
        setTitle(modeTitle(practice, course.name, { lesson: lessonId ? hb2LessonById(lessonId)?.lesson.title : undefined, set: set?.name }));
        const rotated = await rotate(source, take(source.length), (question) => question.id);
        if (!live) return;
        const again = resume ? inDrawOrder(resume.ids, [...all, ...source], (question) => question.id) : [];
        const chosen = again.length ? again : (rotated ?? source);
        const size = again.length ? resume!.size : rotated ? rotated.length : take(source.length);
        dealt.current = { ids: chosen.map((question) => question.id), size };
        setQuestions(settings.variants ? buildLocalPractice(chosen, size, seed) : shuffleSeeded(chosen, seed).slice(0, size));
        return;
      }
      const [saved, lessons] = await Promise.all([loadLegacyBank(course.id), lessonId || practice.kind === 'custom' ? loadLegacyLessonList() : Promise.resolve([])]);
      if (!live) return;
      const lesson = lessonId ? lessons.find((item) => item.id === lessonId) : undefined;
      // The lessons come with the app, the bank as a separate file: a copy saved before the last update
      // lacks the newest questions, and the practice would be much shorter than the lesson says. Get it again.
      const listed = lesson ? (lesson.qids ?? []) : practice.kind === 'custom' ? lessons.filter((item) => practice.custom.lessons.includes(item.id)).flatMap((item) => item.qids ?? []) : [];
      const bank = bankHasAll(saved, listed) ? saved : await loadLegacyBank(course.id, { fresh: true }).catch(() => saved);
      if (!live) return;
      const all = bankQuestions(bank);
      let source = all;
      const set = setId ? bank.sets.find((item) => item.id === setId) : undefined;
      if (lessonId) {
        // Lessons written in the app also practise the course's past questions on their topic.
        const wanted = practice.kind === 'lesson' ? practice.source : undefined;
        source = all.filter(lessonQuestionTest(lesson ?? {})).filter((q) => (wanted === 'past' ? q.tp !== undefined : wanted === 'app' ? q.tp === undefined : true));
      } else if (setId) {
        source = all.filter((q) => q.set === setId);
      } else if (practice.kind === 'pastTopic') {
        // Every past question on the topic, once each (some are in more than one paper).
        // Only sorted questions have a topic (HB1 quizzes and practice tests have none).
        const seen = new Set<string>();
        source = all.filter((q) => q.tp === practice.topicId && !seen.has(q.id) && Boolean(seen.add(q.id)));
      } else if (practice.kind === 'paper') {
        // The mock before a timetabled paper: 65 past + 35 from the app, new mix each time.
        const mock = HB1_PAPER_MOCKS[practice.paper];
        if (!mock || mock.course !== course.id) return fail('There is no mock for this paper.');
        source = pickHb1PaperMock(all, mock, seed) as typeof all;
      } else if (reviewIds) {
        // Spaced review of the original questions (data/legacy-review.ts).
        source = all.filter((q) => reviewIds.has(q.id));
      } else if (practice.kind === 'custom') {
        const inLessons = lessons.filter((item) => practice.custom.lessons.includes(item.id)).map(lessonQuestionTest);
        const setIds = new Set(practice.custom.sets);
        const topicIds = new Set(practice.custom.topics ?? []);
        // Each question once (a past question can be in more than one paper).
        const seen = new Set<string>();
        const chosen = all.filter(
          (q) => (setIds.has(q.set) || (q.tp !== undefined && topicIds.has(q.tp)) || inLessons.some((test) => test(q))) && !seen.has(q.id) && Boolean(seen.add(q.id))
        );
        if (chosen.length) source = chosen;
      }
      if (before) source = source.filter((q) => !before.has(`legacy:${course.id}:${q.id}`));
      // Extra practice (the CDC quizzes) is not exam material.
      if (apex || practice.kind === 'mock') source = source.filter((q) => !isPracticeOnly(q.id));
      // Apex: no diagram questions (10 seconds is too short to read a picture).
      if (apex) source = source.filter((q) => q.kind !== 'input' && q.o?.length > 1 && q.a >= 0 && !q.img);
      if (source.length === 0) return fail(reviewIds ? 'Nothing to review here right now — well done.' : 'There are no questions here yet.');
      setTitle(modeTitle(practice, course.name, { lesson: lesson?.title, set: set?.name, topic: practice.kind === 'pastTopic' ? pastTopicTitle(course.id, practice.topicId) : undefined }));
      const rotated = await rotate(source, take(source.length), (q) => `legacy:${course.id}:${q.id}`);
      if (!live) return;
      const again = resume ? inDrawOrder(resume.ids, all, (q) => `legacy:${course.id}:${q.id}`) : [];
      const chosen = again.length ? again : (rotated ?? source);
      const size = again.length ? resume!.size : rotated ? rotated.length : take(source.length);
      dealt.current = { ids: chosen.map((q) => `legacy:${course.id}:${q.id}`), size };
      setQuestions(
        settings.variants
          ? buildPractice(chosen, { course: course.id, lessonId }, size, seed)
          : shuffleSeeded(chosen, seed).slice(0, size).map((q) => toQuestion(q, { course: course.id, lessonId, concept: q.t || q.setName || 'General' }))
      );
    })().catch((problem) => fail(friendlyError(problem, 'The questions could not be loaded.')));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course, seed, paramKey, reviewIds]);

  // ── Resume: an unfinished practice is saved as you go, with the order of its questions ──
  const continueSaved = param(params.continue) === '1';
  const draftKey = course && !apex ? `hb:${course.id}:${settings.key}` : '';
  const [saved, setSaved] = useState<QuizDraft | null>(null);
  const [draftReady, setDraftReady] = useState(!draftKey);
  const finished = useRef(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef<SessionProgress | null>(null);
  const queryText = Object.entries(params)
    .filter(([name]) => name !== 'continue')
    .map(([name, value]) => `${encodeURIComponent(name)}=${encodeURIComponent(param(value) ?? '')}`)
    .join('&');

  useEffect(() => {
    if (!draftKey) return;
    let live = true;
    getQuizDraft(draftKey)
      .then((draft) => {
        if (!live) return;
        setSaved(draft);
        if (draft && continueSaved) setMode(draft.mode);
      })
      .catch(() => undefined)
      .finally(() => live && setDraftReady(true));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftKey]);

  // The same questions in the same order as when the quiz was saved (rebuilt from the same seed, then put in the saved order).
  const resuming = continueSaved && saved !== null;
  const items = useMemo(() => {
    const list = questions ?? [];
    if (!resuming || !saved) return list.map((question) => ({ question }));
    const byId = new Map(list.map((question) => [question.id, question]));
    const ordered = saved.itemIds.map((id) => byId.get(id)).filter((question): question is Question => Boolean(question));
    return (ordered.length ? ordered : list).map((question) => ({ question }));
  }, [questions, resuming, saved]);

  const initial = useMemo<SessionProgress | undefined>(() => {
    if (!resuming || !saved) return undefined;
    const ids = new Set(items.map((item) => item.question.id));
    const kept = (list: string[]) => list.filter((id) => ids.has(id));
    return {
      index: saved.itemIds.slice(0, saved.index).filter((id) => ids.has(id)).length,
      answers: Object.fromEntries(Object.entries(saved.answers).filter(([id]) => ids.has(id))) as SessionProgress['answers'],
      checked: kept(saved.checked),
      skipped: kept(saved.skipped),
      recorded: kept(saved.recorded),
      timedOut: kept(saved.timedOut),
      elapsed: saved.elapsed ?? 0,
    };
  }, [items, resuming, saved]);

  const live = useRef({ items, seed, mode, draftKey, queryText, lessonId: lessonId ?? null, title });
  useEffect(() => {
    live.current = { items, seed, mode, draftKey, queryText, lessonId: lessonId ?? null, title };
  });

  function writeDraft(state: SessionProgress, strict = false): Promise<void> {
    const current = live.current;
    if (!current.draftKey || current.items.length === 0) return Promise.resolve();
    const saving = saveQuizDraft({
      key: current.draftKey,
      lessonId: current.lessonId,
      title: current.title,
      query: current.queryText,
      path: '/learn/hb-practice',
      seed: current.seed,
      mode: current.mode,
      itemIds: current.items.map((item) => item.question.id),
      draw: dealt.current,
      index: state.index,
      answers: state.answers,
      checked: state.checked,
      skipped: state.skipped,
      recorded: state.recorded,
      timedOut: state.timedOut,
      elapsed: state.elapsed,
    });
    return strict ? saving : saving.catch((problem) => console.warn('Could not save practice progress:', problem));
  }

  // "Save & exit": save right now (only if there is something to keep), then go back to the course.
  async function saveAndExit(state: SessionProgress) {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    const started = state.index > 0 || Object.keys(state.answers).length > 0 || state.skipped.length > 0;
    if (started) await writeDraft(state, true);
    finished.current = true;
    router.replace(home);
  }

  // Every question answered (or timed out) is remembered, so it is not offered again until the set is finished.
  function rememberAnswered(ids: Iterable<string>) {
    const track = rotation.current;
    if (!track) return;
    const fresh: string[] = [];
    for (const id of ids) {
      if (track.marked.has(id)) continue;
      track.marked.add(id);
      fresh.push(...baseIdsOf(id, track.poolIds));
    }
    if (fresh.length) markSeen(track.key, fresh);
  }

  function onProgress(state: SessionProgress) {
    latest.current = state;
    rememberAnswered([...Object.keys(state.answers), ...state.checked, ...state.timedOut]);
    if (finished.current) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => void writeDraft(state), 800);
  }

  // Leaving part-way keeps the latest answers.
  useEffect(
    () => () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      if (!finished.current && latest.current) void writeDraft(latest.current);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  if (!course) return <ErrorScreen title="Course not found" message="Open practice from a course in Study." primary={{ label: 'Back to Study', onPress: () => router.replace(routes.learn()) }} />;
  if (error) return <ErrorScreen title="Practice unavailable" message={error} primary={{ label: homeLabel, onPress: () => router.replace(home) }} />;
  if (!questions || !draftReady) return <LoadingState label="Preparing your questions…" />;

  // An unfinished copy of this practice exists: carry on, or start again.
  if (saved && !continueSaved && !apex && !result) {
    return (
      <Screen width="learning">
        <BackLink fallback={home} />
        <Card style={styles.header}>
          <Text style={styles.sub}>UNFINISHED PRACTICE</Text>
          <Text style={styles.title}>{saved.title || title}</Text>
          <Text style={styles.sub}>You are on question {Math.min(saved.index + 1, saved.itemIds.length)} of {saved.itemIds.length}. Resuming keeps the same questions in the same order.</Text>
          <View style={styles.apexActions}>
            <Button label="Resume" onPress={() => router.replace(`/learn/hb-practice?${saved.query}&continue=1` as never)} />
            <Button label="Start fresh" variant="secondary" onPress={() => { void deleteQuizDraft(saved.key).catch(() => undefined); setSaved(null); }} />
          </View>
        </Card>
      </Screen>
    );
  }

  if (apex && apexPhase === 'intro' && !result) {
    return (
      <Arena>
        <Text style={styles.apexKicker}>APEX CHALLENGE · {course.name.toUpperCase()}</Text>
        <ApexWordmark size={76} />
        <Text style={styles.apexLead}>The whole course. {APEX.secondsPerQuestion} seconds a question. No second chances.</Text>
        <View style={styles.apexRules}>
          <Rule text={`${questions.length} questions drawn from across ${course.name}`} />
          <Rule text={`${APEX.secondsPerQuestion} seconds per question — time out and it counts as missed`} />
          <Rule text="Multiple choice, typing, true or false and matching, mixed" />
          <Rule text="A mastery and endurance event, separate from lesson practice" />
        </View>
        <View style={styles.apexActions}>
          <Button label="Enter the arena" variant="apex" size="lg" trailing="⚡" onPress={() => { setCount(APEX.countdownSeconds); setApexPhase('countdown'); }} />
          <Button label="Not now" variant="ghost" onPress={() => router.back()} />
        </View>
      </Arena>
    );
  }
  if (apex && apexStats) {
    return (
      <ApexDone
        title={course.name}
        stats={apexStats}
        xp={apexXp}
        onAgain={() => router.replace(routes.legacyPractice({ course: course.id, apex: true }))}
        onLeave={() => router.replace(routes.legacyCourse(course.id))}
      />
    );
  }
  if (apex && apexPhase === 'run') {
    return (
      <ApexRun
        questions={questions}
        seed={seed}
        onDone={(stats) => {
          rememberAnswered(Object.keys(stats.answers));
          setApexStats(stats);
          void awardApexXp(stats);
        }}
      />
    );
  }
  if (apex && apexPhase === 'countdown' && !result) {
    return (
      <Arena intensity="high">
        <Countdown count={count} total={APEX.countdownSeconds} />
      </Arena>
    );
  }

  async function awardApexXp(stats: ApexStats) {
    const percent = stats.total ? (stats.correct / stats.total) * 100 : 0;
    const bonus = percent >= 90 ? XP_RULES.apex.bonusAt90 : percent >= 75 ? XP_RULES.apex.bonusAt75 : percent >= 50 ? XP_RULES.apex.bonusAt50 : 0;
    const answered = Object.keys(stats.answers).length;
    const amount = answered > 0 ? XP_RULES.apex.completion + bonus + answered * XP_RULES.perQuestion : 0;
    const { xp } = await withBoost(amount, (boosted) => awardXp({ sourceType: 'apex', sourceId: `hb:${course!.id}:apex:${runId}`, amount: boosted, label: `${course!.name} · Apex Challenge`, boost: false }), Date.now() - stats.avgMs * stats.total);
    if (xp > 0) setPendingXpReward({ amount: xp, message: `Apex Challenge · ${stats.correct}/${stats.total}` });
    setApexXp(xp);
  }

  async function submit(session: SessionResult) {
    // Hold the autosave while submitting; it is switched back on if submitting fails.
    finished.current = true;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    try {
      await submitPractice(session);
    } catch (problem) {
      finished.current = false;
      throw problem;
    }
    if (draftKey && !reviewing) void deleteQuizDraft(draftKey).catch(() => undefined);
  }

  async function submitPractice(session: SessionResult) {
    const asked = reviewing ? reviewing.questions : questions!;
    const missed = asked.filter((question) => !isAnswerCorrect(question, session.answers[question.id]));
    const correct = asked.length - missed.length;
    const total = asked.length;
    // A mistakes round is extra practice: no second XP award.
    if (reviewing) {
      setResult({ correct, total, xp: 0, missed });
      return;
    }
    const percent = total ? (correct / total) * 100 : 0;
    const answered = asked.filter((question) => isAnswerComplete(question, session.answers[question.id])).length;
    // Daily quest "Finish a quiz": a finished HB practice counts, like every quiz handed in on /learn/quiz.
    if (answered > 0 && !apex) void markQuest('quiz').catch(() => undefined);
    void tickAnswerQuests().catch(() => undefined);
    const base = apex ? XP_RULES.apex.completion : XP_RULES.lessonQuiz.completion;
    const bonus = apex
      ? percent >= 90 ? XP_RULES.apex.bonusAt90 : percent >= 75 ? XP_RULES.apex.bonusAt75 : percent >= 50 ? XP_RULES.apex.bonusAt50 : 0
      : percent >= 90 ? XP_RULES.lessonQuiz.bonusAt90 : percent >= 75 ? XP_RULES.lessonQuiz.bonusAt75 : 0;
    const questionXp = answered * XP_RULES.perQuestion;
    const amount = answered > 0 ? base + bonus + questionXp : 0;
    const xpLines = [
      { label: `${title} completed`, amount: base },
      ...(questionXp > 0 ? [{ label: `${answered} questions answered × ${XP_RULES.perQuestion} XP`, amount: questionXp }] : []),
      ...(bonus > 0 ? [{ label: 'Score bonus', amount: bonus }] : []),
    ];
    const award = (boosted: number) => awardXp({
      sourceType: apex ? 'apex' : 'practice',
      sourceId: `hb:${course!.id}:${settings.key}:${runId}`,
      amount: boosted,
      label: title,
      boost: false,
    });
    const { xp, line } = await withBoost(amount, award, Date.now() - session.timeSeconds * 1000);
    if (line) xpLines.push(line);
    if (xp > 0) setPendingXpReward({ amount: xp, message: `${title} · ${correct}/${total}` });
    // Every practice except the pre/post-test ends on the full results page (owner, 2026-11-02:
    // "sometimes the full results page does not show, just the XP"), like the lesson quizzes.
    if (practice.kind !== 'prepost') {
      const again = new URLSearchParams(
        Object.entries(params)
          .filter(([key]) => key !== 'attempt' && key !== 'continue')
          .map(([key, value]) => [key, String(param(value) ?? '')])
      );
      const saved = await recordQuizAttempt({
        kind: 'practice',
        lessonId: lessonId ?? '',
        topicId: '',
        courseId: course!.id,
        score: correct,
        total,
        answered: asked.filter((question) => isAnswerComplete(question, session.answers[question.id])).length,
        percentage: Math.round(percent),
        timeSeconds: Math.max(0, Math.round(session.timeSeconds)),
        wrongConcepts: Array.from(new Set(missed.map((question) => question.concept))),
        wrongQuestionIds: missed.map((question) => question.id),
        questionIds: asked.map((question) => question.id),
        answers: session.answers,
        ...(Object.keys(session.confidence).length ? { confidence: session.confidence } : {}),
        feedbackMode: mode,
        practice: false,
        xp: { net: xp, lines: xp > 0 ? xpLines : [] },
        questions: asked,
        coursePractice: { title, retake: `/learn/hb-practice?${again.toString()}`, back: home as string, backLabel: homeLabel },
      });
      router.replace(routes.results(saved.id));
      return;
    }
    let pre: number | null | undefined;
    if (practice.kind === 'prepost') {
      const saved = await loadPrePost(course!.id);
      pre = practice.phase === 'post' ? percentOf(saved.pre) : undefined;
      await savePrePost(course!.id, practice.phase, { correct, total, ids: questions!.map((question) => question.id), at: Date.now() });
    }
    setResult({ correct, total, xp, pre, missed });
  }

  if (result) {
    const percent = result.total ? Math.round((result.correct / result.total) * 100) : 0;
    return (
      <Screen width="learning">
        <Card style={styles.result}>
          <Text style={styles.resultEmoji}>{percent >= 75 ? '🏆' : percent >= 50 ? '💪' : '📚'}</Text>
          <Text style={styles.resultScore}>{result.correct}/{result.total}</Text>
          <Text style={styles.resultTitle}>{reviewing ? `${title} · mistakes` : title}</Text>
          <Pill label={`${percent}%`} tone={percent >= 75 ? 'success' : percent >= 50 ? 'gold' : 'neutral'} />
          <Text style={styles.resultText}>{result.xp > 0 ? `+${result.xp} XP` : reviewing ? 'Mistakes round — no extra XP.' : 'XP for this practice was already earned today.'}</Text>
          {practice.kind === 'prepost' && practice.phase === 'pre' ? <Text style={styles.resultText}>Study the course, then take the post-test to see how you improved.</Text> : null}
          {practice.kind === 'prepost' && practice.phase === 'post' && result.pre != null ? <Text style={styles.resultText}>Pre-test {result.pre}% → post-test {percent}% ({percent - result.pre >= 0 ? '+' : ''}{percent - result.pre} points)</Text> : null}
          <View style={styles.resultActions}>
            {practice.kind !== 'prepost' && result.missed.length > 0 ? (
              <Button
                label={`Review ${result.missed.length} mistake${result.missed.length === 1 ? '' : 's'}`}
                onPress={() => {
                  setMode('instant');
                  setReviewing({ round: (reviewing?.round ?? 0) + 1, questions: result.missed });
                  setResult(null);
                }}
              />
            ) : null}
            {practice.kind !== 'prepost' ? <Button label="Try again" onPress={() => router.replace(`/learn/hb-practice?${new URLSearchParams({ ...Object.fromEntries(Object.entries(params).map(([key, value]) => [key, String(param(value) ?? '')])), attempt: String(Date.now()) })}` as never)} /> : null}
            <Button label={homeLabel} variant="secondary" onPress={() => router.replace(home)} />
          </View>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen width="learning">
      <QuestionSession
        key={reviewing?.round ?? 0}
        items={reviewing ? reviewing.questions.map((question) => ({ question })) : items}
        mode={mode}
        onModeChange={apex ? undefined : setMode}
        modeSwitchAnytime
        perQuestionSeconds={settings.seconds}
        timeLimitSeconds={practice.kind === 'paper' ? PAPER_MOCK_MINUTES * 60 : undefined}
        attemptMode={apex ? 'apex' : 'practice'}
        sessionId={`hb:${seed}${reviewing ? `:r${reviewing.round}` : ''}`}
        seed={reviewing ? `${seed}:r${reviewing.round}` : seed}
        initial={reviewing ? undefined : initial}
        onProgress={reviewing ? undefined : apex ? undefined : onProgress}
        onSaveExit={apex || reviewing || !draftKey ? undefined : saveAndExit}
        onSubmit={submit}
        submitLabel="Finish"
        reviewNote={null}
        header={
          <View style={styles.header}>
            <BackLink fallback={home} />
            <Text style={styles.title} numberOfLines={2}>{reviewing ? `${title} · mistakes` : title}</Text>
            <Text style={styles.sub}>{reviewing ? `${reviewing.questions.length} question${reviewing.questions.length === 1 ? '' : 's'} you missed, ${mode === 'submit' ? 'answers at the end' : 'answers shown as you go'}` : [questionCountLabel(questions), settings.seconds ? `${settings.seconds} seconds a question` : null, mode === 'submit' ? 'answers at the end, like the real paper' : 'answers after each question', settings.variants ? 'multiple choice, typing, true/false and matching' : null].filter(Boolean).join(' · ')}</Text>
            {rotationText && !reviewing ? <Text style={styles.note}>{rotationText}</Text> : null}
            {/* A mistakes round pays nothing. */}
            {reviewing ? null : <View style={styles.boost}><BoostChip single /></View>}
          </View>
        }
      />
    </Screen>
  );
}

/** "110 questions": a matching round asks four at once, so it counts as four (as on the lesson's Practice button). */
function questionCountLabel(questions: readonly Question[]) {
  const asked = questions.reduce((sum, question) => sum + (question.type === 'match' ? question.pairs.length : 1), 0);
  return asked === questions.length ? `${asked} questions` : `${asked} questions on ${questions.length} screens`;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    header: { gap: 4, marginBottom: 10 },
    boost: { flexDirection: 'row', marginTop: 4 },
    apexKicker: { ...Type.overline, letterSpacing: 1.6, color: '#FDC00A', textAlign: 'center' },
    apexLead: { fontSize: 18, fontWeight: '700', textAlign: 'center', lineHeight: 26, color: ARENA_COLORS.apexText },
    apexRules: { gap: 12, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: 'rgba(253,192,10,0.28)', backgroundColor: 'rgba(10,20,60,0.55)' },
    apexActions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 8 },
    title: { ...Type.title2, color: colors.text },
    sub: { fontSize: 13, color: colors.textSecondary },
    note: { fontSize: 13, lineHeight: 19, color: colors.textSecondary, marginTop: 6 },
    result: { alignItems: 'center', gap: 10, padding: 28, marginTop: 20 },
    resultEmoji: { fontSize: 46 },
    resultScore: { ...Type.display, color: colors.text },
    resultTitle: { ...Type.headline, color: colors.textSecondary, textAlign: 'center' },
    resultText: { fontSize: 15, color: colors.text },
    resultActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 8 },
  });
}
