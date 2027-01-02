import { findLessonPractice, resumeHref, resumeLabel, useQuizDrafts } from '@/hooks/use-quiz-drafts';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { usePastQuestions } from '@/data/past-questions';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { LectureSource } from '@/components/learning/lecture-source';
import { ComputerTip } from '@/components/learning/computer-tip';
import { SimulationLibrary } from '@/components/learning/simulation-library';
import { SkeletonAtlas } from '@/components/learning/skeleton-atlas';
import { TopicGlyph } from '@/components/learning/glyphs';
import { LessonPicture } from '@/components/learning/lesson-picture';
import { CourseCoverImage } from '@/components/learning/course-cover';
import { LegacyCourseTile } from '@/components/learning/legacy-course-tile';
import { CoursePracticeModes } from '@/components/learning/course-practice-modes';
import { QuestionSetsSheet } from '@/components/learning/question-sets-sheet';
import { useLayoutWidth } from '@/components/side-panel-store';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { ErrorScreen, LoadingState } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { ANATOMY_DRILLS_COVER, courseCover } from '@/data/course-covers';
import { legacyCourse, loadCourseSets, loadLegacyLessons, loadLegacySectionProgress, type LegacyLessonMeta, plainText } from '@/data/legacy-study';
import { useProgress } from '@/data/progress';
import { findLesson } from '@/data/curriculum';
import { useNow } from '@/data/learning/use-learning';
import { writtenPapers } from '@/data/written-questions';
import { legacyQuestionMemory, legacyReviewFor } from '@/data/legacy-review';
import { useQuestionHistory } from '@/data/question-history';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { usePagePart } from '@/hooks/use-page-part';
import { param, routes } from '@/lib/routes';
import { friendlyError } from '@/lib/errors';

const COURSE_TABS = ['lessons', 'practice', 'atlas', 'simulations'] as const;

// /learn/hb-course?course=<id> — one of the original app's HB1 courses, in
// this app's layout: its lessons as a path in order, each with its sections,
// reading time and practice questions, plus the course's question sets and an
// Apex Challenge.
export default function LegacyCourseRoute() {
  const params = useLocalSearchParams<{ course?: string | string[] }>();
  // Each course opens fresh. The tab keeps this page mounted, so without the key the last course's
  // lessons stayed under the new course's name until its own had loaded.
  return <LegacyCourseScreen key={param(params.course) ?? ''} />;
}

