import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { Card } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { PageHeader, Screen } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { readClassSelection } from '@/data/class-curriculum';
import { useExamDate } from '@/data/exam-plan';
import { daysUntil, dayKeyOf } from '@/data/exam-plan-rules';
import { readinessPercent, readinessReason, type ReadinessRow, studyNext } from '@/data/learning/readiness';
import { retentionOf } from '@/data/learning/retention';
import { useLearning } from '@/data/learning/use-learning';
import { hb1ReadinessRows, hb2ReadinessRows } from '@/data/readiness-rows';
import { useAuth } from '@/hooks/use-auth';
import { usePagePart } from '@/hooks/use-page-part';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// /learn/readiness — "How ready am I, and what should I study next?" (2026-12-23).
// One row per lesson: how often the past papers ask it, against how well you know
// it (data/learning/readiness.ts). Every figure comes from the learner's own answers.
const PARTS = ['HB2', 'HB1'] as const;
/** Fewer checks than this say too little to show a percentage. */
const MIN_CHECKS = 10;

export default function ReadinessScreen() {
  const styles = useThemedStyles(createStyles);
  const { user } = useAuth();
  const { memory, bankIdeas, attempts, now } = useLearning();
  const { date } = useExamDate();
  const classId = readClassSelection(user?.user_metadata)?.classId;
  const [chosen, setPart] = usePagePart('class', PARTS, classId === 'HB1' ? 'HB1' : 'HB2');
  // HB1 learners see HB1; HB2 learners see HB2 and can look back at HB1.
  const part = classId === 'HB1' ? 'HB1' : chosen;

  const rows = useMemo(() => (part === 'HB1' ? hb1ReadinessRows(bankIdeas) : hb2ReadinessRows(memory)), [part, bankIdeas, memory]);
  const courses = useMemo(() => {
    const out = new Map<string, ReadinessRow[]>();
    for (const row of rows) out.set(row.course, [...(out.get(row.course) ?? []), row]);
    return [...out];
  }, [rows]);
  const next = useMemo(() => studyNext(rows), [rows]);
  const retention = useMemo(() => retentionOf(attempts), [attempts]);
  const days = date ? daysUntil(dayKeyOf(now), date) : null;

  const open = (lessonId: string) => router.push(part === 'HB1' ? routes.legacyLesson(lessonId) : routes.lesson(lessonId));

  return (
    <Screen width="learning">
      <BackLink fallback={'/learn' as never} />
      <PageHeader
        title="Exam readiness"
        subtitle={days !== null && days >= 0 ? `${days} day${days === 1 ? '' : 's'} to your exam. Reviews are planned to fit before it.` : 'What to study next, from your own answers and what the past papers ask.'}
      />
      {classId === 'HB1' ? null : (
        <SegmentedControl label="Class" value={part} onChange={setPart} options={[{ value: 'HB2', label: 'HB2' }, { value: 'HB1', label: 'HB1 revision' }]} />
      )}

      <Card style={styles.card}>
        <Text style={styles.heading} accessibilityRole="header">Study these next</Text>
        <Text style={styles.note}>Asked often in past papers and not yet strong for you.</Text>
      </Card>
      <List accessibilityLabel="Lessons to study next">
        {next.map((row) => (
          <ListRow key={row.lessonId} title={row.title} detail={`${row.course} · ${readinessReason(row)}`} onPress={() => open(row.lessonId)} />
        ))}
      </List>

      <Card style={styles.card}>
        <Text style={styles.heading} accessibilityRole="header">By course</Text>
        <Text style={styles.note}>An estimate, not a mark. Lessons the papers ask more often count for more.</Text>
        {courses.map(([course, list]) => {
          const percent = readinessPercent(list);
          const started = list.filter((row) => row.state !== 'new').length;
          return (
            <View key={course} style={styles.course}>
              <View style={styles.courseTop}>
                <Text style={styles.courseName}>{course}</Text>
                <Text style={styles.percent}>{percent}%</Text>
              </View>
              <ProgressBar value={percent / 100} label={`${course} readiness`} />
              <Text style={styles.note}>{started} of {list.length} lessons started</Text>
            </View>
          );
        })}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.heading} accessibilityRole="header">Does it stick?</Text>
        <Text style={styles.note}>
          {retention.checked >= MIN_CHECKS
            ? `Of ${retention.checked} questions you got right and met again a week or more later, you still got ${Math.round((retention.kept / retention.checked) * 100)}% right.`
            : `This fills in once you have met ${MIN_CHECKS} questions again a week or more after getting them right (${retention.checked} so far).`}
        </Text>
      </Card>
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: { gap: 10, marginTop: 16, marginBottom: 8 },
    heading: { ...Type.title3, color: colors.text },
    note: { ...Type.caption, color: colors.textSecondary },
    course: { gap: 6, marginTop: 6 },
    courseTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
    courseName: { ...Type.body, color: colors.text, flex: 1 },
    percent: { ...Type.body, color: colors.text },
  });
