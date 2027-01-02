// The bar that comes up under words selected in a note (owner, 2027-01-02: "when you highlight something in
// the notes the formatting bar appears"). Its lists open inside it, so nothing is cut off in a narrow column.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Text as SvgText } from 'react-native-svg';

import { ListenButtons } from '@/components/learning/listen-buttons';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { elevation, type ThemeColors } from '@/constants/theme';
import { BASE_SIZE, HIGHLIGHTS, LETTERS, type ListKind, type Marks, nextSize, NOTE_FONTS, SIZE_CHOICES, SIZES } from '@/data/note-format';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export const BAR_WIDTH = 300;
type Menu = 'font' | 'size' | 'highlight' | 'letter';

function ListIcon({ kind, color }: { kind: ListKind; color: string }) {
  return (
    <Svg width={19} height={19} viewBox="0 0 24 24">
      <Path d="M10 6h11M10 12h11M10 18h11" stroke={color} strokeWidth={2} strokeLinecap="round" />
      {[1, 2, 3].map((n) => (kind === 'bullet'
        ? <Circle key={n} cx={4} cy={n * 6} r={1.7} fill={color} />
        : <SvgText key={n} x={1} y={n * 6 + 2.8} fontSize={8} fontWeight="700" fill={color}>{n}</SvgText>))}
    </Svg>
  );
}

