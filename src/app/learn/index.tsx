import { ApexAiFab } from '@/components/learning/apex-ai-fab';
import { BackLink } from '@/components/learning/nav-bits';
import { StreakWidgetCompact } from '@/components/streak-widget';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Text } from '@/components/ui/text';

import { SubjectGlyph } from '@/components/learning/glyphs';
import { ClassAccessCard } from '@/components/learning/class-access-card';
import { ExamCountdownCard } from '@/components/learning/exam-countdown-card';
import { PaperMockCard } from '@/components/learning/paper-mock-card';
import { ExamTimetableButton } from '@/components/learning/exam-timetable';
import { LegacyCourseList } from '@/components/learning/legacy-course-list';
import { legacyCoursesForClass } from '@/data/legacy-study';
import { signLanguageCourses } from '@/data/sign-language';
import { LearningWelcomeAtmosphere } from '@/components/learning/learning-welcome-atmosphere';
import { MemoryDistribution } from '@/components/learning/memory-ui';
import { countStates } from '@/data/learning/memory';
import { MEMORY_STATE_ORDER } from '@/data/learning/scheduler';
import { usePastQuestions } from '@/data/past-questions';
import { useSprintRecord } from '@/data/sprint-record';
import { NextActionHero, NextActionList, NextStepCard } from '@/components/learning/next-action-card';
import { PersonalGoalsCard } from '@/components/learning/personal-goals-card';
import { TimePicker } from '@/components/learning/time-picker';
import { FindField } from '@/components/find-field';
import { QuestionOfTheDay } from '@/components/learning/question-of-the-day';
import { CardGrid } from '@/components/ui/card-grid';
import { type Tile, TileGrid } from '@/components/ui/tile-grid';
import { LearningWeekCard } from '@/components/learning/learning-week-card';
import { ReviewCalendar } from '@/components/learning/review-calendar';
import { asReviewAnswers, reviewedEnough, reviewedSince } from '@/data/learning/review-credit';
import { RankProgressCard } from '@/components/rank-progress';
import { TopicCard } from '@/components/learning/topic-card';
import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Columns, PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Type, type ThemeColors } from '@/constants/theme';
import { CLASS_IDS, classLessonCompletion, classLessonIds, firstIncompleteClassBefore, isClassAhead, makeClassSelection, readAcademicTrial, readClassSelection, sameClassSelection, subjectsForClass, subjectsUpToClass, type ClassSelection } from '@/data/class-curriculum';
import { contentTopics } from '@/data/content-catalog';
import { prepareWeakest, useWeakestDoneToday, weakestCount } from '@/data/exam-practice';
import { bankCoursesOf, bestSprint, dailyMixPool, myConfusedPairs, preparePairDrill, useQuestMarks } from '@/data/daily-practice';
import { useQuizHistory } from '@/data/quiz-history';
import { NOTES_MIN_WIDTH } from '@/components/learning/lesson-notes';
import { DailyQuestCard } from '@/components/learning/daily-quest-card';
import { ThisWeekCard } from '@/components/learning/this-week-card';
import type { QuestGoals, QuestId } from '@/data/learning/quest-rules';
import { mistakesToFix } from '@/data/answer-quests';
import { RewardStrip } from '@/components/reward-strip';
import { ApexHighYieldBeacon } from '@/components/learning/apex-high-yield-beacon';
import { getNextActions } from '@/data/learning/next-action';
import { studiedLessonIds } from '@/data/learning/selection';
import { curriculumProgress, subjectProgress } from '@/data/learning/progress-model';
import { useLearning } from '@/data/learning/use-learning';
import { useDisplayName } from '@/data/user';
import { getSubjectStatus, getSubjectStatusLabel, subjects } from '@/data/subjects';
import { useAuth } from '@/hooks/use-auth';
import { useExperience } from '@/hooks/use-experience';
import { useClassNextStep } from '@/hooks/use-class-next-step';
import { usePagePart } from '@/hooks/use-page-part';
import { useGreeting } from '@/hooks/use-greeting';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { isHighYieldPromoActive } from '@/data/high-yield-promo';
import { param, routes } from '@/lib/routes';
import { openNextAction } from '@/lib/continue-lesson';
import { isPreviewHost, wrappedSeason } from '@/data/wrapped-rules';
import { LIVE_SITE } from '@/lib/live-site';

// The Study tiles in groups, in the order shown (owner, 2026-12-19). Every tile id is in one group.
const TILE_GROUPS: readonly { label: string; ids: readonly string[] }[] = [
  { label: 'Start here', ids: ['past', 'daily', 'review', 'weakest', 'notes'] },
  { label: 'Quick practice', ids: ['sprint', 'pairs', 'label', 'starred'] },
  { label: 'Build and rehearse', ids: ['custom', 'spotter', 'mock', 'scheduled-mocks'] },
  // Apex AI is not a tile: its button is always on the page (owner, 2026-12-23).
  { label: 'Plan and tools', ids: ['readiness', 'planner', 'focus'] },
];

// Study in three parts (owner asked for a better organised app, 2026-12-23): what to learn, ways to
// practise, and how it is going. Every earlier section is still here, in the owner's order.
const STUDY_PARTS = ['courses', 'practise', 'progress'] as const;

