import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AiQuestionsPanel, type AiLesson } from '@/components/learning/ai-study';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { type LessonPracticeCounts, lessonPracticeCounts } from '@/data/lesson-practice-counts';
import { LESSON_PRACTICE_COUNTS, type LessonPracticeSource } from '@/data/practice-modes';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// "Practice this lesson" (owner, 2026-12-22): the learner chooses the questions GrateApex wrote for the
// lesson, the past exam questions on it, or both; then how many. Not enough? The AI writes more.

export type PracticeChoice = { source?: LessonPracticeSource; count?: number };
type Pick = 'both' | LessonPracticeSource;

/** The questions on offer for a choice: which kind, and how many of them there are. */
export function practiceTotal(counts: LessonPracticeCounts, pick: Pick) {
  return pick === 'app' ? counts.app : pick === 'past' ? counts.past : counts.app + counts.past;
}

export function LessonPracticePanel({ lesson, aiLesson, resumeLabel, onStart, onResume }: {
  lesson: { id: string; course: string; subject?: string; qids?: string[] };
  aiLesson: AiLesson | null;
  /** An unfinished practice for this lesson: "Question 12 of 40". */
  resumeLabel?: string;
  onStart: (choice: PracticeChoice) => void;
  onResume: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [counts, setCounts] = useState<LessonPracticeCounts | null>(null);
  const [pick, setPick] = useState<Pick>('both');
  const [size, setSize] = useState('all');
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    let live = true;
    lessonPracticeCounts(lesson)
      .then((found) => { if (live) setCounts(found); })
      .catch(() => { if (live) setCounts({ app: 0, past: 0 }); });
    return () => { live = false; };
  }, [lesson.id, lesson.course, lesson.subject, lesson.qids]);

  const total = counts ? practiceTotal(counts, pick) : 0;
  const sizes = useMemo(
    () => [
      ...LESSON_PRACTICE_COUNTS.filter((n) => n < total).map((n) => ({ value: String(n), label: String(n) })),
      { value: 'all', label: 'All' },
    ],
    [total]
  );
  const chosenSize = sizes.some((option) => option.value === size) && size !== 'all' ? Number(size) : undefined;
  const sources = counts
    ? ([
        counts.app > 0 && counts.past > 0 ? { value: 'both' as Pick, label: `Both (${counts.app + counts.past})` } : null,
        counts.app > 0 ? { value: 'app' as Pick, label: `GrateApex (${counts.app})` } : null,
        counts.past > 0 ? { value: 'past' as Pick, label: `Past questions (${counts.past})` } : null,
      ].filter(Boolean) as { value: Pick; label: string }[])
    : [];
  // Only one kind exists: nothing to choose.
  const effective: Pick = sources.some((option) => option.value === pick) ? pick : (sources[0]?.value ?? 'both');
  const effectiveTotal = counts ? practiceTotal(counts, effective) : 0;
  const start = () => onStart({ source: effective === 'both' ? undefined : effective, count: chosenSize && chosenSize < effectiveTotal ? chosenSize : undefined });

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>Practice this lesson</Text>
      {resumeLabel ? (
        <>
          <Text style={styles.text}>You have a practice in progress.</Text>
          <Button label={`Resume practice · ${resumeLabel}`} onPress={onResume} />
        </>
      ) : counts === null ? (
        <Text style={styles.text}>Getting your questions ready…</Text>
      ) : effectiveTotal === 0 ? (
        <Text style={styles.text}>This lesson has no ready-made practice questions yet. Write your own with the AI below.</Text>
      ) : (
        <>
          <Text style={styles.text}>What do you want to practise?</Text>
          {sources.length > 1 ? (
            <SegmentedControl label="Which questions" options={sources} value={effective} onChange={setPick} />
          ) : (
            <Text style={styles.note}>{effective === 'past' ? 'Past exam questions on this lesson.' : 'Questions GrateApex wrote for this lesson.'}</Text>
          )}
          {effective === 'past' ? <Text style={styles.note}>Past questions are real exam questions on this lesson. They carry a gold “Past exam question” tag.</Text> : null}
          {effectiveTotal > 10 ? (
            <>
              <Text style={styles.text}>How many questions?</Text>
              <SegmentedControl label="Number of practice questions" options={sizes} value={sizes.some((option) => option.value === size) ? size : 'all'} onChange={setSize} />
            </>
          ) : null}
          <Button label={`Practice · ${chosenSize && chosenSize < effectiveTotal ? chosenSize : effectiveTotal} question${(chosenSize ?? effectiveTotal) === 1 ? '' : 's'}`} onPress={start} />
        </>
      )}

      {aiLesson ? (
        <Card tone="muted" style={styles.more}>
          <Text style={styles.moreTitle}>Want more questions?</Text>
          <Text style={styles.text}>Not satisfied with what is here? The AI writes new multiple-choice questions from this lesson, as many sets as you like.</Text>
          {!moreOpen ? (
            <Button label="Generate more questions with AI" variant="secondary" icon={<Icon name="sparkle" size={16} color={colors.text} />} onPress={() => setMoreOpen(true)} />
          ) : (
            <AiQuestionsPanel lesson={aiLesson} />
          )}
        </Card>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    panel: { gap: 12 },
    title: { ...Type.title2, color: colors.text },
    text: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    note: { fontSize: 13, lineHeight: 19, color: colors.textTertiary },
    more: { gap: 10, padding: 16, marginTop: 8 },
    moreTitle: { ...Type.headline, color: colors.text },
  });
}
