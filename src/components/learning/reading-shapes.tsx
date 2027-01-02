// The easy-reading shapes of a lesson page (owner, 2027-01-02, who chose them from seven drawings):
// flow charts, a card for each thing, questions with answers, and key words with their facts.
// What goes where is written in the lesson text (data/lesson-marks.ts).
import { StyleSheet, View } from 'react-native';

import { Rich } from '@/components/learning/legacy-blocks';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

type Box = { title: string; detail?: string };

// Inner text does not take its weight from the line's style on the web, so a title says it is bold itself.
const strong = (x: string) => `<b>${x.replace(/<\/?b>/g, '')}</b>`;

export function FlowChart({ steps }: { steps: readonly { label?: string; boxes: readonly Box[] }[] }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.flow}>
      {steps.map((step, i) => (
        <View key={i} style={styles.flowStep}>
          {i ? (
            <View style={styles.arrow}>
              <Text style={styles.arrowSign} accessibilityLabel="then">↓</Text>
              {step.label ? <Rich x={step.label} style={styles.arrowLabel} /> : null}
            </View>
          ) : null}
          <View style={styles.flowRow}>
            {step.boxes.map((box, j) => (
              <View key={j} style={[styles.flowBox, step.boxes.length > 1 ? styles.flowSide : styles.flowMain]}>
                <Rich x={strong(box.title)} style={styles.flowTitle} />
                {box.detail ? <Rich x={box.detail} style={styles.flowDetail} /> : null}
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

export function FactCards({ cards }: { cards: readonly { title: string; lines: readonly string[] }[] }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  // Four cards sit two by two, so that none is left alone on a row.
  const pairs = cards.length % 3 === 1;
  const edges = [colors.primary, colors.accent, colors.success, colors.error];
  return (
    <View style={styles.cards}>
      {cards.map((card, i) => (
        <View key={i} style={[styles.card, pairs && styles.cardPair, { borderTopColor: edges[i % edges.length] }]}>
          <Rich x={strong(card.title)} style={styles.cardTitle} />
          {card.lines.map((line, j) => <Rich key={j} x={line} style={styles.cardLine} />)}
        </View>
      ))}
    </View>
  );
}

export function QuestionsAnswered({ items }: { items: readonly { q: string; a: readonly string[] }[] }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.panel}>
      {items.map((item, i) => (
        <View key={i} style={[styles.qa, i > 0 && styles.ruled]}>
          <Rich x={strong(item.q)} style={styles.question} />
          {item.a.map((line, j) => <Rich key={j} x={item.a.length > 1 ? `• ${line}` : line} style={styles.answer} />)}
        </View>
      ))}
    </View>
  );
}

export function KeyFacts({ rows }: { rows: readonly { key: string; fact: string }[] }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.panel}>
      {rows.map((row, i) => (
        <View key={i} style={[styles.keyRow, i > 0 && styles.ruled]}>
          <View style={styles.key}><Rich x={strong(row.key)} style={styles.keyText} /></View>
          <View style={styles.fact}><Rich x={row.fact} style={styles.answer} /></View>
        </View>
      ))}
    </View>
  );
}

export function Remember({ x }: { x: string }) {
  const styles = useThemedStyles(createStyles);
  return <View style={styles.remember}><Rich x={x} style={styles.answer} /></View>;
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    flow: { marginTop: 4, marginBottom: 16, alignItems: 'center' },
    flowStep: { width: '100%', alignItems: 'center' },
    arrow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 5, maxWidth: '100%' },
    arrowSign: { fontSize: 20, lineHeight: 24, fontWeight: '700', color: colors.primaryText },
    arrowLabel: { flexShrink: 1, fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
    flowRow: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
    flowBox: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
    flowMain: { maxWidth: '100%', minWidth: 170, backgroundColor: colors.primarySubtle },
    flowSide: { flexGrow: 1, flexShrink: 1, flexBasis: 130, backgroundColor: colors.surfaceMuted },
    flowTitle: { fontSize: 15.5, lineHeight: 22, fontWeight: '700', textAlign: 'center', color: colors.text },
    flowDetail: { fontSize: 14, lineHeight: 20, textAlign: 'center', color: colors.textSecondary },
    cards: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4, marginBottom: 16 },
    card: { flexGrow: 1, flexShrink: 1, flexBasis: 220, gap: 4, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: colors.border, borderTopWidth: 4, backgroundColor: colors.surfaceMuted },
    cardPair: { flexBasis: '46%', minWidth: 220 },
    cardTitle: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: colors.primaryText },
    cardLine: { fontSize: 15, lineHeight: 22, color: colors.text },
    panel: { marginTop: 4, marginBottom: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', backgroundColor: colors.surfaceMuted },
    ruled: { borderTopWidth: 1, borderTopColor: colors.border },
    qa: { paddingVertical: 11, paddingHorizontal: 14, gap: 2 },
    question: { fontSize: 15.5, lineHeight: 22, fontWeight: '700', color: colors.primaryText },
    answer: { fontSize: 15, lineHeight: 22, color: colors.text },
    keyRow: { flexDirection: 'row' },
    key: { width: '32%', maxWidth: 210, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: colors.primarySubtle },
    keyText: { fontSize: 14.5, lineHeight: 21, fontWeight: '700', color: colors.primaryText },
    fact: { flex: 1, minWidth: 0, paddingVertical: 10, paddingHorizontal: 14 },
    remember: { marginTop: 2, marginBottom: 16, paddingVertical: 11, paddingHorizontal: 14, borderRadius: 10, borderLeftWidth: 4, borderLeftColor: colors.accent, backgroundColor: colors.accentSubtle },
  });
