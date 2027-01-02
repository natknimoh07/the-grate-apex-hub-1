import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CourseBanner, HighYieldHero, PaperCard, type Sitting, SitSheet, TopicRow, YieldCourseCard } from '@/components/learning/high-yield';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { CardGrid } from '@/components/ui/card-grid';
import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { InlineNotice, LoadingState } from '@/components/ui/state-views';
import { readClassSelection } from '@/data/class-curriculum';
import { HB2_COURSES } from '@/data/hb2-study';
import { type Answers, answersFrom, type CourseYield, courseYield, mostAsked, standing, type YieldPaper, type YieldTopic } from '@/data/high-yield-rules';
import { baseQuestionId } from '@/data/learning/rotation-rules';
import { LEGACY_COURSES, type LegacyCourse, loadLegacyBank } from '@/data/legacy-study';
import { PAST_TOPICS } from '@/data/past-question-topics';
import { useQuestionHistory } from '@/data/question-history';
import { seenInCourse, useSeenPools } from '@/data/question-rotation';
import type { QuizDraft } from '@/data/quiz-drafts';
import { useAuth } from '@/hooks/use-auth';
import { useTheme } from '@/hooks/use-theme';
import { findPractice, resumeHref, resumeLabel, useQuizDrafts } from '@/hooks/use-quiz-drafts';
import { routes } from '@/lib/routes';

// Apex High Yield (rebuilt 2026-12-31, owner: "needs some remodeling"): the real past
// papers and the predicted papers of each course, sat with the answers at the end.
//   HighYieldHome     /learn/past-questions: a class's courses, and the topics its papers ask about most
//   HighYieldCourse   /learn/high-yield?course=<id>[&view=paper]: its topics, most asked first, or its papers
// (Two pages, because Back can't step from a page to itself: lib/page-history.ts.)
// A tap on a topic or paper asks how many questions and starts; an unfinished one simply carries on.
type Tab = 'hb1s1' | 'hb1s2' | 'hb2s1' | 'hb3s1' | 'hb3s2';
const TABS: { value: Tab; classId: string; semester: number }[] = [
  { value: 'hb3s1', classId: 'HB3', semester: 1 },
  { value: 'hb3s2', classId: 'HB3', semester: 2 },
  { value: 'hb2s1', classId: 'HB2', semester: 1 },
  { value: 'hb1s1', classId: 'HB1', semester: 1 },
  { value: 'hb1s2', classId: 'HB1', semester: 2 },
];
const TOP = 6;
/** Papers shown before "Show all": Medical Genetics has 34. */
const FEW = 9;

/** The courses on a tab, in course order. HB1 tabs show only HB1 courses, HB3 tabs only HB3. */
function tabCourses(tab: Tab): readonly LegacyCourse[] {
  if (tab === 'hb2s1') return HB2_COURSES;
  const classId = tab.startsWith('hb3') ? 'HB3' : 'HB1';
  const semester = tab.endsWith('s2') ? 2 : 1;
  return LEGACY_COURSES.filter((course) => course.classId === classId && course.semester === semester);
}

/** Each course's papers and topics as they arrive; 'failed' when a bank can't be had. */
function useYields(courses: readonly LegacyCourse[]) {
  const [loaded, setLoaded] = useState<Record<string, CourseYield | 'failed'>>({});
  const [tries, setTries] = useState(0);
  useEffect(() => {
    let live = true;
    for (const course of courses) {
      loadLegacyBank(course.id)
        .then((bank) => courseYield(course.id, bank, PAST_TOPICS[course.id] ?? []))
        .catch(() => 'failed' as const)
        .then((result) => { if (live) setLoaded((now) => (now[course.id] && now[course.id] !== 'failed' ? now : { ...now, [course.id]: result })); });
    }
    return () => { live = false; };
  }, [courses, tries]);
  return { loaded, retry: () => { setLoaded({}); setTries((now) => now + 1); } };
}

