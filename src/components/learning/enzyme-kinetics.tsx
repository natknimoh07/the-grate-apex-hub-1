import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Circle, Line, Path } from 'react-native-svg';

import { Axes, Canvas, Legend, linear, pathOf, ReadOff } from '@/components/learning/simulations/graphics/shared';
import { SvgText } from '@/components/learning/simulations/graphics/svg-text';
import { SimSlider } from '@/components/learning/simulations/slider';
import { Button } from '@/components/ui/button';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { InlineNotice } from '@/components/ui/state-views';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { effectOf, type Inhibitor, INHIBITOR_NAMES, INHIBITORS, type Kinetics, type Move, NORMAL, rate, S_MAX, WHY, withInhibitor } from '@/data/enzyme-kinetics';
import { markStudyActivity } from '@/data/progress';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { correctFeedback, wrongFeedback } from '@/lib/feedback';

// The Graphs tab of the enzyme lessons: change the substrate and the inhibitor and watch Km, Vmax
// and both plots move; then read a graph and name the inhibitor. Numbers: data/enzyme-kinetics.ts.

/** The lessons that teach Km, Vmax and the inhibitors. */
export const KINETICS_LESSONS = ['biochemistry-02', 'biolchem-08'];

const W = 360;
const H = 270;
const PLOT = { left: 40, right: 346, top: 32, bottom: 220 };
const AMOUNT = 1.5;
const s0 = (n: number) => String(Math.round(n));

function RatePlot({ now, s }: { now: Kinetics | null; s?: number }) {
  const colors = useTheme();
  const x = linear([0, S_MAX], [PLOT.left, PLOT.right]);
  const y = linear([0, 110], [PLOT.bottom, PLOT.top]);
  const curve = (k: Kinetics) => pathOf(Array.from({ length: 101 }, (_, i) => [(i * S_MAX) / 100, rate(k, (i * S_MAX) / 100)] as [number, number]), x, y);
  const mark = (k: Kinetics, color: string) => (
    <>
      <Line x1={PLOT.left} x2={x(k.km)} y1={y(k.vmax / 2)} y2={y(k.vmax / 2)} stroke={color} strokeWidth={1.2} strokeDasharray="3 3" />
      <Line x1={x(k.km)} x2={x(k.km)} y1={y(k.vmax / 2)} y2={PLOT.bottom} stroke={color} strokeWidth={1.2} strokeDasharray="3 3" />
      <Circle cx={x(k.km)} cy={y(k.vmax / 2)} r={4} fill={color} />
    </>
  );
  return (
    <Canvas width={W} height={H} readable label={`Rate against substrate. Without inhibitor Km is ${NORMAL.km} and Vmax ${NORMAL.vmax}.${now ? ` With it Km is ${now.km.toFixed(1)} and Vmax ${s0(now.vmax)}.` : ''}`}>
      <Axes {...PLOT} x={x} y={y} xTicks={[0, 10, 20, 30, 40, 50]} yTicks={[0, 25, 50, 75, 100]} xLabel="Substrate [S], mmol/L" yLabel="Rate v, µmol/min" />
      <Path d={curve(NORMAL)} stroke={colors.textSecondary} strokeWidth={2.4} strokeDasharray={now ? '7 4' : undefined} fill="none" />
      {mark(NORMAL, colors.textSecondary)}
      {now ? <Path d={curve(now)} stroke={colors.primary} strokeWidth={3} fill="none" /> : null}
      {now ? mark(now, colors.primary) : null}
      {s !== undefined ? <Circle cx={x(s)} cy={y(rate(now ?? NORMAL, s))} r={7} fill={colors.accent} stroke={colors.surface} strokeWidth={2} /> : null}
      <ReadOff
        {...PLOT}
        x={x}
        y={y}
        domain={[0, S_MAX]}
        xText={(v) => `[S] ${v.toFixed(1)}`}
        series={[{ name: 'No inhibitor', color: colors.textSecondary, at: (v) => rate(NORMAL, v), text: s0 }, ...(now ? [{ name: 'With inhibitor', color: colors.primary, at: (v: number) => rate(now, v), text: s0 }] : [])]}
      />
    </Canvas>
  );
}

