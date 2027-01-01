// Sharing review notes (owner, 2027-01-01): the sheet that sends one, the sheet that asks for one, and
// choosing one of mine to send. Rules: data/note-share-rules.ts; sending: data/note-share.ts.
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { FriendPicker, PickRow, useFriends } from '@/components/social/friend-picker';
import { FriendStreakBadge } from '@/components/social/friend-streak-badge';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text, TextInput } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { useFriendStreakBadges } from '@/data/friend-streak-badges';
import { type GroupSummary, listMyGroups } from '@/data/group-chat';
import { loadAllPads, usePads } from '@/data/lesson-pads';
import { groupPads, type Pad, type PadInfo } from '@/data/lesson-pads-rules';
import { askForNotes, type NoteSendResult, type NoteTargets, sendNote } from '@/data/note-share';
import { isRealNote, NOTE_SENT_XP, NOTE_THANKS_XP } from '@/data/note-share-rules';
import { STUMP_NOTE_MAX } from '@/data/stumps';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

/** The chat a note is sent from: no one to choose. */
export type NoteChat = { friendId?: string; groupId?: string; name: string };

const people = (friends: number, groups: number) =>
  [friends ? `${friends} friend${friends === 1 ? '' : 's'}` : '', groups ? `${groups} group${groups === 1 ? '' : 's'}` : ''].filter(Boolean).join(' and ');

/** What to tell the sender, in one or two short lines. */
function sentWords(result: NoteSendResult, chat?: NoteChat): string {
  const where = chat ? chat.name : people(result.friends, result.groups);
  const parts = [`Sent to ${where}.`];
  if (result.xp) parts.push(`+${result.xp} XP.`);
  if (result.counted) parts.push('Your part of today’s streak is done.');
  if (result.failed) parts.push(`${result.failed} could not be sent.`);
  return parts.join(' ');
}

/** Sends one of my notes. With `chat` it goes straight there; otherwise friends and groups are chosen. */
export function ShareNoteSheet({ pad, chat, onClose, onSent }: { pad: Pad | null; chat?: NoteChat; onClose: () => void; onSent?: (words: string) => void }) {
  return (
    <Sheet visible={pad !== null} onClose={onClose} title="Share your notes" subtitle={pad?.title}>
      {pad ? <ShareForm key={pad.lessonId} pad={pad} chat={chat} onClose={onClose} onSent={onSent} /> : null}
    </Sheet>
  );
}

function ShareForm({ pad, chat, onClose, onSent }: { pad: Pad; chat?: NoteChat; onClose: () => void; onSent?: (words: string) => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [targets, setTargets] = useState<NoteTargets>({ friendIds: chat?.friendId ? [chat.friendId] : [], groupIds: chat?.groupId ? [chat.groupId] : [] });
  const [words, setWords] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const count = targets.friendIds.length + targets.groupIds.length;

  async function send() {
    if (busy || !count) return;
    setBusy(true);
    setError(null);
    try {
      const said = sentWords(await sendNote(pad, words, targets), chat);
      if (onSent) { onSent(said); onClose(); } else setDone(said);
    } catch (problem) {
      setError(friendlyError(problem, 'Your notes could not be sent.'));
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <View style={styles.form}>
        <Text style={styles.done} accessibilityLiveRegion="polite">{done}</Text>
        <Text style={styles.muted}>When someone taps Thank you, you get +{NOTE_THANKS_XP} XP more.</Text>
        <Button label="Done" onPress={onClose} />
      </View>
    );
  }
  return (
    <View style={styles.form}>
      {isRealNote(pad) ? (
        <Text style={styles.muted}>+{NOTE_SENT_XP} XP for each one you send, and +{NOTE_THANKS_XP} XP more when they say thank you. With a friend it counts for your streak, like a stamp.</Text>
      ) : (
        <Text style={styles.muted}>This note is very short. Add a few more words and it will earn XP and count for your streak.</Text>
      )}
      {chat ? null : <PickPeople targets={targets} onChange={setTargets} />}
      <TextInput value={words} onChangeText={setWords} maxLength={STUMP_NOTE_MAX} placeholder="Add a message (optional)" placeholderTextColor={colors.textTertiary} accessibilityLabel="Message to go with your notes" style={styles.input} />
      {error ? <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text> : null}
      <Button label={chat ? `Send to ${chat.name}` : count ? `Send to ${people(targets.friendIds.length, targets.groupIds.length)}` : 'Choose who to send to'} onPress={() => void send()} loading={busy} disabled={busy || !count} />
    </View>
  );
}

const toggle = (list: readonly string[], id: string) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);

