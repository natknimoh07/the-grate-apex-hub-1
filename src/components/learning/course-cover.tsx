import { Image } from 'expo-image';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import type { CourseCover } from '@/data/course-covers';
import { LIVE_SITE } from '@/lib/live-site';

const uriOf = (src: string) => (Platform.OS === 'web' ? src : `${LIVE_SITE}${src}`);

/**
 * A course's cover picture, shown whole (owner, 2026-12-20: "full image shows"). The picture is
 * never cropped: it sits `contain`ed in the frame, and the rest of the frame is filled by a
 * blurred, darkened copy of the same picture, so a tall poster, a wide photo and a page between
 * look equally finished at any frame size. The frame's size comes from its parent (give it a width
 * and either a height or `alignSelf: 'stretch'`).
 */
export function CourseCoverImage({ cover, style }: { cover: CourseCover; style?: StyleProp<ViewStyle> }) {
  const uri = uriOf(cover.src);
  return (
    <View style={[styles.frame, style]} accessibilityLabel={cover.alt} accessibilityRole="image">
      <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" blurRadius={Platform.OS === 'web' ? 28 : 24} accessibilityIgnoresInvertColors aria-hidden />
      <View style={styles.scrim} aria-hidden />
      <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="contain" transition={150} accessibilityIgnoresInvertColors />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', backgroundColor: '#0b1020' },
  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(8, 12, 24, 0.38)' },
});
