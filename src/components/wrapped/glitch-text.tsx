import { useEffect } from 'react';
import { StyleSheet, type StyleProp, type TextStyle, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { Text } from '@/components/ui/text';

// A title that glitches now and then, like a broken screen: a cyan and a pink copy
// jump sideways behind it for a moment. Readers and screen readers get the one text.

export function GlitchText({ children, style }: { children: string; style?: StyleProp<TextStyle> }) {
  const reduce = useReducedMotion();
  const jolt = useSharedValue(0);
  useEffect(() => {
    if (reduce) return;
    jolt.value = withRepeat(withSequence(
      withDelay(1800, withTiming(1, { duration: 40 })),
      withTiming(-0.7, { duration: 50 }),
      withTiming(0.5, { duration: 40 }),
      withTiming(0, { duration: 60 }),
    ), -1);
  }, [reduce, jolt]);
  const cyan = useAnimatedStyle(() => ({ transform: [{ translateX: jolt.value * 5 }], opacity: Math.abs(jolt.value) > 0.05 ? 0.85 : 0 }));
  const pink = useAnimatedStyle(() => ({ transform: [{ translateX: -jolt.value * 5 }, { translateY: jolt.value * 2 }], opacity: Math.abs(jolt.value) > 0.05 ? 0.85 : 0 }));
  return (
    <View>
      <Animated.View style={[styles.layer, cyan]} aria-hidden>
        <Text style={[style, styles.cyan]}>{children}</Text>
      </Animated.View>
      <Animated.View style={[styles.layer, pink]} aria-hidden>
        <Text style={[style, styles.pink]}>{children}</Text>
      </Animated.View>
      <Text style={style}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', top: 0, left: 0, right: 0 },
  cyan: { color: '#5EF2FF' },
  pink: { color: '#FF4FD8' },
});
