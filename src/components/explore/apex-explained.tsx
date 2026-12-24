import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { CourseCoverImage } from '@/components/learning/course-cover';
import { Icon } from '@/components/ui/icon';
import { PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { APEX_EXPLAINED_COVER } from '@/data/course-covers';
import { libraryVideos } from '@/data/video-library';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// The Apex Explained button on Explore. It opens the video library (src/app/explore/videos.tsx).
export function ApexExplainedEntry({ style }: { style?: object }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <PressableCard onPress={() => router.push(routes.videos())} accessibilityRole="link" accessibilityLabel="Apex Explained video lessons" style={[styles.entry, style]}>
      {/* Laid out and sized like the Games card (owner, 2026-12-24). */}
      <CourseCoverImage cover={APEX_EXPLAINED_COVER} style={styles.cover} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>Apex Explained</Text>
          <Pill label={`${libraryVideos().length} videos`} tone="gold" />
        </View>
        <Text style={styles.text} numberOfLines={2}>Video lessons from our team, and from other teachers on YouTube.</Text>
      </View>
      <Icon name="chevronRight" size={18} color={colors.primaryText} />
    </PressableCard>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    entry: { flexDirection: 'row', alignItems: 'center', gap: 14, flexWrap: 'wrap' },
    cover: { width: 120, height: 72, borderRadius: Radius.sm },
    body: { flex: 1, minWidth: 140, gap: 3 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    title: { ...Type.title3, color: colors.text },
    text: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
  });
}
