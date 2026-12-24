import { Image } from 'expo-image';
import { Platform, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { LESSON_ART, LESSON_ART_VERSION } from '@/data/lesson-art';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import type { ThemeColors } from '@/constants/theme';
import { LIVE_SITE } from '@/lib/live-site';

/**
 * A lesson's own picture (owner, 2026-12-24): a drawing, or an emoji on the course's colour
 * (scripts/lesson-art/plan.mjs, plan-hb2.mjs). A lesson without one shows `icon` on a plain tile. It is
 * decoration beside the lesson's title, so screen readers skip it.
 */
export function LessonPicture({ lessonId, icon, size, done = false }: { lessonId: string; icon: string; size: number; done?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const art = LESSON_ART[lessonId];
  const emoji = art ? art[1] : icon;
  const uri = art ? `${Platform.OS === 'web' ? '' : LIVE_SITE}/figures/lesson-art/${art[0]}.svg?v=${LESSON_ART_VERSION}` : null;
  const tile = (
    <View style={[styles.tile, !art && styles.plain, { width: size, height: size, borderRadius: Math.round(size * 0.28) }]} aria-hidden>
      {uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" accessibilityIgnoresInvertColors /> : null}
      {emoji ? <Text style={[styles.emoji, { fontSize: Math.round(size * 0.52), lineHeight: Math.round(size * 0.7) }]}>{emoji}</Text> : null}
    </View>
  );
  if (!done) return tile;
  return (
    <View style={{ width: size, height: size }} aria-hidden>
      {tile}
      <View style={styles.done}><Icon name="check" size={11} color={colors.onPrimary} strokeWidth={3} /></View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    tile: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
    plain: { backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
    // A small tick on the corner of a completed lesson's picture.
    done: { position: 'absolute', right: -5, bottom: -5, width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.surface, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' },
    emoji: { zIndex: 1, textAlign: 'center' },
  });
}