function ReciprocalPlot({ now }: { now: Kinetics | null }) {
  const colors = useTheme();
  const x = linear([-0.55, 0.6], [PLOT.left - 24, PLOT.right]);
  const y = linear([0, 0.1], [PLOT.bottom, PLOT.top]);
  // 1/v = (Km/Vmax)(1/[S]) + 1/Vmax, from where it meets the x-axis to the edge of the plot.
  const line = (k: Kinetics, color: string, dashed: boolean) => {
    const at = (v: number) => (k.km / k.vmax) * v + 1 / k.vmax;
    const end = Math.min(0.6, (0.1 - 1 / k.vmax) / (k.km / k.vmax));
    return (
      <>
        <Line x1={x(-1 / k.km)} y1={y(0)} x2={x(end)} y2={y(at(end))} stroke={color} strokeWidth={dashed ? 2.4 : 3} strokeDasharray={dashed ? '7 4' : undefined} />
        <Circle cx={x(-1 / k.km)} cy={y(0)} r={4.5} fill={color} />
        <Circle cx={x(0)} cy={y(1 / k.vmax)} r={4.5} fill={color} />
      </>
    );
  };
  return (
    <Canvas width={W} height={H} label="Double reciprocal plot: the line meets the y-axis at 1 over Vmax and the x-axis at minus 1 over Km.">
      <Line x1={PLOT.left - 24} x2={PLOT.right} y1={PLOT.bottom} y2={PLOT.bottom} stroke={colors.textTertiary} strokeWidth={1.5} />
      <Line x1={x(0)} x2={x(0)} y1={PLOT.top - 6} y2={PLOT.bottom} stroke={colors.textTertiary} strokeWidth={1.5} />
      <SvgText x={x(0) - 6} y={PLOT.top} fontSize={12.5} fontWeight="800" fill={colors.textSecondary} textAnchor="end">1/v</SvgText>
      <SvgText x={PLOT.right} y={PLOT.bottom + 18} fontSize={12.5} fontWeight="800" fill={colors.textSecondary} textAnchor="end">1/[S]</SvgText>
      <SvgText x={x(0)} y={PLOT.bottom + 18} fontSize={12} fill={colors.textTertiary} textAnchor="middle">0</SvgText>
      {line(NORMAL, colors.textSecondary, !!now)}
      {now ? line(now, colors.primary, false) : null}
      <SvgText x={W / 2} y={PLOT.bottom + 40} fontSize={12} fill={colors.textSecondary} textAnchor="middle">Dots: −1/Km on the x-axis, 1/Vmax on the y-axis</SvgText>
    </Canvas>
  );
}

function Plots({ now, s }: { now: Kinetics | null; s?: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const wide = useWindowDimensions().width >= 900;
  return (
    <View style={{ gap: 10 }}>
      <View style={wide ? styles.side : styles.stack}>
        <View style={wide && styles.half}><RatePlot now={now} s={s} /></View>
        <View style={wide && styles.half}><ReciprocalPlot now={now} /></View>
      </View>
      <Legend items={[{ label: 'No inhibitor', color: colors.textSecondary, dashed: !!now }, ...(now ? [{ label: 'With the inhibitor', color: colors.primary }] : [])]} />
    </View>
  );
}

export function EnzymeKinetics() {
  const [mode, setMode] = useState<'explore' | 'name'>('explore');
  return (
    <View style={{ gap: 14 }}>
      <SegmentedControl label="What to do" options={[{ value: 'explore' as const, label: 'Move the graph' }, { value: 'name' as const, label: 'Name the inhibitor' }]} value={mode} onChange={setMode} />
      {mode === 'explore' ? <Explore /> : <NameIt />}
    </View>
  );
}

const MOVES: Move[] = ['up', 'same', 'down'];
const MOVE_TEXT: Record<Move, string> = { up: 'Goes up', same: 'Stays the same', down: 'Goes down' };

function MoveQuestion({ text, value, answer, onPick }: { text: string; value: Move | null; answer: Move; onPick: (move: Move) => void }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.question}>{text}</Text>
      <View style={styles.row}>
        {MOVES.map((move) => {
          const right = value !== null && move === answer;
          const wrong = value === move && !right;
          return (
            <Interactive key={move} disabled={value !== null} onPress={() => { onPick(move); if (move === answer) correctFeedback(); else wrongFeedback(); }} accessibilityRole="button" accessibilityLabel={`${text} ${MOVE_TEXT[move]}`} style={[styles.option, right && styles.right, wrong && styles.wrong]}>
              <Text style={styles.optionText}>{right ? '✓ ' : wrong ? '✕ ' : ''}{MOVE_TEXT[move]}</Text>
            </Interactive>
          );
        })}
      </View>
    </View>
  );
}

