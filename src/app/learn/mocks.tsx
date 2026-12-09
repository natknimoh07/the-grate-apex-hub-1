import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import type { QuizDraft } from '@/data/quiz-drafts';
import { mockWindowState, SCHEDULED_MOCKS } from '@/data/mock-exams/scheduled-mocks';
import { getScheduledMockAttempt } from '@/data/scheduled-mock-api';
import { useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

const time = (at: number) => new Date(at).toLocaleString('en-GH', { timeZone: 'Africa/Accra', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });

export default function ScheduledMocksScreen() {
  const styles = useThemedStyles(createStyles);
  const [attempts, setAttempts] = useState<Record<string, QuizDraft | null>>({});
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    Promise.all(SCHEDULED_MOCKS.map(async (mock) => [mock.id, await getScheduledMockAttempt(mock.id).catch(() => null)] as const)).then((rows) => {
      if (live) { setAttempts(Object.fromEntries(rows)); setReady(true); }
    });
    return () => { live = false; };
  }, []);

  return (
    <Screen width="learning">
      <BackLink fallback={'/learn' as never} />
      <Text style={styles.title}>Scheduled mock exams</Text>
      <Text style={styles.subtitle}>Each mock opens for 36 hours. Once you start, you have one attempt and the full timer to finish.</Text>
      {SCHEDULED_MOCKS.map((mock) => {
        const state = mockWindowState(mock);
        const attempt = attempts[mock.id];
        const finished = attempt?.mockEvent?.status === 'submitted';
        const started = attempt?.mockEvent?.status === 'started';
        const label = finished ? 'Attempt used' : started ? 'Resume mock' : state === 'open' ? 'Start mock' : state === 'upcoming' ? 'Not open yet' : 'Closed';
        return (
          <Card key={mock.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.name}>{mock.title}</Text>
              {mock.preview ? <Text style={styles.badge}>TEST RUN</Text> : null}
            </View>
            <Text style={styles.meta}>{mock.course} · {mock.questions.length} questions · {Math.round(mock.seconds / 60)} minutes</Text>
            <Text style={styles.meta}>Opens {time(mock.opensAt)}</Text>
            <Text style={styles.meta}>Closes {time(mock.closesAt)}</Text>
            {finished ? <Text style={styles.meta}>Your attempt is submitted. You can review your result from your quiz history.</Text> : null}
            {!ready ? <Text style={styles.meta}>Checking your attempt…</Text> : null}
            <Button
              label={label}
              disabled={!ready || finished || (!started && state !== 'open')}
              onPress={() => router.push(routes.scheduledMock(mock.id))}
            />
          </Card>
        );
      })}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    title: { fontSize: 26, lineHeight: 32, fontWeight: '800', color: colors.text, marginBottom: 8 },
    subtitle: { fontSize: 14, lineHeight: 21, color: colors.textSecondary, marginBottom: 16 },
    card: { gap: 9, marginBottom: 14 },
    row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    name: { fontSize: 17, fontWeight: '800', color: colors.text },
    badge: { fontSize: 10, fontWeight: '800', letterSpacing: 1, color: colors.warningStrong, backgroundColor: colors.warningSubtle, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 99 },
    meta: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
  });
}
