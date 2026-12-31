import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { BattleOnThis } from '@/components/social/battle-on-this';
import { Text } from '@/components/ui/text';

import { AskAiFab, AskAiPanel, LessonFlashcards } from '@/components/learning/ai-study';
import { glossaryOf } from '@/data/flashcards';
import { buildLessonDeck, deckQuestionsFrom } from '@/data/lesson-cards';
import { lessonBody } from '@/data/hb2-study';
import { VoiceTutorPanel } from '@/components/learning/voice-tutor';
import { InteractiveLayer } from '@/components/learning/interactive-layer';
import { LESSON_COINS } from '@/data/apex-coins';
import { ClassAccessCard } from '@/components/learning/class-access-card';
import { QuizInProgressCard } from '@/components/learning/quiz-in-progress-card';
import { MemoryStateBadge } from '@/components/learning/memory-ui';
import { Breadcrumbs } from '@/components/learning/nav-bits';
import { LessonHighlighter } from '@/components/learning/lesson-highlighter';
import { BackLinkWithTimer } from '@/components/learning/focus-timer-chip';
import { PathwayPractice } from '@/components/learning/pathway-practice';
import { pathwaysFor } from '@/data/pathways';
import { ReadingLayer } from '@/components/learning/reading-layer';
import { LessonToolTabs } from '@/components/learning/lesson-tools';
import { LamlaLesson } from '@/components/learning/quick-summaries';
import { ClampText } from '@/components/ui/clamp-text';
import { Button } from '@/components/ui/button';
import { Disclosure } from '@/components/ui/disclosure';
import type { IconName } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Columns, Screen } from '@/components/ui/screen';
import { LessonNotes } from '@/components/learning/lesson-notes';
import { useLayoutWidth } from '@/components/side-panel-store';
import { useLearnDone } from '@/data/learn-done';
import { ErrorScreen, InlineNotice, LoadingState } from '@/components/ui/state-views';
import { XpReward, XpToast } from '@/components/xp-toast';
import { isDesktopWidth, type ThemeColors } from '@/constants/theme';
import { pastCourseForSubject } from '@/data/past-question-topics';
import { usePastQuestions } from '@/data/past-questions';
import { conceptKey, findLesson, getCourseInfo, getLessonQuizBank, isTrackableConcept } from '@/data/curriculum';
import { classLessonCompletion, firstClassOffering, firstIncompleteClassBefore, isClassAhead, readAcademicTrial, readClassSelection } from '@/data/class-curriculum';
import { lessonToText } from '@/data/ai-study';
import { hb2LessonById } from '@/data/hb2-study';
import { LessonStartChoice } from '@/components/learning/lesson-start-choice';
import { ComputerTip } from '@/components/learning/computer-tip';
import { LectureSource } from '@/components/learning/lecture-source';
import { PastBuiltIntro } from '@/components/learning/past-built-intro';
import { lessonLectureLabel } from '@/data/lesson-lecture';
import { LessonVideos } from '@/components/learning/lesson-videos';
import { beginLesson, finishLesson, type LessonFinish } from '@/data/learning/actions';
import { saveLessonSession, useLessonSessions } from '@/data/learning/lesson-sessions';
import { describeDue } from '@/data/learning/time';
import { useLearning } from '@/data/learning/use-learning';
import { lessonCompletionXp } from '@/data/learning/xp-rules';
import { getSubjectInfo } from '@/data/subjects';
import { clearLessonPlace, loadLessonPlaces } from '@/data/lesson-place';
import { useLessonPlace } from '@/hooks/use-lesson-place';
import { useThemedStyles } from '@/hooks/use-theme';
import { guidedFor } from '@/data/guided-lesson';
import { starterTerms } from '@/data/learning/start-terms';
import { fits } from '@/data/learning/resume';
import { isHalfway } from '@/data/learning/lesson-sessions';
import { Hb2QuestionRound } from '@/components/learning/question-round';
import { useAuth } from '@/hooks/use-auth';
import { param, routes } from '@/lib/routes';

type View3 = 'learn' | 'read' | 'summary';
type AiView = 'ask' | 'cards' | 'tutor' | 'pathway';
type LessonTab = View3 | AiView | 'quiz';
const AI_LABEL: Record<AiView, string> = { tutor: 'AI Tutor', ask: 'Ask AI', cards: 'Flashcards', pathway: 'Pathways' };
const AI_ICON: Record<AiView, IconName> = { tutor: 'sparkle', ask: 'sparkle', cards: 'reinforce', pathway: 'challenge' };

