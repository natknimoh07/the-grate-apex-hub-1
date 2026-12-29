// Sharing one of the team's short videos (owner, 2026-12-29): to friends and groups in the app, where
// it shows as a card with its still, or outside the app as a link that plays without an account.
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, Share, StyleSheet, TextInput, View } from 'react-native';

import { PersonAvatar } from '@/components/social/profile-card';
import { PickRow } from '@/components/social/stump-card';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { myUsername } from '@/data/community';
import { type GroupSummary, listMyGroups } from '@/data/group-chat';
import { REEL_VIDEOS, reelVideoStill, type ReelVideo } from '@/data/reel-videos';
import { personName, useSocial } from '@/data/social';
import { sendToChats, STUMP_NOTE_MAX } from '@/data/stumps';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { LIVE_SITE, SITE_BASE } from '@/lib/live-site';
import { routes } from '@/lib/routes';

/** The phone's own share list (WhatsApp and so on), or the link copied where there is none. Returns what to tell them. */
export async function shareReelOutside(video: ReelVideo): Promise<string | null> {
  const url = `${LIVE_SITE}${String(routes.teamVideo(video.id))}`;
  const text = `${video.title}: a short video from GrAte Apex Hub.`;
  if (Platform.OS !== 'web') {
    await Share.share({ message: `${text} ${url}` });
    return null;
  }
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: video.title, text, url });
      return null;
    } catch (error) {
      if ((error as { name?: string }).name === 'AbortError') return null; // closed without choosing
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return 'Link copied. Paste it anywhere.';
  } catch {
    return url;
  }
}

export function ReelShareSheet({ video, onClose }: { video: ReelVideo | null; onClose: () => void }) {
  return (
    <Sheet visible={video !== null} onClose={onClose} title="Share this video" subtitle={video?.title}>
      {video ? <ShareForm key={video.id} video={video} onClose={onClose} /> : null}
    </Sheet>
  );
}

function ShareForm({ video, onClose }: { video: ReelVideo; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const friends = useSocial().people.filter((person) => person.relationship === 'friends');
  const [groups, setGroups] = useState<GroupSummary[]>([]);
  const [friendIds, setFriendIds] = useState<string[]>([]);
  const [groupIds, setGroupIds] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    let live = true;
    listMyGroups().then((list) => { if (live) setGroups(list); }).catch(() => undefined);
    return () => { live = false; };
  }, []);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  const count = friendIds.length + groupIds.length;

  async function send() {
    if (busy || !count) return;
    setBusy(true);
    setNotice(null);
    try {
      const me = await myUsername();
      const result = { friends: 0, groups: 0, failed: 0 };
      await sendToChats({ kind: 'reel', uid: me.uid, username: me.username, id: video.id, text: video.title }, note.trim(), { friendIds, groupIds }, result);
      const went = result.friends + result.groups;
      setSent(went > 0);
      setNotice(!went ? 'The video could not be sent. Check your connection and try again.' : result.failed ? `Sent to ${went}. ${result.failed} could not be sent.` : `Sent to ${went}.`);
    } catch {
      setNotice('The video could not be sent. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.form}>
      <Button label="Share outside the app" variant="secondary" icon={<Icon name="share" size={16} color={colors.primaryText} />} onPress={() => void shareReelOutside(video).then(setNotice)} accessibilityHint="Sends a link to WhatsApp or another app" />
      {notice ? <Text style={styles.notice} accessibilityLiveRegion="polite">{notice}</Text> : null}
      {sent ? <Button label="Done" onPress={onClose} /> : (
        <>
          <Text style={styles.heading}>Friends</Text>
          {friends.map((person) => (
            <PickRow key={person.userId} label={personName(person)} on={friendIds.includes(person.userId)} onPress={() => setFriendIds((list) => toggle(list, person.userId))} leading={<PersonAvatar uid={person.userId} uri={person.avatarUrl} name={personName(person)} size={32} />} />
          ))}
          {friends.length ? null : <Text style={styles.muted}>Friends who follow you back appear here.</Text>}
          {groups.length ? <Text style={styles.heading}>Groups</Text> : null}
          {groups.map((group) => (
            <PickRow key={group.id} label={group.name} detail={`${group.memberUids.length} members`} on={groupIds.includes(group.id)} onPress={() => setGroupIds((list) => toggle(list, group.id))} leading={<Avatar name={group.name} size={32} />} />
          ))}
          <TextInput value={note} onChangeText={setNote} maxLength={STUMP_NOTE_MAX} placeholder="Add a note (optional)" placeholderTextColor={colors.textTertiary} accessibilityLabel="Note to go with the video" style={styles.input} />
          <Button label={count ? `Send (${count})` : 'Send'} onPress={() => void send()} loading={busy} disabled={busy || !count} />
        </>
      )}
    </View>
  );
}

/** A video someone sent in a chat: tap to watch it. */
export function ReelVideoCard({ id, title, note }: { id: string; title: string; note?: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const video = REEL_VIDEOS.find((item) => item.id === id);
  return (
    <View style={styles.card}>
      {note ? <Text style={styles.note}>{note}</Text> : null}
      {video ? (
        <Interactive onPress={() => router.push(routes.teamVideo(video.id))} accessibilityRole="button" accessibilityLabel={`Watch: ${video.title}`} style={styles.still}>
          <Image source={{ uri: `${SITE_BASE}${reelVideoStill(video)}` }} style={StyleSheet.absoluteFill} contentFit="cover" />
          <View style={styles.play}><Icon name="play" size={22} color={colors.onPrimary} filled /></View>
        </Interactive>
      ) : null}
      <Text style={styles.title}>{video?.title ?? title}</Text>
      <Text style={styles.muted}>{video ? 'From the GrAte Apex team' : 'This video is no longer available.'}</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    form: { gap: 12 },
    heading: { ...Type.callout, fontWeight: '700', color: colors.text },
    muted: { ...Type.caption, color: colors.textSecondary },
    notice: { ...Type.callout, color: colors.text },
    input: { minHeight: 44, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, paddingHorizontal: 12, color: colors.text, fontSize: 14 },
    card: { width: 220, maxWidth: '100%', gap: 6, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceElevated },
    note: { ...Type.callout, color: colors.text },
    title: { ...Type.callout, fontWeight: '700', color: colors.text },
    still: { height: 260, borderRadius: 10, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceSunken },
    play: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  });
}
