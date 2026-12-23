import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { Card } from '@/components/ui/interactive';
import { EmptyState, LoadingState } from '@/components/ui/state-views';
import { PageHeader, Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { type HardQuestions, loadHardQuestions } from '@/data/admin-tools';
import { getCourseInfo, getQuestion } from '@/data/curriculum';
import { useIsAdmin } from '@/components/experience/experience-sync';
import { HB1_IDEAS } from '@/data/hb1-ideas';
import { legacyCourse, LEGACY_COURSES } from '@/data/legacy-study';
import { loadPastQuestions } from '@/data/past-questions';
import { friendlyError } from '@/lib/errors';
import { useThemedStyles } from '@/hooks/use-theme';

// /learn/question-stats (admins): the questions most learners get wrong on their first
// try, from anonymous totals (api/_question-stats.mjs). A very low share often means a
// wrong answer key or an unclear question.
const HB2 = ['hb2-anatomy', 'hb2-physiology', 'hb2-biochemistry'];
const COURSES = [...new Set([...HB2, ...Object.values(HB1_IDEAS).map(([course]) => course)])];
const nameOf = (course: string) => legacyCourse(course)?.name ?? LEGACY_COURSES.find((item) => item.id === course)?.name ?? getCourseInfo(course)?.title ?? course;

export default function QuestionStatsScreen() {
  const styles = useThemedStyles(createStyles);
  const isAdmin = useIsAdmin();
  const [report, setReport] = useState<HardQuestions | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin) return;
    let live = true;
    loadHardQuestions(COURSES)
      .then(async (data) => {
        // The question texts come from the course banks.
        await Promise.allSettled(data.courses.filter((row) => row.hard.length).map((row) => loadPastQuestions(row.course)));
        if (live) setReport(data);
      })
      .catch((problem) => live && setError(friendlyError(problem, 'The totals could not be loaded.')));
    return () => {
      live = false;
    };
  }, [isAdmin]);

  return (
    <Screen width="learning">
      <BackLink fallback={'/settings' as never} />
      <PageHeader title="Hardest questions" subtitle="Right on the first try by under 40% of at least 20 learners. No names are kept." />
      {!isAdmin ? (
        <EmptyState icon="flag" title="Admins only" message="This page is for the app’s admins." />
      ) : error ? (
        <EmptyState icon="warning" title="Could not load" message={error} />
      ) : !report ? (
        <LoadingState label="Adding up…" />
      ) : !report.configured ? (
        <EmptyState icon="info" title="Not set up" message="The server has no account for grate-apex-8, so no totals are being saved." />
      ) : report.courses.length === 0 ? (
        <EmptyState icon="info" title="No totals yet" message="They build up as learners answer questions." />
      ) : (
        report.courses.map((row) => (
          <Card key={row.course} style={styles.card}>
            <Text style={styles.heading} accessibilityRole="header">{nameOf(row.course)}</Text>
            <Text style={styles.note}>
              {row.answered} questions answered so far.
              {row.checked >= 20 ? ` A week later, ${Math.round((row.kept / row.checked) * 100)}% of right answers were still right (${row.checked} checks).` : ''}
            </Text>
            {row.hard.map((item) => (
              <View key={item.id} style={styles.row}>
                <Text style={styles.question}>{getQuestion(item.id)?.prompt ?? item.id}</Text>
                <Text style={styles.note}>{Math.round((item.right / item.total) * 100)}% right of {item.total} · {item.id}</Text>
              </View>
            ))}
            {row.hard.length === 0 ? <Text style={styles.note}>None under 40% yet.</Text> : null}
          </Card>
        ))
      )}
    </Screen>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: { gap: 10, marginBottom: 12 },
    heading: { ...Type.title3, color: colors.text },
    note: { ...Type.caption, color: colors.textSecondary },
    row: { gap: 2, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.border },
    question: { ...Type.callout, color: colors.text },
  });