/** What the learner has answered in these courses: the answer history, and what the app remembers of each paper and topic. */
function useAnswers(courses: readonly LegacyCourse[]): Answers {
  const history = useQuestionHistory();
  const pools = useSeenPools();
  return useMemo(() => {
    const latest = new Map<string, { at: number; right: boolean }>();
    for (const answer of history) {
      if (!answer.questionId.startsWith('legacy:')) continue;
      const id = baseQuestionId(answer.questionId);
      if ((latest.get(id)?.at ?? -1) <= answer.attemptedAt) latest.set(id, { at: answer.attemptedAt, right: answer.correct });
    }
    return answersFrom(new Map([...latest].map(([id, value]) => [id, value.right])), courses.flatMap((course) => seenInCourse(pools, course.id)));
  }, [history, pools, courses]);
}

const HIGH_YIELD_DRAFT = /^hb:([^:]+):(paper|topic)-(?!mock-)(.+)$/;

/** The newest unfinished paper or topic among these courses. */
function latestDraft(drafts: readonly QuizDraft[], courses: readonly LegacyCourse[], loaded: Record<string, CourseYield | 'failed'>) {
  for (const draft of [...drafts].sort((a, b) => b.savedAt - a.savedAt)) {
    const [, courseId, kind, id] = HIGH_YIELD_DRAFT.exec(draft.key) ?? [];
    const course = courses.find((item) => item.id === courseId);
    const own = course && loaded[course.id];
    if (!own || own === 'failed') continue;
    const title = (kind === 'paper' ? own.papers : own.topics).find((item) => item.id === id)?.title;
    if (title) return { title, detail: resumeLabel(draft), onPress: () => router.push(resumeHref(draft)) };
  }
  return null;
}

/** Opens a topic or paper: straight back into an unfinished one, else the sheet that asks how many. */
function useSitting(drafts: QuizDraft[], answers: Answers) {
  const [sitting, setSitting] = useState<Sitting | null>(null);
  const pools = useSeenPools();
  const draftOf = (course: LegacyCourse, kind: 'topic' | 'paper', id: string) => findPractice(drafts, course.id, `${kind}-${id}`);
  const open = (course: LegacyCourse, kind: 'topic' | 'paper', item: YieldTopic | YieldPaper) => {
    const saved = draftOf(course, kind, item.id);
    if (saved) { router.push(resumeHref(saved)); return; }
    setSitting({
      kind,
      title: item.title,
      course: 'detail' in item && item.detail ? `${course.name} · ${item.detail}` : course.name,
      value: standing(item.ids, answers),
      thisRound: pools[`${course.id}:${kind === 'paper' ? 'set' : 'topic'}:${item.id}`]?.seen.length ?? 0,
      start: (size) => router.push(kind === 'paper'
        ? routes.legacyPractice({ course: course.id, set: item.id, exam: true, setCount: size || undefined })
        : routes.legacyPractice({ course: course.id, pastTopic: item.id, pastTopicCount: size })),
    });
  };
  const resumeOf = (course: LegacyCourse, kind: 'topic' | 'paper', id: string) => {
    const saved = draftOf(course, kind, id);
    return saved ? `Continue · ${resumeLabel(saved)}` : null;
  };
  return { open, resumeOf, sheet: <SitSheet sitting={sitting} onClose={() => setSitting(null)} /> };
}

/** The class and semester on show, as one small button that opens the list of them (owner, 2027-01-02: five tabs were crowded). */
function SemesterPicker({ tabs, value, own, onChange }: { tabs: typeof TABS; value: Tab; own: ReturnType<typeof readClassSelection>; onChange: (tab: Tab) => void }) {
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  const shown = TABS.find((item) => item.value === value)!;
  return (
    <>
      <Button
        label={`${shown.classId} · Sem ${shown.semester}`}
        variant="secondary"
        size="sm"
        trailing="chevronDown"
        accessibilityLabel={`${shown.classId} Semester ${shown.semester}. Change semester`}
        onPress={() => setOpen(true)}
      />
      <Sheet visible={open} onClose={() => setOpen(false)} title="Choose a semester">
        <List>
          {tabs.map((item) => (
            <ListRow
              key={item.value}
              title={`${item.classId} · Semester ${item.semester}`}
              detail={own?.classId === item.classId && own.semester === item.semester ? 'Your class' : undefined}
              accessibilityLabel={`${item.classId} Semester ${item.semester}${item.value === value ? ', showing now' : ''}`}
              trailing={item.value === value ? <Icon name="check" size={18} color={colors.primary} /> : null}
              onPress={() => { onChange(item.value); setOpen(false); }}
            />
          ))}
        </List>
      </Sheet>
    </>
  );
}

