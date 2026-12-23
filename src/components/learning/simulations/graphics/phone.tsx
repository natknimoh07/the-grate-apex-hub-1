import { type ReactNode, useContext } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import { CompactPicture } from '../organ-stage';
import { useGraphView } from './graph-view';

// The phone layout of the crowded drawings (PHONE_LAYOUTS in label-sizes.ts): the organ is
// small, beside the facts, and the graph has the full width under them, so nothing has to be
// shrunk and its words stay about 11 px. "Enlarge" puts the big organ (and its 3D view) back.

/** 'small' while the picture is kept in view, 'large' after "Enlarge", null on wide screens. */
export function usePhone(): 'small' | 'large' | null {
  const picture = useContext(CompactPicture);
  return !picture ? null : picture === 'large' ? 'large' : 'small';
}

/** Graphs on phones are drawn at this width, about one unit to a pixel. */
export const PHONE_W = 330;

/** The graph's own size: taller where the organ is not taking the room (enlarged, or explained alone). */
export function useGraphSize<T extends { H: number; B: number }>(laptop: T, phone: T, more = 56): T {
  const { only } = useGraphView();
  const size = usePhone();
  if (!size) return laptop;
  return size === 'large' || only ? { ...phone, H: phone.H + more, B: phone.B + more } : phone;
}

export function OrganRow({ organ, tall = false, children }: { organ: ReactNode; tall?: boolean; children: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const phone = usePhone();
  if (useGraphView().only) return <View style={styles.key}>{children}</View>;
  if (phone === 'large' || Platform.OS !== 'web') return <>{organ}<View style={styles.facts}>{children}</View></>;
  return (
    <View style={styles.row}>
      <View style={tall ? styles.organTall : styles.organ}>
        <CompactPicture.Provider value={tall ? 'beside-tall' : 'beside'}>{organ}</CompactPicture.Provider>
      </View>
      <View style={[styles.facts, styles.flex]}>{children}</View>
    </View>
  );
}

type Tone = 'normal' | 'error' | 'success' | 'warning';

/** One line beside the organ; `line` draws the graph's line in front, as a legend does. */
export function Fact({ label, value, tone = 'normal', line, dashed }: { label: string; value?: string; tone?: Tone; line?: string; dashed?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const color = { normal: colors.text, error: colors.error, success: colors.successText, warning: colors.warningText }[tone];
  return (
    <View style={styles.fact}>
      {line ? <View style={[styles.swatch, { borderColor: line, borderStyle: dashed ? 'dashed' : 'solid' }]} /> : null}
      <Text style={[styles.text, value === undefined && { color: line ? colors.textSecondary : color }]}>
        {label}
        {value !== undefined ? <Text style={[styles.text, { color }]}>{` ${value}`}</Text> : null}
      </Text>
    </View>
  );
}

/** Functions kept (tick) or lost (cross), in two columns. */
export function KeptOrLost({ items }: { items: { label: string; lost: boolean }[] }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.label} style={styles.cell} accessible accessibilityLabel={`${item.label}: ${item.lost ? 'lost' : 'kept'}`}>
          <Icon name={item.lost ? 'close' : 'check'} size={13} color={item.lost ? colors.error : colors.success} strokeWidth={2.8} />
          <Text style={[styles.text, { color: item.lost ? colors.error : colors.textSecondary }]}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    organ: { width: 116 },
    organTall: { width: 138 },
    flex: { flex: 1, minWidth: 0 },
    facts: { gap: 3 },
    key: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 3 },
    fact: { flexDirection: 'row', alignItems: 'center', gap: 7 },
    swatch: { width: 16, height: 0, borderTopWidth: 3 },
    text: { flexShrink: 1, fontSize: 12.5, lineHeight: 17, fontWeight: '700', color: colors.textSecondary },
    grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 4 },
    cell: { width: '50%', flexDirection: 'row', alignItems: 'center', gap: 5, paddingRight: 4 },
  });
}
