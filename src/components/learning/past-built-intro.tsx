// The first time a learner opens a lesson built on past questions, a short two-page explanation
// (owner, 2026-12-22). "Skip" or finishing it marks it seen on every device; it is never shown again.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { isPastBuiltLesson, markPastBuiltIntroSeen, PAST_BUILT_LABEL, PAST_BUILT_PAGES, usePastBuiltIntroDue } from '@/data/past-built';
import { useThemedStyles } from '@/hooks/use-theme';

export function PastBuiltIntro({ lessonId, source }: { lessonId?: string | null; source?: string | null }) {
  const styles = useThemedStyles(createStyles);
  const due = usePastBuiltIntroDue();
  const [page, setPage] = useState(0);
  const [closed, setClosed] = useState(false);
  const open = due && !closed && isPastBuiltLesson(lessonId, source);
  const last = page >= PAST_BUILT_PAGES.length - 1;
  const done = () => {
    setClosed(true);
    void markPastBuiltIntroSeen();
  };
  const current = PAST_BUILT_PAGES[Math.min(page, PAST_BUILT_PAGES.length - 1)];
  return (
    <Sheet
      visible={open}
      onClose={done}
      title={PAST_BUILT_LABEL}
      subtitle={`${page + 1} of ${PAST_BUILT_PAGES.length}`}
      footer={
        <View style={styles.footer}>
          {last ? null : <Button label="Skip" variant="ghost" onPress={done} />}
          <Button label={last ? 'Got it' : 'Next'} onPress={last ? done : () => setPage(page + 1)} />
        </View>
      }
    >
      <Text style={styles.heading}>{current.title}</Text>
      <Text style={styles.body}>{current.body}</Text>
    </Sheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    heading: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 6 },
    body: { fontSize: 14.5, lineHeight: 22, color: colors.textSecondary },
    footer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  });
}
