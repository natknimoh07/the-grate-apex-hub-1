import { type ReactNode, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { formatChange, formatReadout, type SimReadout } from '@/data/simulations/types';
import { useThemedStyles } from '@/hooks/use-theme';

import { CompactPicture } from './organ-stage';

// The picture and the one number that matters, kept in view while the learner answers
// (they used to be off the screen). On phones the picture is made small enough to leave
// room for the question; "Enlarge" shows it full size. `fits`: the drawing has its own small
// phone layout (label-sizes.ts), so there is more to see even when nothing is cut off.
// `whole`: a graph being explained is never shrunk (its words must be read).
export function SimStage({ children, compact, large, onLarge, fits = false, whole = false, watched, now, before }: { children: ReactNode; compact: boolean; fits?: boolean; whole?: boolean; large: boolean; onLarge: (large: boolean) => void; watched?: SimReadout; now: Record<string, number>; before: Record<string, number> }) {
  const styles = useThemedStyles(createStyles);
  const { height: windowHeight } = useWindowDimensions();
  const [natural, setNatural] = useState(0);
  // Laptops: the whole picture fits the window, with its number above it.
  const limit = compact ? Math.round(Math.min(320, Math.max(180, windowHeight * 0.34))) : Math.max(320, windowHeight - 90);
  const small = !large && !(whole && compact);
  // Once tight, always tight: the picture must not jump between two sizes.
  const [tight, setTight] = useState(false);
  if (compact && !tight && natural * 0.68 > limit + 4) setTight(true);
  // Never so small that its words cannot be read: below that, the end is cut and "Enlarge" shows it.
  const scale = small && natural > limit ? Math.max(tight ? 0.6 : 0.68, limit / natural) : 1;
  const shown = small && natural ? (compact ? Math.min(limit, natural * scale) : natural * scale) : undefined;
  const from = watched ? formatReadout(watched, before) : '';
  const to = watched ? formatReadout(watched, now) : '';
  return (
    <View style={[styles.wrap, !compact && styles.numberFirst]}>
      <View style={[styles.clip, shown ? { height: shown } : null]}>
        <View onLayout={(event) => setNatural(event.nativeEvent.layout.height)} style={[styles.inner, scale < 1 ? { transform: [{ scale }], transformOrigin: 'top center' } : null]}>
          <CompactPicture.Provider value={!compact ? false : large ? 'large' : tight ? 'tight' : true}>{children}</CompactPicture.Provider>
        </View>
      </View>
      {watched || compact ? (
        <View style={[styles.strip, !watched && styles.stripBare]}>
          {watched ? (
            <Text style={styles.number} accessibilityLiveRegion="polite">
              {`${watched.label}: `}
              <Text style={styles.value}>{from === to || !watched ? to : formatChange(watched, before, now)}</Text>
            </Text>
          ) : <View />}
          {compact && (large || fits || (natural > limit && !whole)) ? (
            <Interactive onPress={() => onLarge(!large)} accessibilityRole="button" style={styles.size}>
              <Text style={styles.sizeText}>{large ? 'Make it smaller' : 'Enlarge'}</Text>
            </Interactive>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { backgroundColor: colors.surface, paddingBottom: 6, gap: 6 },
    numberFirst: { flexDirection: 'column-reverse', justifyContent: 'flex-end' },
    clip: { overflow: 'hidden' },
    inner: { gap: 10 },
    strip: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, backgroundColor: colors.primarySubtle, borderRadius: 10, paddingVertical: 7, paddingHorizontal: 12 },
    stripBare: { backgroundColor: 'transparent', paddingVertical: 0 },
    number: { flexShrink: 1, fontSize: 14, lineHeight: 20, fontWeight: '700', color: colors.textSecondary },
    value: { fontSize: 15, fontWeight: '900', color: colors.primaryText, fontVariant: ['tabular-nums'] },
    size: { paddingVertical: 4, paddingHorizontal: 6 },
    sizeText: { fontSize: 13, fontWeight: '800', color: colors.primaryText },
  });
}