export function FormatBar({ marks, list, text, dark, onMarks, onList }: {
  /** What all the selected letters share. */
  marks: Marks;
  list: ListKind | null;
  /** The selected words, to read aloud. */
  text: string;
  dark: boolean;
  onMarks: (change: Marks) => void;
  onList: (kind: ListKind) => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [menu, setMenu] = useState<Menu | null>(null);
  const open = (next: Menu) => setMenu(menu === next ? null : next);
  const size = marks.z ?? BASE_SIZE;
  const setSize = (z: number) => onMarks({ z: z === BASE_SIZE ? undefined : z });
  const font = NOTE_FONTS[marks.f ?? 0];
  const highlight = marks.h ? HIGHLIGHTS[marks.h - 1].color : HIGHLIGHTS[0].color;
  const shade = (letter: (typeof LETTERS)[number]) => (dark ? letter.dark : letter.light);
  const letter = marks.c ? shade(LETTERS[marks.c - 1]) : colors.text;

  const toggle = (key: 'b' | 'i' | 'u', name: string, sign: string, look: object) => (
    <Interactive onPress={() => onMarks({ [key]: marks[key] ? undefined : 1 })} accessibilityLabel={name} accessibilityState={{ selected: Boolean(marks[key]) }} style={({ hovered }) => [styles.tool, hovered && styles.hover, marks[key] && styles.on]}>
      <Text style={[styles.sign, look, marks[key] ? styles.onText : null]}>{sign}</Text>
    </Interactive>
  );
  const lists = (kind: ListKind, name: string) => (
    <Interactive onPress={() => onList(kind)} accessibilityLabel={name} accessibilityState={{ selected: list === kind }} style={({ hovered }) => [styles.tool, hovered && styles.hover, list === kind && styles.on]}>
      <ListIcon kind={kind} color={list === kind ? colors.onPrimary : colors.text} />
    </Interactive>
  );
  const swatch = (key: string | number, color: string, name: string, on: boolean, choose: () => void) => (
    <Interactive key={key} onPress={choose} accessibilityLabel={name} accessibilityState={{ selected: on }} style={[styles.swatch, on && styles.swatchOn]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
    </Interactive>
  );

  return (
    <View style={styles.bar} accessibilityLabel="Formatting">
      <View style={styles.row}>
        {toggle('b', 'Bold', 'B', styles.bold)}
        {toggle('i', 'Italic', 'I', styles.italic)}
        {toggle('u', 'Underline', 'U', styles.underline)}
        <View style={styles.line} />
        {lists('bullet', 'Bullets')}
        {lists('number', 'Numbers')}
        <View style={styles.line} />
        <Interactive onPress={() => open('highlight')} accessibilityLabel="Highlight colour" accessibilityState={{ expanded: menu === 'highlight' }} style={({ hovered }) => [styles.tool, hovered && styles.hover, menu === 'highlight' && styles.opened]}>
          <Icon name="edit" size={15} color={colors.text} />
          <View style={[styles.under, { backgroundColor: highlight }]} />
        </Interactive>
        <Interactive onPress={() => open('letter')} accessibilityLabel="Letter colour" accessibilityState={{ expanded: menu === 'letter' }} style={({ hovered }) => [styles.tool, hovered && styles.hover, menu === 'letter' && styles.opened]}>
          <Text style={[styles.sign, styles.bold, styles.letterA]}>A</Text>
          <View style={[styles.under, { backgroundColor: marks.c ? letter : shade(LETTERS[0]) }]} />
        </Interactive>
      </View>
      {menu === 'highlight' ? (
        <View style={styles.menu}>
          <View style={styles.swatches}>{HIGHLIGHTS.map((item, i) => swatch(i, item.color, `Highlight ${item.name.toLowerCase()}`, marks.h === i + 1, () => onMarks({ h: i + 1 })))}</View>
          <Interactive onPress={() => onMarks({ h: undefined })} accessibilityLabel="Remove highlight" style={styles.choice}><Text style={styles.clear}>Remove highlight</Text></Interactive>
        </View>
      ) : null}
      {menu === 'letter' ? (
        <View style={styles.menu}>
          <View style={styles.swatches}>
            {swatch('plain', colors.text, 'Normal letters', !marks.c, () => onMarks({ c: undefined }))}
            {LETTERS.map((item, i) => swatch(i, shade(item), `${item.name} letters`, marks.c === i + 1, () => onMarks({ c: i + 1 })))}
          </View>
          <Interactive onPress={() => onMarks({ c: undefined })} accessibilityLabel="Back to normal letters" style={styles.choice}><Text style={styles.clear}>Back to normal</Text></Interactive>
        </View>
      ) : null}
      <View style={styles.row}>
        <Interactive onPress={() => open('font')} accessibilityLabel={`Font: ${font.name}`} accessibilityState={{ expanded: menu === 'font' }} style={({ hovered }) => [styles.box, styles.font, hovered && styles.hover]}>
          <Text style={styles.value} numberOfLines={1}>{font.name}</Text>
          <Icon name={menu === 'font' ? 'chevronUp' : 'chevronDown'} size={14} color={colors.textSecondary} />
        </Interactive>
        <View style={[styles.box, styles.sizes]}>
          <Interactive onPress={() => setSize(nextSize(size, false))} disabled={size === SIZES[0]} accessibilityLabel="Smaller letters" style={styles.step}><Text style={styles.value}>−</Text></Interactive>
          <Interactive onPress={() => open('size')} accessibilityLabel={`Font size: ${size}`} accessibilityState={{ expanded: menu === 'size' }} style={styles.number}><Text style={styles.value}>{size}</Text></Interactive>
          <Interactive onPress={() => setSize(nextSize(size, true))} disabled={size === SIZES[SIZES.length - 1]} accessibilityLabel="Bigger letters" style={styles.step}><Text style={styles.value}>+</Text></Interactive>
        </View>
      </View>
      {menu === 'font' ? (
        <View style={styles.menu}>
          {NOTE_FONTS.map((item, i) => (
            <Interactive key={item.name} onPress={() => { onMarks({ f: i || undefined }); setMenu(null); }} accessibilityLabel={`${item.name} font`} accessibilityState={{ selected: font === item }} style={({ hovered }) => [styles.choice, hovered && styles.hover, font === item && styles.chosen]}>
              <View style={webStyle({ fontFamily: item.family || undefined, fontSize: i === 2 ? 19 : 15, color: colors.text })}><FontName name={item.name} /></View>
              {font === item ? <Icon name="check" size={15} color={colors.primaryText} /> : null}
            </Interactive>
          ))}
        </View>
      ) : null}
      {menu === 'size' ? (
        <View style={styles.menu}>
          {SIZE_CHOICES.map((item) => (
            <Interactive key={item} onPress={() => { setSize(item); setMenu(null); }} accessibilityLabel={`Size ${item}`} accessibilityState={{ selected: size === item }} style={({ hovered }) => [styles.choice, hovered && styles.hover, size === item && styles.chosen]}>
              <Text style={styles.value}>{item}</Text>
              <Text style={{ fontSize: item, lineHeight: item * 1.3, color: colors.text }}>Haem</Text>
            </Interactive>
          ))}
        </View>
      ) : null}
      <ListenButtons text={text} />
    </View>
  );
}

/** The app's Text draws every word in the app's own font, so a font's name is shown in a plain element. */
const FontName = ({ name }: { name: string }) => <span>{name}</span>;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    bar: { width: '100%', gap: 6, padding: 7, borderRadius: 14, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surfaceElevated, ...elevation(colors, 2) },
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 2 },
    // In a narrow notes column the tools get closer, never out of the bar.
    tool: { flex: 1, minWidth: 0, maxWidth: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
    hover: { backgroundColor: colors.surfaceMuted },
    on: { backgroundColor: colors.primary },
    onText: { color: colors.onPrimary },
    opened: { backgroundColor: colors.primarySubtle },
    sign: { fontSize: 15.5, lineHeight: 20, color: colors.text },
    bold: { fontWeight: '800' },
    italic: { fontStyle: 'italic' },
    underline: { textDecorationLine: 'underline' },
    letterA: { lineHeight: 17 },
    under: { width: 18, height: 4, borderRadius: 2, marginTop: 2 },
    line: { width: 1, height: 18, backgroundColor: colors.border },
    box: { height: 36, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 10 },
    font: { flex: 1, justifyContent: 'space-between', gap: 6, paddingHorizontal: 10 },
    sizes: { overflow: 'hidden' },
    step: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
    number: { minWidth: 38, height: 34, alignItems: 'center', justifyContent: 'center', borderLeftWidth: 1, borderRightWidth: 1, borderColor: colors.border },
    value: { fontSize: 14, fontWeight: '700', color: colors.text },
    menu: { gap: 2, padding: 5, borderRadius: 10, backgroundColor: colors.surfaceSunken },
    choice: { minHeight: 36, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10, borderRadius: 8 },
    chosen: { backgroundColor: colors.primarySubtle },
    clear: { fontSize: 13, fontWeight: '700', color: colors.primaryText },
    swatches: { flexDirection: 'row', justifyContent: 'space-between', padding: 4 },
    swatch: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
    swatchOn: { borderColor: colors.primary },
    dot: { width: 26, height: 26, borderRadius: 13, borderWidth: 1, borderColor: colors.border },
  });
