import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { PressableCard } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { Type } from '@/constants/theme';
import { thumbnailUrl } from '@/data/apex-explained';
import type { LibraryVideo } from '@/data/video-library';
import { useThemedStyles } from '@/hooks/use-theme';

/** One video of the library: its picture, title and who made it. Pictures load as they come near the screen. */
export function VideoCard({ video, onPress }: { video: LibraryVideo; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const by = video.channel ?? 'The GrAte Apex Team';
  return (
    <PressableCard onPress={onPress} accessibilityRole="link" accessibilityLabel={`Watch ${video.title}, by ${by}`} style={styles.card}>
      <View style={styles.thumb}>
        <Image source={{ uri: thumbnailUrl(video.id) }} loading="lazy" contentFit="cover" style={StyleSheet.absoluteFill} />
        <View style={styles.play}><Icon name="play" size={18} color="#FFFFFF" filled /></View>
        {video.length ? <View style={styles.length}><Text style={styles.lengthText}>{video.length}</Text></View> : null}
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>{video.title}</Text>
        <Text style={styles.by} numberOfLines={1}>{by}</Text>
      </View>
    </PressableCard>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { flexGrow: 1, padding: 0, overflow: 'hidden' },
    thumb: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
    play: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
    length: { position: 'absolute', right: 8, bottom: 8, borderRadius: 6, backgroundColor: 'rgba(0,0,0,0.75)', paddingHorizontal: 6, paddingVertical: 2 },
    lengthText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    body: { gap: 3, padding: 12 },
    title: { ...Type.headline, color: colors.text },
    by: { fontSize: 12.5, color: colors.textSecondary },
  });
}
