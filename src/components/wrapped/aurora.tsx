import { useEffect } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

// Apex Wrapped's aurora (owner, 2026-12-12: "Aurora"): soft bands of colour drifting
// behind the story pages. Big blurred circles that slowly move, grow and shrink. On the
// web they are blurred and blended like light; the phone app shows them without blur.

export type AuroraPalette = readonly [string, string, string];

export const AURORA_PALETTES: Record<string, AuroraPalette> = {
  night: ['#22E1C3', '#7B5CFF', '#FF4FD8'],
  ember: ['#FFB300', '#FF5E3A', '#B23CFF'],
  ocean: ['#00C2FF', '#2EE6A6', '#5B6CFF'],
  gold: ['#FFF3B0', '#FFB300', '#FF7A59'],
};

const web = (style: Record<string, unknown>) => (Platform.OS === 'web' ? (style as unknown as ViewStyle) : null);

function Blob({ color, size, from, to, duration, delay }: {
  color: string; size: number; from: [number, number]; to: [number, number]; duration: number; delay: number;
}) {
  const reduce = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    const start = setTimeout(() => {
      t.value = withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }), -1, true);
    }, delay);
    return () => clearTimeout(start);
  }, [reduce, duration, delay, t]);
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: from[0] + (to[0] - from[0]) * t.value },
      { translateY: from[1] + (to[1] - from[1]) * t.value },
      { scale: 0.85 + 0.35 * t.value },
    ],
    opacity: 0.55 + 0.25 * t.value,
  }));
  return (
    <Animated.View
      style={[
        styles.blob,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: color, marginLeft: -size / 2, marginTop: -size / 2 },
        web({ filter: 'blur(48px)', mixBlendMode: 'screen' }) ?? styles.native,
        style,
      ]}
    />
  );
}

export function Aurora({ palette = AURORA_PALETTES.night }: { palette?: AuroraPalette }) {
  return (
    <View style={styles.fill} pointerEvents="none">
      <Blob color={palette[0]} size={320} from={[-60, -40]} to={[80, 60]} duration={7000} delay={0} />
      <Blob color={palette[1]} size={360} from={[120, 260]} to={[-40, 160]} duration={9000} delay={300} />
      <Blob color={palette[2]} size={260} from={[40, 420]} to={[200, 320]} duration={8000} delay={600} />
      {/* A slow sheen across, like light on the sky. */}
      <View style={[styles.fill, web({ backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.35) 100%)' })]} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  blob: { position: 'absolute', top: '20%', left: '30%' },
  native: { opacity: 0.35 },
});