function LegacyCourseScreen() {
  const drafts = useQuizDrafts();
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  // The cover picture sits beside the course's details on a wide page and above them on a narrow one.
  const layoutWidth = useLayoutWidth();
  const wideHeader = layoutWidth >= 760;
  // Shorter on a phone (owner, 2026-12-23), so the lessons start on the first screen.
  const bannerHeight = Math.round(Math.min(200, Math.max(120, layoutWidth * 0.34)));
  const params = useLocalSearchParams<{ course?: string | string[]; tab?: string | string[] }>();
  const course = legacyCourse(param(params.course));
  const progress = useProgress();
  // HB2 lessons count the past exam questions about them in their practice.
  usePastQuestions(course?.subject ? [course.id] : []);
  const history = useQuestionHistory();
  const now = useNow();
  // The original questions in the same spaced-review engine (HB2 questions are in Study → Spaced review).
  const review = useMemo(() => (course && !course.subject ? legacyReviewFor(course.id, legacyQuestionMemory(history), now) : null), [course, history, now]);
  const [lessons, setLessons] = useState<LegacyLessonMeta[] | null>(null);
  const [sets, setSets] = useState<{ id: string; name: string; count: number }[] | null>(null);
  const [setsOpen, setSetsOpen] = useState(false);
  const [sectionsRead, setSectionsRead] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  // Anatomy also has the 3D skeleton atlas and HB2 Physiology the lesson simulations, each on its own tab:
  // add &tab=practice, &tab=atlas or &tab=simulations to the address to open it directly.
  const [tab, setTab] = usePagePart('tab', COURSE_TABS, 'lessons');

  useEffect(() => {
    if (!course) return;
    let live = true;
    // The lessons show as soon as they are ready; the sections read fill in when they arrive
    // (they only draw the small progress marks, and never hold the page back).
    loadLegacyLessons(course.id)
      .then((list) => { if (live) setLessons(list); })
      .catch((problem) => { if (live) setError(friendlyError(problem, 'This course could not be loaded.')); });
    loadLegacySectionProgress()
      .then((read) => { if (live) setSectionsRead(read); })
      .catch(() => {});
    loadCourseSets(course.id).then((value) => { if (live) setSets(value); }).catch(() => {});
    return () => { live = false; };
  }, [course]);

  const completed = useMemo(() => new Set(progress.completedLessons), [progress.completedLessons]);
  if (!course) return <ErrorScreen title="Course not found" message="Open a course from Study." primary={{ label: 'Back to Study', onPress: () => router.replace(routes.learn()) }} />;
  if (error) return <ErrorScreen title="Course unavailable" message={error} primary={{ label: 'Back to Study', onPress: () => router.replace(routes.learn()) }} />;
  if (!lessons) return <LoadingState label="Loading lessons…" />;

  // The anatomy courses (HB1 "anatomy" and HB2 "hb2-anatomy") also have the 3D skeleton atlas.
  const isAnatomy = course.id === 'anatomy' || course.id === 'hb2-anatomy';
  // HB2 Physiology is built from this app's lessons, which have the simulations.
  const isPhysiology = course.subject === 'physiology';
  // A course with questions but no lessons yet (HB3): practice is open, and is where it starts.
  const hasPractice = lessons.length > 0 || Boolean(sets?.length);
  const shownTab = tab === 'lessons' && !lessons.length && sets?.length && !param(params.tab) ? 'practice' : tab;

  const cover = courseCover(course.id);
  const done = lessons.filter((lesson) => completed.has(lesson.id)).length;
  // Topics (HB2): each gets a clear heading in the path — its number, lessons and progress.
  const topics = [...new Set(lessons.map((lesson) => lesson.group).filter((group): group is string => Boolean(group)))];
  // Sections (anatomy: Gross Anatomy, Microanatomy, Embryology): topics are numbered within their section.
  const sectionOf = (group: string) => lessons.find((lesson) => lesson.group === group)?.section;
  const topicPlace = (group: string) => {
    const section = sectionOf(group);
    const peers = section ? topics.filter((item) => sectionOf(item) === section) : topics;
    return { section, number: peers.indexOf(group) + 1, total: peers.length };
  };
  const topicStats = (group: string) => {
    const own = lessons.filter((lesson) => lesson.group === group);
    return { total: own.length, done: own.filter((lesson) => completed.has(lesson.id)).length };
  };
  // HB2 lessons are this app's lessons: a topic made of them has its own topic page.
  const topicIdOf = (group: string) => {
    const first = lessons.find((lesson) => lesson.group === group);
    return (first && findLesson(first.id)?.topic.id) || null;
  };
  const byTopic = topics.length > 0 && topics.every((group) => topicIdOf(group));
  // The first topic, in course order, with lessons still to do.
  const nextTopic = topics.find((group) => { const stats = topicStats(group); return stats.done < stats.total; }) ?? null;
  const totalQuestions = sets ?sets.reduce((sum, set) => sum + set.count, 0) : null;

  return (
    <Screen width="content">
      <BackLink fallback={routes.learn()} />
      <Card style={[styles.header, cover && styles.headerWithCover, cover && wideHeader && styles.headerWithCoverWide]}>
        {cover ? <CourseCoverImage cover={cover} style={wideHeader ? styles.coverSide : [styles.coverBanner, { height: bannerHeight }]} /> : <LegacyCourseTile course={course} size={64} />}
        <View style={[styles.headerText, cover && styles.headerTextWithCover]}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{course.name}</Text>
            <Pill label={`${course.classId} · Semester ${course.semester}`} tone="primary" />
          </View>
          <Text style={styles.desc}>{course.desc}</Text>
          <View style={styles.progressRow}>
            <ProgressBar value={lessons.length ? done / lessons.length : 0} height={6} style={styles.flex} label={`${course.name} lessons completed`} />
            <Text style={styles.meta}>{lessons.length ? `${done}/${lessons.length} lessons` : 'Lessons coming soon'}{totalQuestions !== null ? ` · ${totalQuestions.toLocaleString()} questions` : ''}</Text>
          </View>
          {lessons.length ? <View style={styles.actions}>
            <Button label="Practice the course" size="sm" onPress={() => router.push(routes.legacyPractice({ course: course.id }))} />
            <Button label="Apex Challenge" size="sm" variant="gold" trailing="⚡" onPress={() => router.push(routes.legacyPractice({ course: course.id, apex: true }))} />
          </View> : null}
        </View>
      </Card>

      {/* Lessons first, practice one tap away (2026-12-23: practice used to push the topics down the page).
          Anatomy also has the 3D atlas and HB2 Physiology the lesson simulations. */}
      <SegmentedControl
        label={`${course.name} sections`}
        value={shownTab}
        onChange={setTab}
        options={[
          { value: 'lessons' as const, label: byTopic ? 'Topics' : 'Lessons' },
          ...(hasPractice ? [{ value: 'practice' as const, label: 'Practice', count: review?.due.length }] : []),
          ...(isAnatomy ? [{ value: 'atlas' as const, label: 'Atlas' }] : []),
          ...(isPhysiology ? [{ value: 'simulations' as const, label: 'Simulations' }] : []),
        ]}
        style={styles.tabs}
      />

      {isAnatomy && shownTab === 'atlas' ? (
        <><ComputerTip id="atlas" /><SkeletonAtlas /></>
      ) : isPhysiology && shownTab === 'simulations' ? (
        <SimulationLibrary subject="physiology" />
      ) : shownTab === 'practice' ? (
        <>
      {review && review.tracked > 0 ? (
        <Card style={styles.reviewCard}>
          <View style={styles.reviewText}>
            <Text style={styles.reviewTitle}>Spaced review</Text>
            <Text style={styles.summary}>{review.due.length ? `${review.due.length} question${review.due.length === 1 ? ' is' : 's are'} due to come back.` : 'Nothing is due right now.'} {review.missed.length ? `${review.missed.length} answered wrongly last time.` : ''}</Text>
          </View>
          <View style={styles.actions}>
            <Button label={review.due.length ? `Review ${Math.min(20, review.due.length)} due` : 'Nothing due'} size="sm" disabled={!review.due.length} onPress={() => router.push(routes.legacyPractice({ course: course.id, review: 'due' }))} />
            <Button label="Fix your mistakes" size="sm" variant="secondary" disabled={!review.missed.length} onPress={() => router.push(routes.legacyPractice({ course: course.id, review: 'missed' }))} />
          </View>
        </Card>
      ) : null}

      {/* Anatomy drills moved here from the Study page (owner, 2026-12-19). They are written from the
          HB2 gross anatomy topics, so only the HB2 Anatomy course shows them. */}
      {course.id === 'hb2-anatomy' && lessons.length ? (
        <PressableCard onPress={() => router.push(routes.anatomyDrills())} accessibilityRole="button" accessibilityLabel="Anatomy drills. Stack the layers, work out what an injury hits, learn why each part sits where it does, learn to read micrographs, and put Embryology in order." style={styles.drillCard}>
          {/* The woodcut figure, big and whole, down the left side of the card (owner, 2026-12-22). */}
          <CourseCoverImage cover={ANATOMY_DRILLS_COVER} style={[styles.drillPicture, { width: wideHeader ? 190 : 118 }]} />
          <View style={styles.drillBody}>
            <Text style={styles.drillTitle}>Anatomy drills</Text>
            <Text style={styles.summary}>Stack the layers, work out what an injury hits, learn why each part sits where it does, learn to read micrographs, and learn what happens when in Embryology.</Text>
            <View style={styles.drillPills}>
              <Pill label="Stack the layers" tone="primary" />
              <Pill label="What gets hit?" tone="primary" />
              <Pill label="Why is it there?" tone="primary" />
              <Pill label="Read micrographs" tone="primary" />
              <Pill label="Embryology timeline" tone="primary" />
            </View>
            <View style={styles.drillOpen}>
              <Text style={styles.drillOpenText}>Open the drills</Text>
              <Icon name="arrowRight" size={16} color={colors.primaryText} />
            </View>
          </View>
        </PressableCard>
      ) : null}

      {writtenPapers(course.id).length ? (
        <Card style={styles.reviewCard}>
          <View style={styles.reviewText}>
            <Text style={styles.reviewTitle}>Written questions</Text>
            <Text style={styles.desc}>Short answers from past papers, with model answers.</Text>
          </View>
          <Button label="Open" size="sm" onPress={() => router.push(routes.written(course.id))} />
        </Card>
      ) : null}
      {lessons.length ? <CoursePracticeModes course={course} lessons={lessons} sets={sets ?? []} /> : null}
      {sets?.length ? (
        <>
          <SectionHeader title="Question sets" subtitle={course.subject ? 'Practise each topic’s questions in mixed types.' : course.classId === 'HB3' ? 'Past and predicted papers, by topic.' : 'The course’s quizzes and past questions, as in the original app.'} style={styles.section} />
          <Button label={`Open the question sets (${sets.length})`} variant="secondary" onPress={() => setSetsOpen(true)} />
          <QuestionSetsSheet visible={setsOpen} onClose={() => setSetsOpen(false)} courseId={course.id} sets={sets} />
        </>
      ) : null}
        </>
      ) : (
        <>
      <SectionHeader
        title={byTopic ? 'Topics' : 'Lessons'}
        subtitle={lessons.length ? (byTopic ? `${done} of ${lessons.length} lessons done` : `${lessons.length} lessons in order · ${done} completed`) : undefined}
        style={styles.firstSection}
      />
      {lessons.length === 0 ? (
        <Card tone="insight" style={styles.empty}>
          <Text style={styles.lessonTitle}>Lessons are on the way</Text>
          <Text style={styles.summary}>{course.name} lessons are being prepared from the lecture files. They will appear here, in course order, as each topic is ready.</Text>
        </Card>
      ) : null}
      <View style={styles.path}>
        {lessons.map((lesson, index) => {
          const read = Math.min(sectionsRead[lesson.id] ?? 0, lesson.sections.length);
          const isDone = completed.has(lesson.id) || (lesson.sections.length > 0 && read >= lesson.sections.length);
          const started = read > 0;
          const questions = lesson.qids?.length ?? lesson.qcount ?? 0;
          const last = index === lessons.length - 1;
          const newGroup = lesson.group && lesson.group !== lessons[index - 1]?.group;
          const newSection = lesson.section && lesson.section !== lessons[index - 1]?.section;
          const topicId = lesson.group ? topicIdOf(lesson.group) : null;
          // In topic view only each topic's first lesson draws anything (its topic card).
          if (topicId && !newGroup && !newSection) return null;
          return (
            <View key={lesson.id}>
            {newSection && lesson.section ? (() => {
              const own = lessons.filter((item) => item.section === lesson.section);
              const count = new Set(own.map((item) => item.group)).size;
              return (
                <View style={[styles.sectionBanner, index > 0 && styles.sectionBannerGap]} accessibilityRole="header">
                  <Text style={styles.sectionBannerKicker}>{course.name.toUpperCase()} SECTION</Text>
                  <Text style={styles.sectionBannerTitle}>{lesson.section}</Text>
                  <Text style={styles.metaSoft}>{own.some((item) => item.group) ? `${count} topic${count === 1 ? '' : 's'} · ` : ''}{own.length} lesson{own.length === 1 ? '' : 's'}</Text>
                </View>
              );
            })() : null}
            {newGroup && lesson.group ? (() => {
              const stats = topicStats(lesson.group);
              const place = topicPlace(lesson.group);
              const number = place.number;
              const head = (
                <>
                  <View style={[styles.topicBadge, stats.done === stats.total && styles.topicBadgeDone]}>
                    {stats.done === stats.total ? <Icon name="check" size={18} color={colors.onPrimary} strokeWidth={2.6} /> : <Text style={styles.topicBadgeText}>{number}</Text>}
                  </View>
                  <View style={styles.flex}>
                    <Text style={styles.topicKicker}>{place.section ? `${place.section.toUpperCase()} · ` : ''}TOPIC {number} OF {place.total}</Text>
                    <Text style={styles.topicTitle}>{lesson.group}</Text>
                    <View style={styles.progressRow}>
                      <ProgressBar value={stats.total ? stats.done / stats.total : 0} height={6} style={styles.flex} label={`${lesson.group} lessons completed`} />
                      <Text style={styles.meta}>{stats.done}/{stats.total} lessons</Text>
                    </View>
                  </View>
                </>
              );
              // A topic of this app opens its topic page (lessons, quizzes, review, drills); its lessons are not
              // listed here. The topics are stops on a path (owner, 2026-10-31): a check when finished, the line
              // filling in behind, and the topic to do next marked "Up next" / "In progress".
              if (topicId) {
                const finished = stats.total > 0 && stats.done === stats.total;
                const isNext = lesson.group === nextTopic;
                const reached = finished || isNext || stats.done > 0;
                const previous = number > 1 ? topicStats(topics[topics.indexOf(lesson.group) - 1]) : null;
                return (
                  <View style={styles.pathRow}>
                    <View style={styles.topicRail}>
                      <View style={[styles.railTop, number === 1 && styles.railHidden, previous && previous.total > 0 && previous.done === previous.total && styles.lineDone]} />
                      <View style={[styles.topicNode, reached && styles.nodeActive, finished && styles.nodeDone, isNext && styles.topicNodeNext]}>
                        {finished ? <Icon name="check" size={18} color={colors.onPrimary} strokeWidth={2.6} /> : <Text style={[styles.topicNodeText, reached && styles.topicNodeTextOn]}>{number}</Text>}
                      </View>
                      {number < place.total ? <View style={[styles.line, finished && styles.lineDone]} /> : null}
                    </View>
                    <View style={styles.pathCard}>
                      <Interactive
                        onPress={() => router.push(routes.topic(topicId))}
                        accessibilityRole="button"
                        accessibilityLabel={`${lesson.group}. Topic ${number} of ${place.total}. ${stats.done} of ${stats.total} lessons completed`}
                        style={({ hovered }) => [styles.topicCard, isNext && styles.topicCardNext, hovered && styles.topicHover]}
                      >
                        <TopicGlyph title={lesson.group} subject={course.subject} size={46} />
                        <View style={styles.flex}>
                          <View style={styles.topicCardTop}>
                            <Text style={styles.topicKicker}>TOPIC {number} OF {place.total}</Text>
                            {isNext ? <Pill label={stats.done > 0 ? 'In progress' : 'Up next'} tone="primary" /> : finished ? <Pill label="Completed" tone="success" /> : null}
                          </View>
                          <Text style={styles.topicTitle}>{lesson.group}</Text>
                          <View style={styles.progressRow}>
                            <ProgressBar value={stats.total ? stats.done / stats.total : 0} height={6} style={styles.flex} label={`${lesson.group} lessons completed`} />
                            <Text style={styles.meta}>{stats.done}/{stats.total} lessons</Text>
                          </View>
                        </View>
                        <Icon name="chevronRight" size={20} color={colors.textSecondary} />
                      </Interactive>
                    </View>
                  </View>
                );
              }
              return (
                <View style={[styles.topicHead, number > 1 && styles.topicHeadGap]} accessibilityRole="header">{head}</View>
              );
            })() : null}
            {topicId ? null : <View style={styles.pathRow}>
              <View style={styles.rail}>
                <View style={[styles.node, isDone ? styles.nodeDone : started ? styles.nodeActive : null]}>
                  {isDone ? <Icon name="check" size={14} color={colors.onPrimary} strokeWidth={2.6} /> : <Text style={[styles.nodeText, started && { color: colors.primaryText }]}>{index + 1}</Text>}
                </View>
                {!last ? <View style={[styles.line, isDone && styles.lineDone]} /> : null}
              </View>
              <View style={styles.pathCard}>
                {started && !isDone ? <Text style={styles.kicker}>IN PROGRESS</Text> : null}
                <Card style={styles.lessonCard}>
                  <Interactive onPress={() => router.push(routes.legacyLesson(lesson.id))} accessibilityRole="button" accessibilityLabel={`${lesson.title}. ${isDone ? 'Completed' : started ? 'In progress' : 'Not started'}`} style={styles.lessonBody}>
                  <View style={styles.lessonTop}>
                    <LessonPicture lessonId={lesson.id} icon={lesson.icon || course.icon} size={48} />
                    <View style={styles.flex}>
                      <Text style={styles.lessonTitle}>{lesson.title}</Text>
                      <Pill label={isDone ? 'Completed' : started ? 'In progress' : 'Not started'} tone={isDone ? 'success' : started ? 'primary' : 'neutral'} />
                    </View>
                  </View>
                  <LectureSource text={lesson.lecture} lessonId={lesson.id} lines={2} />
                  {lesson.summary ? <Text style={styles.summary} numberOfLines={3}>{plainText(lesson.summary)}</Text> : null}
                  <View style={styles.progressRow}>
                    <ProgressBar value={lesson.sections.length ? read / lesson.sections.length : 0} height={5} style={styles.flex} label={`${lesson.title} sections read`} />
                    <Text style={styles.meta}>{read}/{lesson.sections.length} sections</Text>
                  </View>
                  </Interactive>
                    <View style={styles.lessonFoot}>
                      <Text style={styles.metaSoft}>{lesson.sections.length} sections</Text>
                      <View style={styles.chips}>
                        <Interactive onPress={() => router.push(lesson.subject ? routes.lesson(lesson.id, { layer: 'learn' }) : routes.legacyLesson(lesson.id, undefined, 'learn'))} accessibilityRole="button" accessibilityLabel={`Learn by answering: ${lesson.title}`} style={styles.answerChip}>
                          <Icon name="challenge" size={14} color={colors.primaryText} />
                          <Text style={styles.answerText}>Learn by answering</Text>
                        </Interactive>
                        {questions > 0 ? (
                          <Interactive onPress={() => { const saved = findLessonPractice(drafts, course.id, lesson.id); router.push(saved ? resumeHref(saved) : routes.legacyPractice({ course: course.id, lesson: lesson.id })); }} accessibilityRole="button" style={styles.practice}>
                            <Icon name="edit" size={14} color={colors.accentText} />
                            <Text style={styles.practiceText}>{findLessonPractice(drafts, course.id, lesson.id) ? `Resume practice · ${resumeLabel(findLessonPractice(drafts, course.id, lesson.id)!)}` : `Practice · ${questions} questions`}</Text>
                          </Interactive>
                        ) : null}
                      </View>
                    </View>
                </Card>
              </View>
            </View>}
            </View>
          );
        })}
      </View>

        </>
      )}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    tabs: { marginTop: 16, marginBottom: 16 },
    flex: { flex: 1, minWidth: 0 },
    header: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, padding: 20, marginTop: 8 },
    headerText: { flex: 1, minWidth: 240, gap: 8 },
    // A course with a cover picture (data/course-covers.ts): the picture is shown whole, beside the text on a wide page, above it on a narrow one.
    headerWithCover: { padding: 0, gap: 0, overflow: 'hidden', flexDirection: 'column', flexWrap: 'nowrap' },
    headerWithCoverWide: { flexDirection: 'row' },
    headerTextWithCover: { flex: 1, minWidth: 0, padding: 20 },
    coverSide: { width: 230, alignSelf: 'stretch', minHeight: 260 },
    coverBanner: { width: '100%' },
    titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
    title: { ...Type.title1, color: colors.text },
    desc: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    progressRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    meta: { fontSize: 12.5, fontWeight: '700', color: colors.textSecondary },
    metaSoft: { fontSize: 12.5, color: colors.textTertiary },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4, flexShrink: 1, maxWidth: '100%' },
    section: { marginTop: 28 },
    firstSection: { marginTop: 8 },
    topicHead: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 16, marginBottom: 10, borderRadius: 18, backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
    topicHeadGap: { marginTop: 22 },
    topicHover: { borderColor: colors.primaryBorder },
    // The topic path: a rail of numbered stops joined by a line that fills in as topics are finished.
    topicRail: { width: 44, alignItems: 'center' },
    railTop: { width: 2, height: 14, backgroundColor: colors.border },
    railHidden: { opacity: 0 },
    topicNode: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: colors.borderStrong, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
    topicNodeNext: { borderWidth: 3, backgroundColor: colors.primarySubtle },
    topicNodeText: { fontSize: 15, fontWeight: '800', color: colors.textSecondary },
    topicNodeTextOn: { color: colors.primaryText },
    topicCard: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    topicCardNext: { borderColor: colors.primary, borderWidth: 1.5 },
    topicCardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
    sectionBanner: { paddingVertical: 4, marginBottom: 12, gap: 2 },
    sectionBannerGap: { marginTop: 30 },
    sectionBannerKicker: { ...Type.overline, color: colors.textSecondary },
    sectionBannerTitle: { ...Type.title1, color: colors.text },
    topicBadge: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle, borderWidth: 1.5, borderColor: colors.primaryBorder },
    topicBadgeDone: { backgroundColor: colors.success, borderColor: colors.success },
    topicBadgeText: { fontSize: 18, fontWeight: '800', color: colors.primaryText },
    topicKicker: { ...Type.overline, color: colors.primaryText },
    topicTitle: { ...Type.title2, color: colors.text, marginTop: 2, marginBottom: 6 },
    empty: { gap: 6, padding: 18 },
    reviewCard: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: 16, marginTop: 16 },
    reviewText: { flex: 1, minWidth: 220, gap: 4 },
    reviewTitle: { ...Type.headline, color: colors.text },
    // The Anatomy drills card: the woodcut figure fills the left side, the text sits on the right.
    drillCard: { flexDirection: 'row', alignItems: 'stretch', gap: 0, padding: 0, overflow: 'hidden', marginTop: 16 },
    // The woodcut figure, shown whole (aspect ratio of the file: 464 x 720).
    drillPicture: { alignSelf: 'stretch', minHeight: 230 },
    drillBody: { flex: 1, minWidth: 0, padding: 18, gap: 10, justifyContent: 'center' },
    drillPills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    drillOpen: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
    drillOpenText: { fontSize: 13.5, fontWeight: '700', color: colors.primaryText },
    drillTitle: { ...Type.headline, color: colors.text },
    path: { gap: 0 },
    pathRow: { flexDirection: 'row', gap: 14 },
    rail: { width: 34, alignItems: 'center' },
    node: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: colors.borderStrong, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', marginTop: 18 },
    nodeActive: { borderColor: colors.primary },
    nodeDone: { backgroundColor: colors.primary, borderColor: colors.primary },
    nodeText: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    line: { flex: 1, width: 2, backgroundColor: colors.border, marginTop: 4 },
    lineDone: { backgroundColor: colors.primary },
    pathCard: { flex: 1, minWidth: 0, paddingBottom: 14, gap: 6 },
    kicker: { ...Type.overline, color: colors.primaryText, marginTop: 4 },
    lessonCard: { gap: 10 },
    lessonBody: { gap: 10 },
    lessonTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    lessonTitle: { ...Type.title3, color: colors.text, marginBottom: 4 },
    summary: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    lessonFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
    practice: { flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: '100%', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.accentSubtle },
    practiceText: { flexShrink: 1, fontSize: 12.5, fontWeight: '800', color: colors.accentText },
    // Phones: the chip group shrinks to the card's width so its chips wrap instead of running off the edge.
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, width: '100%' },
    answerChip: { flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: '100%', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.primarySubtle, borderWidth: 1, borderColor: colors.primaryBorder },
    answerText: { flexShrink: 1, fontSize: 12.5, fontWeight: '800', color: colors.primaryText },
    set: { flexGrow: 1, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, gap: 4 },
    setHover: { borderColor: colors.primaryBorder },
    setName: { fontSize: 14.5, fontWeight: '800', color: colors.text },
  });
}