// /learn/lesson?lesson=<lesson id>[&layer=learn|read][&restart=1]
export default function LessonRoute() {
  const params = useLocalSearchParams<{
    lesson?: string | string[];
    layer?: string | string[];
    restart?: string | string[];
    t?: string | string[];
  }>();
  const lessonId = param(params.lesson);
  const layer = param(params.layer);
  const restart = param(params.restart) === '1';
  return (
    <LessonPlayer
      key={`${lessonId}:${param(params.t) ?? ''}`}
      lessonId={lessonId}
      requestedLayer={layer === 'learn' || layer === 'read' || layer === 'summary' ? layer : undefined}
      restart={restart}
    />
  );
}

function LessonPlayer({
  lessonId,
  requestedLayer,
  restart,
}: {
  lessonId: string | undefined;
  requestedLayer?: View3;
  restart: boolean;
}) {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const ownSelection = readClassSelection(user?.user_metadata);
  const trial = readAcademicTrial(user?.user_metadata);
  const scrollRef = useRef<ScrollView>(null);
  const found = findLesson(lessonId);
  const foundLesson = found?.lesson;
  const foundTopic = found?.topic;
  // The lesson's quiz also asks the past exam questions about it, once they are loaded.
  usePastQuestions(foundTopic ? [pastCourseForSubject(foundTopic.subject)] : []);
  const sessions = useLessonSessions();
  const notesBeside = isDesktopWidth(useLayoutWidth());
  const learnDone = useLearnDone(lessonId, lessonId ? sessions[lessonId] : undefined);
  const { progress, memory, now } = useLearning();
  const [xpReward, setXpReward] = useState<XpReward | null>(null);
  const [finish, setFinish] = useState<LessonFinish | null>(null);
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const lesson = found?.lesson;
  const hasInteractive = (lesson?.interactive?.length ?? 0) > 0;
  const completed = lesson ? progress.completedLessons.includes(lesson.id) : false;
  // "Learn by answering" in parts, one per reading section; a session saved for other steps is not used.
  const guided = lesson && hasInteractive ? guidedFor(lesson.id) : null;
  const saved = lesson ? sessions[lesson.id] : undefined;
  const session = saved && guided && (saved.phase === 'complete' || fits(saved, guided.steps)) ? saved : undefined;
  const firstOffering = found ? firstClassOffering(found.topic.subject) : null;
  const requiredLevel = ownSelection && firstOffering && isClassAhead(firstOffering, ownSelection) && !trial.active
    ? firstIncompleteClassBefore(firstOffering, ownSelection, progress.lessonCompletedAt)
    : null;
  const requiredProgress = requiredLevel ? classLessonCompletion(requiredLevel.selection, progress.lessonCompletedAt) : null;
  const classLocked = Boolean(firstOffering && requiredLevel);

  // Ask AI / AI Flashcards take over the main column while open.
  const [ai, setAi] = useState<AiView | null>(null);
  const pathways = pathwaysFor(lesson?.id);
  const [view, setView] = useState<View3>(() => {
    if (requestedLayer) return requestedLayer;
    if (!hasInteractive) return 'read';
    if (completed) return 'read';
    return 'learn';
  });
  // Reading is the section-by-section reader, one page at a time (hb-lesson), for every lesson
  // that has one (owner, 2026-10-31). It is opened only when the learner asks (the choice, the
  // Read tab, finishing "learn by answering"), as a new page, so Back returns here. (It used to
  // follow from this page's state, so Back bounced straight back into the reader.)
  const sectioned = Boolean(lesson && hb2LessonById(lesson.id));
  // Opening a lesson without saying how asks first: learn by answering, or read.
  const [choosing, setChoosing] = useState(() => !requestedLayer && hasInteractive);
  const openReader = () => {
    if (lesson) router.push(routes.legacyLesson(lesson.id));
  };

  // Back from the questions returns to the lesson, not to its "Lesson completed" card (owner, 2026-12-24).
  const openQuiz = (masteryCheck = false) => {
    if (!lesson) return;
    setFinish(null);
    if (completed && view === 'learn') setChoosing(true);
    router.push(routes.lessonQuiz(lesson.id, { masteryCheck }));
  };

  // Where the learner is, for their next visit (this device only). Reading section by section has its own page.
  const asking = choosing && !(!completed && isHalfway(saved));
  const place = useLessonPlace({
    page: 'lesson',
    lessonId: lesson?.id,
    spot: ready && !classLocked && !asking && !ai && !finish && !(view === 'read' && sectioned) ? { tab: view, section: 0 } : null,
    scroll: scrollRef,
  });

  // Start (or resume) the lesson session once.
  useEffect(() => {
    if (!lesson || classLocked) return;
    let cancelled = false;
    void (async () => {
      try {
        await loadLessonPlaces();
        if (!completed || restart || requestedLayer === 'learn') {
          // A half-finished run is kept; only "Restart", or a run already finished, starts again.
          const started = await beginLesson(lesson.id, { restart: restart || (completed && saved?.phase === 'reading') });
          // So that a refresh does not restart it a second time.
          if (restart) router.setParams({ restart: undefined, t: undefined });
          if (!cancelled && started && !requestedLayer && started.phase === 'reading') setView('read');
        }
      } catch (problem) {
        console.warn('Could not start lesson session:', problem);
        if (!cancelled) setError('Your place could not be saved on this device. Your progress still saves when you complete the lesson.');
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
    // Run once per lesson open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id, classLocked]);

  // (No useMemo: the React Compiler memoises this, and a hand-written list stopped it.)
  const concepts = !foundLesson || !foundTopic
    ? []
    : foundLesson.concepts.filter(isTrackableConcept).map((concept) => ({
        concept,
        memory: memory.concepts.get(conceptKey(foundTopic.id, concept.id)),
      }));

  if (!found || !lesson) {
    return (
      <ErrorScreen
        title="Lesson not found"
        message={lessonId ? `There is no lesson called “${lessonId}”. It may have been renamed or removed.` : 'This link does not name a lesson.'}
        primary={{ label: 'Go to Study', onPress: () => router.replace(routes.learn()) }}
      />
    );
  }

  if (firstOffering && requiredLevel) {
    return <Screen width="wide"><ClassAccessCard target={firstOffering} current={requiredLevel.selection} lessonsComplete={requiredProgress?.completed ?? 0} lessonsTotal={requiredProgress?.total ?? 0} trialUsed={trial.used} trialExpiresAt={trial.active ? trial.expiresAt : undefined} onStartTrial={() => router.replace(routes.learnEnvironment(firstOffering))} onBack={() => router.replace(routes.learn())} /></Screen>;
  }
  if (!ready && !completed && hasInteractive && !session) {
    return <LoadingState label="Opening your lesson…" />;
  }

  const { topic, index } = found;
  const subject = getSubjectInfo(topic.subject);
  const course = getCourseInfo(topic.courseId);
  const quizSize = getLessonQuizBank(lesson.id).length;
  const nextLesson = topic.lessons[index + 1];
  const xp = lessonCompletionXp(lesson.xp);
  const resumed = !completed && session && session.phase === 'interactive' && session.position > 0 && view === 'learn';

  // Part-way through the steps: carry on without asking.
  const midway = !completed && isHalfway(saved);
  if (choosing && !midway) {
    return (
      <LessonStartChoice
        kicker={topic.title}
        title={lesson.title}
        description={lesson.description}
        source={lessonLectureLabel(lesson)}
        lessonId={lesson.id}
        parts={guided?.parts.length ?? 0}
        sections={lesson.chunks.length}
        completed={completed}
        learnDone={learnDone}
        back={routes.topic(topic.id)}
        onLearn={() => {
          if (completed) {
            router.replace(routes.lesson(lesson.id, { layer: 'learn' }));
            return;
          }
          setChoosing(false);
          setView('learn');
        }}
        onRead={() => {
          // The choice stays here: Back from the reader returns to it (it has its own Back).
          if (sectioned) {
            openReader();
            return;
          }
          setChoosing(false);
          setView('read');
        }}
        onSummary={() => {
          setChoosing(false);
          setView('summary');
        }}
        onTutor={() => {
          setChoosing(false);
          setAi('tutor');
        }}
      />
    );
  }

  function scrollTop() {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }

  function goTo(next: View3) {
    setAi(null);
    if (next === 'read' && sectioned) {
      openReader();
      return;
    }
    // Never an empty page: start the steps if there are none to show.
    if (next === 'learn' && lesson && (!session || session.phase === 'complete')) {
      void beginLesson(lesson.id).catch((problem) => console.warn('Could not start lesson session:', problem));
    }
    setView(next);
    scrollTop();
  }

  async function complete() {
    if (completing || !lesson) return;
    setCompleting(true);
    setError(null);
    try {
      const result = await finishLesson(lesson.id);
      setFinish(result);
      clearLessonPlace(lesson.id);
      if (result.awarded) {
        const total = result.xp + result.milestones.reduce((sum, item) => sum + item.xp, 0);
        setXpReward({
          amount: total,
          message: 'Lesson completed!',
          lines: [{ label: 'Lesson', amount: result.xp - (result.boost?.amount ?? 0) }, ...(result.boost ? [result.boost] : []), ...result.milestones.map((item) => ({ label: item.label, amount: item.xp }))],
        });
      }
      scrollTop();
    } catch (problem) {
      console.warn('Could not complete lesson:', problem);
      setError('The lesson could not be marked complete. Check your connection and try again — nothing was lost.');
    } finally {
      setCompleting(false);
    }
  }

  const notesInfo = { lessonId: lesson.id, title: lesson.title, group: subject.name, topic: topic.title };
  const outline = (
    <View style={styles.side}>
      <QuizInProgressCard lessonId={lesson?.id} />
      <Card style={styles.sideCard}>
        <Text style={styles.kicker}>THIS LESSON</Text>
        {(['learn', 'read', 'summary'] as View3[]).map((layer, i) => {
          const disabled = layer === 'learn' && !hasInteractive;
          const active = view === layer && !ai;
          const label = layer === 'learn' ? 'Learn interactively' : layer === 'read' ? 'Read & revise' : 'LAMLA mode';
          const detail =
            layer === 'learn'
              ? hasInteractive
                ? session && !completed
                  ? `Step ${Math.min(session.position + 1, session.queue.length)} of ${session.queue.length}`
                  : `${guided!.parts.length} parts`
                : 'Not available for this lesson'
              : layer === 'read'
                ? `${lesson.chunks.length} sections`
                : 'Last-minute revision';
          return (
            <Interactive
              key={layer}
              onPress={() => (layer === 'learn' && completed ? router.push(routes.lesson(lesson.id, { layer: 'learn' })) : goTo(layer))}
              disabled={disabled}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={({ hovered }) => [styles.outlineRow, active && styles.outlineActive, hovered && styles.outlineHover]}
            >
              <Text style={[styles.outlineNumber, active && styles.outlineNumberActive, layer === 'learn' && learnDone && styles.outlineNumberDone]}>{layer === 'learn' && learnDone ? '✓' : i + 1}</Text>
              <View style={styles.flex}>
                <Text style={styles.outlineLabel}>{label}</Text>
                <Text style={styles.outlineDetail}>{layer === 'learn' && learnDone ? `Done · ${detail}` : detail}</Text>
              </View>
            </Interactive>
          );
        })}
        <Interactive
          onPress={() => openQuiz(!completed)}
          disabled={quizSize === 0}
          style={({ hovered }) => [styles.outlineRow, hovered && styles.outlineHover]}
        >
          <Text style={styles.outlineNumber}>4</Text>
          <View style={styles.flex}>
            <Text style={styles.outlineLabel}>{completed ? 'Lesson quiz' : 'Test out (quiz)'}</Text>
            <Text style={styles.outlineDetail}>{quizSize > 0 ? `${quizSize} questions in the bank` : 'No quiz yet'}</Text>
          </View>
        </Interactive>
      </Card>

      {concepts.length > 0 ? (
        <Card style={styles.sideCard}>
          <Text style={styles.kicker}>CONCEPTS IN THIS LESSON</Text>
          {concepts.map(({ concept, memory: state }) => (
            <View key={concept.id} style={styles.conceptRow}>
              <Text style={styles.conceptName}>{concept.name}</Text>
              {state ? (
                <View style={styles.conceptState}>
                  <MemoryStateBadge state={state.state} due={state.due} />
                  {state.dueAt && !state.due ? <Text style={styles.conceptDue}>review {describeDue(state.dueAt, now)}</Text> : null}
                </View>
              ) : (
                <Pill label="New" />
              )}
            </View>
          ))}
        </Card>
      ) : null}
      {notesBeside ? <LessonNotes info={notesInfo} beside /> : null}
    </View>
  );

  const aiLesson = { id: lesson.id, title: lesson.title, text: lessonToText(lesson) };
  // The lesson's flashcards (data/lesson-cards.ts), with the AI's extra cards under them.
  // Built only while the Flashcards tab is open (it reads the whole lesson).
  const deck = ai === 'cards' ? (() => { const body = lessonBody(lesson); return buildLessonDeck({ lessonId: lesson.id, ...body, glossary: glossaryOf(body.sections), questions: deckQuestionsFrom(getLessonQuizBank(lesson.id)) }); })() : [];
  const lessonMain = (
    <View style={styles.main}>
      {error ? <InlineNotice tone="error" title="Something went wrong" message={error} /> : null}

      {/* One video for this lesson, if there is one; it opens the lesson's videos page. */}
      <LessonVideos lessonId={lesson.id} />

      {(finish?.awarded || (completed && finish)) ? (
        <Card style={styles.doneCard}>
          <Text style={styles.doneTitle}>✓ Lesson completed</Text>
          <Text style={styles.doneText}>
            {finish?.awarded ? `+${finish.xp} XP · +${LESSON_COINS} Apex Coins. ` : ''}
            {concepts.length} concept{concepts.length === 1 ? '' : 's'} come back for review tomorrow.
          </Text>
          {finish?.milestones.map((item) => (
            <Text key={item.label} style={styles.milestone}>
              ★ {item.label} · +{item.xp} XP
            </Text>
          ))}
          <View style={styles.doneActions}>
            {quizSize > 0 ? <Button fullWidth label="Take the lesson quiz" trailing="→" onPress={() => openQuiz()} /> : null}
            {nextLesson ? (
              <Button fullWidth label={`Next: ${nextLesson.title}`} variant="secondary" onPress={() => router.push(routes.lesson(nextLesson.id))} />
            ) : null}
            <Button fullWidth label="Back to topic" variant="ghost" onPress={() => router.push(routes.topic(topic.id))} />
          </View>
          <BattleOnThis topicId={topic.id} />
        </Card>
      ) : null}

      {resumed ? (
        <View style={styles.resume}>
          <Text style={styles.resumeText}>Welcome back — you are where you left off.</Text>
          <Button label="Restart lesson" size="sm" variant="ghost" onPress={() => router.replace(routes.lesson(lesson.id, { layer: 'learn', restart: true }))} />
        </View>
      ) : null}

      {view === 'learn' && guided && session && session.phase !== 'complete' ? (
        <InteractiveLayer
          aiLesson={aiLesson}
          guided={guided}
          completed={completed}
          completing={completing}
          onComplete={() => void complete()}
          onSummary={() => goTo('summary')}
          startTerms={starterTerms(lesson)}
          gradeText={() => lessonToText(lesson)}
          onOpenSection={(section) => (sectioned ? router.push(routes.legacyLesson(lesson.id, section + 1)) : goTo('read'))}
          round={<Hb2QuestionRound lessonIds={[lesson.id]} />}
          lesson={lesson}
          session={session}
          onFinished={() => {
            saveLessonSession({ ...session, phase: 'reading' });
            // Coming back from the reader shows the choice, never the finished steps again.
            if (sectioned) setChoosing(true);
            goTo('read');
          }}
        />
      ) : null}

      {view === 'learn' && hasInteractive && (!session || session.phase === 'complete') ? (
        <Card style={styles.sideCard}>
          <Text style={styles.doneText}>Lesson completed. Go through the steps again any time.</Text>
          <Button label="Practise interactively" onPress={() => router.replace(routes.lesson(lesson.id, { layer: 'learn', restart: true }))} />
        </Card>
      ) : null}

      {view === 'read' ? (
        <>
          {hasInteractive && !completed && session?.phase === 'interactive' ? (
            <InlineNotice
              tone="info"
              message="The questions are still waiting in Learn, and they help this stick."
            />
          ) : null}
          {completed && !finish && concepts.some((item) => item.memory) ? (
            <Card tone="primary" style={styles.recallFirst}>
              <Text style={styles.completeTitle}>Recall first, then re-read</Text>
              <Text style={styles.doneText}>
                A short check first makes the reading stick.
              </Text>
              <Button
                label="Quick recall check · 10 questions"
                onPress={() => router.push(routes.review({ lessonId: lesson.id, focus: 'mixed', size: 10 }))}
              />
            </Card>
          ) : null}
          {sectioned ? (
            // Opened straight on the reading (a read link): the reader is one tap away, never a jump.
            <Card style={styles.sideCard}>
              <Text style={styles.completeTitle}>Read section by section</Text>
              <Text style={styles.doneText}>{lesson.chunks.length} sections, one page at a time.</Text>
              <View style={styles.doneActions}>
                <Button label="Start reading" onPress={openReader} />
                <Button label="Back to topic" variant="ghost" onPress={() => router.push(routes.topic(topic.id))} />
              </View>
            </Card>
          ) : (
            <ReadingLayer lesson={lesson} />
          )}
          {!completed ? (
            <Card tone="primary" style={styles.completeCard}>
              <Text style={styles.completeTitle}>Finished the lesson?</Text>
              <Text style={styles.doneText}>
                Its {concepts.length} concepts will come back for review.
              </Text>
              <Button
                label={`Complete lesson · +${xp} XP`}
                variant="gold"
                size="lg"
                loading={completing}
                onPress={() => void complete()}
              />
            </Card>
          ) : !finish ? (
            <View style={styles.doneActions}>
              {quizSize > 0 ? <Button label="Take the lesson quiz" onPress={() => openQuiz()} /> : null}
              {nextLesson ? (
                <Button label={`Next: ${nextLesson.title}`} variant="secondary" onPress={() => router.push(routes.lesson(nextLesson.id))} />
              ) : null}
              <Button label="Back to topic" variant="ghost" onPress={() => router.push(routes.topic(topic.id))} />
            </View>
          ) : null}
        </>
      ) : null}

      {view === 'summary' ? (
        <>
          <LamlaLesson lesson={lesson} />
          <View style={styles.doneActions}>
            <Button label="Read section by section" variant="secondary" onPress={() => goTo('read')} />
            <Button label="Back to topic" variant="ghost" onPress={() => router.push(routes.topic(topic.id))} />
          </View>
        </>
      ) : null}
    </View>
  );

  const main = ai ? (
    <View style={styles.main}>
      {ai === 'pathway' ? <PathwayPractice pathways={pathways} /> : ai === 'tutor' ? <VoiceTutorPanel lesson={aiLesson} /> : ai === 'ask' ? <AskAiPanel lesson={aiLesson} /> : <LessonFlashcards cards={deck} lesson={aiLesson} />}
    </View>
  ) : <LessonHighlighter lessonId={lesson.id}>{lessonMain}</LessonHighlighter>;

  function openAi(next: AiView) {
    setAi(next);
    scrollTop();
  }

  function openTab(next: LessonTab) {
    if (next === 'quiz') openQuiz(!completed);
    else if (next === 'ask' || next === 'cards' || next === 'tutor' || next === 'pathway') openAi(next);
    else goTo(next);
  }

  return (
    <View style={styles.screen}>
      <Screen ref={scrollRef} width="wide" onScrolled={place.onScrolled} onContentHeight={place.onContentHeight}>
        <BackLinkWithTimer fallback={'/learn' as never} paid={completed} />
        <Breadcrumbs
          items={[
            { label: 'Study', href: routes.learn() },
            { label: subject.name, href: routes.subject(topic.subject) },
            ...(course && course.title !== subject.name ? [{ label: course.title, href: routes.course(course.id) }] : []),
            { label: topic.title, href: routes.topic(topic.id) },
            { label: `Lesson ${index + 1} of ${topic.lessons.length}` },
          ]}
          style={styles.crumbs}
        />
        <Text style={styles.title} accessibilityRole="header">
          {lesson.title}
        </Text>
        <ClampText style={styles.description}>{lesson.description}</ClampText>
        <LectureSource text={lessonLectureLabel(lesson)} lessonId={lesson.id} style={styles.lectureSource} />
        <PastBuiltIntro lessonId={lesson.id} />
        {completed ? <Pill label="Completed" tone="success" style={styles.headerPills} /> : null}
        {lesson.objectives && lesson.objectives.length > 0 ? (
          // One line until it is opened, so the learning itself starts on the first screen of a phone.
          <Disclosure title={`What you’ll learn · ${lesson.objectives.length}`} style={styles.objectives}>
            {lesson.objectives.map((objective, i) => (
              <Text key={i} style={styles.objective}>
                • {objective}
              </Text>
            ))}
          </Disclosure>
        ) : null}

        <View accessibilityRole="tablist">
          <LessonToolTabs<LessonTab>
            tabs={[
              { id: 'learn', label: 'Learn', icon: 'challenge', disabled: !hasInteractive, done: learnDone },
              { id: 'read', label: 'Read', icon: 'book' },
              { id: 'summary', label: 'LAMLA', icon: 'xp' },
              { id: 'quiz', label: 'Quiz', icon: 'check', disabled: quizSize === 0 },
              ...([...(pathways.length ? ['pathway'] : []), ...(hasInteractive ? ['cards', 'ask'] : ['cards', 'tutor', 'ask'])] as AiView[]).map((id) => ({ id, label: AI_LABEL[id], icon: AI_ICON[id] })),
            ]}
            active={ai ?? view}
            onChange={openTab}
          />
        </View>

        {view === 'read' && !ai ? <ComputerTip id="lessons" /> : null}
        {notesBeside ? null : <LessonNotes info={notesInfo} beside={false} />}
        <Columns main={main} side={outline} sideWidth={320} stretchSide />
      </Screen>
      {view === 'read' && !ai ? <AskAiFab lesson={aiLesson} /> : null}
      <XpToast reward={xpReward} onHide={() => setXpReward(null)} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screen: { flex: 1 },
    flex: { flex: 1 },
    crumbs: { marginBottom: 12 },
    title: { fontSize: 28, fontWeight: '800', lineHeight: 35, color: colors.text },
    description: { fontSize: 15, lineHeight: 22, color: colors.textSecondary, marginTop: 4 },
    lectureSource: { marginTop: 8 },
    headerPills: { marginTop: 10 },
    objectives: { marginTop: 14, marginBottom: 16 },
    objective: { fontSize: 14, lineHeight: 21, color: colors.text },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.textTertiary, marginBottom: 6 },
    main: { gap: 14 },
    side: { gap: 14, flexGrow: 1 },
    sideCard: { gap: 8 },
    outlineRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 8, borderRadius: 10 },
    outlineActive: { backgroundColor: colors.primarySubtle },
    outlineHover: { backgroundColor: colors.surfaceMuted },
    outlineNumber: {
      width: 26,
      height: 26,
      borderRadius: 13,
      textAlign: 'center',
      lineHeight: 26,
      fontSize: 12,
      fontWeight: '800',
      color: colors.textSecondary,
      backgroundColor: colors.surfaceMuted,
      overflow: 'hidden',
    },
    outlineNumberActive: { backgroundColor: colors.primary, color: colors.onPrimary },
    outlineNumberDone: { backgroundColor: colors.success, color: '#FFFFFF' },
    outlineLabel: { fontSize: 14, fontWeight: '700', color: colors.text },
    outlineDetail: { fontSize: 12, color: colors.textTertiary },
    conceptRow: { gap: 4, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.divider },
    conceptName: { fontSize: 13, fontWeight: '700', color: colors.text },
    conceptState: { gap: 3 },
    conceptDue: { fontSize: 11, color: colors.textTertiary },
    resume: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      backgroundColor: colors.primarySubtle,
      borderRadius: 14,
      paddingVertical: 6,
      paddingLeft: 14,
      paddingRight: 6,
    },
    resumeText: { flex: 1, fontSize: 13, fontWeight: '600', color: colors.primaryText },
    completeCard: { gap: 10, alignItems: 'flex-start' },
    recallFirst: { gap: 8, alignItems: 'flex-start' },
    completeTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
    doneCard: { gap: 8, borderColor: colors.successBorder, backgroundColor: colors.successSubtle },
    doneTitle: { fontSize: 20, fontWeight: '800', color: colors.successText },
    doneText: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    milestone: { fontSize: 14, fontWeight: '700', color: colors.accentText },
    doneActions: { width: '100%', maxWidth: 360, alignSelf: 'center', gap: 10, marginTop: 8 },
  });
}
