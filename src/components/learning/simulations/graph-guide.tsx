import { type ReactNode, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { isWeb } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import type { GraphGuide } from '@/data/simulations/graph-guides';
import type { SimDefinition, SimValues } from '@/data/simulations/types';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import { WhyQuestion } from './sim-why';

type Page = { label: string; focus: string | null; title: string; body: ReactNode; try?: SimValues };

// "The graph" in the Learn tab: what it is, each axis (what it is and why it is on that side),
// each part of the line, one point read aloud, the usual mistake and a check. The graph stays
// beside or above it with the part being explained lit up (`onShow` tells the stage what to do).
export function GraphLesson({ definition, guide, onShow, onDone }: { definition: SimDefinition; guide: GraphGuide; onShow: (focus: string | null, values: SimValues) => void; onDone: () => void }) {
  const styles = useThemedStyles(createStyles);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);

  const axis = (label: string, focus: string, { name, what, why }: GraphGuide['x']): Page => ({
    label,
    focus,
    title: name,
    body: (
      <>
        <Text style={styles.body}>{what}</Text>
        <View style={styles.why}>
          <Text style={styles.whyTitle}>{focus === 'x' ? 'Why it goes along the bottom' : 'Why it goes up the side'}</Text>
          <Text style={styles.body}>{why}</Text>
        </View>
      </>
    ),
  });
  const pages: Page[] = [
    { label: 'What it shows', focus: null, title: guide.title, body: <Text style={styles.body}>{guide.shows}</Text> },
    axis('Up the side (y axis)', 'y', guide.y),
    ...(guide.y2 ? [axis('Up the side (second y axis)', 'y2', guide.y2)] : []),
    axis('Along the bottom (x axis)', 'x', guide.x),
    ...guide.parts.map((part) => ({ label: 'Reading the line', focus: part.id, title: part.name, body: <Text style={styles.body}>{part.text}</Text>, try: part.try })),
    {
      label: 'Read one point',
      focus: null,
      title: 'Now read it yourself',
      body: (
        <>
          <Text style={styles.body}>{guide.now(definition.model(definition.initial).readouts, definition.initial)}</Text>
          {isWeb && definition.id !== 'ecg' && definition.id !== 'sounds-jvp' ? <Text style={styles.note}>Slide a finger or move the mouse along the graph to read any other point.</Text> : null}
          <View style={styles.why}>
            <Text style={styles.whyTitle}>A common mistake</Text>
            <Text style={styles.body}>{guide.mistake}</Text>
          </View>
        </>
      ),
    },
    {
      label: 'Check yourself',
      focus: null,
      title: '',
      body: (
        <>
          <WhyQuestion title={guide.check.question} reason={guide.check.options} seed={`graph:${definition.id}`} picked={picked} onPick={(option) => setPicked([option])} />
          {picked.length ? <Text style={styles.body}>{guide.check.because}</Text> : null}
        </>
      ),
    },
  ];
  const page = pages[at];
  const last = at === pages.length - 1;

  function go(next: number) {
    setAt(next);
    onShow(pages[next].focus, { ...definition.initial, ...pages[next].try });
  }
  // The section can be left half-way: opening it again starts from the beginning.
  useEffect(() => {
    onShow(null, definition.initial);
  }, [definition, onShow]);

  return (
    <View style={styles.block}>
      <Text style={styles.kicker}>{`${page.label.toUpperCase()} · ${at + 1} OF ${pages.length}`}</Text>
      <View style={styles.page} accessibilityLiveRegion="polite">
        {page.title ? <Text style={styles.title}>{page.title}</Text> : null}
        {page.body}
      </View>
      <View style={styles.actions}>
        <Button label="Back" size="sm" variant="ghost" disabled={at === 0} onPress={() => go(at - 1)} />
        {last ? <Button label="The controls and tiles" trailing="→" variant="secondary" size="sm" onPress={onDone} /> : <Button label="Next" trailing="→" size="sm" onPress={() => go(at + 1)} />}
      </View>
    </View>
  );
}

// The same in short, folded away under the work while the learner predicts and explores.
export function GraphHelp({ guide, readouts, values }: { guide: GraphGuide; readouts: Record<string, number>; values: SimValues }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  const rows = [
    { label: 'Up the side', text: `${guide.y.name}. ${guide.y.what}` },
    ...(guide.y2 ? [{ label: 'Up the side, second graph', text: `${guide.y2.name}. ${guide.y2.what}` }] : []),
    { label: 'Along the bottom', text: `${guide.x.name}. ${guide.x.what}` },
    { label: 'Right now', text: guide.now(readouts, values) },
    { label: 'Careful', text: guide.mistake },
  ];
  return (
    <View style={styles.help}>
      <Interactive onPress={() => setOpen(!open)} accessibilityRole="button" accessibilityState={{ expanded: open }} style={styles.helpHead}>
        <Text style={styles.helpTitle}>How do I read this graph?</Text>
        <Icon name={open ? 'chevronUp' : 'chevronDown'} size={16} color={colors.primaryText} />
      </Interactive>
      {open ? (
        <View style={styles.helpBody}>
          <Text style={styles.body}>{guide.shows}</Text>
          {rows.map((row) => (
            <View key={row.label}>
              <Text style={styles.whyTitle}>{row.label}</Text>
              <Text style={styles.body}>{row.text}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    block: { gap: 8 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.primaryText },
    page: { gap: 8, minHeight: 150 },
    title: { fontSize: 17, lineHeight: 23, fontWeight: '800', color: colors.text },
    body: { fontSize: 15, lineHeight: 23, color: colors.text },
    note: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary },
    why: { borderLeftWidth: 3, borderLeftColor: colors.primary, paddingLeft: 12, gap: 2 },
    whyTitle: { fontSize: 13.5, lineHeight: 20, fontWeight: '800', color: colors.primaryText },
    actions: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
    help: { borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    helpHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingVertical: 11, paddingHorizontal: 14 },
    helpTitle: { flexShrink: 1, fontSize: 14, fontWeight: '800', color: colors.primaryText },
    helpBody: { gap: 10, paddingHorizontal: 14, paddingBottom: 14 },
  });
}
