import { findLessonPractice, resumeHref, resumeLabel, useQuizDrafts } from '@/hooks/use-quiz-drafts';
import { LESSON_COINS } from '@/data/apex-coins';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { type ScrollView, StyleSheet, View } from 'react-native';

import { useLayoutWidth } from '@/components/side-panel-store';
import { LessonNotes } from '@/components/learning/lesson-notes';
import { useLearnDone } from '@/data/learn-done';
import { QuizInProgressCard } from '@/components/learning/quiz-in-progress-card';
import { LessonReferences } from '@/components/learning/lesson-references';
import { ComputerTip } from '@/components/learning/computer-tip';
import { LectureSource } from '@/components/learning/lecture-source';
import { LessonPicture } from '@/components/learning/lesson-picture';
import { PastBuiltIntro } from '@/components/learning/past-built-intro';
import { PicturePages } from '@/components/learning/picture-pages';
import { LessonVideos } from '@/components/learning/lesson-videos';
import { splitAidLine, useWrongLine } from '@/components/learning/wrong-statement';
import { LessonHighlighter } from '@/components/learning/lesson-highlighter';
import { CONFUSIONS } from '@/data/hb2-study';
import { findLesson } from '@/data/curriculum';
import { LegacyBlocks, Rich, TermContext } from '@/components/learning/legacy-blocks';
import { BackLinkWithTimer } from '@/components/learning/focus-timer-chip';
import { ArthropodPractice } from '@/components/learning/arthropod-practice';
import { GENETICS_TOOLS, GeneticsTools } from '@/components/learning/genetics-tools';
import { EnzymeKinetics, KINETICS_LESSONS } from '@/components/learning/enzyme-kinetics';
import { PathwayPractice } from '@/components/learning/pathway-practice';
import { hasArthropods } from '@/data/arthropod-id';
import { pathwaysFor } from '@/data/pathways';
import { WorkedProblems } from '@/components/learning/worked-problems';
import { problemsFor } from '@/data/worked-problems';
import { AidsPanel, GlossaryPanel, LessonToolTabs, StepsPanel, type ToolTab, type ToolTabInfo } from '@/components/learning/lesson-tools';
import { ExplainPoint, PointAiContext } from '@/components/learning/explain-point';
import { AskAiFab, AskAiPanel, LessonFlashcards } from '@/components/learning/ai-study';
import { LessonPracticePanel, type PracticeChoice } from '@/components/learning/lesson-practice-panel';
import { VoiceTutorPanel } from '@/components/learning/voice-tutor';
import { Hb1Lamla, Hb1Learn } from '@/components/learning/hb1-study';
import { isHalfway, saveLessonSession, getLessonSession, useLessonSessions } from '@/data/learning/lesson-sessions';
import { legacyToText } from '@/data/ai-study';
import { glossaryOf } from '@/data/flashcards';
import { buildLessonDeck, type DeckQuestion } from '@/data/lesson-cards';
import { lessonDeckQuestions } from '@/data/lesson-practice-counts';
import { BattleOnThis } from '@/components/social/battle-on-this';
import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Screen } from '@/components/ui/screen';
import { Sheet } from '@/components/ui/sheet';
import { ErrorScreen, LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { setPendingXpReward } from '@/components/xp-toast';
import { Type, type ThemeColors } from '@/constants/theme';
import { withBoost } from '@/data/learning/powerups';
import { lessonCompletionXp } from '@/data/learning/xp-rules';
import {
  legacyCourse,
  type LegacyLessonBody,
  type LegacyLessonMeta,
  loadLegacyLessonBody,
  loadLegacyLessonMeta,
  loadLegacySectionProgress,
  plainText,
  saveLegacySectionProgress,
} from '@/data/legacy-study';
import { useEasyReading } from '@/data/settings';
import { markQuest } from '@/data/daily-quest';
import { completeLesson, getProgressSnapshot, useProgress } from '@/data/progress';
import { finishLesson } from '@/data/learning/actions';
import { clearLessonPlace, lessonPlace, loadLessonPlaces } from '@/data/lesson-place';
import { openingSection } from '@/data/lesson-place-rules';
import { padInfoOf } from '@/hooks/use-lesson-pad-infos';
import { useLessonPlace } from '@/hooks/use-lesson-place';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';
import { friendlyError } from '@/lib/errors';

// /learn/hb-lesson?lesson=<id>[&section=n] — an original-app lesson, read the
// way the original app taught it: one section at a time (its kicker, title
// and blocks), key words that explain themselves when tapped, and the
// lesson's study aids (mnemonics, facts, steps) at the end. Finishing every
// section completes the lesson here (XP once), then its practice questions.
export default function LegacyLessonRoute() {
  const params = useLocalSearchParams<{ lesson?: string | string[] }>();
  // Each lesson opens fresh. The tab keeps this page mounted, so without the key
  // the last lesson's "Lesson completed" card stayed on the next lesson opened.
  return <LegacyLessonScreen key={param(params.lesson) ?? ''} />;
}

const tabFrom = (name: string | undefined): ToolTab => (name === 'cards' || name === 'practice' || name === 'glossary' || name === 'learn' || name === 'lamla' || name === 'problems' || name === 'pathway' || name === 'kinetics' || name === 'identify' || name === 'mnemonics' || name === 'facts' || name === 'steps' ? name : 'read');

/** Tabs that are not a part of the lesson to come back to. */
const PLACELESS: readonly ToolTab[] = ['ask', 'tutor', 'practice'];
/** Tabs whose words can be highlighted: the lesson's own text and study aids. */
const MARKABLE: readonly ToolTab[] = ['read', 'learn', 'lamla', 'glossary', 'mnemonics', 'facts', 'steps'];

function LegacyLessonScreen() {
  const drafts = useQuizDrafts();
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const params = useLocalSearchParams<{ lesson?: string | string[]; section?: string | string[]; tab?: string | string[]; t?: string | string[] }>();
  const lessonId = param(params.lesson);
  // The page's own room (less the Ask AI panel when it is open beside the lesson).
  const wide = useLayoutWidth() >= 1000;
  const progress = useProgress();
  const scroll = useRef<ScrollView>(null);
  const [meta, setMeta] = useState<LegacyLessonMeta | null>(null);
  const [body, setBody] = useState<LegacyLessonBody | null>(null);
  const [index, setIndex] = useState(0);
  const [readCount, setReadCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [term, setTerm] = useState<{ word: string; meaning: string } | null>(null);
  const [finished, setFinished] = useState<{ xp: number } | null>(null);
  // The lesson's own questions, turned into flashcards too (they join the deck once loaded).
  const [deckQuestions, setDeckQuestions] = useState<DeckQuestion[]>([]);
  const [tab, setTab] = useState<ToolTab>(() => tabFrom(param(params.tab)));
  // The page stays mounted: a link that names a tab opens it.
  const asked = `${param(params.tab) ?? ''}:${param(params.t) ?? ''}`;
  const [lastAsked, setLastAsked] = useState(asked);
  if (asked !== lastAsked) {
    setLastAsked(asked);
    // A link that names no tab (Continue) opens the part of the last visit.
    setTab(tabFrom(param(params.tab) ?? lessonPlace('reader', `${lessonId}`)?.tab));
  }
  const sessions = useLessonSessions();
  const learnDone = useLearnDone(lessonId, lessonId ? sessions[lessonId] : undefined);
  const [completing, setCompleting] = useState(false);
  // The lesson's study tools (data/flashcards.ts): its key words as a glossary and flashcards.
  const glossary = useMemo(() => (body ? glossaryOf(body.sections) : []), [body]);
  const cards = useMemo(
    () => (lessonId && body ? buildLessonDeck({ lessonId, sections: body.sections, extras: body.extras, glossary, questions: deckQuestions }) : []),
    [lessonId, body, glossary, deckQuestions]
  );
  // What Ask AI and AI Flashcards read: this lesson's own text.
  const aiLesson = useMemo(() => (body && meta ? { id: meta.id, title: meta.title, text: legacyToText(meta.title, body.sections, body.extras) } : null), [body, meta]);

  // When this lesson was opened, so a boost that ends while it is being read still counts (withBoost).
  const openedAt = useRef(0);
  useEffect(() => { openedAt.current = Date.now(); }, [lessonId]);

  useEffect(() => {
    if (!lessonId) return;
    let live = true;
    Promise.all([loadLegacyLessonMeta(lessonId), loadLegacyLessonBody(lessonId), loadLegacySectionProgress(), loadLessonPlaces()])
      .then(([found, lessonBody, read]) => {
        if (!live) return;
        setMeta(found);
        setBody(lessonBody);
        const already = read[lessonId] ?? 0;
        const place = lessonPlace('reader', lessonId);
        setReadCount(already);
        const requested = Number(param(params.section));
        const total = lessonBody.sections.length;
        setIndex(Number.isInteger(requested) && requested >= 1 && requested <= total ? requested - 1 : openingSection(place, already, total));
        if (place && !param(params.section) && !param(params.tab)) setTab(tabFrom(place.tab));
      })
      .catch((problem) => { if (live) setError(friendlyError(problem, 'This lesson could not be loaded.')); });
    return () => { live = false; };
    // The section param only picks the starting section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  // Easy reading turned on or off while the lesson is open: the same section, in the other text.
  const easyReading = useEasyReading();
  const [drawnEasy, setDrawnEasy] = useState(easyReading);
  useEffect(() => {
    if (!lessonId || drawnEasy === easyReading) return;
    let live = true;
    loadLegacyLessonBody(lessonId)
      .then((fresh) => { if (live) { setBody(fresh); setDrawnEasy(easyReading); } })
      .catch(() => undefined);
    return () => { live = false; };
  }, [lessonId, easyReading, drawnEasy]);

  useEffect(() => {
    if (!meta) return;
    let live = true;
    lessonDeckQuestions({ id: meta.id, course: meta.course, subject: meta.subject, qids: meta.qids })
      .then((found) => { if (live) setDeckQuestions(found); })
      .catch(() => undefined);
    return () => { live = false; };
  }, [meta]);

  // Where the learner is, for their next visit (this device only).
  const place = useLessonPlace({
    page: 'reader',
    lessonId,
    spot: body && meta && !finished && !PLACELESS.includes(tab) ? { tab, section: index } : null,
    read: readCount,
    scroll,
  });

  if (!lessonId) return <ErrorScreen title="No lesson chosen" message="Open a lesson from Study." primary={{ label: 'Back to Study', onPress: () => router.replace(routes.learn()) }} />;
  if (error) return <ErrorScreen title="Lesson unavailable" message={error} primary={{ label: 'Back to Study', onPress: () => router.replace(routes.learn()) }} />;
  if (!body || !meta) return <LoadingState label="Loading the lesson…" />;

  const course = legacyCourse(meta.course);
  const total = body.sections.length;
  const section = body.sections[index];
  const isLast = index === total - 1;
  const done = progress.completedLessons.includes(meta.id);
  const questions = meta.qids?.length ?? meta.qcount ?? 0;

  const go = (next: number) => {
    setIndex(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  async function markRead(upTo: number) {
    if (upTo <= readCount) return;
    setReadCount(upTo);
    await saveLegacySectionProgress(meta!.id, upTo);
  }

  async function next() {
    await markRead(index + 1);
    if (!isLast) {
      go(index + 1);
      return;
    }
    if (meta!.subject) {
      // HB2: this app's lesson, finished the same way as on its lesson page (XP, power-ups, topic milestones).
      const result = await finishLesson(meta!.id);
      if (result.awarded) setPendingXpReward({ amount: result.xp, message: `Lesson completed · ${meta!.title}`, ...(result.boost ? { lines: [{ label: 'Lesson', amount: result.xp - result.boost.amount }, result.boost] } : {}) });
      setFinished({ xp: result.xp });
      clearLessonPlace(meta!.id);
    } else {
      await finishHb1();
    }
    scroll.current?.scrollTo({ y: 0, animated: true });
  }

  async function finishHb1() {
    // A running boost pays here as it does on HB2 lessons (2026-12-30: HB1 used to get nothing from one).
    const again = getProgressSnapshot().completedLessons.includes(meta!.id);
    const { xp, line } = await withBoost(again ? 0 : lessonCompletionXp(undefined), async (amount) => ((await completeLesson(meta!.id, 'biochemistry', amount, undefined, meta!.title)) ? amount : 0), getLessonSession(meta!.id)?.startedAt ?? openedAt.current);
    // Daily quest "Finish a lesson" (finishLesson does the same for HB2 lessons, even on a repeat).
    void markQuest('lesson').catch(() => undefined);
    if (xp > 0) setPendingXpReward({ amount: xp, message: `Lesson completed · ${meta!.title}`, ...(line ? { lines: [{ label: 'Lesson', amount: xp - line.amount }, line] } : {}) });
    const session = getLessonSession(meta!.id);
    if (session) saveLessonSession({ ...session, phase: 'complete' });
    setFinished({ xp });
    clearLessonPlace(meta!.id);
  }

  async function completeFromLearn() {
    if (completing) return;
    setCompleting(true);
    try {
      await finishHb1();
      setTab('read');
      scroll.current?.scrollTo({ y: 0, animated: true });
    } finally {
      setCompleting(false);
    }
  }

  const openTab = (next: ToolTab) => {
    setFinished(null);
    setTab(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const openSection = (section: number) => {
    openTab('read');
    go(section);
  };
  const midway = isHalfway(sessions[meta.id]);

  const savedPractice = course ? findLessonPractice(drafts, course.id, meta.id) : undefined;
  // Built when pressed: its `attempt` stamp must be new each time, or the open practice page shows the old run.
  const startPractice = (choice: PracticeChoice = {}) => { if (course) router.push(routes.legacyPractice({ course: course.id, lesson: meta.id, lessonCount: choice.count, lessonSource: choice.source })); };
  // Back from the questions returns to the lesson, not to its "Lesson completed" card (owner, 2026-12-24).
  const resumePractice = () => { if (savedPractice) { setFinished(null); router.push(resumeHref(savedPractice)); } };
  const practicePanel = course ? (
    <LessonPracticePanel lesson={{ id: meta.id, course: meta.course, subject: meta.subject, qids: meta.qids }} aiLesson={aiLesson} resumeLabel={savedPractice ? resumeLabel(savedPractice) : undefined} onStart={startPractice} onResume={resumePractice} />
  ) : null;

  const outline = (
    <>
    <QuizInProgressCard lessonId={meta.id} />
    <Card style={styles.outline}>
      <Text style={styles.outlineTitle}>Sections</Text>
      <ProgressBar value={total ? Math.min(readCount, total) / total : 0} height={5} label="Sections read" />
      {body.sections.map((item, i) => {
        const read = i < readCount;
        return (
          <Interactive key={item.id} onPress={() => { setFinished(null); go(i); }} accessibilityRole="button" style={({ hovered }) => [styles.outlineItem, i === index && !finished && styles.outlineActive, hovered && styles.outlineHover]}>
            <View style={[styles.outlineMark, read && styles.outlineMarkDone]}>{read ? <Icon name="check" size={10} color="#FFFFFF" strokeWidth={3} /> : <Text style={styles.outlineNum}>{i + 1}</Text>}</View>
            <Text style={styles.outlineText} numberOfLines={2}>{plainText(item.title)}</Text>
          </Interactive>
        );
      })}
    </Card>
    </>
  );

  // HB2 lessons are this app's own lessons: they list their references at the end.
  const local = findLesson(meta.id);
  const localLesson = local?.lesson;
  const notesInfo = padInfoOf(meta);

  const reader = finished ? (
    <Card style={styles.finished}>
      <Enter kind="pop" style={styles.finishedMark}><Icon name="check" size={32} color={colors.background} strokeWidth={3} /></Enter>
      <Text style={styles.finishedTitle}>Lesson completed</Text>
      <Text style={styles.finishedName}>{meta.title}</Text>
      {finished.xp > 0 ? (
        <View style={styles.finishedRewards}>
          <Pill label={`+${finished.xp} XP`} tone="primary" />
          <Pill label={`+${LESSON_COINS} Apex Coins`} tone="success" />
        </View>
      ) : <Text style={styles.finishedText}>Already completed earlier.</Text>}
      <View style={styles.finishedActions}>
        <Text style={styles.finishedNext}>WHAT NEXT?</Text>
        {course ? <Button fullWidth label={savedPractice ? `Resume practice · ${resumeLabel(savedPractice)}` : 'Practice questions'} icon={<Icon name="edit" size={17} color={colors.onPrimary} />} onPress={() => { if (savedPractice) resumePractice(); else { setFinished(null); setTab('practice'); scroll.current?.scrollTo({ y: 0, animated: false }); } }} /> : null}
        <Button fullWidth label={cards.length ? `Flashcards (${cards.length})` : 'Flashcards'} variant="secondary" icon={<Icon name="reinforce" size={17} color={colors.text} />} onPress={() => { setFinished(null); setTab('cards'); scroll.current?.scrollTo({ y: 0, animated: false }); }} />
        <Button fullWidth label="Learn by answering" variant="secondary" icon={<Icon name="challenge" size={17} color={colors.text} />} onPress={() => { if (meta.subject) { setFinished(null); router.push(routes.lesson(meta.id, { layer: 'learn' })); } else openTab('learn'); }} />
        <Button fullWidth label="Back to the course" variant="ghost" onPress={() => router.push(course ? routes.legacyCourse(course.id) : routes.learn())} />
      </View>
      <BattleOnThis topicId={local?.topic.id} lessonId={meta.id} courseId={course?.id} />
      <StudyAids body={body} />
    </Card>
  ) : (
    <View style={styles.reader}>
      <Text style={styles.crumb}>Section {index + 1} of {total}{section?.kicker ? ` · ${plainText(section.kicker)}` : ''}</Text>
      <Rich x={section?.title ?? ''} style={styles.sectionTitle} />
      {localLesson ? <PicturePages lesson={localLesson} section={localLesson.chunks[index]?.title} /> : null}
      <TermContext.Provider value={(word, meaning) => setTerm({ word, meaning })}>
        <LegacyBlocks blocks={section?.blocks ?? []} />
      </TermContext.Provider>
      {isLast ? <StudyAids body={body} /> : null}
      {isLast && localLesson ? <LessonReferences lesson={localLesson} /> : null}
      <View style={styles.nav}>
        <Button label="Previous" variant="secondary" disabled={index === 0} onPress={() => go(index - 1)} />
        <Button label={isLast ? (done ? 'Finish' : 'Finish the lesson') : 'Next section'} trailing="→" onPress={() => void next()} />
      </View>
    </View>
  );

  const extras = body.extras;
  // The panel rises in when the tab or the section changes, never while the learner is inside one.
  const panelKey = tab === 'read' ? `read:${finished ? 'done' : index}` : tab;
  const problems = problemsFor(meta.id);
  const tools = GENETICS_TOOLS[meta.id] ?? [];
  const pathways = pathwaysFor(meta.id);
  const tabs: ToolTabInfo[] = [
    { id: 'read', label: 'Read', icon: 'book' },
    ...(problems.length || tools.length ? [{ id: 'problems' as const, label: tools.length ? 'Crosses and pedigrees' : 'Worked problems', icon: 'edit' as const }] : []),
    ...(hasArthropods(meta.id) ? [{ id: 'identify' as const, label: 'Name the arthropod', icon: 'search' as const }] : []),
    ...(KINETICS_LESSONS.includes(meta.id) ? [{ id: 'kinetics' as const, label: 'Graphs', icon: 'challenge' as const }] : []),
    ...(pathways.length ? [{ id: 'pathway' as const, label: 'Pathways', icon: 'challenge' as const }] : []),
    ...(meta.subject ? [] : [{ id: 'learn' as const, label: 'Learn by answering', icon: 'challenge' as const, done: learnDone }, { id: 'lamla' as const, label: 'LAMLA mode', icon: 'reinforce' as const }]),
    { id: 'cards' as const, label: cards.length ? `Flashcards (${cards.length})` : 'Flashcards', icon: 'reinforce' as const },
    ...(glossary.length ? [{ id: 'glossary' as const, label: 'Glossary', icon: 'lesson' as const }] : []),
    ...(extras?.mnemonics?.length ? [{ id: 'mnemonics' as const, label: 'Mnemonics', icon: 'sparkle' as const }] : []),
    ...(extras?.facts?.length ? [{ id: 'facts' as const, label: 'Key facts', icon: 'info' as const }] : []),
    ...(extras?.steps?.items?.length ? [{ id: 'steps' as const, label: plainText(extras.steps.title) || 'Steps', icon: 'chart' as const }] : []),
    { id: 'tutor' as const, label: 'AI Tutor', icon: 'sparkle' as const },
    { id: 'ask' as const, label: 'Ask AI', icon: 'sparkle' as const },
    ...(course ? [{ id: 'practice' as const, label: 'Practice', icon: 'edit' as const }] : []),
  ];
  const page =
    tab === 'practice' ? practicePanel
    : tab === 'learn' && !meta.subject ? <Hb1Learn meta={meta} body={body.usual ?? body} aiLesson={aiLesson} completed={done} completing={completing} onComplete={() => void completeFromLearn()} onRead={() => openTab('read')} onLamla={() => openTab('lamla')} onOpenSection={openSection} />
    : tab === 'lamla' && !meta.subject ? <Hb1Lamla meta={meta} body={body.usual ?? body} onOpenSection={openSection} />
    : tab === 'identify' && hasArthropods(meta.id) ? <ArthropodPractice lessonId={meta.id} />
    : tab === 'kinetics' && KINETICS_LESSONS.includes(meta.id) ? <EnzymeKinetics />
    : tab === 'pathway' && pathways.length ? <PathwayPractice pathways={pathways} />
    : tab === 'problems' && tools.length ? <GeneticsTools tools={tools} problems={problems} />
    : tab === 'problems' && problems.length ? <WorkedProblems templates={problems} />
    : tab === 'cards' ? <LessonFlashcards cards={cards} lesson={aiLesson} />
    : tab === 'glossary' ? <GlossaryPanel glossary={glossary} />
    : tab === 'tutor' && aiLesson ? <VoiceTutorPanel lesson={aiLesson} />
    : tab === 'ask' && aiLesson ? <AskAiPanel lesson={aiLesson} />
    : tab === 'mnemonics' && extras?.mnemonics ? <AidsPanel title="Mnemonics" intro="Memory hooks for this lesson." groups={extras.mnemonics} />
    : tab === 'facts' && extras?.facts ? <AidsPanel title="Key facts" intro="The points to remember from this lesson." groups={extras.facts} />
    : tab === 'steps' && extras?.steps ? <StepsPanel steps={extras.steps} />
    : reader;
  const panel = MARKABLE.includes(tab) ? <LessonHighlighter lessonId={meta.id}>{page}</LessonHighlighter> : page;

  return (
    <PointAiContext.Provider value={aiLesson}>
    <View style={styles.screen}>
    <Screen ref={scroll} width="wide" onScrolled={place.onScrolled} onContentHeight={place.onContentHeight}>
      <BackLinkWithTimer fallback={course ? routes.legacyCourse(course.id) : routes.learn()} paid={done} />
      <View style={styles.head}>
        {meta.subject ? <Text style={styles.icon}>{meta.icon}</Text> : <LessonPicture lessonId={meta.id} icon={meta.icon} size={64} />}
        <View style={styles.flex}>
          <Text style={styles.title}>{meta.title}</Text>
          {meta.sub ? <Text style={styles.sub}>{meta.sub}</Text> : null}
          <LectureSource text={meta.lecture} lessonId={meta.id} style={styles.lecture} />
          <PastBuiltIntro lessonId={meta.id} source={meta.lecture} />
        </View>
        {done ? <Pill label="Completed" tone="success" /> : <Pill label={`${Math.min(readCount, total)}/${total} sections`} tone="primary" />}
      </View>
      {!finished && tab === 'read' ? (
        // Studying is not just reading (owner, 2026-10-24): the step-by-step version, which
        // starts from the basics and builds up with short questions, is where to begin; the
        // reading below is the full notes to revise from. Same lesson, same progress.
        <PressableCard onPress={() => (meta.subject ? router.push(routes.lesson(meta.id, { layer: 'learn' })) : openTab('learn'))} accessibilityLabel="Learn this lesson step by step, from the basics" style={styles.modeCard}>
          <View style={styles.modeIcon}><Icon name="challenge" size={20} color={colors.onPrimary} /></View>
          <View style={styles.flex}>
            <Text style={styles.modeTitle}>{midway ? 'Continue where you left off' : learnDone ? '✓ Learn by answering done' : done ? 'Learn it again, step by step' : 'New to this? Start here'}</Text>
            <Text style={styles.modeText}>Short steps from the basics, with questions as you go.</Text>
          </View>
          <View style={styles.modeGo}>
            <Text style={styles.modeGoText}>{midway ? 'Continue' : learnDone ? 'Again' : 'Start'}</Text>
            <Icon name="chevronRight" size={16} color={colors.onPrimary} />
          </View>
        </PressableCard>
      ) : null}
      {/* One video for this lesson, if there is one; it opens the lesson's videos page. */}
      <LessonVideos lessonId={meta.id} />
      <LessonToolTabs tabs={tabs} active={tab} onChange={(next) => {
        setTab(next);
        scroll.current?.scrollTo({ y: 0, animated: false });
      }} />
      {tab === 'read' && !finished ? <ComputerTip id="lessons" /> : null}
      {wide ? null : <LessonNotes info={notesInfo} beside={false} />}
      {wide ? (
        <View style={styles.columns}>
          <Enter key={panelKey} style={styles.main}>{panel}</Enter>
          <View style={styles.side}>
            {tab === 'read' ? outline : null}
            <LessonNotes info={notesInfo} beside />
          </View>
        </View>
      ) : (
        <View style={styles.stack}>
          <Enter key={panelKey}>{panel}</Enter>
          {tab === 'read' ? outline : null}
        </View>
      )}
      <Sheet visible={Boolean(term)} onClose={() => setTerm(null)} title={term?.word ?? ''}>
        <Text style={styles.termMeaning}>{term ? plainText(term.meaning) : ''}</Text>
      </Sheet>
    </Screen>
    {tab === 'read' && !finished ? <AskAiFab lesson={aiLesson} focus={section ? plainText(section.title) : undefined} /> : null}
    </View>
    </PointAiContext.Provider>
  );
}

function StudyAids({ body }: { body: LegacyLessonBody }) {
  const styles = useThemedStyles(createStyles);
  const groups = [
    ...(body.extras?.mnemonics ?? []).map((group) => ({ kind: 'Mnemonic', ...group })),
    ...(body.extras?.facts ?? []).map((group) => ({ kind: 'Quick facts', ...group })),
  ];
  const steps = body.extras?.steps;
  if (!groups.length && !steps) return null;
  return (
    <View style={styles.aids}>
      <Text style={styles.aidsTitle}>Study aids</Text>
      {groups.map((group, i) => (
        <View key={i} style={styles.aid}>
          <Text style={styles.aidKind}>{group.kind.toUpperCase()}</Text>
          <Rich x={group.h} style={styles.aidHead} />
          <View style={styles.aidList}>
            {group.lines.map((line, j) => <AidLine key={j} line={line} mnemonic={group.kind === 'Mnemonic'} asked={group.h === 'Asked in past papers'} wrong={group.h === CONFUSIONS} />)}
          </View>
        </View>
      ))}
      {steps ? (
        <View style={styles.aid}>
          <Text style={styles.aidKind}>STEPS</Text>
          <Text style={styles.aidHead}>{steps.title}</Text>
          <View style={styles.aidList}>
            {steps.items.map((item, j) => (
              <View key={j} style={styles.aidRow}>
                <View style={styles.aidNumber}><Text style={styles.aidNumberText}>{j + 1}</Text></View>
                <View style={styles.flex}>
                  <Rich x={item.t} style={styles.aidLineTitle} />
                  <Rich x={item.d} style={styles.aidLine} />
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}

// One study-aid line as a bullet (or its own number when it starts with one). A line written
// "<b>Term</b> — explanation" (common confusions) shows the term on top, the explanation under it.
function AidLine({ line, mnemonic, asked, wrong }: { line: string; mnemonic: boolean; asked: boolean; wrong: boolean }) {
  const styles = useThemedStyles(createStyles);
  const struck = useWrongLine();
  const numbered = /^\s*(\d+)[.)]\s+/.exec(line);
  const text = line.replace(/^\s*(?:[•·▪◦‣*-]|\d+[.)])\s+/, '');
  const split = splitAidLine(text);
  return (
    <View style={styles.aidRow}>
      {numbered ? (
        <View style={styles.aidNumber}><Text style={styles.aidNumberText}>{numbered[1]}</Text></View>
      ) : mnemonic ? null : (
        <View style={styles.aidBullet} />
      )}
      <View style={styles.flex}>
        {split ? (
          <>
            <Rich x={split[0]} style={wrong ? [styles.aidLineTitle, struck] : styles.aidLineTitle} />
            <Rich x={split[1]} style={styles.aidLine} />
          </>
        ) : (
          <Rich x={text} style={styles.aidLine} />
        )}
        {asked ? <ExplainPoint point={text} /> : null}
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screen: { flex: 1 },
    flex: { flex: 1, minWidth: 0 },
    head: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8, marginBottom: 16, flexWrap: 'wrap' },
    icon: { fontSize: 38 },
    title: { ...Type.title1, color: colors.text },
    sub: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
    lecture: { marginTop: 6 },
    columns: { flexDirection: 'row', gap: 24, alignItems: 'flex-start', justifyContent: 'center' },
    modeCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, marginBottom: 18, borderWidth: 1.5, borderColor: colors.primaryBorder },
    modeIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
    modeTitle: { ...Type.headline, color: colors.text },
    modeText: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary, marginTop: 2 },
    modeGo: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.primary },
    modeGoText: { fontSize: 13.5, fontWeight: '800', color: colors.onPrimary },
    // Wider reading column on big screens (owner, 2026-10-31: use the space).
    main: { flex: 1, minWidth: 0, maxWidth: 1000 },
    side: { width: 300, alignSelf: 'stretch' },
    stack: { gap: 18 },
    reader: { gap: 4 },
    crumb: { ...Type.overline, color: colors.primaryText, marginBottom: 6 },
    sectionTitle: { ...Type.title2, color: colors.text, marginBottom: 14 },
    nav: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginTop: 18 },
    outline: { gap: 6, padding: 16 },
    outlineTitle: { ...Type.headline, color: colors.text, marginBottom: 4 },
    outlineItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7, paddingHorizontal: 8, borderRadius: 10 },
    outlineActive: { backgroundColor: colors.primarySubtle },
    outlineHover: { backgroundColor: colors.surfaceMuted },
    outlineMark: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
    outlineMarkDone: { backgroundColor: colors.success, borderColor: colors.success },
    outlineNum: { fontSize: 10.5, fontWeight: '800', color: colors.textSecondary },
    outlineText: { flex: 1, fontSize: 13, lineHeight: 18, color: colors.text },
    finished: { alignItems: 'center', gap: 10, padding: 26 },
    finishedMark: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.success },
    finishedTitle: { ...Type.title2, color: colors.text },
    finishedText: { fontSize: 15, color: colors.textSecondary, textAlign: 'center' },
    practicePanel: { alignItems: 'center', gap: 12, padding: 22 },
    countPicker: { alignSelf: 'stretch', gap: 8, marginTop: 4 },
    finishedName: { fontSize: 15, lineHeight: 22, color: colors.textSecondary, textAlign: 'center', maxWidth: 360 },
    finishedRewards: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
    // One even column: every choice the same width, the main one first.
    finishedActions: { alignSelf: 'center', width: '100%', maxWidth: 360, gap: 10, marginTop: 10, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border },
    finishedNext: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.textTertiary, textAlign: 'center', marginBottom: 2 },
    aids: { gap: 14, marginTop: 22, alignSelf: 'stretch' },
    aidsTitle: { ...Type.title3, color: colors.text },
    aid: { gap: 6, paddingVertical: 16, paddingHorizontal: 18, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceMuted },
    aidKind: { ...Type.overline, color: colors.accentText },
    aidHead: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 4 },
    aidList: { gap: 12 },
    aidRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    aidBullet: { width: 6, height: 6, borderRadius: 3, marginTop: 9, backgroundColor: colors.accentText },
    aidNumber: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accentSubtle, marginTop: 1 },
    aidNumberText: { fontSize: 12, fontWeight: '700', color: colors.accentText },
    aidLineTitle: { fontSize: 14.5, lineHeight: 21, fontWeight: '700', color: colors.text, marginBottom: 2 },
    aidLine: { fontSize: 14.5, lineHeight: 23, color: colors.text },
    termMeaning: { fontSize: 15, lineHeight: 23, color: colors.text },
  });
}
