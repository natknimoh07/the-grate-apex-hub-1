// One of the team's short videos on its own page (owner, 2026-12-29): where a shared link and a video
// sent in a chat open. Public: it plays without an account, with a button into the app.
import { router, useLocalSearchParams } from 'expo-router';
import { useIsFocused } from 'expo-router/react-navigation';
import { useState } from 'react';
import { Linking, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ReelShareSheet, shareReelOutside } from '@/components/social/reel-share';
import { ReelVideoPage } from '@/components/social/reel-video';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { REEL_VIDEOS, reelVideoUrl } from '@/data/reel-videos';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { LIVE_SITE } from '@/lib/live-site';

export default function WatchScreen() {
  const { v } = useLocalSearchParams<{ v?: string }>();
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const { session } = useAuth();
  const focused = useIsFocused();
  const [height, setHeight] = useState(0);
  const [sound, setSound] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const video = REEL_VIDEOS.find((item) => item.id === v);
  const leave = () => { if (session && router.canGoBack()) router.back(); else router.replace('/'); };

  return (
    <View style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.top}>
        <Interactive onPress={leave} accessibilityRole="button" accessibilityLabel="Close the video" style={styles.close}><Icon name="close" size={22} color={colors.text} /></Interactive>
        <View style={styles.who}>
          <Text style={styles.name}>From the GrAte Apex team</Text>
          <Text style={styles.title} numberOfLines={1}>{video?.title ?? 'Short videos'}</Text>
        </View>
      </View>
      <View style={styles.stage} onLayout={(event) => setHeight(event.nativeEvent.layout.height)}>
        {!video ? <Text style={styles.gone}>This video is no longer available.</Text>
          : Platform.OS !== 'web' ? <Button label="Watch the video" onPress={() => void Linking.openURL(`${LIVE_SITE}${reelVideoUrl(video)}`)} />
            : height > 0 ? <ReelVideoPage key={video.id} video={video} height={height} active={focused && !sharing} near sound={sound} onSound={setSound} signedIn={Boolean(session)} onShare={() => { if (session) setSharing(true); else void shareReelOutside(video).then(setNotice); }} /> : null}
      </View>
      {notice ? <Text style={styles.gone} accessibilityLiveRegion="polite">{notice}</Text> : null}
      {session ? null : <View style={styles.foot}><Button label="Open GrAte Apex Hub" onPress={() => router.replace('/')} /></View>}
      <ReelShareSheet video={sharing && video ? video : null} onClose={() => setSharing(false)} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    top: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingHorizontal: 10 },
    close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    who: { flex: 1, minWidth: 0 },
    name: { fontSize: 15, fontWeight: '700', color: colors.text },
    title: { fontSize: 13, color: colors.textSecondary },
    stage: { flex: 1, justifyContent: 'center' },
    gone: { padding: 14, textAlign: 'center', color: colors.text },
    foot: { padding: 12 },
  });
}
