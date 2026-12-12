import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, type StyleProp, type TextStyle, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { Text } from '@/components/ui/text';

// Small celebrations for Apex Wrapped: a number that counts up when it is revealed,
// and a burst of sparks for a right guess.

/** Counts from 0 to `value` over about a second, slowing at the end. */
export function CountUp({ value, format, style }: { value: number; format: (n: number) => string; style?: StyleProp<TextStyle> }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);
  useEffect(() => {
    if (reduce || typeof requestAnimationFrame === 'undefined') { setShown(value); return; }
    const start = Date.now();
    const length = Math.min(1600, 700 + value * 4);
    let frame = 0;
    const step = () => {
      const t = Math.min(1, (Date.now() - start) / length);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, reduce]);
  return <Text style={style}>{format(shown)}</Text>;
}

const SPARK_COLORS = ['#FFD54A', '#8FF7FF', '#FFFFFF', '#FF4FD8', '#7CFFB2'];

function Spark({ angle, distance, color, delay, size }: { angle: number; distance: number; color: string; delay: number; size: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(delay, withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) }));
  }, [delay, t]);
  const style = useAnimatedStyle(() => ({
    opacity: t.value < 0.7 ? 1 : (1 - t.value) / 0.3,
    transform: [
      { translateX: Math.cos(angle) * distance * t.value },
      { translateY: Math.sin(angle) * distance * t.value + 60 * t.value * t.value },
      { rotate: `${45 + 360 * t.value}deg` },
      { scale: 1 - 0.5 * t.value },
    ],
  }));
  return <Animated.View style={[styles.spark, { backgroundColor: color, width: size, height: size }, style]} />;
}

/** Sparks flying out from the middle. Give it a new `burstKey` to fire again. */
export function SparkBurst({ burstKey }: { burstKey: string | number }) {
  const reduce = useReducedMotion();
  const sparks = useMemo(() => Array.from({ length: 30 }, (_, i) => ({
    angle: (i / 30) * Math.PI * 2 + Math.random() * 0.3,
    distance: 110 + Math.random() * 130,
    color: SPARK_COLORS[i % SPARK_COLORS.length],
    delay: Math.random() * 120,
    size: 5 + Math.random() * 7,
  })), [burstKey]); // eslint-disable-line react-hooks/exhaustive-deps
  if (reduce) return null;
  return (
    <View style={styles.center} pointerEvents="none">
      {sparks.map((spark, i) => <Spark key={`${burstKey}:${i}`} {...spark} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { position: 'absolute', top: '50%', left: '50%', width: 0, height: 0, overflow: 'visible' },
  spark: { position: 'absolute', borderRadius: 2 },
});
