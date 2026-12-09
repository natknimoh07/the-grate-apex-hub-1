import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { dayLabel, timeLabel } from '@/data/exam-timetable-rules';
import { nextPaperMock, PAPER_MOCK_MINUTES, PAPER_MOCK_SIZE } from '@/data/paper-mock-rules';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

const HB2_BANKS: Record<string, string> = { sms273: 'hb2-physiology', sms265: 'hb2-biochemistry' };

// "Before your paper" on the Study page (owner, 2026-12-08, HB1 2026-12-09): a mock for the next paper.
export function PaperMockCard({ classId, now }: { classId: unknown; now: number }) {
  const styles = useThemedStyles(createStyles);
  const next = nextPaperMock(classId, now);
  if (!next) return null;
  const { paper } = next;
  return (
    <Card tone="insight" style={styles.card}>
      <Text style={styles.title}>Before your {paper.course} paper</Text>
      <Text style={styles.text}>{`${dayLabel(paper.date)}, ${timeLabel(paper)}`}</Text>
      <Text style={styles.text}>{`${PAPER_MOCK_SIZE}-question mock: ${next.app ? `${next.past} past questions and ${next.app} from the app` : 'past questions only'}, ${PAPER_MOCK_MINUTES} minutes. Covers: ${next.covers}.`}</Text>
      <Button
        label="Take the mock"
        trailing="→"
        onPress={() => router.push(next.hb1Course ? routes.legacyPractice({ course: next.hb1Course, paper: paper.id }) : routes.exam({ kind: 'mock', bank: HB2_BANKS[paper.id], size: PAPER_MOCK_SIZE, minutes: PAPER_MOCK_MINUTES, paper: paper.id }))}
      />
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 8, alignItems: 'flex-start' },
    title: { ...Type.headline, color: colors.text },
    text: { ...Type.callout, color: colors.textSecondary },
  });
}
