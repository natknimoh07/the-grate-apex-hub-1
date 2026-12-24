import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useLayoutWidth } from '@/components/side-panel-store';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { lessonVideoFor, thumbnailUrl } from '@/data/apex-explained';
import { lessonVideosFor } from '@/data/video-library';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// The Watch section of a lesson page: one video on a dark card (owner, 2026-12-24: one video per lesson,
// the rest behind "Show more"). Both open the lesson's videos page (app/learn/lesson-videos.tsx).
// The dark card is the same in every theme. Shows nothing for a lesson with no video.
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
      <Interactive
        onPress={() => router.push(routes.lessonVideos(lessonId, video.id))}
        accessibilityRole="link"
        accessibilityLabel={`Watch ${video.title}, by ${video.channel ?? 'The GrAte Apex Team'}`}
        style={({ hovered }) => [styles.card, wide && styles.cardWide, hovered && styles.cardHover]}
      >
        <View style={[styles.thumb, wide && styles.thumbWide]}>
          <Image source={{ uri: thumbnailUrl(video.id) }} loading="lazy" contentFit="cover" style={StyleSheet.absoluteFill} />
        </View>
        <View style={[styles.body, wide && styles.bodyWide]}>
          <View style={wide ? styles.wordsWide : styles.words}>
            {video.channel ? null : <Text style={styles.ours}>Apex Explained</Text>}
            <Text style={styles.title} numberOfLines={3}>{video.title}</Text>
            <Text style={styles.by} numberOfLines={2}>{video.channel ?? (parts.length ? `The part for this lesson: ${parts.map((part) => part.label).join(', ')}` : 'The GrAte Apex Team')}</Text>
          </View>
          <View style={styles.watch}>
            <Icon name="play" size={14} color={colors.apexBackground} filled />
            <Text style={styles.watchText}>Watch</Text>
          </View>
        </View>
      </Interactive>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 6, marginBottom: 14 },
    header: { alignItems: 'center', marginTop: 0, marginBottom: 0 },
    more: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 40 },
    moreText: { fontSize: 14, fontWeight: '600', color: colors.primaryText },
    card: { borderRadius: 16, overflow: 'hidden', backgroundColor: colors.apexSurface, borderWidth: 1, borderColor: colors.apexSurface },
    cardWide: { flexDirection: 'row' },
    cardHover: { borderColor: colors.primary },
    thumb: { width: '100%', aspectRatio: 16 / 9, backgroundColor: colors.apexBackground },
    thumbWide: { width: '48%', maxWidth: 380 },
    body: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
    bodyWide: { flex: 1, minWidth: 0, flexDirection: 'column', alignItems: 'flex-start', padding: 20 },
    words: { flex: 1, minWidth: 0, gap: 3 },
    wordsWide: { flex: 1, alignSelf: 'stretch', gap: 4 },
    ours: { fontSize: 12.5, fontWeight: '600', color: colors.apexGlow },
    title: { fontSize: 17, lineHeight: 23, fontWeight: '600', color: colors.apexText },
    by: { fontSize: 13, lineHeight: 18, color: colors.apexMuted },
    watch: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 40, paddingHorizontal: 14, borderRadius: 10, backgroundColor: colors.apexText },
    watchText: { fontSize: 14, fontWeight: '600', color: colors.apexBackground },
  });
}
