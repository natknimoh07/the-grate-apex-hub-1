import { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { YoutubePlayer } from '@/components/ui/youtube-player';
import { Type, type ThemeColors } from '@/constants/theme';
import { watchUrl } from '@/data/apex-explained';
import { channelVideosFor, firstChannelVideos } from '@/data/channel-videos';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// Videos by other YouTube teachers that match a lesson, each credited to its channel.
// A lesson page shows one video at first (owner, 2026-12-24); the rest open with "Show more".
// Nothing loads from YouTube until one is tapped. Shows nothing for a lesson with none.
export function ChannelVideos({ lessonId }: { lessonId?: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const videos = channelVideosFor(lessonId);
  const [openId, setOpenId] = useState<string | null>(null);
  const [allFor, setAllFor] = useState<string | undefined>();
  if (!videos.length) return null;
  const shown = allFor === lessonId ? videos : firstChannelVideos(lessonId);
  const hidden = videos.length - shown.length;
  return (
    <View style={styles.wrap}>
      {shown.map((video) => {
        const open = openId === video.id;
        return (
          <View key={video.id} style={styles.wrap}>
            <PressableCard
              onPress={() => setOpenId(open ? null : video.id)}
              accessibilityRole="button"
              accessibilityLabel={`Watch ${video.title}, by ${video.channel} on YouTube`}
              style={styles.entry}
            >
              <View style={styles.icon}><Icon name="play" size={16} color={colors.primaryText} filled /></View>
              <View style={styles.flex}>
                <Text style={styles.title} numberOfLines={2}>{video.title}</Text>
                <Text style={styles.sub} numberOfLines={1}>{video.channel} on YouTube</Text>
              </View>
              <Icon name={open ? 'chevronUp' : 'chevronDown'} size={18} color={colors.primaryText} />
            </PressableCard>
            {open ? (
              <Card style={styles.player}>
                <YoutubePlayer id={video.id} title={`${video.title}, by ${video.channel}`} />
                <Interactive onPress={() => void Linking.openURL(watchUrl(video.id)).catch(() => {})} accessibilityRole="link">
                  <Text style={styles.credit}>Video by {video.channel}. Open on YouTube</Text>
                </Interactive>
              </Card>
            ) : null}
          </View>
        );
      })}
      {hidden > 0 ? <Button label={`Show ${hidden} more ${hidden === 1 ? 'video' : 'videos'}`} variant="secondary" onPress={() => setAllFor(lessonId)} /> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 10 },
    flex: { flex: 1, minWidth: 0, gap: 2 },
    entry: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    icon: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.accentSubtle, alignItems: 'center', justifyContent: 'center' },
    title: { ...Type.headline, color: colors.text },
    sub: { fontSize: 12.5, color: colors.textSecondary },
    player: { gap: 12, padding: 14 },
    credit: { fontSize: 13, fontWeight: '600', color: colors.primaryText },
  });
}
