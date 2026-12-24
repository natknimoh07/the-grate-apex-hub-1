// The floating AI button: "Apex AI" on Study and "Ask AI" while reading a lesson. It shrinks to its icon
// while the learner scrolls down and shows its name again on scrolling up or at the top (owner,
// 2026-12-23), and follows the phone's tab bar down when that slides away. Rules: data/fab-rules.ts.
import { type AccessibilityRole, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { useTabBarClearance, useTabBarSlidAway } from '@/components/floating-tab-bar';
import { useFabCompact } from '@/components/tab-bar-visibility';
import { Icon, type IconName } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { cssTransition, CSS_EASE, MOTION } from '@/constants/motion';
import { elevation, FAB, isDesktopWidth, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export function AiFab({ label, name, icon = 'sparkle', role = 'button', onPress }: {
  /** The words on the button. */
  label: string;
  /** Its accessible name, the same at both sizes. */
  name: string;
  icon?: IconName;
  role?: AccessibilityRole;
  onPress: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const compact = useFabCompact();
  const reduceMotion = useReducedMotion();
  const clearance = useTabBarClearance();
  const barAway = useTabBarSlidAway();
  const desktop = isDesktopWidth(useWindowDimensions().width);
  const bottom = desktop ? FAB.desktopBottom : clearance + FAB.gap;
  const duration = reduceMotion ? 0 : MOTION.standard;
  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.place,
        { bottom, transform: [{ translateY: !desktop && barAway ? clearance - FAB.edge + FAB.gap : 0 }] },
        webStyle(cssTransition('transform', duration, CSS_EASE.emphasized)),
      ]}
    >
      <Interactive
        onPress={onPress}
        accessibilityRole={role}
        accessibilityLabel={name}
        style={({ hovered, pressed }) => [styles.fab, elevation(colors, 2), hovered && styles.hover, pressed && styles.pressed]}
      >
        <View style={styles.icon}><Icon name={icon} size={20} color={colors.onPrimary} /></View>
        {/* The name folds away sideways; the icon never moves, so a tap started on it still lands. */}
        <View style={[styles.fold, compact ? styles.folded : styles.unfolded, webStyle(cssTransition('max-width, opacity', duration, CSS_EASE.emphasized))]}>
          <Text style={styles.text} numberOfLines={1}>{label}</Text>
        </View>
      </Interactive>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    place: { position: 'absolute', right: FAB.edge, zIndex: 20 },
    fab: { minWidth: FAB.size, height: FAB.size, flexDirection: 'row', alignItems: 'center', borderRadius: FAB.size / 2, backgroundColor: colors.primary, ...webStyle(cssTransition('transform, background-color')) },
    hover: { backgroundColor: colors.primaryPressed },
    pressed: { transform: [{ scale: 0.95 }] },
    icon: { width: FAB.size, height: FAB.size, alignItems: 'center', justifyContent: 'center' },
    fold: { overflow: 'hidden', marginLeft: -4 },
    folded: { maxWidth: 0, opacity: 0 },
    unfolded: { maxWidth: 160, opacity: 1 },
    text: { fontSize: 15, fontWeight: '700', color: colors.onPrimary, paddingRight: 20 },
  });
}
