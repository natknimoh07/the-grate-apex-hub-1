// The topic page's way into "Learn by answering" for the whole topic (/learn/topic-learn).
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { getTopic } from '@/data/curriculum';
import { useLearnDoneAll } from '@/data/learn-done';
import { isHalfway, useLessonSessions } from '@/data/learning/lesson-sessions';
import { completedOnly, runDone, runLesson } from '@/data/learning/topic-learn-rules';
import { useProgress } from '@/data/progress';
import { useTopicRun } from '@/data/topic-learn';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

export function TopicLearnCard({ topicId }: { topicId: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const run = useTopicRun(topicId);
  const { completedLessons } = useProgress();
  const learned = completedOnly(useLearnDoneAll(), completedLessons);
  const sessions = useLessonSessions();
  const ids = (getTopic(topicId)?.lessons ?? []).filter((lesson) => (lesson.interactive?.length ?? 0) > 0).map((lesson) => lesson.id);
  // With one lesson, the lesson's own button already does this.
  if (ids.length < 2) return null;

  const done = runDone(ids, run, learned);
  const at = runLesson(ids, run, learned);
  const started = done.length > 0 || Boolean(at && isHalfway(sessions[at]));
  const label = !at ? 'Go through it again' : started ? `Continue with lesson ${ids.indexOf(at) + 1}` : 'Start';
  return (
    <Card tone="primary" style={styles.card}>
      <View style={styles.top}>
        <View style={styles.badge}><Icon name={at ? 'challenge' : 'check'} size={20} color={colors.onPrimary} /></View>
        <View style={styles.flex}>
          <Text style={styles.title}>Learn by answering</Text>
          <Text style={styles.detail}>The whole topic, all {ids.length} lessons in one go. {at ? 'Stop any time, your place is saved.' : 'You have finished it.'}</Text>
        </View>
      </View>
      {started ? <Text style={styles.count}>{done.length} of {ids.length} lessons done</Text> : null}
      <Button label={label} trailing="→" onPress={() => router.push(routes.topicLearn(topicId, { again: !at }))} accessibilityHint="Learn by answering for the whole topic" style={styles.button} />
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    card: { gap: 12 },
    top: { flexDirection: 'row', gap: 12, alignItems: 'center' },
    badge: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
    title: { fontSize: 18, fontWeight: '800', color: colors.text },
    detail: { fontSize: 14, lineHeight: 20, color: colors.textSecondary, marginTop: 2 },
    count: { fontSize: 13, fontWeight: '700', color: colors.primaryText },
    button: { alignSelf: 'flex-start' },
  });
}
