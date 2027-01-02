import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BackLink } from '@/components/learning/nav-bits';
import { NoteContent } from '@/components/learning/note-content';
import { DownloadNote, ShareNoteSheet, TopicNotesSheet } from '@/components/social/note-share';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { EmptyState, InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { loadAllPads, usePads } from '@/data/lesson-pads';
import { groupPads, type Pad } from '@/data/lesson-pads-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import type { NotesToSend } from '@/lib/note-pages';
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
  const [sharing, setSharing] = useState<Pad | null>(null);
  const [topicNotes, setTopicNotes] = useState<NotesToSend | null>(null);
  const groups = useMemo(() => groupPads(Object.values(all)), [all]);

  return (
    <Screen width="learning">
      <BackLink fallback={'/learn?part=practise' as never} />
      <PageHeader eyebrow="Study" title="Review notes" subtitle="Your lesson notes, by topic." />
      {state === 'offline' ? <InlineNotice tone="info" message="Showing the notes saved on this device." /> : null}
      {groups.length === 0 && state !== 'loading' ? (
        <EmptyState icon="edit" title="No notes yet" message="Open a lesson on a laptop or tablet and write in “My notes”. Notes your friends send you can be added here too." />
      ) : null}
      {state === 'loading' && groups.length === 0 ? <Text style={styles.muted}>Getting your notes…</Text> : null}
      {groups.map((group) => (
        <View key={group.group} style={styles.group}>
          <SectionHeader title={group.group} />
          {group.topics.map((topic) => (
            <View key={topic.topic} style={styles.topic}>
              <View style={styles.topicRow}>
                <Text style={[styles.topicName, styles.flex]}>{topic.topic}</Text>
                {topic.pads.length > 1 ? <Button label="All in one PDF" variant="ghost" size="sm" onPress={() => setTopicNotes({ pads: topic.pads, title: topic.topic })} /> : null}
              </View>
              {topic.pads.map((pad) => <NoteCard key={pad.lessonId} pad={pad} onShare={() => setSharing(pad)} />)}
            </View>
          ))}
        </View>
      ))}
      <TopicNotesSheet notes={topicNotes} onClose={() => setTopicNotes(null)} />
      <ShareNoteSheet pad={sharing} onClose={() => setSharing(null)} />
    </Screen>
  );
}

const PREVIEW_LINES = 6;

/** The first lines are there to read at once (owner, 2027-01-01); a long note or a drawing opens with a tap. */
function NoteCard({ pad, onShare }: { pad: Pad; onShare: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  const text = pad.text.trim();
  const long = pad.strokes.length > 0 || text.split('\n').length > PREVIEW_LINES || text.length > 420;
  return (
    <Card style={styles.note}>
      <Text style={styles.title}>{pad.title}</Text>
      <NoteContent text={pad.text} spans={pad.spans} strokes={open ? pad.strokes : []} lines={open || !long ? undefined : PREVIEW_LINES} />
      {long ? <Button label={open ? 'Show less' : pad.strokes.length ? 'Show the drawing' : 'Show all'} variant="ghost" size="sm" style={styles.more} onPress={() => setOpen(!open)} /> : null}
      <View style={styles.actions}>
        <Button label="Share" size="sm" icon={<Icon name="share" size={15} color={colors.onPrimary} />} onPress={onShare} />
        <DownloadNote pad={pad} />
        <Button label="Open the lesson" variant="secondary" size="sm" onPress={() => router.push(routes.legacyLesson(pad.lessonId))} />
      </View>
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    group: { gap: 10, marginTop: 14 },
    topic: { gap: 8 },
    topicRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    flex: { flex: 1, minWidth: 0 },
    topicName: { fontSize: 14, fontWeight: '700', color: colors.textSecondary },
    note: { gap: 10, padding: 16 },
    title: { fontSize: 15.5, fontWeight: '700', color: colors.text },
    more: { alignSelf: 'flex-start' },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    muted: { fontSize: 14, color: colors.textSecondary },
  });
}
