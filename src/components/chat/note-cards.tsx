// Review notes inside a chat (owner, 2027-01-01): the card, reading one, "Thank you", a request for
// notes, and every note shared in a group. Rules: data/note-share-rules.ts.
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { NoteContent } from '@/components/learning/note-content';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import type { CommunityMessage } from '@/data/community';
import type { GroupMessage } from '@/data/group-chat';
import { keepNote, loadGroupNotes } from '@/data/note-share';
import { groupNotes, sharedSpans, sharedStrokes } from '@/data/note-share-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';
import { routes } from '@/lib/routes';

const listed = (names: readonly string[]) => (names.length > 2 ? `${names[0]} and ${names.length - 1} others` : names.join(' and '));

/** A note someone sent: its first lines, and a tap to read it all. */
export function NoteCard({ message, mine, thanks, onOpen }: { message: CommunityMessage; mine: boolean; /** Who said thank you. */ thanks: readonly string[]; onOpen: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const pad = message.share?.pad;
  if (!pad) return <View style={styles.card}><Text style={styles.muted}>These notes can’t be shown.</Text></View>;
  return (
    <Interactive onPress={onOpen} accessibilityRole="button" accessibilityLabel={`Read the notes on ${pad.title}`} style={({ hovered }) => [styles.card, hovered && styles.hover]}>
      {message.body ? <Text style={styles.words}>{message.body}</Text> : null}
      <View style={styles.tagRow}>
        <Icon name="edit" size={13} color={colors.primaryText} />
        <Text style={styles.tag}>Review notes</Text>
      </View>
      <Text style={styles.title}>{pad.title}</Text>
      {pad.text ? <Text style={styles.preview} numberOfLines={4}>{pad.text}</Text> : null}
      {pad.ink ? <Text style={styles.muted}>{pad.text ? 'With a drawing' : 'A drawing'}</Text> : null}
      <Text style={styles.read}>Read the notes</Text>
      {thanks.length ? <Text style={styles.thanks}>{listed(thanks)} said thank you{mine ? '. Your notes helped.' : ''}</Text> : null}
    </Interactive>
  );
}

/** "Nana wants your notes on…" */
export function NoteAskCard({ message, mine, asker, onSend }: { message: CommunityMessage; mine: boolean; asker: string; onSend: () => void }) {
  const styles = useThemedStyles(createStyles);
  const title = message.share?.pad?.title || message.share?.text || 'a lesson';
  return (
    <View style={styles.card}>
      <Text style={styles.muted}>{mine ? 'You asked for notes on' : `${asker} wants your notes on`}</Text>
      <Text style={styles.title}>{title}</Text>
      {mine ? null : <Button label="Send my notes" size="sm" onPress={onSend} style={styles.start} />}
    </View>
  );
}

/** A note opened from its card. */
export function NoteReader({ message, writer, mine, thanked, onThank, onSendBack, onClose }: {
  message: CommunityMessage | null;
  writer: string;
  mine: boolean;
  /** I said thank you already. */
  thanked: boolean;
  onThank: (message: CommunityMessage) => Promise<void>;
  /** Only in a chat with one friend. */
  onSendBack?: () => void;
  onClose: () => void;
}) {
  const pad = message?.share?.pad;
  return (
    <Sheet visible={Boolean(message && pad)} onClose={onClose} title={pad?.title ?? 'Review notes'} subtitle={mine ? 'Your notes, as you sent them' : `Written by ${writer}. Check with the lesson.`} width={640}>
      {message && pad ? <Reading key={message.id} message={message} writer={writer} mine={mine} thanked={thanked} onThank={onThank} onSendBack={onSendBack} onClose={onClose} /> : null}
    </Sheet>
  );
}

function Reading({ message, writer, mine, thanked, onThank, onSendBack, onClose }: { message: CommunityMessage; writer: string; mine: boolean; thanked: boolean; onThank: (message: CommunityMessage) => Promise<void>; onSendBack?: () => void; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const pad = message.share!.pad!;
  const lessonId = message.share!.id;
  const strokes = useMemo(() => sharedStrokes(pad), [pad]);
  const spans = useMemo(() => sharedSpans(pad), [pad]);
  const [busy, setBusy] = useState<'keep' | 'thank' | null>(null);
  const [said, setSaid] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const didThank = thanked || said;

  async function keep() {
    setBusy('keep');
    try {
      const result = await keepNote(lessonId, pad, writer);
      setNotice(result === 'added' ? 'Added under your own notes for this lesson. Find them in Review notes.' : result === 'same' ? 'These are already in your notes.' : 'Your note for this lesson has no room left for these.');
    } catch (problem) {
      setNotice(friendlyError(problem, 'They could not be added. Try again.'));
    } finally {
      setBusy(null);
    }
  }
  async function thank() {
    setBusy('thank');
    try {
      await onThank(message);
      setSaid(true);
      setNotice(null);
    } catch (problem) {
      setNotice(friendlyError(problem, 'Your thank you could not be sent. Try again.'));
    } finally {
      setBusy(null);
    }
  }

  return (
    <View style={styles.reader}>
      <NoteContent text={pad.text} spans={spans} strokes={strokes} />
      {notice ? <Text style={styles.notice} accessibilityLiveRegion="polite">{notice}</Text> : null}
      {mine ? null : (
        <>
          {didThank ? (
            <Text style={styles.notice} accessibilityLiveRegion="polite">You said thank you to {writer}.</Text>
          ) : (
            <Button label="Thank you, this helped" icon={<Icon name="heart" size={16} color={colors.onPrimary} filled />} onPress={() => void thank()} loading={busy === 'thank'} disabled={busy !== null} />
          )}
          <Button label="Add to my notes" variant="secondary" onPress={() => void keep()} loading={busy === 'keep'} disabled={busy !== null} />
          {onSendBack ? <Button label="Send a note back" variant="secondary" onPress={onSendBack} /> : null}
        </>
      )}
      <Button label="Open the lesson" variant="ghost" onPress={() => { onClose(); router.push(routes.legacyLesson(lessonId)); }} />
    </View>
  );
}

/** Every note shared in a group, by course and topic, so members can split the lessons between them. */
export function GroupNotesSheet({ groupId, visible, nameOf, onOpen, onShare, onClose }: { groupId: string; visible: boolean; nameOf: (message: GroupMessage) => string; onOpen: (message: GroupMessage) => void; onShare: () => void; onClose: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Group notes" subtitle="Everyone’s notes in one place">
      {visible ? <GroupNotes groupId={groupId} nameOf={nameOf} onOpen={onOpen} onShare={onShare} /> : null}
    </Sheet>
  );
}

function GroupNotes({ groupId, nameOf, onOpen, onShare }: { groupId: string; nameOf: (message: GroupMessage) => string; onOpen: (message: GroupMessage) => void; onShare: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [list, setList] = useState<GroupMessage[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    loadGroupNotes(groupId).then((found) => { if (live) setList(found); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [groupId]);
  const groups = useMemo(() => groupNotes(list ?? []), [list]);
  return (
    <View style={styles.reader}>
      {failed ? <Text style={styles.muted}>The notes could not be loaded. Close this and try again.</Text> : !list ? <Text style={styles.muted}>Getting the notes…</Text> : !groups.length ? <Text style={styles.muted}>No notes yet. Split the lessons between you, and share what each of you writes.</Text> : null}
      {groups.map((group) => (
        <View key={group.group} style={styles.section}>
          <Text style={styles.course}>{group.group}</Text>
          {group.topics.map((topic) => (
            <View key={topic.topic} style={styles.section}>
              <Text style={styles.topic}>{topic.topic}</Text>
              {topic.notes.map(({ message, info }) => (
                <Interactive key={message.id} onPress={() => onOpen(message)} accessibilityRole="button" accessibilityLabel={`${nameOf(message)}’s notes on ${info.title}`} style={({ hovered }) => [styles.row, hovered && styles.hover]}>
                  <View style={styles.flex}>
                    <Text style={styles.rowName} numberOfLines={2}>{info.title}</Text>
                    <Text style={styles.muted}>{nameOf(message)}</Text>
                  </View>
                  <Icon name="chevronRight" size={16} color={colors.textTertiary} />
                </Interactive>
              ))}
            </View>
          ))}
        </View>
      ))}
      <Button label="Share my notes here" onPress={onShare} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    card: { width: 300, maxWidth: '100%', gap: 6, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceElevated },
    hover: { borderColor: colors.primary },
    words: { ...Type.callout, color: colors.text },
    tagRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    tag: { fontSize: 12, fontWeight: '700', color: colors.primaryText },
    title: { ...Type.callout, fontWeight: '700', color: colors.text },
    preview: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    read: { fontSize: 13.5, fontWeight: '700', color: colors.primaryText },
    thanks: { fontSize: 12.5, fontWeight: '600', color: colors.successText },
    start: { alignSelf: 'flex-start' },
    muted: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
    reader: { gap: 12 },
    notice: { fontSize: 13.5, lineHeight: 20, fontWeight: '600', color: colors.text },
    section: { gap: 8 },
    course: { ...Type.headline, color: colors.text },
    topic: { fontSize: 13.5, fontWeight: '700', color: colors.textSecondary },
    row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 54, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
    rowName: { fontSize: 14.5, fontWeight: '600', color: colors.text },
  });
}