export function HighYieldHome() {
  const { session } = useAuth();
  const own = readClassSelection(session?.user.user_metadata);
  // The learner's own class and semester until they pick another. Worked out on every draw: after a
  // refresh the class is only known a moment later.
  const [picked, setPicked] = useState<Tab | null>(null);
  const tab = picked ?? (own?.classId === 'HB2' ? 'hb2s1' : own?.classId === 'HB3' ? (own.semester === 2 ? 'hb3s2' : 'hb3s1') : own?.classId === 'HB1' && own.semester === 2 ? 'hb1s2' : 'hb1s1');
  // HB3 papers are offered to HB3 learners only (as before 2026-12-31's rebuild of this page).
  const tabs = TABS.filter((item) => own?.classId === 'HB3' || !item.value.startsWith('hb3'));
  const courses = useMemo(() => tabCourses(tab), [tab]);
  const { loaded, retry } = useYields(courses);
  const answers = useAnswers(courses);
  const drafts = useQuizDrafts();
  const { open, resumeOf, sheet } = useSitting(drafts, answers);

  const ready = courses.flatMap((course) => { const item = loaded[course.id]; return item && item !== 'failed' ? [item] : []; });
  const settled = courses.every((course) => loaded[course.id]);
  const failed = courses.some((course) => loaded[course.id] === 'failed');
  const top = settled ? mostAsked(ready, TOP) : [];

  return (
    <Screen width="content">
      <BackLink fallback={routes.learn()} />
      <HighYieldHero
        value={settled && ready.length ? standing(ready.flatMap((item) => item.ids), answers) : null}
        papers={ready.reduce((sum, item) => sum + item.papers.length, 0)}
        resume={latestDraft(drafts, courses, loaded)}
      />
      {failed ? (
        <View style={styles.failed}>
          <InlineNotice tone="warning" message="Some papers could not be loaded. Check your connection." />
          <Button label="Try again" variant="secondary" size="sm" onPress={retry} />
        </View>
      ) : null}
      <Enter key={tab} style={styles.part}>
        <SectionHeader title="Pick a course" right={<SemesterPicker tabs={tabs} value={tab} own={own} onChange={setPicked} />} />
        <CardGrid minItemWidth={320} maxColumns={3}>
          {courses.map((course) => {
            const item = loaded[course.id];
            const known = item && item !== 'failed' ? item : null;
            return (
              <YieldCourseCard
                key={course.id}
                course={course}
                value={known ? standing(known.ids, answers) : null}
                papers={known?.papers.length ?? 0}
                top={known ? mostAsked([known], 1)[0]?.topic.title ?? null : null}
                failed={item === 'failed'}
                onPress={() => router.push(routes.highYield(course.id))}
              />
            );
          })}
        </CardGrid>
        {top.length ? (
          <>
            <SectionHeader title="Asked most" subtitle={`The topics ${tab.slice(0, 3).toUpperCase()} Semester ${tab.slice(-1)} past papers come back to.`} style={styles.section} />
            <Card style={styles.list}>
              {top.map(({ courseId, topic }, index) => {
                const course = courses.find((item) => item.id === courseId)!;
                return <TopicRow key={`${courseId}:${topic.id}`} rank={index + 1} first={index === 0} title={topic.title} course={course.name} asked={topic.asked} most={top[0].topic.asked} value={standing(topic.ids, answers)} resume={resumeOf(course, 'topic', topic.id)} onPress={() => open(course, 'topic', topic)} />;
              })}
            </Card>
          </>
        ) : null}
      </Enter>
      {sheet}
    </Screen>
  );
}

