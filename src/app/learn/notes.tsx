import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { DrawingPad } from '@/components/learning/drawing-pad';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Disclosure } from '@/components/ui/disclosure';
import { Card } from '@/components/ui/interactive';
import { PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { EmptyState, InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { loadAllPads, usePads } from '@/data/lesson-pads';
import { groupPads, type Pad, pageHeightFor } from '@/data/lesson-pads-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// Review notes (owner, 2026-12-26): every note written beside a lesson, sorted by course and topic.
export default function NotesScreen() {
  const styles = useThemedStyles(createStyles);
  const all = usePads();
  const [state, setState] = useState<'loading' | 'done' | 'offline'>('loading');
  useEffect(() => {
    let live = true;
    loadAllPads().then(() => { if (live) setState('done'); }).catch(() => { if (live) setState('offline'); });
    return () => { live = false; };
  }, []);
  const groups = useMemo(() => groupPads(Object.values(all)), [all]);

  return (
    <Screen width="learning">
      <BackLink fallback={'/learn?part=practise' as never} />
      <PageHeader eyebrow="Study" title="Review notes" subtitle="Your lesson notes, by topic." />
      {state === 'offline' ? <InlineNotice tone="info" message="Showing the notes saved on this device." /> : null}
      {groups.length === 0 && state !== 'loading' ? (
        <EmptyState icon="edit" title="No notes yet" message="Open a lesson on a laptop or tablet and write in “My notes”." />
      ) : null}
      {state === 'loading' && groups.length === 0 ? <Text style={styles.muted}>Getting your notes…</Text> : null}
      {groups.map((group) => (
        <View key={group.group} style={styles.group}>
          <SectionHeader title={group.group} />
          {group.topics.map((topic) => (
            <View key={topic.topic} style={styles.topic}>
              <Text style={styles.topicName}>{topic.topic}</Text>
              {topic.pads.map((pad) => <NoteCard key={pad.lessonId} pad={pad} />)}
            </View>
          ))}
        </View>
      ))}
    </Screen>
  );
}

function NoteCard({ pad }: { pad: Pad }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const inks = useMemo(() => [colors.text, colors.primaryText, colors.error, colors.successText], [colors]);
  return (
    <Card style={styles.note}>
      <Disclosure title={pad.title}>
        {pad.text.trim() ? <Text style={styles.text} selectable>{pad.text.trim()}</Text> : null}
        {pad.strokes.length ? (
          // To look at only: it takes no touches, so the page still scrolls over it.
          <View pointerEvents="none" style={styles.drawing}>
            <DrawingPad strokes={pad.strokes} onChange={() => undefined} tool={0} inks={inks} height={Math.min(pageHeightFor(pad.strokes), lowest(pad) + 60)} paper={colors.surfaceSunken} />
          </View>
        ) : null}
        <Button label="Open the lesson" variant="secondary" size="sm" onPress={() => router.push(routes.legacyLesson(pad.lessonId))} />
      </Disclosure>
    </Card>
  );
}

const lowest = (pad: Pad) => pad.strokes.reduce((most, s) => s.p.reduce((m, v, i) => (i % 2 ? Math.max(m, v) : m), most), 0);

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    group: { gap: 10, marginTop: 14 },
    topic: { gap: 8 },
    topicName: { fontSize: 14, fontWeight: '700', color: colors.textSecondary },
    note: { gap: 8, paddingVertical: 10 },
    text: { fontSize: 15, lineHeight: 23, color: colors.text, marginBottom: 10 },
    drawing: { borderRadius: 12, overflow: 'hidden', marginBottom: 10, maxWidth: 560, width: '100%' },
    muted: { fontSize: 14, color: colors.textSecondary },
  });
}
