import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Image as SvgImage } from 'react-native-svg';

import type { CourseCover } from '@/data/course-covers';
import { LIVE_SITE } from '@/lib/live-site';

const uriOf = (src: string) => (Platform.OS === 'web' ? src : `${LIVE_SITE}${src}`);

/**
 * A course's cover picture, filling its frame edge to edge (owner, 2026-12-22: "use SVG to correct
 * the size of the pictures for topic cards and remove the blurry darkened copy of the image on the
 * border"). The picture is drawn in an SVG whose viewBox is the file's own size (`width` / `height`
 * in data/course-covers.ts), scaled with `slice`: it keeps its shape, covers the whole
 * frame and is centred (or kept from the top: `focus`), so the edges of a tall or wide picture are cut off rather than leaving a
 * border. The frame's size comes from its parent (give it a width and either a height, an
 * `aspectRatio` or `alignSelf: 'stretch'`).
 */
export function CourseCoverImage({ cover, style }: { cover: CourseCover; style?: StyleProp<ViewStyle> }) {
  const fit = cover.focus === 'top' ? 'xMidYMin slice' : 'xMidYMid slice';
  return (
    <View style={[styles.frame, style]} accessibilityLabel={cover.alt} accessibilityRole="image">
      <Svg width="100%" height="100%" viewBox={`0 0 ${cover.width} ${cover.height}`} preserveAspectRatio={fit} style={StyleSheet.absoluteFill}>
        <SvgImage href={uriOf(cover.src)} x={0} y={0} width={cover.width} height={cover.height} preserveAspectRatio="xMidYMid slice" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', backgroundColor: '#0b1020' },
});