export function HighYieldCourse({ course, startOn }: { course: LegacyCourse; startOn: 'topic' | 'paper' }) {
  const courses = useMemo(() => [course], [course]);
  const { loaded, retry } = useYields(courses);
  const answers = useAnswers(courses);
  const drafts = useQuizDrafts();
  const { open, resumeOf, sheet } = useSitting(drafts, answers);
  const [picked, setPicked] = useState<'topic' | 'paper' | null>(null);
  const [all, setAll] = useState<Record<string, boolean>>({});
  const own = loaded[course.id];
  const known = own && own !== 'failed' ? own : null;
  const view = picked ?? (known && !known.topics.length ? 'paper' : startOn);
  const most = Math.max(0, ...(known?.topics ?? []).map((topic) => topic.asked));

  return (
    <Screen width="content">
      <BackLink fallback={routes.highYield()} />
      <CourseBanner course={course} value={known ? standing(known.ids, answers) : null} papers={known?.papers.length ?? 0} topics={known?.topics.length ?? 0} resume={latestDraft(drafts, courses, loaded)} />
      {own === 'failed' ? (
        <View style={styles.failed}>
          <InlineNotice tone="warning" message="These papers could not be loaded. Check your connection." />
          <Button label="Try again" variant="secondary" size="sm" onPress={retry} />
        </View>
      ) : !known ? <LoadingState label="Loading the papers…" /> : (
        <>
          <View style={styles.switch}>
            <SegmentedControl label="Show" options={[{ value: 'topic', label: 'By topic' }, { value: 'paper', label: 'By paper' }]} value={view} onChange={(value) => setPicked(value as 'topic' | 'paper')} />
          </View>
          <Enter key={view} style={styles.part}>
            {view === 'topic' ? (
              <>
                <SectionHeader title="Most asked first" subtitle="A longer bar is asked more often. The filled part is what you have answered." />
                <Card style={styles.list}>
                  {known.topics.map((topic, index) => (
                    <TopicRow key={topic.id} rank={index + 1} first={index === 0} title={topic.title} asked={topic.asked} most={most} value={standing(topic.ids, answers)} resume={resumeOf(course, 'topic', topic.id)} onPress={() => open(course, 'topic', topic)} />
                  ))}
                </Card>
              </>
            ) : (['past', 'predicted'] as const).map((kind) => {
              const papers = known.papers.filter((paper) => paper.kind === kind);
              if (!papers.length) return null;
              const shown = all[kind] || papers.length <= FEW + 1 ? papers : papers.slice(0, FEW);
              return (
                <View key={kind} style={styles.part}>
                  <SectionHeader title={kind === 'past' ? 'Past papers' : 'Predicted papers'} subtitle={kind === 'past' ? 'What was really asked.' : 'Likely questions, set like a paper.'} />
                  <CardGrid minItemWidth={320} maxColumns={3}>
                    {shown.map((paper) => <PaperCard key={paper.id} paper={paper} value={standing(paper.ids, answers)} resume={resumeOf(course, 'paper', paper.id)} onPress={() => open(course, 'paper', paper)} />)}
                  </CardGrid>
                  {shown.length < papers.length ? <Button label={`Show all ${papers.length}`} variant="secondary" onPress={() => setAll((now) => ({ ...now, [kind]: true }))} /> : null}
                </View>
              );
            })}
          </Enter>
        </>
      )}
      {sheet}
    </Screen>
  );
}

const styles = StyleSheet.create({
  switch: { maxWidth: 560, marginBottom: 16 },
  part: { gap: 12 },
  section: { marginTop: 12 },
  failed: { gap: 10, alignItems: 'flex-start', marginBottom: 16 },
  list: { padding: 0, gap: 0, overflow: 'hidden' },
});