function Explore() {
  const styles = useThemedStyles(createStyles);
  const [s, setS] = useState(10);
  const [kind, setKind] = useState<Inhibitor>('none');
  const [km, setKm] = useState<Move | null>(null);
  const [vmax, setVmax] = useState<Move | null>(null);
  const [amount, setAmount] = useState(AMOUNT);
  const asked = kind !== 'none';
  const answered = asked && km !== null && vmax !== null;
  const now = answered ? withInhibitor(kind, amount) : null;
  const shown = now ?? NORMAL;
  const effect = effectOf(kind);
  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">How fast does the enzyme work?</Text>
      <Text style={styles.body}>
        With little substrate most active sites are empty, so more substrate means a faster rate. Once nearly all are busy the curve flattens towards <Text style={styles.strong}>Vmax</Text>. <Text style={styles.strong}>Km</Text> is the substrate that gives half of Vmax: a low Km means the enzyme holds its substrate tightly.
      </Text>
      <Text style={styles.question}>Add an inhibitor</Text>
      <View style={styles.chips}>
        {(['none', ...INHIBITORS] as Inhibitor[]).map((value) => (
          <Interactive key={value} onPress={() => { setKind(value); setKm(null); setVmax(null); setAmount(AMOUNT); }} accessibilityRole="button" accessibilityState={{ selected: value === kind }} style={[styles.chip, value === kind && styles.chipOn]}>
            <Text style={[styles.chipText, value === kind && styles.chipTextOn]}>{INHIBITOR_NAMES[value]}</Text>
          </Interactive>
        ))}
      </View>
      {kind !== 'none' ? (
        <>
          <Text style={styles.body}>{WHY[kind].where} Say what it does before the graph moves.</Text>
          <MoveQuestion text="Km" value={km} answer={effect.km} onPick={setKm} />
          <MoveQuestion text="Vmax" value={vmax} answer={effect.vmax} onPick={(move) => { setVmax(move); void markStudyActivity().catch(() => undefined); }} />
        </>
      ) : null}
      <Plots now={now} s={s} />
      <View style={styles.tiles}>
        {[['Km', `${shown.km.toFixed(1)} mmol/L`], ['Vmax', `${s0(shown.vmax)} µmol/min`], ['Rate now', `${s0(rate(shown, s))} µmol/min`]].map(([name, value]) => (
          <View key={name} style={styles.tile}>
            <Text style={styles.small}>{name}</Text>
            <Text style={styles.tileValue}>{value}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.question}>Substrate: {s} mmol/L</Text>
      <SimSlider value={s} min={0} max={S_MAX} step={1} onChange={setS} accessibilityLabel="Substrate" valueText={`${s} mmol per litre`} />
      {answered ? (
        <>
          <Text style={styles.question}>Inhibitor: {amount === 0 ? 'none' : `${amount} × Ki`}</Text>
          <SimSlider value={amount} min={0} max={3} step={0.5} onChange={setAmount} accessibilityLabel="Inhibitor" valueText={`${amount} times Ki`} />
          <Text style={styles.body}>{WHY[kind].km}</Text>
          <Text style={styles.body}>{WHY[kind].vmax}</Text>
          <Text style={styles.body}>{WHY[kind].line}</Text>
          <Text style={styles.body}>{WHY[kind].example}</Text>
        </>
      ) : null}
      <Text style={styles.small}>The numbers are made up to show the shapes. Ki is the amount of inhibitor that ties up half of the enzyme.</Text>
    </Card>
  );
}

function NameIt() {
  const styles = useThemedStyles(createStyles);
  const [kind, setKind] = useState(() => INHIBITORS[Math.floor(Math.random() * INHIBITORS.length)]);
  const [picked, setPicked] = useState<Inhibitor | null>(null);
  const next = () => {
    const others = INHIBITORS.filter((item) => item !== kind);
    setKind(others[Math.floor(Math.random() * others.length)]);
    setPicked(null);
  };
  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">Which inhibitor was added?</Text>
      <Text style={styles.body}>Look at Vmax first: does the curve still climb to the same height? Then Km: has the dot moved left, right or not at all?</Text>
      <Plots now={withInhibitor(kind, AMOUNT)} />
      <View style={styles.row}>
        {INHIBITORS.map((item) => {
          const right = picked !== null && item === kind;
          const wrong = picked === item && !right;
          return (
            <Interactive key={item} disabled={picked !== null} dimDisabled={false} onPress={() => { setPicked(item); if (item === kind) correctFeedback(); else wrongFeedback(); void markStudyActivity().catch(() => undefined); }} accessibilityRole="button" style={[styles.option, right && styles.right, wrong && styles.wrong]}>
              <Text style={styles.optionText}>{right ? '✓ ' : wrong ? '✕ ' : ''}{INHIBITOR_NAMES[item]}</Text>
            </Interactive>
          );
        })}
      </View>
      {picked ? (
        <>
          <InlineNotice tone={picked === kind ? 'success' : 'info'} title={INHIBITOR_NAMES[kind]} message={`${WHY[kind].vmax} ${WHY[kind].km} ${WHY[kind].line}`} />
          <Button label="Another graph" onPress={next} />
        </>
      ) : null}
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
    chip: { maxWidth: '100%', minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    chipText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
    chipTextOn: { color: colors.primaryText },
    card: { gap: 14 },
    side: { flexDirection: 'row', gap: 12 },
    stack: { gap: 12 },
    half: { flex: 1 },
    title: { ...Type.headline, color: colors.text },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { fontWeight: '700', color: colors.text },
    small: { ...Type.caption, color: colors.textSecondary },
    question: { fontSize: 16, lineHeight: 23, fontWeight: '700', color: colors.text },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    option: { flexGrow: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    right: { borderColor: colors.success, borderWidth: 2 },
    wrong: { borderColor: colors.error, borderWidth: 2 },
    optionText: { fontSize: 15, fontWeight: '600', color: colors.text },
    tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    tile: { flexGrow: 1, flexBasis: 96, padding: 10, borderRadius: 8, backgroundColor: colors.surfaceMuted },
    tileValue: { fontSize: 16, fontWeight: '700', color: colors.text },
  });
}
