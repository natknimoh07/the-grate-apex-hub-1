// The Back button that comes back while reading (owner, 2026-12-23: "the back button at the top of
// some pages should reappear as one starts to scroll up without covering much content").
//
// A page's own BackLink scrolls away with the page. It tells the Screen around it where it leads
// (useRegisterBack); once the learner is down the page and starts scrolling up, Screen shows a small
// round copy in the top left corner. Scrolling down, or reaching the top, puts it away again.
// Pages without a BackLink never show it.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { type NativeScrollEvent, type NativeSyntheticEvent, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { webStyle } from '@/components/ui/web';
import { cssTransition, MOTION } from '@/constants/motion';
import { elevation, type ThemeColors } from '@/constants/theme';
import { nextBackVisible } from '@/data/floating-back-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

type BackTarget = { label: string; goBack: () => void };

const RegisterBack = createContext<((target: BackTarget | null) => void) | null>(null);
export const FloatingBackProvider = RegisterBack.Provider;

/** Called by BackLink: tells the page around it what its Back button does. */
export function useRegisterBack(goBack: () => void, label: string) {
  const register = useContext(RegisterBack);
  const latest = useRef(goBack);
  useEffect(() => { latest.current = goBack; });
  useEffect(() => {
    if (!register) return;
    register({ label, goBack: () => latest.current() });
    return () => register(null);
  }, [label, register]);
}

/** Called by Screen: the page's Back target, and whether the floating copy shows. */
export function useFloatingBack() {
  const [target, setTarget] = useState<BackTarget | null>(null);
  const [visible, setVisible] = useState(false);
  const track = useRef({ y: 0, visible: false });
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const next = nextBackVisible(track.current, contentOffset.y, contentSize.height - layoutMeasurement.height);
    if (next.visible !== track.current.visible) setVisible(next.visible);
    track.current = next;
  }, []);
  return { target, setTarget, visible, onScroll };
}

export function FloatingBack({ target, visible }: { target: BackTarget | null; visible: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduceMotion = useReducedMotion();
  if (!target) return null;
  return (
    <View
      style={[
        styles.place,
        webStyle({ ...cssTransition('opacity, transform, visibility', reduceMotion ? 0 : MOTION.standard), visibility: visible ? 'visible' : 'hidden' }),
        visible ? styles.shown : styles.away,
      ]}
      pointerEvents={visible ? 'auto' : 'none'}
      aria-hidden={!visible}
    >
      <Interactive
        onPress={target.goBack}
        accessibilityLabel={target.label}
        style={({ hovered, pressed }) => [styles.button, hovered && styles.hover, pressed && styles.pressed]}
      >
        <Icon name="chevronLeft" size={20} color={colors.text} strokeWidth={2.2} />
      </Interactive>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    place: { position: 'absolute', top: 10, left: 12, zIndex: 20 },
    shown: { opacity: 1, transform: [{ translateY: 0 }] },
    away: { opacity: 0, transform: [{ translateY: -12 }] },
    button: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, ...elevation(colors, 2) },
    hover: { borderColor: colors.primaryBorder },
    pressed: { transform: [{ scale: 0.95 }] },
  });
}
