import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ClassAccessCard } from '@/components/learning/class-access-card';
import { BackLinkWithTimer } from '@/components/learning/focus-timer-chip';
import { InteractiveLayer } from '@/components/learning/interactive-layer';
import { Breadcrumbs } from '@/components/learning/nav-bits';
import { NotesHere } from '@/components/learning/notes-here';
import { Hb2QuestionRound } from '@/components/learning/question-round';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Screen } from '@/components/ui/screen';
import { ErrorScreen, InlineNotice, LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { type XpReward, XpToast } from '@/components/xp-toast';
import type { ThemeColors } from '@/constants/theme';
import { Type } from '@/constants/theme';
import { lessonToText } from '@/data/ai-study';
import { classLessonCompletion, firstClassOffering, firstIncompleteClassBefore, isClassAhead, readAcademicTrial, readClassSelection } from '@/data/class-curriculum';
import { getTopic, hasLessonQuiz } from '@/data/curriculum';
import { guidedFor } from '@/data/guided-lesson';
import { hb2LessonById } from '@/data/hb2-study';
import { ensureLearnDoneLoaded, learnDoneNow, useLearnDoneAll } from '@/data/learn-done';
import { beginLesson, finishLesson } from '@/data/learning/actions';
import { ensureLessonSessionsLoaded, getLessonSession, isHalfway, useLessonSessions } from '@/data/learning/lesson-sessions';
import { fits } from '@/data/learning/resume';
import { starterTerms } from '@/data/learning/start-terms';
import { completedOnly, runDone, runLesson, runNext, startsAfresh } from '@/data/learning/topic-learn-rules';
import { useLearning } from '@/data/learning/use-learning';
import { pastCourseForSubject } from '@/data/past-question-topics';
import { usePastQuestions } from '@/data/past-questions';
import { getSubjectInfo } from '@/data/subjects';
import { getProgressSnapshot, preloadProgress } from '@/data/progress';
import { ensureTopicRunsLoaded, getTopicRun, startTopicRun, updateTopicRun, useTopicRun } from '@/data/topic-learn';
import { useAuth } from '@/hooks/use-auth';
import { useLessonPadInfos } from '@/hooks/use-lesson-pad-infos';
import { useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// Learn by answering for a whole topic (owner, 2027-01-01): the same steps as in each lesson, one lesson
// after another, with five exam questions at the very end. /learn/topic-learn?topic=<topic id>[&again=1]
export default function TopicLearnRoute() {
  const { topic, again } = useLocalSearchParams<{ topic?: string | string[]; again?: string | string[] }>();
  const topicId = param(topic);
  return <TopicLearn key={topicId} topicId={topicId} again={param(again) === '1'} />;
}

function TopicLearn({ topicId, again }: { topicId: string | undefined; again: boolean }) {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const scrollRef = useRef<ScrollView>(null);
  const topic = getTopic(topicId);
  usePastQuestions(topic ? [pastCourseForSubject(topic.subject)] : []);
  const { progress } = useLearning();
  const sessions = useLessonSessions();
  const learned = completedOnly(useLearnDoneAll(), progress.completedLessons);
  const run = useTopicRun(topicId);
  // The lesson on screen; null once every lesson is done. Undefined while the saved place loads.
  const [at, setAt] = useState<string | null | undefined>(undefined);
  const notes = useLessonPadInfos(at ? [at] : []);
  const [showLessons, setShowLessons] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reward, setReward] = useState<XpReward | null>(null);

  const lessons = (topic?.lessons ?? []).filter((lesson) => (lesson.interactive?.length ?? 0) > 0);
  const ids = lessons.map((lesson) => lesson.id);

  const ownSelection = readClassSelection(user?.user_metadata);
  const trial = readAcademicTrial(user?.user_metadata);
  const offering = topic ? firstClassOffering(topic.subject) : null;
  const required = ownSelection && offering && isClassAhead(offering, ownSelection) && !trial.active
    ? firstIncompleteClassBefore(offering, ownSelection, progress.lessonCompletedAt)
    : null;
  const locked = Boolean(offering && required);

  async function open(lessonId: string) {
    setShowLessons(false);
    setError(null);
    try {
      await beginLesson(lessonId, { restart: startsAfresh(getTopicRun(topicId!), getLessonSession(lessonId)) });
      updateTopicRun(topicId!, { at: lessonId });
    } catch (problem) {
      console.warn('Could not open the lesson of a topic run:', problem);
      setError('Your place could not be saved on this device. You can still carry on.');
    }
    setAt(lessonId);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }

  function start(fresh: boolean) {
    const current = fresh ? startTopicRun(topicId!, true) : getTopicRun(topicId!) ?? startTopicRun(topicId!, false);
    const lessonId = runLesson(ids, current, completedOnly(learnDoneNow(), getProgressSnapshot().completedLessons));
    if (lessonId) void open(lessonId);
    else setAt(null);
  }

  // Open where the learner left off, once the saved places are read (the account's copy is not waited for long).
  useEffect(() => {
    if (!topic || locked || !ids.length) return;
    let cancelled = false;
    void Promise.race([
      Promise.all([ensureTopicRunsLoaded(), ensureLearnDoneLoaded(), ensureLessonSessionsLoaded(), preloadProgress()]),
      new Promise((resolve) => setTimeout(resolve, 4000)),
    ]).then(() => {
      if (cancelled) return;
      start(again);
      // So that a refresh does not start it again a second time.
      if (again) router.setParams({ again: undefined });
    });
    return () => { cancelled = true; };
    // Once per topic opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic?.id, locked]);

  if (!topic || !ids.length) {
    return (
      <ErrorScreen
        title="Topic not found"
        message={topicId ? `There is no topic called “${topicId}” to learn by answering.` : 'This link does not name a topic.'}
        primary={{ label: 'Go to Study', onPress: () => router.replace(routes.learn()) }}
      />
    );
  }
  if (offering && required) {
    const level = classLessonCompletion(required.selection, progress.lessonCompletedAt);
    return <Screen width="wide"><ClassAccessCard target={offering} current={required.selection} lessonsComplete={level.completed} lessonsTotal={level.total} trialUsed={trial.used} trialExpiresAt={trial.active ? trial.expiresAt : undefined} onStartTrial={() => router.replace(routes.learnEnvironment(offering))} onBack={() => router.replace(routes.learn())} /></Screen>;
  }
  if (at === undefined) return <LoadingState label="Opening your topic…" />;

  const done = runDone(ids, run, learned);
  const index = at ? ids.indexOf(at) : -1;
  const lesson = index >= 0 ? lessons[index] : null;
  const guided = lesson ? guidedFor(lesson.id) : null;
  const saved = lesson ? sessions[lesson.id] : undefined;
  const session = saved && guided && (saved.phase === 'complete' || fits(saved, guided.steps)) ? saved : undefined;
  const following = lesson ? runNext(ids, done, lesson.id) : null;
  const nextTitle = lessons.find((item) => item.id === following)?.title ?? null;
  const subject = getSubjectInfo(topic.subject);

  // The end of a lesson: it is completed (its XP and coins, as on its own page) and the next one opens.
  async function finished() {
    if (!lesson || busy) return;
    setBusy(true);
    setError(null);
    try {
      if (!progress.completedLessons.includes(lesson.id)) {
        const result = await finishLesson(lesson.id);
        if (result.awarded) {
          setReward({
            amount: result.xp + result.milestones.reduce((sum, item) => sum + item.xp, 0),
            message: 'Lesson completed!',
            lines: [{ label: 'Lesson', amount: result.xp - (result.boost?.amount ?? 0) }, ...(result.boost ? [result.boost] : []), ...result.milestones.map((item) => ({ label: item.label, amount: item.xp }))],
          });
        }
      }
      updateTopicRun(topic!.id, { done: lesson.id });
      if (following) await open(following);
      else {
        setAt(null);
        scrollRef.current?.scrollTo({ y: 0, animated: false });
      }
    } catch (problem) {
      console.warn('Could not complete a lesson of a topic run:', problem);
      setError('The lesson could not be marked complete. Check your connection and try again. Nothing was lost.');
    } finally {
      setBusy(false);
    }
  }

  const header = (
    <Card style={styles.head}>
      <Interactive
        onPress={() => setShowLessons(!showLessons)}
        accessibilityRole="button"
        accessibilityState={{ expanded: showLessons }}
        accessibilityLabel={`${lesson ? `Lesson ${index + 1} of ${ids.length}: ${lesson.title}` : `All ${ids.length} lessons done`}. Shows all lessons.`}
        style={styles.headRow}
      >
        <View style={styles.flex}>
          <Text style={styles.kicker}>{lesson ? `LESSON ${index + 1} OF ${ids.length}` : `ALL ${ids.length} LESSONS DONE`}</Text>
          <Text style={styles.headTitle}>{lesson ? lesson.title : topic.title}</Text>
        </View>
        <Text style={styles.toggle}>{showLessons ? 'Hide' : 'All lessons'}</Text>
      </Interactive>
      <View style={styles.bar} accessibilityLabel={`${done.length} of ${ids.length} lessons done`}>
        {ids.map((id) => {
          const state = sessions[id];
          const part = done.includes(id) ? 1 : id === at && state?.queue.length ? Math.min(1, state.position / state.queue.length) : 0;
          return (
            <View key={id} style={styles.segment}>
              <View style={[styles.fill, { width: `${part * 100}%` }, done.includes(id) && styles.fillDone]} />
            </View>
          );
        })}
      </View>
      {showLessons ? lessons.map((item, i) => {
        const isDone = done.includes(item.id);
        const current = item.id === at;
        return (
          <Interactive
            key={item.id}
            onPress={() => (current ? setShowLessons(false) : void open(item.id))}
            accessibilityRole="button"
            accessibilityLabel={`Lesson ${i + 1}: ${item.title}. ${isDone ? 'Done' : current ? 'You are here' : 'Not done'}`}
            style={({ hovered }) => [styles.row, current && styles.rowCurrent, hovered && styles.rowHover]}
          >
            <View style={[styles.mark, current && styles.markCurrent, isDone && styles.markDone]}>
              {isDone ? <Icon name="check" size={14} color="#FFFFFF" strokeWidth={3} /> : <Text style={[styles.markText, current && styles.markTextCurrent]}>{i + 1}</Text>}
            </View>
            <Text style={[styles.rowTitle, styles.flex]}>{item.title}</Text>
            {current || (!isDone && isHalfway(sessions[item.id])) ? <Text style={styles.rowState}>{current ? 'You are here' : 'Started'}</Text> : null}
          </Interactive>
        );
      }) : null}
    </Card>
  );

  return (
    <View style={styles.screen}>
      <Screen ref={scrollRef} width="learning">
        <BackLinkWithTimer fallback={routes.topic(topic.id) as never} />
        <Breadcrumbs
          items={[
            { label: 'Study', href: routes.learn() },
            { label: subject.name, href: routes.subject(topic.subject) },
            { label: topic.title, href: routes.topic(topic.id) },
            { label: 'Learn by answering' },
          ]}
          style={styles.crumbs}
        />
        <Text style={styles.title} accessibilityRole="header">{topic.title}</Text>
        <NotesHere infos={notes} style={styles.notes} />
        <View style={styles.main}>
          {header}
          {error ? <InlineNotice tone="error" title="Something went wrong" message={error} /> : null}
          {lesson && guided && session ? (
            <InteractiveLayer
              key={`${lesson.id}:${session.startedAt}`}
              lesson={lesson}
              session={session}
              guided={guided}
              aiLesson={{ id: lesson.id, title: lesson.title, text: lessonToText(lesson) }}
              startTerms={starterTerms(lesson)}
              gradeText={() => lessonToText(lesson)}
              completed={progress.completedLessons.includes(lesson.id)}
              completing={busy}
              onComplete={() => void finished()}
              onSummary={() => router.push(routes.lesson(lesson.id, { layer: 'summary' }))}
              onFinished={() => router.push(routes.legacyLesson(lesson.id))}
              onOpenSection={(section) => router.push(hb2LessonById(lesson.id) ? routes.legacyLesson(lesson.id, section + 1) : routes.lesson(lesson.id, { layer: 'read' }))}
              round={null}
              run={{ index, count: ids.length, next: nextTitle, busy, onDone: () => void finished(), onLater: () => { if (following) void open(following); } }}
            />
          ) : null}
          {lesson && !session ? (
            <Card style={styles.end}>
              <Text style={styles.body}>This lesson is done. Go through it once more, or carry on.</Text>
              <Button label="Go through it again" onPress={() => void open(lesson.id)} />
            </Card>
          ) : null}
          {!lesson ? (
            <>
              <Card style={styles.end}>
                <View style={styles.doneMark} accessibilityLabel="Done"><Icon name="check" size={30} color="#FFFFFF" strokeWidth={3} /></View>
                <Text style={styles.endTitle}>You answered your way through the whole topic.</Text>
                <Text style={styles.body}>{ids.length} lessons done. What you missed comes back for review.</Text>
              </Card>
              <Hb2QuestionRound lessonIds={ids} />
              <Card style={styles.end}>
                {ids.some(hasLessonQuiz) ? <Button label="Take the topic quiz" variant="secondary" onPress={() => router.push(routes.topicQuiz(topic.id))} /> : null}
                <Button label="Go through the topic again" variant="secondary" onPress={() => start(true)} />
                <Button label="Back to topic" variant="ghost" onPress={() => router.push(routes.topic(topic.id))} />
              </Card>
            </>
          ) : null}
        </View>
      </Screen>
      <XpToast reward={reward} onHide={() => setReward(null)} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    notes: { alignSelf: 'flex-start', marginTop: 10, marginBottom: 12 },
    screen: { flex: 1 },
    flex: { flex: 1, minWidth: 0 },
    crumbs: { marginBottom: 10 },
    title: { ...Type.title1, color: colors.text, marginBottom: 14 },
    main: { gap: 14 },
    head: { gap: 10 },
    headRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1, color: colors.primaryText },
    headTitle: { fontSize: 17, lineHeight: 23, fontWeight: '800', color: colors.text, marginTop: 2 },
    toggle: { fontSize: 13, fontWeight: '700', color: colors.primaryText },
    bar: { flexDirection: 'row', gap: 4 },
    segment: { flex: 1, height: 7, borderRadius: 4, overflow: 'hidden', backgroundColor: colors.border },
    fill: { height: '100%', borderRadius: 4, backgroundColor: colors.primary },
    fillDone: { backgroundColor: colors.success },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 8, borderRadius: 12 },
    rowCurrent: { backgroundColor: colors.primarySubtle },
    rowHover: { backgroundColor: colors.surfaceMuted },
    mark: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceMuted },
    markCurrent: { backgroundColor: colors.primary },
    markDone: { backgroundColor: colors.success },
    markText: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    markTextCurrent: { color: colors.onPrimary },
    rowTitle: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: colors.text },
    rowState: { fontSize: 12, fontWeight: '700', color: colors.primaryText },
    end: { gap: 10 },
    endTitle: { fontSize: 21, lineHeight: 28, fontWeight: '800', color: colors.text },
    body: { fontSize: 15, lineHeight: 22, color: colors.textSecondary },
    doneMark: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', backgroundColor: colors.success },
  });
}
