import { usePathname } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { activeNavPath, MOBILE_NAV_ITEMS, NavIconView } from '@/components/nav-items';
import { useTabBarHidden } from '@/components/tab-bar-visibility';
import { barInks, GlassLayer } from '@/components/ui/glass';
import { webStyle } from '@/components/ui/web';
import { CSS_EASE, cssTransition, MOTION } from '@/constants/motion';
import { elevation, TAB_BAR_HEIGHT, TAB_BAR_INSET, type ThemeColors } from '@/constants/theme';
import { useTabBarMode } from '@/data/navigation-settings';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { tapFeedback } from '@/lib/feedback';

const MAX_BAR_WIDTH = 520;

// Distance from the bottom of the window to the top of the bar, so other
// floating elements (the OrigiNate signature, toasts) can sit above it.
export function useTabBarClearance() {
  const insets = useSafeAreaInsets();
  const originate = useExperience() === 'originate';
  return insets.bottom + (originate ? GLASS_BAR.inset + GLASS_BAR.height : TAB_BAR_INSET + TAB_BAR_HEIGHT);
}

/**
 * True while the bar has slid away under the page (auto-hide on, scrolling down). Never in Legacy: its
 * own bar (experience/legacy-navigation.tsx) has its own setting and leaves a handle behind.
 */
export function useTabBarSlidAway() {
  const mode = useTabBarMode();
  const scrolledAway = useTabBarHidden();
  const originate = useExperience() === 'originate';
  return originate && mode === 'autoHide' && scrolledAway;
}

// Originate's phone navigation (docs/design-system.md): a glass bar floating just above the bottom
// edge, five equal tabs with a pill behind the active one, and Study's raised round button (the
// owner's choice, 2026-10-16) in the middle.
const GLASS_BAR = { height: 60, inset: 10, radius: 30, padding: 6 } as const;

/**
 * The mobile navigation: a floating bar in the thumb zone with a sliding
 * selection pill. Touch-first (no hover states), 44px+ targets, and it
 * slides away while reading when "Auto-hide" is selected in Settings.
 */
export function FloatingTabBar({ onNavigate }: { onNavigate: (route: string) => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const hidden = useTabBarSlidAway();
  const active = activeNavPath(pathname);
  const activeIndex = MOBILE_NAV_ITEMS.findIndex((item) => item.path === active);
  // The pill stays where it was while Study (its own round button) or a page outside the five is open.
  const pillOn = activeIndex >= 0 && active !== '/learn';
  const duration = reduceMotion ? 0 : MOTION.standard;

  return (
    <View
      pointerEvents={hidden ? 'none' : 'box-none'}
      style={[
        styles.glassWrap,
        { bottom: insets.bottom + GLASS_BAR.inset, transform: [{ translateY: hidden ? GLASS_BAR.height + GLASS_BAR.inset + insets.bottom + 28 : 0 }] },
        webStyle(cssTransition('transform', duration, CSS_EASE.emphasized)),
      ]}
    >
      <View style={[styles.glassBar, elevation(colors, 2)]} accessibilityRole="tablist">
        <GlassLayer radius={GLASS_BAR.radius} inks={barInks} />
        <View pointerEvents="none" style={styles.glassPillTrack}>
          <View style={[styles.glassPillSlot, { transform: [{ translateX: `${Math.max(0, activeIndex) * 100}%` }], opacity: pillOn ? 1 : 0 }, webStyle(cssTransition('transform, opacity', duration, CSS_EASE.emphasized))]}>
            <View style={styles.glassPill} />
          </View>
        </View>
        {MOBILE_NAV_ITEMS.map((item) => {
          const selected = item.path === active;
          const isStudy = item.path === '/learn';
          const tint = selected ? colors.text : colors.textSecondary;
          return (
            <Pressable
              key={item.route}
              onPress={() => { tapFeedback(); onNavigate(item.route); }}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={item.accessibilityLabel}
              style={({ pressed }) => [styles.glassItem, isStudy && styles.glassStudyItem, pressed && styles.glassPressed]}
            >
              {isStudy ? (
                <View style={[styles.glassStudy, elevation(colors, 2)]}>
                  <NavIconView icon={item.icon} color={colors.onPrimary} size={24} active />
                </View>
              ) : (
                <NavIconView icon={item.icon} color={tint} size={22} active={selected} />
              )}
              <Text style={[styles.glassLabel, { color: tint }, selected && styles.glassLabelActive]} numberOfLines={1}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    glassWrap: { position: 'absolute', left: GLASS_BAR.inset, right: GLASS_BAR.inset, alignItems: 'center', zIndex: 40 },
    glassBar: { width: '100%', maxWidth: MAX_BAR_WIDTH, height: GLASS_BAR.height, flexDirection: 'row', paddingHorizontal: GLASS_BAR.padding, borderRadius: GLASS_BAR.radius },
    glassPillTrack: { position: 'absolute', top: GLASS_BAR.padding, bottom: GLASS_BAR.padding, left: GLASS_BAR.padding, right: GLASS_BAR.padding },
    glassPillSlot: { width: '20%', height: '100%', alignItems: 'center' },
    glassPill: { width: '96%', height: '100%', borderRadius: GLASS_BAR.radius - GLASS_BAR.padding, backgroundColor: colors.navActiveSubtle },
    glassItem: {
      flex: 1,
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      ...webStyle({ cursor: 'pointer', outlineStyle: 'none', WebkitTapHighlightColor: 'transparent', ...cssTransition('transform') }),
    },
    glassPressed: { transform: [{ scale: 0.92 }] },
    glassStudyItem: { overflow: 'visible', justifyContent: 'flex-end', paddingBottom: 8 },
    glassStudy: { position: 'absolute', top: -18, width: 54, height: 54, borderRadius: 27, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    glassLabel: { fontSize: 11, lineHeight: 14, fontWeight: '500' },
    glassLabelActive: { fontWeight: '600' },
  });
}
