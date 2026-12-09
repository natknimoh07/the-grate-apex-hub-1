import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { dayLabel, timeLabel } from '@/data/exam-timetable-rules';
import { nextPaperMock, PAPER_MOCK_APP, PAPER_MOCK_MINUTES, PAPER_MOCK_PAST, PAPER_MOCK_SIZE } from '@/data/paper-mock-rules';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// "Before your paper" on the Study page (owner, 2026-12-08): a mock for the next HB2 paper.
export function PaperMockCard({ classId, now }: { classId: unknown; now: number }) {
  const styles = useThemedStyles(createStyles);
  const next = nextPaperMock(classId, now);
  if (!next) return null;
  const { paper, mock } = next;
  return (
    <Card tone="insight" style={styles.card}>
      <Text style={styles.title}>Before your {paper.course} paper</Text>
      <Text style={styles.text}>{`${dayLabel(paper.date)}, ${timeLabel(paper)}`}</Text>
      <Text style={styles.text}>{`${PAPER_MOCK_SIZE}-question mock: ${PAPER_MOCK_PAST} past questions and ${PAPER_MOCK_APP} from the app, ${PAPER_MOCK_MINUTES} minutes. Covers: ${mock.covers}.`}</Text>
      <Button
        label="Take the mock"
        trailing="→"
        onPress={() => router.push(routes.exam({ kind: 'mock', bank: mock.bank, size: PAPER_MOCK_SIZE, minutes: PAPER_MOCK_MINUTES, paper: paper.id }))}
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
