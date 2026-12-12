import { useEffect, useState } from 'react';
import { Image, Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Polyline } from 'react-native-svg';

// The GrAte Apex mark with electricity around it (owner, 2026-12-12: "electric logo
// stuff"): a glowing ring that pulses, and lightning arcs that crackle around the mark,
// redrawn several times a second at random so they never look the same twice.

const web = (style: Record<string, unknown>) => (Platform.OS === 'web' ? (style as unknown as ViewStyle) : null);

type Arc = { points: string; color: string };

/** A jagged line from one point on the ring to another, bulging outwards. */
function lightning(size: number): Arc {
  const c = size / 2;
  const r = size * 0.42;
  const a0 = Math.random() * Math.PI * 2;
  const a1 = a0 + (0.5 + Math.random() * 1.1) * (Math.random() < 0.5 ? -1 : 1);
  const steps = 9;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = a0 + (a1 - a0) * t;
    const bulge = Math.sin(t * Math.PI) * size * 0.12;
    const jitter = i === 0 || i === steps ? 0 : (Math.random() - 0.5) * size * 0.12;
    const rr = r + bulge + jitter;
    pts.push(`${(c + Math.cos(a) * rr).toFixed(1)},${(c + Math.sin(a) * rr).toFixed(1)}`);
  }
  return { points: pts.join(' '), color: Math.random() < 0.6 ? '#8FF7FF' : '#FFE27A' };
}

export function ElectricLogo({ size = 150, letters = '#FFFFFF' }: { size?: number; letters?: string }) {
  const reduce = useReducedMotion();
  const [arcs, setArcs] = useState<Arc[]>([]);
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (reduce) return;
    pulse.value = withRepeat(withSequence(
      withTiming(1, { duration: 120 }),
      withTiming(0.55, { duration: 90 }),
      withTiming(0.9, { duration: 160 }),
      withTiming(0.2, { duration: 900, easing: Easing.out(Easing.quad) }),
    ), -1);
    const timer = setInterval(() => {
      const count = Math.random() < 0.25 ? 0 : 1 + Math.floor(Math.random() * 3);
      setArcs(Array.from({ length: count }, () => lightning(size)));
    }, 110);
    return () => clearInterval(timer);
  }, [reduce, size, pulse]);

  const markW = size * 0.66;
  const markH = markW * (495 / 617);
  const glow = useAnimatedStyle(() => ({ opacity: 0.35 + 0.65 * pulse.value, transform: [{ scale: 0.92 + 0.12 * pulse.value }] }));
  const mark = useAnimatedStyle(() => ({ transform: [{ scale: 1 + 0.04 * pulse.value }] }));

  return (
    <View style={{ width: size, height: size, alignSelf: 'center' }} pointerEvents="none">
      <Animated.View style={[styles.glow, { borderRadius: size / 2 }, web({ filter: 'blur(18px)' }), glow]} />
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={size * 0.42} stroke="#8FF7FF" strokeOpacity={0.35} strokeWidth={2} fill="none" strokeDasharray="4 7" />
        {arcs.map((arc, i) => (
          <Polyline key={`g${i}`} points={arc.points} stroke={arc.color} strokeOpacity={0.35} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {arcs.map((arc, i) => (
          <Polyline key={`c${i}`} points={arc.points} stroke="#FFFFFF" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </Svg>
      <Animated.View style={[styles.markWrap, mark]}>
        {/* The mark is two pictures: the G and A letters (white here) and the gold cap, swoosh and star. */}
        <View style={[{ width: markW, height: markH }, Platform.OS === 'web' ? ({ filter: 'drop-shadow(0 0 6px #8FF7FF) drop-shadow(0 0 14px rgba(255,213,74,0.8))' } as unknown as ViewStyle) : null]}>
          <Image source={require('@/assets/images/grateapex-mark-letters.png')} style={[styles.layer, { width: markW, height: markH }]} tintColor={letters} resizeMode="contain" />
          <Image source={require('@/assets/images/grateapex-mark-gold.png')} style={[styles.layer, { width: markW, height: markH }]} resizeMode="contain" accessibilityLabel="GrAte Apex" />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: { position: 'absolute', top: '14%', left: '14%', right: '14%', bottom: '14%', backgroundColor: '#2A6BFF' },
  layer: { position: 'absolute', top: 0, left: 0 },
  markWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
});
