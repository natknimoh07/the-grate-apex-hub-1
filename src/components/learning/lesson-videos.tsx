import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useLayoutWidth } from '@/components/side-panel-store';
import { Icon } from '@/components/ui/icon';
import { Interactive, PressableCard } from '@/components/ui/interactive';
import { SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { lessonVideoFor, thumbnailUrl } from '@/data/apex-explained';
import { lessonVideosFor } from '@/data/video-library';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// The Watch section of a lesson page: one video on a small card, its own picture beside
// the title (owner, 2026-12-24: one per lesson, the rest behind "Show more"; like the Games card, a little
// bigger). Both open the lesson's videos page (app/learn/lesson-videos.tsx).
// Shows nothing for a lesson with no video.
export function LessonVideos({ lessonId }: { lessonId?: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const wide = useLayoutWidth() >= 760;
  const videos = lessonVideosFor(lessonId);
  const video = videos[0];
  if (!lessonId || !video) return null;
  const more = videos.length - 1;
  const parts = video.channel ? [] : (lessonVideoFor(lessonId)?.parts ?? []);
  return (
    <View style={styles.wrap}>
      <SectionHeader
        title="Watch"
        style={styles.header}
        right={more ? (
          <Interactive onPress={() => router.push(routes.lessonVideos(lessonId))} accessibilityRole="link" style={styles.more}>
            <Text style={styles.moreText}>{`Show ${more} more ${more === 1 ? 'video' : 'videos'}`}</Text>
            <Icon name="chevronRight" size={16} color={colors.primaryText} />
          </Interactive>
        ) : null}
      />
      <PressableCard
        onPress={() => router.push(routes.lessonVideos(lessonId, video.id))}
        accessibilityRole="link"
        accessibilityLabel={`Watch ${video.title}, by ${video.channel ?? 'The GrAte Apex Team'}`}
        style={styles.card}
      >
        <View style={[styles.thumb, wide && styles.thumbWide]}>
          <Image source={{ uri: thumbnailUrl(video.id) }} loading="lazy" contentFit="cover" style={StyleSheet.absoluteFill} />
          <View style={styles.play}><Icon name="play" size={14} color={colors.apexText} filled /></View>
        </View>
        <View style={styles.words}>
          {video.channel ? null : <Text style={styles.ours}>Apex Explained</Text>}
          <Text style={styles.title} numberOfLines={3}>{video.title}</Text>
          <Text style={styles.by} numberOfLines={2}>{video.channel ?? (parts.length ? `The part for this lesson: ${parts.map((part) => part.label).join(', ')}` : 'The GrAte Apex Team')}</Text>
        </View>
        {wide ? (
          <View style={styles.watch}>
            <Icon name="play" size={14} color={colors.onPrimary} filled />
            <Text style={styles.watchText}>Watch</Text>
          </View>
        ) : null}
      </PressableCard>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 6, marginBottom: 14 },
    header: { alignItems: 'center', marginTop: 0, marginBottom: 0 },
    more: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 40 },
    moreText: { fontSize: 14, fontWeight: '600', color: colors.primaryText },
    card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12 },
    thumb: { width: 148, aspectRatio: 16 / 9, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.apexBackground, alignItems: 'center', justifyContent: 'center' },
    thumbWide: { width: 176 },
    play: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.apexSurface, alignItems: 'center', justifyContent: 'center' },
    words: { flex: 1, minWidth: 0, gap: 3 },
    ours: { fontSize: 12.5, fontWeight: '600', color: colors.accentText },
    title: { fontSize: 15.5, lineHeight: 21, fontWeight: '600', color: colors.text },
    by: { fontSize: 12.5, lineHeight: 17, color: colors.textSecondary },
    watch: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 40, paddingHorizontal: 16, borderRadius: 10, backgroundColor: colors.primary },
    watchText: { fontSize: 14, fontWeight: '600', color: colors.onPrimary },
  });
}