// Learn — the academic workspace: what to do next, every subject, and the
// topics in progress. All numbers come from the learning engine.
export default function LearnScreen() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { width } = useWindowDimensions();
  const compactWelcome = width < 900;
  // Notes are written on laptops, tablets and other wide screens (components/learning/lesson-notes.tsx).
  const wideForNotes = width >= NOTES_MIN_WIDTH;
  const originate = useExperience() === 'originate';
  const { user } = useAuth();
  const { greeting } = useGreeting();
  const displayName = useDisplayName();
  const params = useLocalSearchParams<{ viewClass?: string | string[]; viewSemester?: string | string[]; open?: string | string[] }>();
  const ownSelection = readClassSelection(user?.user_metadata);
  const querySelection = makeClassSelection(param(params.viewClass), Number(param(params.viewSemester)));
  const viewing = querySelection ?? ownSelection;
  const viewingOwnClass = sameClassSelection(viewing, ownSelection);
  const [browseOpen, setBrowseOpen] = useState(Boolean(querySelection && !viewingOwnClass));
  const { progress, inputs, memory, bankIdeas, attempts, reviews, now, historyReady } = useLearning();
  const season = wrappedSeason(now);
  // In a pull request's preview the card shows at once, so the owner can see it before Dec 16.
  const previewHost = Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.hostname : null;
  const wrapped = { ...season, open: season.open || isPreviewHost(previewHost, LIVE_SITE.replace(/^https:\/\//, '')) };
  const highYieldHighlightActive = (ownSelection?.classId === 'HB1' || ownSelection?.classId === 'HB2') && isHighYieldPromoActive(now);
  const weakest = useMemo(() => weakestCount(memory), [memory]);
  const weakestDone = useWeakestDoneToday();
  const [openingWeakest, setOpeningWeakest] = useState(false);
  // Daily 10, sprints and confused pairs (data/daily-practice.ts).
  const quizzes = useQuizHistory();
  const questMarks = useQuestMarks();
  // Daily 10 and confused pairs use only lessons really studied (owner, 2026-10-29).
  const studied = useMemo(() => studiedLessonIds(progress.completedLessons, memory), [progress.completedLessons, memory]);
  // HB1 lessons are ideas too: their course banks load first, then their questions can be picked.
  const banksReady = usePastQuestions(bankCoursesOf(bankIdeas, studied));
  const dailyIds = useMemo(() => dailyMixPool(memory, studied, banksReady ? bankIdeas : undefined), [memory, studied, bankIdeas, banksReady]);
  const bankDue = useMemo(() => [...bankIdeas.values()].filter((idea) => idea.due).length, [bankIdeas]);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- recomputed when answers or quizzes change
  const pairs = useMemo(() => myConfusedPairs(), [attempts, quizzes]);
  const sprintRecord = useSprintRecord();
  const sprintBest = useMemo(
    () => bestSprint([...quizzes.filter((quiz) => quiz.customQuiz?.exam?.kind === 'sprint').map((quiz) => quiz.score), ...(sprintRecord ? [sprintRecord.best] : [])]),
    [quizzes, sprintRecord]
  );
  const [openingPairs, setOpeningPairs] = useState(false);
  const [part, setPart] = usePagePart('part', STUDY_PARTS, 'courses');
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const lessonsThisWeek = Object.values(progress.lessonCompletedAt).filter((at) => at >= weekStart.getTime()).length;
  const reviewsThisWeek = attempts.filter((attempt) => attempt.attemptedAt >= weekStart.getTime()).length;
  // The next step comes from the learner's own class: HB1's from its own lessons, never an HB2 topic.
  const ownClassId = ownSelection?.classId;
  const ownSemester = ownSelection?.semester;
  const classStep = useClassNextStep(ownClassId, ownSemester, progress);
  const ownClass = makeClassSelection(ownClassId, ownSemester);
  const curriculumActions = getNextActions(inputs, ownClass ? { subjects: subjectsUpToClass(ownClass) } : {});
  const actions = classStep
    ? [classStep, ...curriculumActions.filter((action) => action.kind !== 'explore-learn')].sort((a, b) => b.priority - a.priority)
    : curriculumActions;
  const overall = useMemo(() => curriculumProgress(inputs), [inputs]);
  // Everything waiting for review: HB2 concepts and HB1 lessons together.
  const dueTotal = overall.due + bankDue;
  // What was due and came back in a sprint, the Daily 10 or anywhere else counts as reviewed too.
  const reviewAnswers = useMemo(() => asReviewAnswers(attempts, reviews), [attempts, reviews]);
  const reviewDone = reviewedEnough(reviewedSince(reviews, new Date(now).setHours(0, 0, 0, 0)), dueTotal);
  const trackedTotal = overall.counts.tracked + bankIdeas.size;
  const bankCounts = countStates(bankIdeas.values());
  const allCounts = { ...overall.counts };
  for (const state of MEMORY_STATE_ORDER) allCounts[state] += bankCounts[state];
  allCounts.due = dueTotal;
  allCounts.tracked = trackedTotal;
  const recent = overall.topics
    .filter((topic) => topic.status !== 'not-started')
    .sort((a, b) => (b.lastRevisedAt ?? 0) - (a.lastRevisedAt ?? 0))
    .slice(0, 3);
  const trial = readAcademicTrial(user?.user_metadata);
  const currentCompletion = ownSelection ? classLessonCompletion(ownSelection, inputs.completedAt) : { completed: 0, total: 0, complete: false };
  // Exam countdown: lessons of the learner's class finished since midnight.
  const todayStart = new Date(now).setHours(0, 0, 0, 0);
  const lessonsDoneToday = ownSelection ? classLessonIds(ownSelection).filter((id) => (inputs.completedAt[id] ?? 0) >= todayStart).length : 0;
  const lessonAction = actions.find((action) => action.kind === 'resume-lesson' || action.kind === 'start-lesson' || action.kind === 'next-topic') ?? actions[0];
  const restrictedViewing = Boolean(viewing && ownSelection && isClassAhead(viewing, ownSelection) && !trial.active && firstIncompleteClassBefore(viewing, ownSelection, inputs.completedAt));
  const [requestedFuture, setRequestedFuture] = useState<ClassSelection | null>(null);
  const blockedSelection = requestedFuture ?? (restrictedViewing ? viewing : null);
  const requiredLevel = blockedSelection && ownSelection ? firstIncompleteClassBefore(blockedSelection, ownSelection, inputs.completedAt) : null;
  const offeredIds = viewing ? subjectsForClass(viewing) : [];
  const offeredSubjects = subjects.filter((subject) => offeredIds.includes(subject.id));
  const legacyCourses = legacyCoursesForClass(viewing);
  const ownCourses = legacyCoursesForClass(ownSelection).map((course) => course.id);
  const welcomeBadge = viewingOwnClass
    ? <Pill label="My curriculum" tone="primary" />
    : viewing ? <Pill label="Read-only preview" tone="neutral" /> : null;

  function showEnvironment(selection: ClassSelection) {
    if (ownSelection && isClassAhead(selection, ownSelection) && !trial.active && Boolean(firstIncompleteClassBefore(selection, ownSelection, inputs.completedAt))) {
      setRequestedFuture(selection);
      return;
    }
    setRequestedFuture(null);
    if (sameClassSelection(selection, ownSelection)) {
      // Back to the learner's own class: the class browser has done its job.
      setBrowseOpen(false);
      router.replace(routes.learn());
    }
    else router.replace(routes.learnEnvironment(selection));
  }

  // Apex Wrapped (owner, 2026-12-12): Dec 16 – Jan 10 here, on both Study layouts; on Profile all year (app/wrapped.tsx).
  const wrappedCard = wrapped.open ? (
    <Card style={styles.tutorCard} tone="reward">
      <View style={styles.tutorCopy}>
        <Text style={styles.tutorEyebrow}>APEX WRAPPED</Text>
        <Text style={styles.tutorTitle}>Your {wrapped.year} on GrAte Apex</Text>
        <Text style={styles.subjectTagline}>Your lessons, streak and favourite features this year.</Text>
      </View>
      <Button label="See your Wrapped" variant="gold" trailing="chevronRight" onPress={() => router.push('/wrapped' as never)} />
    </Card>
  ) : null;

  const main = (
    <View style={styles.column}>
      {actions[0] ? <NextActionHero action={actions[0]} /> : null}

      {wrappedCard}

      <Card style={styles.tutorCard} tone="primary">
        <View style={styles.tutorCopy}>
          <Text style={styles.tutorEyebrow}>VOICE STUDY PREVIEW</Text>
          <Text style={styles.tutorTitle}>Study out loud with GrAte Apex Hub</Text>
          <Text style={styles.subjectTagline}>Ask, explain and recall by voice.</Text>
        </View>
        <Button label="Open AI tutor" variant="secondary" trailing="chevronRight" onPress={() => router.push('/learn/tutor' as never)} />
      </Card>

      <ApexHighYieldBeacon
        highlighted={highYieldHighlightActive}
        title="Past papers and predicted papers"
        description="Sit a paper like the real exam."
        actionLabel="Open Apex High Yield"
      />

      <SectionHeader title="Subjects" subtitle="Subject → course → topic → lessons." style={styles.section} />
      <CardGrid minItemWidth={260} maxColumns={3}>
      {offeredSubjects.map((subject) => {
        const status = getSubjectStatus(subject);
        const progress = subjectProgress(subject.id, inputs);
        const received = contentTopics.filter((topic) => topic.subject === subject.id && topic.status !== 'empty').length;
        return (
          <PressableCard
            key={subject.id}
            onPress={() => viewing && router.push(routes.subject(subject.id, viewing))}
            accessibilityLabel={`${subject.name}. ${getSubjectStatusLabel(status, progress.percent)}`}
            style={styles.subjectCard}
          >
            <SubjectGlyph subject={subject.id} size={52} />
            <View style={styles.subjectInfo}>
              <View style={styles.subjectTitleRow}>
                <Text style={styles.subjectTitle}>{subject.name}</Text>
                {status !== 'available' ? (
                  <Pill label={getSubjectStatusLabel(status, progress.percent)} tone={status === 'awaiting' ? 'neutral' : 'warning'} />
                ) : progress.due > 0 ? (
                  <Pill label={`${progress.due} due`} tone="warning" />
                ) : null}
              </View>
              <Text style={styles.subjectTagline}>{subject.tagline}</Text>
              {status === 'available' ? (
                <>
                  <View style={styles.subjectProgressRow}>
                    <ProgressBar value={progress.lessonsTotal ? progress.lessonsCompleted / progress.lessonsTotal : 0} height={6} style={styles.flex} label={`${subject.name} lessons completed`} />
                    <Text style={styles.subjectMeta}>
                      {progress.topics.length} topic{progress.topics.length === 1 ? '' : 's'} · {progress.lessonsCompleted}/{progress.lessonsTotal} lessons
                    </Text>
                  </View>
                  {received > progress.topics.length ? (
                    <Text style={styles.subjectNote}>
                      + {received - progress.topics.length} more topics received, lessons in preparation
                    </Text>
                  ) : null}
                </>
              ) : status === 'in-preparation' ? (
                <Text style={styles.subjectNote}>{received} lecture topics received — lessons in preparation.</Text>
              ) : null}
            </View>
            <Icon name="chevronRight" size={20} color={colors.textTertiary} />
          </PressableCard>
        );
      })}
      </CardGrid>

      {recent.length > 0 ? (
        <>
          <SectionHeader title="Your topics" subtitle="Where you have been learning recently." style={styles.section} />
          <CardGrid minItemWidth={280} maxColumns={3}>
          {recent.map((topic) => (
            <TopicCard key={topic.topic.id} progress={topic} now={now} compact style={styles.fill} />
          ))}
          </CardGrid>
        </>
      ) : null}
    </View>
  );

  // Study tools (also under the course list on wide screens, so Learn uses the space under the courses).
  const studyToolsLeft = (
    <View style={styles.toolColumn}>
        <LearningWeekCard />
        <Card style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewIcon}>
              <Icon name="reinforce" size={18} color={colors.primaryText} />
            </View>
            <Text style={styles.kicker}>SPACED REVIEW</Text>
          </View>
          <Text style={styles.reviewTitle}>
            {dueTotal > 0 ? `${dueTotal} concept${dueTotal === 1 ? '' : 's'} due` : 'Nothing due right now'}
          </Text>
          <Text style={styles.reviewText}>
            {trackedTotal > 0
              ? 'What you are most likely to forget comes back first.'
              : 'Finish a lesson and its ideas come back for review.'}
          </Text>
          {trackedTotal > 0 ? <MemoryDistribution counts={allCounts} /> : null}
          <Button
            label={dueTotal > 0 ? 'Review now' : 'Practise anyway'}
            variant={dueTotal > 0 ? 'primary' : 'secondary'}
            onPress={() => router.push(routes.review({ focus: dueTotal > 0 ? 'due' : 'mixed' }))}
            disabled={trackedTotal === 0}
            fullWidth
          />
        </Card>
    </View>
  );
  const studyToolsRight = (
    <View style={styles.toolColumn}>
        <Card style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewIcon}>
              <Icon name="edit" size={18} color={colors.primaryText} />
            </View>
            <Text style={styles.kicker}>CUSTOM QUIZ</Text>
          </View>
          <Text style={styles.reviewTitle}>Build your own quiz</Text>
          <Text style={styles.reviewText}>Choose the lessons, questions, answers and timer.</Text>
          <Button label="Create a custom quiz" variant="secondary" fullWidth onPress={() => router.push(routes.customQuizBuilder())} />
        </Card>
        <Card style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewIcon}>
              <Icon name="calendar" size={18} color={colors.primaryText} />
            </View>
            <Text style={styles.kicker}>OPTIONAL PLANNING</Text>
          </View>
          <Text style={styles.reviewTitle}>Plan your study week</Text>
          <Text style={styles.reviewText}>Set goals and add study blocks to your timetable.</Text>
          <Button label="Open study planner" variant="secondary" fullWidth onPress={() => router.push('/learn/planner' as never)} />
        </Card>
        <Card style={styles.reviewCard} tone="outline">
          <View style={styles.reviewHeader}>
            <View style={styles.reviewIcon}>
              <Icon name="book" size={18} color={colors.primaryText} />
            </View>
            <Text style={styles.kicker}>APEX HIGH YIELD</Text>
          </View>
          <Text style={styles.reviewTitle}>Past papers and predicted papers</Text>
          <Text style={styles.reviewText}>Sat like the exam, with answers at the end.</Text>
        </Card>
        {actions.length > 1 ? (
          <>
            <Text style={styles.kicker}>ALSO SUGGESTED</Text>
            <NextActionList actions={actions.slice(1, 4)} />
          </>
        ) : null}
    </View>
  );

  const sideTop = (
    <>
      <QuestionOfTheDay />
      <RankProgressCard lifetimeXp={progress.xp} />
      <PersonalGoalsCard />
      <Card style={styles.calendarCard}>
        <SectionHeader
          title="Your week"
          subtitle={`${lessonsThisWeek} lessons and ${reviewsThisWeek} answers this week`}
          style={styles.calendarHeading}
        />
        <ReviewCalendar memory={memory} attempts={reviewAnswers} now={now} />
      </Card>
    </>
  );

  const side = (
    <View style={styles.column}>
      {sideTop}
      {studyToolsLeft}
      {studyToolsRight}
    </View>
  );

  // Study, organised in sections (courses, practise and plan, your progress), with uniform tiles.
  // `go`: a link that opened this page only for this is replaced, so Back returns to where it was pressed.
  async function openWeakest(go: typeof router.push = router.push) {
    if (openingWeakest) return;
    setOpeningWeakest(true);
    try {
      const ids = await prepareWeakest(memory);
      if (ids.length > 0) go(routes.exam({ kind: 'weakest' }, ids));
    } finally {
      setOpeningWeakest(false);
    }
  }
  async function openPairs(go: typeof router.push = router.push) {
    if (openingPairs) return;
    setOpeningPairs(true);
    try {
      const ids = await preparePairDrill(pairs, studied);
      if (ids.length > 0) go(routes.exam({ kind: 'pairs' }, ids));
    } finally {
      setOpeningPairs(false);
    }
  }
  const openDaily = () => {
    if (dailyIds.length > 0) router.push(routes.exam({ kind: 'daily' }, dailyIds));
  };
  // /learn?open=daily (the app icon's "Daily 10" shortcut and the streak reminder's
  // button): start today's Daily 10 as soon as its questions are known, once — and only
  // while Study is on screen (it stays mounted as a hidden tab, and must never pull the
  // learner off another tab when the questions finish loading; tests/navigation-redirects).
  const linkKey = param((params as Record<string, string | string[]>).t) ?? 'once';
  const openedFromLink = useRef<string | null>(null);
  useFocusEffect(useCallback(() => {
    if (openedFromLink.current === linkKey || param(params.open) !== 'daily' || dailyIds.length === 0) return;
    openedFromLink.current = linkKey;
    router.replace(routes.exam({ kind: 'daily' }, dailyIds));
  }, [params.open, dailyIds, linkKey]));
  // /learn?open=weakest (the icon's "Weakest 20" shortcut and the afternoon reminder): start it once, while Study is on screen.
  const openedWeakestFromLink = useRef<string | null>(null);
  useFocusEffect(useCallback(() => {
    if (openedWeakestFromLink.current === linkKey || param(params.open) !== 'weakest' || weakest === 0 || weakestDone) return;
    openedWeakestFromLink.current = linkKey;
    void openWeakest(router.replace);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- started once per link
  }, [params.open, weakest, weakestDone, linkKey]));
  // /learn?open=lesson|practice|flashcards|pairs ("Try it", Find anything, Explore): straight to that thing, once.
  // What it needs may still be loading; when there is nothing to open, the page's own part shows.
  const openedItemFromLink = useRef<string | null>(null);
  const nextLesson = lessonAction?.kind === 'resume-lesson' || lessonAction?.kind === 'start-lesson' || lessonAction?.kind === 'next-topic' ? lessonAction.href : null;
  const lastLessonId = [...progress.completedLessons].sort((a, b) => (progress.lessonCompletedAt[b] ?? 0) - (progress.lessonCompletedAt[a] ?? 0))[0];
  useFocusEffect(useCallback(() => {
    const wanted = param(params.open);
    if (!wanted || openedItemFromLink.current === linkKey) return;
    if (wanted === 'pairs' && pairs.length > 0) {
      openedItemFromLink.current = linkKey;
      void openPairs(router.replace);
      return;
    }
    // Practice and flashcards are the last finished lesson's; before any is finished, the next lesson comes first.
    const href = wanted === 'lesson' || ((wanted === 'practice' || wanted === 'flashcards') && !lastLessonId) ? nextLesson
      : wanted === 'practice' ? routes.legacyLesson(lastLessonId, undefined, 'practice')
      : wanted === 'flashcards' ? routes.legacyLesson(lastLessonId, undefined, 'cards') : null;
    if (!href) return;
    openedItemFromLink.current = linkKey;
    router.replace(href);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- opened once per link
  }, [params.open, linkKey, nextLesson, lastLessonId, pairs.length]));
  // Today's quest rows (owner, 2026-12-22): each quest opens its own thing.
  function questStep(step: QuestId, goals: QuestGoals | null) {
    if (step === 'daily') openDaily();
    else if (step === 'review') router.push(routes.review({ focus: dueTotal > 0 ? 'due' : 'mixed' }));
    else if (step === 'weakest') void openWeakest();
    else if (step === 'label') router.push(routes.labelDiagram());
    else if (step === 'lesson') { if (lessonAction) openNextAction(lessonAction); else router.push(routes.learn()); }
    else if (step === 'quiz' || step === 'row') router.push(routes.customQuizBuilder());
    else if (step === 'fix') {
      const ids = goals?.fix ? mistakesToFix(goals.fix.course) : [];
      if (ids.length) router.push(routes.practice(ids)); else void openWeakest();
    }
    else if (step === 'past') router.push(`/learn/past-questions?course=${goals?.past?.course ?? ''}&view=topic` as never);
    else if (step === 'sprint') router.push(routes.exam({ kind: 'sprint' }));
    else router.push('/social' as never);
  }
  // Which quests are possible today (used once, to pick the day's five).
  const questCanDo = (id: QuestId) => id === 'daily' ? dailyIds.length > 0 : id === 'review' ? dueTotal > 0 : id === 'weakest' ? weakest > 0 : id === 'sprint' || id === 'row' ? overall.counts.tracked > 0 : true;
  // Done for today (owner, 2026-10-31: "for one day it is enough"): the Daily 10, a spaced
  // review, the confused pairs and the weakest 20 leave the tiles once finished today and
  // come back tomorrow. A note under the heading says what is done.
  const finishedToday = quizzes.filter((quiz) => quiz.completedAt >= todayStart);
  const doneToday = new Set<string>([
    ...(questMarks.daily || finishedToday.some((quiz) => quiz.customQuiz?.exam?.kind === 'daily') ? ['daily'] : []),
    ...(reviewDone || finishedToday.some((quiz) => quiz.kind === 'review') ? ['review'] : []),
    ...(finishedToday.some((quiz) => quiz.customQuiz?.exam?.kind === 'pairs') ? ['pairs'] : []),
    ...(weakestDone ? ['weakest'] : []),
  ]);
  const DONE_LABEL: Record<string, string> = { daily: 'Daily 10', review: 'Spaced review', pairs: 'Confused pairs', weakest: 'Your weakest 20' };
  const doneNote = [...doneToday].map((id) => DONE_LABEL[id]).join(', ');
  const allStudyTiles: Tile[] = [
    // First and glowing (owner, 2026-12-19): learners should spot Apex High Yield at once.
    { id: 'past', icon: 'book', title: 'Apex High Yield', detail: 'Past and predicted papers, sat like the exam.', badge: 'Top pick', featured: true, onPress: () => router.push('/learn/past-questions' as never) },
    {
      id: 'daily', icon: 'reinforce', title: 'Daily 10',
      detail: dailyIds.length === 0 ? 'Finish a lesson to open it.' : questMarks.daily ? 'Done for today.' : 'Ten mixed questions on what is due.',
      badge: dailyIds.length > 0 && !questMarks.daily ? 'Today' : undefined,
      onPress: openDaily,
      disabled: dailyIds.length === 0 || questMarks.daily,
    },
    {
      id: 'sprint', icon: 'timer', title: '2-minute sprint',
      detail: sprintBest !== null ? `Your best: ${sprintBest} right.` : 'As many right as you can in two minutes.',
      onPress: () => router.push(routes.exam({ kind: 'sprint' })),
      disabled: overall.counts.tracked === 0,
    },
    {
      id: 'pairs', icon: 'connection', title: 'Confused pairs',
      detail: pairs.length === 0 ? 'Answers you mix up gather here.' : `${pairs[0].terms[0]} or ${pairs[0].terms[1]}?${pairs.length > 1 ? ` And ${pairs.length - 1} more.` : ''}`,
      badge: pairs.length > 0 ? `${pairs.length}` : undefined,
      onPress: () => void openPairs(),
      disabled: pairs.length === 0 || openingPairs,
    },
    { id: 'label', icon: 'image', title: 'Label a diagram', detail: 'Put each name in its place.', onPress: () => router.push(routes.labelDiagram()) },
    {
      id: 'review', icon: 'reinforce', title: 'Spaced review',
      detail: trackedTotal > 0 ? (dueTotal > 0 ? 'What you may forget, first.' : 'Nothing due. Practise anyway.') : 'Finish a lesson to open it.',
      badge: dueTotal > 0 ? `${dueTotal} due` : undefined,
      onPress: () => router.push(routes.review({ focus: dueTotal > 0 ? 'due' : 'mixed' })),
      disabled: trackedTotal === 0,
    },
    { id: 'notes', icon: 'edit', title: 'Review notes', detail: 'What you wrote beside your lessons.', onPress: () => router.push('/learn/notes' as never) },
    { id: 'custom', icon: 'edit', title: 'Custom quiz', detail: 'Your lessons, your questions, your timer.', onPress: () => router.push(routes.customQuizBuilder()) },
    { id: 'starred', icon: 'star', title: 'Starred questions', detail: 'The questions you starred.', onPress: () => router.push('/learn/starred' as never) },
    { id: 'scheduled-mocks', icon: 'timer', title: 'Scheduled mock exams', detail: 'Timed mocks at set times. One attempt.', onPress: () => router.push(routes.scheduledMocks()) },
    { id: 'planner', icon: 'calendar', title: 'Timetable and plans', detail: 'Your week and your lesson plan.', onPress: () => router.push('/learn/planner' as never) },
    { id: 'mock', icon: 'achievement', title: 'Mock exam', detail: 'A timed paper, marked by topic.', onPress: () => router.push(routes.mockExamBuilder()) },
    { id: 'spotter', icon: 'image', title: 'Spotter', detail: 'Timed picture stations, like a practical.', onPress: () => router.push(routes.spotterBuilder()) },
    {
      id: 'weakest', icon: 'trend', title: 'Your weakest 20',
      detail: weakest === 0 ? 'Questions you miss gather here.' : weakestDone ? 'Done today. Go again if you like.' : 'The questions you miss most.',
      badge: weakest > 0 && !weakestDone ? `${weakest} today` : undefined,
      onPress: () => void openWeakest(),
      disabled: weakest === 0 || openingWeakest,
    },
    { id: 'readiness', icon: 'chart', title: 'Exam readiness', detail: 'Often examined, not yet strong for you.', onPress: () => router.push('/learn/readiness' as never) },
    { id: 'focus', icon: 'timer', title: 'Focus timer', detail: 'Study in blocks, with rests between.', onPress: () => router.push(routes.focusTimer()) },
  ];
  const studyTiles = allStudyTiles.filter((tile) => !doneToday.has(tile.id) && (tile.id !== 'notes' || wideForNotes));
  // The tiles in the order a learner meets them (owner, 2026-12-19): exam papers and what is due
  // today first, then quick drills, then building a quiz and rehearsing the exam, then planning
  // and help. Each group has a small label; a group with no tiles left today is not drawn.
  const tileGroups = TILE_GROUPS
    .map((group) => ({ label: group.label, tiles: group.ids.map((id) => studyTiles.find((tile) => tile.id === id)).filter((tile): tile is Tile => Boolean(tile)) }))
    .filter((group) => group.tiles.length > 0);
  const reviewCalendar = (
    <Card style={styles.calendarCard}>
      <SectionHeader
        title="Your week"
        subtitle={`${lessonsThisWeek} lessons and ${reviewsThisWeek} answers this week`}
        style={styles.calendarHeading}
      />
      <ReviewCalendar memory={memory} attempts={reviewAnswers} now={now} />
    </Card>
  );
  const qotd = <QuestionOfTheDay />;
  // What is waiting for today, shown on the Practise part's label.
  const waiting = tileGroups[0]?.label === 'Start here' ? tileGroups[0].tiles.filter((tile) => tile.badge && tile.id !== 'past').length : 0;
  const studyHub = (
    <View style={styles.column}>
      <FindField label="Find a topic, lesson or tool" />
      <SegmentedControl
        label="Parts of Study"
        value={part}
        onChange={setPart}
        options={[
          { value: 'courses', label: 'Courses' },
          { value: 'practise', label: 'Practise', count: waiting },
          { value: 'progress', label: 'Progress' },
        ]}
      />
      {part === 'courses' ? (
      <Enter key="courses" style={styles.column}>
      {viewingOwnClass ? <RewardStrip /> : null}
      {wrappedCard}
      {viewingOwnClass ? <PaperMockCard classId={ownSelection?.classId} now={now} /> : null}
      {/* The courses come first, then the Question of the Day (owner, 2026-12-20); it glows until it is answered. */}
      <LegacyCourseList courses={[...legacyCourses, ...signLanguageCourses(viewing)]} selection={viewing as ClassSelection} headerRight={originate && !browseOpen ? <Button label="Other classes" variant="ghost" size="sm" onPress={() => setBrowseOpen(true)} /> : undefined} />
      {qotd}
      {ownSelection && viewingOwnClass ? (
        <ExamCountdownCard
          lessonsLeft={currentCompletion.total - currentCompletion.completed}
          lessonsDoneToday={lessonsDoneToday}
          reviewsDue={dueTotal}
          now={now}
          onContinue={() => { if (lessonAction) openNextAction(lessonAction); else router.push(routes.learn()); }}
          onWeakest={weakest > 0 ? () => void openWeakest() : undefined}
        />
      ) : null}
      <View style={styles.pair}>
        <View style={styles.half}><DailyQuestCard onStep={questStep} canDo={questCanDo} ready={historyReady} weakestLeft={weakest} reviewDone={reviewDone} courses={ownCourses} /></View>
        {ownSelection && viewingOwnClass ? <View style={styles.half}><ThisWeekCard /></View> : null}
      </View>
      </Enter>
      ) : null}
      {part === 'practise' ? (
      <Enter key="practise" style={styles.column}>
      <TimePicker tiles={studyTiles} />
      <SectionHeader title="Practise and plan" style={styles.hubSection} />
      {doneNote ? <Text style={styles.doneToday}>Done for today: {doneNote}. {doneToday.size === 1 ? 'It comes' : 'They come'} back tomorrow.</Text> : null}
      {tileGroups.map((group) => (
        <View key={group.label} style={styles.tileGroup}>
          <Text style={styles.tileGroupLabel}>{group.label}</Text>
          <TileGrid columns={4} tiles={group.tiles} />
        </View>
      ))}
      </Enter>
      ) : null}
      {part === 'progress' ? (
      <Enter key="progress" style={styles.column}>
      <SectionHeader
        title="Your progress"
        style={styles.partHeading}
        right={<Button label="See everything" variant="ghost" size="sm" onPress={() => router.push(routes.progress())} />}
      />
      {/* This week on the left (wider); rank and goals stacked on the right, matching its height. */}
      <View style={styles.progressRow}>
        <View style={styles.progressWide}><LearningWeekCard /></View>
        <View style={styles.progressStack}>
          <View style={styles.progressFill}><RankProgressCard lifetimeXp={progress.xp} /></View>
          <View style={styles.progressFill}><PersonalGoalsCard /></View>
        </View>
      </View>
      {reviewCalendar}
      </Enter>
      ) : null}
    </View>
  );

  const browsePanel = viewing && browseOpen ? (
    <Card style={styles.browseCard}>
      <SectionHeader
        title="Browse classes"
        subtitle="Look at another class. Yours does not change."
        style={styles.browseHeading}
        right={(
          <View style={styles.browseHeaderActions}>
            <Button label={originate ? 'Close' : 'My class'} variant="ghost" size="sm" onPress={() => (originate ? setBrowseOpen(false) : showEnvironment(ownSelection ?? viewing))} />
          </View>
        )}
      />
      <View style={styles.classChoices} accessibilityRole="radiogroup" accessibilityLabel="Browse class curricula">
        {CLASS_IDS.map((classId) => {
          const selected = classId === viewing.classId;
          return (
            <Interactive
              key={classId}
              onPress={() => showEnvironment({ classId, semester: viewing.semester })}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              style={[styles.classChoice, originate && styles.oChoice, selected && styles.classChoiceSelected]}
            >
              <Text style={[styles.classChoiceText, selected && styles.classChoiceTextSelected]}>{classId}</Text>
            </Interactive>
          );
        })}
      </View>
      <View style={styles.semesterChoices} accessibilityRole="radiogroup" accessibilityLabel="Browse semesters">
        {([1, 2] as const).map((semester) => {
          const selected = semester === viewing.semester;
          return (
            <Interactive
              key={semester}
              onPress={() => showEnvironment({ classId: viewing.classId, semester })}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              style={[styles.semesterChoice, originate && styles.oChoice, selected && styles.classChoiceSelected]}
            >
              <Text style={[styles.classChoiceText, selected && styles.classChoiceTextSelected]}>Semester {semester}</Text>
            </Interactive>
          );
        })}
      </View>
    </Card>
  ) : null;

  // Mid-semester timetable (HB1 and HB2 only, the learner's own class even while
  // previewing another; gone 2 hours after the class's last paper).
  const timetableButton = <ExamTimetableButton classId={ownSelection?.classId} now={now} autoOpen={param(params.open) === 'timetable'} />;

  // Originate (docs/design-system.md): one heading and one primary action (the
  // engine's next step), then the same Study sections as The Originals —
  // courses, question of the day, practise and plan, your progress and your
  // week — drawn in Originate's style.
  if (originate && viewing && !blockedSelection && legacyCourses.length > 0) {
    const next = viewingOwnClass && actions[0]?.kind !== 'explore-learn' ? actions[0] : undefined;
    const name = displayName?.trim();
    return (
      <>
      <Screen width="wide">
        <View style={styles.oTop}>
          <PageHeader
            eyebrow={`${viewing.classId} · Semester ${viewing.semester}${viewingOwnClass ? '' : ' · preview'}`}
            title={name ? `${greeting}, ${name}` : greeting}
            subtitle={
              viewingOwnClass
                ? next ? undefined : 'Pick a course to keep going.'
                : 'Only a preview. Your own class does not change.'
            }
            right={<StreakWidgetCompact onPress={() => router.push(routes.progress())} />}
            style={styles.oHeader}
          />
          {next ? <NextStepCard action={next} done={currentCompletion.completed} total={currentCompletion.total} /> : null}
          <View style={styles.oActions}>
            {viewingOwnClass ? null : <Button label="Back to my class" onPress={() => showEnvironment(ownSelection ?? viewing)} />}
            {timetableButton}
          </View>
        </View>

        {browsePanel ? <View style={styles.oBrowse}>{browsePanel}</View> : null}

        {studyHub}
      </Screen>
      <ApexAiFab />
      </>
    );
  }

  return (
    <>
    <Screen width="wide">
      <View style={styles.topRow}>
        <BackLink fallback={'/' as never} style={styles.noMargin} />
        <View style={styles.topRowEnd}>
          {timetableButton}
          <StreakWidgetCompact onPress={() => router.push(routes.progress())} />
        </View>
      </View>
      <LearningWelcomeAtmosphere>
        <PageHeader
          eyebrow={viewing ? `${viewingOwnClass ? 'My class' : 'Browsing'} · ${viewing.classId} · Semester ${viewing.semester}` : 'Your curriculum'}
          title={displayName?.trim() ? `${greeting}, ${displayName.trim()}` : greeting}
          subtitle={
            viewingOwnClass
              ? actions[0]
                ? `Next: ${actions[0].title}.`
                : 'Choose a subject to start.'
              : 'Only a preview. Your own class does not change.'
          }
          right={compactWelcome ? null : welcomeBadge}
          style={styles.welcomeHeader}
        />
        {compactWelcome && welcomeBadge ? <View style={styles.mobileWelcomeBadge}>{welcomeBadge}</View> : null}
      </LearningWelcomeAtmosphere>

      {viewing ? (
        <View style={styles.browseArea}>
          {!browseOpen ? (
            <View style={styles.browseActions}>
              <Button label="Browse other classes" variant="secondary" trailing="chevronDown" onPress={() => setBrowseOpen(true)} />
            </View>
          ) : (
            browsePanel
          )}
        </View>
      ) : null}

      {blockedSelection && ownSelection ? (
        <ClassAccessCard target={blockedSelection} current={requiredLevel?.selection ?? ownSelection} lessonsComplete={requiredLevel?.completed ?? currentCompletion.completed} lessonsTotal={requiredLevel?.total ?? currentCompletion.total} trialUsed={trial.used} trialExpiresAt={trial.active ? trial.expiresAt : undefined} onStartTrial={() => { if (blockedSelection) { setRequestedFuture(null); router.replace(routes.learnEnvironment(blockedSelection)); } }} onBack={() => { setRequestedFuture(null); showEnvironment(ownSelection); }} />
      ) : viewing && legacyCourses.length > 0 ? (
        // HB1 (the original app's courses) and HB2 Semester 1 (this app's lessons), in the original study style.
        studyHub
      ) : offeredSubjects.length > 0 ? (
        <Columns main={main} side={side} sideWidth={360} />
      ) : (
        <Card tone="insight" style={styles.comingSoon}>
          <View style={styles.comingIcon}><Icon name="book" size={22} color={colors.primaryText} /></View>
          <Text style={styles.comingTitle}>Coming soon</Text>
          <Text style={styles.comingText}>
            {viewing ? `Courses for ${viewing.classId}, Semester ${viewing.semester} will appear here when they are ready.` : 'Your class curriculum will appear here after you choose a class and semester.'}
          </Text>
        </Card>
      )}
    </Screen>
    <ApexAiFab />
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    // Space between the big blocks of the page (courses, question of the day, quest…).
    column: { gap: 16 },
    // Side by side where there is room for both, one under the other on phones.
    pair: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
    half: { flexGrow: 1, flexShrink: 1, flexBasis: 420, minWidth: 0 },
    tutorCard: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between', gap: 14, padding: 18 },
    tutorCopy: { flex: 1, minWidth: 230, gap: 4 },
    tutorEyebrowRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
    tutorEyebrow: { ...Type.overline, color: colors.primaryText },
    tutorTitle: { ...Type.headline, color: colors.text },
    section: { marginTop: 20, marginBottom: 0 },
    toolGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' },
    // A clear pause before each section heading (docs/design-system.md: 24 between sections).
    hubSection: { marginTop: 12, marginBottom: 0 },
    partHeading: { marginTop: 4, marginBottom: 0 },
    doneToday: { fontSize: 13, color: colors.successText, marginBottom: 6 },
    tileGroup: { gap: 8, marginTop: 10 },
    tileGroupLabel: { fontSize: 12, lineHeight: 16, fontWeight: '700', color: colors.textTertiary },
    progressRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, alignItems: 'stretch' },
    progressWide: { flexGrow: 2, flexShrink: 1, flexBasis: 460, minWidth: 0, maxWidth: '100%' },
    progressStack: { flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0, maxWidth: '100%', gap: 16 },
    progressFill: { flexGrow: 1 },
    toolColumn: { flexGrow: 1, flexBasis: 320, minWidth: 0, gap: 16 },
    calendarCard: { gap: 12 },
    calendarHeading: { marginBottom: 0 },
    welcomeHeader: { marginBottom: 0 },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 16,
      flexWrap: 'wrap',
    },
    noMargin: { marginBottom: 0 },
    topRowEnd: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
    mobileWelcomeBadge: { alignSelf: 'flex-start', marginTop: 10 },
    browseArea: { marginTop: -8, marginBottom: 18 },
    browseActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
    browseHeaderActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
    browseCard: { gap: 12 },
    browseHeading: { marginBottom: 0 },
    classChoices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    classChoice: { minWidth: 70, flexGrow: 1, flexBasis: '14%', minHeight: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, backgroundColor: colors.surfaceMuted },
    classChoiceSelected: { backgroundColor: colors.primarySubtle, borderColor: colors.primary, borderWidth: 1.5 },
    classChoiceText: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    classChoiceTextSelected: { color: colors.primaryText },
    semesterChoices: { flexDirection: 'row', gap: 8 },
    semesterChoice: { flex: 1, minHeight: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, backgroundColor: colors.surfaceMuted },
    comingSoon: { gap: 9, alignItems: 'flex-start', maxWidth: 680, paddingVertical: 22 },
    comingIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceElevated },
    comingTitle: { ...Type.title3, color: colors.text },
    comingText: { ...Type.body, color: colors.textSecondary },
    subjectCard: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
    subjectInfo: { flex: 1, minWidth: 0, gap: 4 },
    subjectTitleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
    subjectTitle: { ...Type.title3, color: colors.text },
    subjectTagline: { fontSize: 13, color: colors.textSecondary },
    subjectProgressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
    flex: { flex: 1 },
    subjectMeta: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
    subjectNote: { fontSize: 12, color: colors.textTertiary },
    fill: { flexGrow: 1 },
    reviewCard: { gap: 10 },
    reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    reviewIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.primarySubtle, alignItems: 'center', justifyContent: 'center' },
    kicker: { ...Type.overline, color: colors.textTertiary },
    oTop: { marginBottom: 28, gap: 16 },
    oHeader: { marginBottom: 0 },
    oActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
    oBrowse: { marginBottom: 28 },
    oChoice: { borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: 'transparent' },
    reviewTitle: { ...Type.title2, fontSize: 20, color: colors.text },
    reviewText: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
  });
}
