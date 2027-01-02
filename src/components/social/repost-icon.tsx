// The repost button's picture: tapped, its arrows turn round once (and again while it saves), then a
// tick in the middle says it is reshared (owner, 2027-01-02). Reduced motion: only the tick.
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';

import { Icon } from '@/components/ui/icon';

export type RepostState = 'idle' | 'sending' | 'done';

const TURN_MS = 650;

export function RepostIcon({ state, size, color, doneColor }: { state: RepostState; size: number; color: string; doneColor: string }) {
  const reduceMotion = useReducedMotion();
  const turn = useSharedValue(0);
  const tick = useSharedValue(state === 'done' ? 1 : 0);
  const before = useRef(state);

  useEffect(() => {
    const was = before.current;
    before.current = state;
    if (state === 'sending') {
      tick.value = 0;
      turn.value = 0;
      if (!reduceMotion) turn.value = withRepeat(withTiming(360, { duration: TURN_MS, easing: Easing.inOut(Easing.cubic) }), -1);
      return;
    }
    // Saved or failed: the turn under way is finished, never cut short.
    const left = was === 'sending' && !reduceMotion ? Math.max(150, ((360 - turn.value) / 360) * TURN_MS) : 0;
    turn.value = left ? withTiming(360, { duration: left, easing: Easing.out(Easing.cubic) }) : 0;
    tick.value = state === 'done' ? withDelay(left * 0.7, withTiming(1, { duration: reduceMotion ? 0 : 220, easing: Easing.out(Easing.back(2)) })) : 0;
  }, [state, reduceMotion, turn, tick]);

  const arrows = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  const mark = useAnimatedStyle(() => ({ opacity: Math.min(1, tick.value), transform: [{ scale: tick.value }] }));
  return (
    <View style={{ width: size, height: size }}>
      <Animated.View style={arrows}><Icon name="repost" size={size} color={state === 'done' ? doneColor : color} /></Animated.View>
      <Animated.View pointerEvents="none" style={[styles.mark, mark]}><Icon name="check" size={Math.round(size * 0.48)} color={doneColor} strokeWidth={4} /></Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