function PickPeople({ targets, onChange }: { targets: NoteTargets; onChange: (targets: NoteTargets) => void }) {
  const styles = useThemedStyles(createStyles);
  const { friends, loading, error } = useFriends();
  const streaks = useFriendStreakBadges(friends.map((person) => person.userId));
  const [groups, setGroups] = useState<GroupSummary[]>([]);
  useEffect(() => {
    let live = true;
    listMyGroups().then((list) => { if (live) setGroups(list); }).catch(() => undefined);
    return () => { live = false; };
  }, []);
  // The streaks that end today first, then the longest.
  const sorted = useMemo(() => {
    const rank = (id: string) => (streaks[id]?.atRisk ? 100_000 : 0) + (streaks[id]?.streak ?? 0);
    return [...friends].sort((a, b) => rank(b.userId) - rank(a.userId));
  }, [friends, streaks]);
  return (
    <>
      <Text style={styles.heading}>Friends</Text>
      <FriendPicker
        friends={sorted}
        loading={loading}
        error={error}
        picked={targets.friendIds}
        onPick={(person) => onChange({ ...targets, friendIds: toggle(targets.friendIds, person.userId) })}
        trailing={(person) => <FriendStreakBadge badge={streaks[person.userId]} size="sm" />}
      />
      {groups.length ? <Text style={styles.heading}>Groups</Text> : null}
      {groups.map((group) => (
        <PickRow key={group.id} label={group.name} detail={`${group.memberUids.length} members`} on={targets.groupIds.includes(group.id)} onPress={() => onChange({ ...targets, groupIds: toggle(targets.groupIds, group.id) })} leading={<Avatar name={group.name} size={32} />} />
      ))}
    </>
  );
}

/** "Ask a friend": for a lesson I have no notes on. */
export function AskForNotesSheet({ info, visible, onClose }: { info: PadInfo; visible: boolean; onClose: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Ask for notes" subtitle={info.title}>
      {visible ? <AskForm info={info} onClose={onClose} /> : null}
    </Sheet>
  );
}

function AskForm({ info, onClose }: { info: PadInfo; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [targets, setTargets] = useState<NoteTargets>({ friendIds: [], groupIds: [] });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const count = targets.friendIds.length + targets.groupIds.length;
  async function ask() {
    setBusy(true);
    setError(null);
    try {
      const { friends, groups } = await askForNotes(info, targets);
      setDone(`You asked ${people(friends, groups)}. Their notes will come in your chat.`);
    } catch (problem) {
      setError(friendlyError(problem, 'Your message could not be sent.'));
    } finally {
      setBusy(false);
    }
  }
  if (done) return <View style={styles.form}><Text style={styles.done} accessibilityLiveRegion="polite">{done}</Text><Button label="Done" onPress={onClose} /></View>;
  return (
    <View style={styles.form}>
      <PickPeople targets={targets} onChange={setTargets} />
      {error ? <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text> : null}
      <Button label={count ? `Ask ${people(targets.friendIds.length, targets.groupIds.length)}` : 'Choose who to ask'} onPress={() => void ask()} loading={busy} disabled={busy || !count} />
    </View>
  );
}

/** Choosing one of my notes to send in the open chat. */
export function PickNoteSheet({ visible, onClose, onPick }: { visible: boolean; onClose: () => void; onPick: (pad: Pad) => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Send your notes" subtitle="Choose a lesson">
      {visible ? <MyNotes onPick={onPick} /> : null}
    </Sheet>
  );
}

function MyNotes({ onPick }: { onPick: (pad: Pad) => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const all = usePads();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let live = true;
    void loadAllPads().catch(() => undefined).finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, []);
  const groups = useMemo(() => groupPads(Object.values(all)), [all]);
  if (!groups.length) return <Text style={styles.muted}>{loading ? 'Getting your notes…' : 'You have no notes yet. Open a lesson on a laptop or tablet and write in “My notes”.'}</Text>;
  return (
    <View style={styles.list}>
      {groups.flatMap((group) => group.topics).map((topic) => (
        <View key={topic.topic} style={styles.list}>
          <Text style={styles.heading}>{topic.topic}</Text>
          {topic.pads.map((pad) => (
            <Interactive key={pad.lessonId} onPress={() => onPick(pad)} accessibilityRole="button" accessibilityLabel={`Send notes on ${pad.title}`} style={({ hovered }) => [styles.pick, hovered && styles.pickHover]}>
              <View style={styles.words}>
                <Text style={styles.name} numberOfLines={2}>{pad.title}</Text>
                <Text style={styles.muted} numberOfLines={1}>{pad.text.trim().split('\n')[0] || 'A drawing'}</Text>
              </View>
              <Icon name="chevronRight" size={16} color={colors.textTertiary} />
            </Interactive>
          ))}
        </View>
      ))}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    form: { gap: 12 },
    list: { gap: 6 },
    heading: { ...Type.callout, fontWeight: '700', color: colors.text, marginTop: 4 },
    muted: { fontSize: 13, lineHeight: 19, color: colors.textSecondary },
    done: { ...Type.headline, color: colors.text },
    error: { fontSize: 13, color: colors.error },
    // 16 and up: iPhones zoom the page into a smaller box.
    input: { minHeight: 46, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, paddingHorizontal: 12, color: colors.text, fontSize: 16 },
    pick: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 54, paddingVertical: 8, paddingHorizontal: 12, borderRadius: Radius.md, borderWidth: 1, borderColor: colors.border },
    pickHover: { backgroundColor: colors.surfaceMuted },
    words: { flex: 1, minWidth: 0, gap: 2 },
    name: { fontSize: 14.5, fontWeight: '600', color: colors.text },
  });
}
