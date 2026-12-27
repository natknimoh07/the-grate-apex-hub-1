import { useEffect, useState } from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';

import { pictureOf } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { type WinCard, winMessage, winShare } from '@/data/battle-win-rules';
import { createCommunityPost } from '@/data/community';
import { useThemedStyles } from '@/hooks/use-theme';
import { drawWinPicture } from '@/lib/battle-win-picture';
import { friendlyError } from '@/lib/errors';
import { LIVE_SITE } from '@/lib/live-site';
import { shareCardOutside, shareNotice } from '@/lib/share-card';

/** After a win (owner, 2026-12-27): the picture, with one tap to the feed or WhatsApp. */
export function ShareWin({ card, courseId }: { card: WinCard; courseId: string }) {
  const styles = useThemedStyles(createStyles);
  const [picture, setPicture] = useState<{ blob: Blob; url: string } | null>(null);
  const [busy, setBusy] = useState<'feed' | 'outside' | null>(null);
  const [posted, setPosted] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Drawn as soon as the result shows: phones only allow sharing straight after a tap.
  const key = JSON.stringify(card);
  useEffect(() => {
    let live = true;
    let url = '';
    const wanted = JSON.parse(key) as WinCard;
    void Promise.all(wanted.uids.map(pictureOf))
      .then((pictures) => drawWinPicture(wanted, pictures))
      .then((blob) => {
        if (!live || !blob) return;
        url = URL.createObjectURL(blob);
        setPicture({ blob, url });
      })
      .catch(() => undefined);
    return () => { live = false; if (url) URL.revokeObjectURL(url); };
  }, [key]);

  async function post() {
    if (!picture || busy || posted) return;
    setBusy('feed');
    setNotice(null);
    try {
      await createCommunityPost(winMessage(card), { uri: picture.url, type: 'image', mimeType: 'image/png', size: picture.blob.size, filename: 'xp-battle.png' });
      setPosted(true);
      setNotice('Posted to the feed for everyone.');
    } catch (problem) {
      setNotice(friendlyError(problem, 'It could not be posted. Try again.'));
    } finally {
      setBusy(null);
    }
  }

  async function outside() {
    if (!picture || busy) return;
    setBusy('outside');
    setNotice(null);
    try {
      setNotice(shareNotice(await shareCardOutside(winShare(card, `${LIVE_SITE}/social?battle=${encodeURIComponent(courseId)}`), async () => picture.blob)));
    } catch (problem) {
      setNotice(friendlyError(problem, 'It could not be shared.'));
    } finally {
      setBusy(null);
    }
  }

  if (Platform.OS !== 'web' || !picture) return null;
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Share your win</Text>
      <Image source={{ uri: picture.url }} style={styles.picture} accessibilityLabel={winMessage(card)} />
      <View style={styles.actions}>
        <Button label={posted ? 'Posted ✓' : 'Post to the feed'} variant="apex" loading={busy === 'feed'} disabled={posted || busy === 'outside'} onPress={() => void post()} />
        <Button label="Share on WhatsApp" onDark variant="secondary" loading={busy === 'outside'} disabled={busy === 'feed'} onPress={() => void outside()} />
      </View>
      {notice ? <Text style={styles.notice} accessibilityLiveRegion="polite">{notice}</Text> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { alignItems: 'center', gap: 12, alignSelf: 'stretch', marginTop: 8 },
    title: { fontSize: 17, fontWeight: '800', color: colors.apexText },
    picture: { width: '100%', maxWidth: 320, aspectRatio: 1, borderRadius: 18 },
    actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
    notice: { fontSize: 13.5, lineHeight: 20, color: colors.apexMuted, textAlign: 'center' },
  });
}
