import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

import { glassShards, type Shard } from '@/data/wrapped-game-rules';

// A pane of glass breaking where it was tapped (owner, 2026-12-12: "shattering glass").
// The cracks flash first, then every shard flies out, spins and falls away. The shards
// together cover the pane exactly (data/wrapped-game-rules.ts), so it looks like the
// pane itself breaks.

const CRACK_MS = 140;
const FLY_MS = 950;

function Piece({ shard, width, height }: { shard: Shard; width: number; height: number }) {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(CRACK_MS + shard.delay, withTiming(1, { duration: FLY_MS, easing: Easing.in(Easing.quad) }));
  }, [shard.delay, t]);
  const style = useAnimatedStyle(() => ({
    opacity: 1 - t.value * t.value,
    transform: [
      { translateX: shard.dx * t.value },
      { translateY: shard.dy * t.value + height * 0.9 * t.value * t.value },
      { rotate: `${shard.spin * t.value}deg` },
      { scale: 1 - 0.25 * t.value },
    ],
  }));
  return (
    <Animated.View style={[styles.fill, { transformOrigin: `${shard.cx}px ${shard.cy}px` }, style]}>
      <Svg width={width} height={height}>
        <Polygon points={shard.points} fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.95)" strokeWidth={1.4} strokeLinejoin="round" />
      </Svg>
    </Animated.View>
  );
}

export function GlassShatter({ width, height, x, y, seed }: { width: number; height: number; x: number; y: number; seed: string }) {
  const shards = useMemo(() => glassShards(width, height, x, y, seed), [width, height, x, y, seed]);
  const flash = useSharedValue(1);
  useEffect(() => {
    flash.value = withTiming(0, { duration: CRACK_MS + 200 });
  }, [flash]);
  const flashStyle = useAnimatedStyle(() => ({ opacity: flash.value * 0.8 }));
  if (width <= 0 || height <= 0) return null;
  return (
    <View style={styles.fill} pointerEvents="none">
      {shards.map((shard, i) => <Piece key={i} shard={shard} width={width} height={height} />)}
      <Animated.View style={[styles.fill, styles.flash, flashStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'visible' },
  flash: { backgroundColor: '#FFFFFF' },
});
