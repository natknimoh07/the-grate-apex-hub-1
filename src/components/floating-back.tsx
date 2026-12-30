// The Back button that comes back while reading (owner, 2026-12-23: "the back button at the top of
// some pages should reappear as one starts to scroll up without covering much content").
//
// A page's own BackLink scrolls away with the page. It tells the Screen around it where it leads
// (useRegisterBack); once the learner is down the page and starts scrolling up, Screen shows a small
// round copy in the top left corner. Scrolling down, or reaching the top, puts it away again.
// Pages without a BackLink never show it.
//
// The top right corner works the same way (owner, 2026-12-23: the lesson timer "should also appear as
// you scroll up"): a page registers what belongs there with useRegisterCorner, and it comes and goes
// with the Back button.
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { type NativeScrollEvent, type NativeSyntheticEvent, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { barInks, GlassLayer } from '@/components/ui/glass';
import { Icon, type IconName } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Interactive } from '@/components/ui/interactive';
import { webStyle } from '@/components/ui/web';
import { cssTransition, MOTION } from '@/constants/motion';
import { elevation, FLOATING_CONTROL, type ThemeColors } from '@/constants/theme';
import { nextBackVisible } from '@/data/floating-back-rules';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

type BackTarget = { label: string; goBack: () => void };
/** Draws the top right corner; `shown` is false while it is away. */
export type CornerContent = (shown: boolean) => ReactNode;
type Register = { back: (target: BackTarget | null) => void; corner: (update: (() => CornerContent) | null) => void };

const RegisterFloating = createContext<Register | null>(null);
export const FloatingBackProvider = RegisterFloating.Provider;

/** Called by BackLink: tells the page around it what its Back button does. */
export function useRegisterBack(goBack: () => void, label: string) {
  const register = useContext(RegisterFloating);
  const latest = useRef(goBack);
  useEffect(() => { latest.current = goBack; });
  useEffect(() => {
    if (!register) return;
    register.back({ label, goBack: () => latest.current() });
    return () => register.back(null);
  }, [label, register]);
}

/** Puts something in the top right corner while the learner scrolls up. `content` must be a constant. */
export function useRegisterCorner(content: CornerContent) {
  const register = useContext(RegisterFloating);
  useEffect(() => {
    if (!register) return;
    register.corner(() => content);
    return () => register.corner(null);
  }, [content, register]);
}

/** Round icon buttons for the top right corner, on the same glass as the Back button. */
export function FloatingIcons({ items }: { items: readonly { icon: IconName; label: string; onPress: () => void; badge?: number }[] }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.icons}>
      <GlassLayer radius={FLOATING_CONTROL / 2} inks={barInks} />
      {items.map((item) => <IconButton key={item.label} {...item} size={FLOATING_CONTROL} style={styles.icon} />)}
    </View>
  );
}

/** Called by Screen: the page's Back target, and whether the floating copy shows. */
export function useFloatingBack() {
  const [target, setTarget] = useState<BackTarget | null>(null);
  const [corner, setCorner] = useState<CornerContent | null>(null);
  const [visible, setVisible] = useState(false);
  const register = useMemo<Register>(() => ({ back: setTarget, corner: setCorner }), []);
  const track = useRef({ y: 0, visible: false });
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const next = nextBackVisible(track.current, contentOffset.y, contentSize.height - layoutMeasurement.height);
    if (next.visible !== track.current.visible) setVisible(next.visible);
    track.current = next;
  }, []);
  return { target, corner, register, visible, onScroll };
}

/** One floating control in a top corner: it slides in and out, and cannot be reached while away. */
function FloatingCorner({ side, visible, children }: { side: 'left' | 'right'; visible: boolean; children: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const reduceMotion = useReducedMotion();
  return (
    <View
      style={[
        styles.place,
        styles[side],
        webStyle({ ...cssTransition('opacity, transform, visibility', reduceMotion ? 0 : MOTION.standard), visibility: visible ? 'visible' : 'hidden' }),
        visible ? styles.shown : styles.away,
      ]}
      pointerEvents={visible ? 'auto' : 'none'}
      aria-hidden={!visible}
    >
      {children}
    </View>
  );
}

export function FloatingBack({ target, corner, visible }: { target: BackTarget | null; corner: CornerContent | null; visible: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <>
      {target ? (
        <FloatingCorner side="left" visible={visible}>
          <Interactive
            onPress={target.goBack}
            accessibilityLabel={target.label}
            style={({ hovered, pressed }) => [styles.button, hovered && styles.hover, pressed && styles.pressed]}
          >
            <GlassLayer radius={FLOATING_CONTROL / 2} />
            <Icon name="chevronLeft" size={20} color={colors.text} strokeWidth={2.2} />
          </Interactive>
        </FloatingCorner>
      ) : null}
      {corner ? <FloatingCorner side="right" visible={visible}>{corner(visible)}</FloatingCorner> : null}
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    place: { position: 'absolute', top: 10, zIndex: 20 },
    left: { left: 12 },
    right: { right: 12 },
    shown: { opacity: 1, transform: [{ translateY: 0 }] },
    away: { opacity: 0, transform: [{ translateY: -12 }] },
    button: { width: FLOATING_CONTROL, height: FLOATING_CONTROL, borderRadius: FLOATING_CONTROL / 2, alignItems: 'center', justifyContent: 'center', ...elevation(colors, 2), ...webStyle(cssTransition('transform')) },
    icons: { flexDirection: 'row', height: FLOATING_CONTROL, borderRadius: FLOATING_CONTROL / 2, ...elevation(colors, 2) },
    icon: { borderRadius: FLOATING_CONTROL / 2 },
    hover: { transform: [{ scale: 1.05 }] },
    pressed: { transform: [{ scale: 0.94 }] },
  });
}
