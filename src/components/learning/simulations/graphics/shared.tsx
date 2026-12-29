import { createContext, type ReactNode, useContext, useState } from 'react';
import { type PointerEvent, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Rect } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { isWeb, webStyle } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import type { SimValues } from '@/data/simulations/types';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { useGraphView } from './graph-view';
import { SvgText } from './svg-text';

// What every drawing receives.
export type GraphicProps<S> = {
  state: S; // the model now
  baseline: S; // the model at the comparison point (drawn faded)
  values: SimValues;
  time: number; // simulated seconds (frozen under reduced motion)
  reduceMotion: boolean;
};

// Where the finger or mouse is on a drawing, in its own units (read by ReadOff).
const Pointer = createContext<{ x: number; y: number } | null>(null);

// An SVG drawing that scales to the card width, keeping its proportions. With `readable`, a
// mouse over it or a finger slid along it is followed, so the graph can be read off.
export function Canvas({ width, height, children, label, readable = false }: { width: number; height: number; children: ReactNode; label: string; readable?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const follow = (event: PointerEvent) => {
    const box = (event.currentTarget as unknown as Element).getBoundingClientRect?.();
    const { clientX, clientY } = event.nativeEvent;
    if (box?.width) setPointer({ x: ((clientX - box.left) / box.width) * width, y: ((clientY - box.top) / box.height) * height });
  };
  const events = readable && isWeb ? { onPointerDown: follow, onPointerMove: follow, onPointerLeave: () => setPointer(null), onPointerCancel: () => setPointer(null) } : null;
  return (
    <View style={[styles.canvas, { aspectRatio: width / height }, events && webStyle({ touchAction: 'pan-y', cursor: 'crosshair' })]} accessible accessibilityRole="image" accessibilityLabel={label} {...events}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <Pointer.Provider value={pointer}>{children}</Pointer.Provider>
      </Svg>
    </View>
  );
}

export type Scale = (value: number) => number;

export function linear(domain: [number, number], range: [number, number]): Scale {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  return (value: number) => r0 + ((value - d0) / (d1 - d0)) * (r1 - r0);
}

export function pathOf(points: [number, number][], x: Scale, y: Scale, close = false) {
  let d = '';
  points.forEach(([px, py], i) => {
    d += `${i === 0 ? 'M' : 'L'}${x(px).toFixed(1)} ${y(py).toFixed(1)} `;
  });
  return close ? `${d}Z` : d;
}

type Plot = { left: number; right: number; top: number; bottom: number };

// A graph's background, grid, axes and their titles. The y title is written flat above the axis
// (a turned one is hard to read); `top` needs about 24 units above it. `xId` and `yId`: the axis
// that lights up while it is explained (graph-guides.ts).
export function Axes({
  x,
  y,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  xText = String,
  yText = String,
  xId = 'x',
  yId = 'y',
  left,
  right,
  top,
  bottom,
}: Plot & {
  x: Scale;
  y: Scale;
  xTicks: number[];
  yTicks: number[];
  xLabel?: string;
  yLabel?: string;
  xText?: (tick: number) => string;
  yText?: (tick: number) => string;
  xId?: string;
  yId?: string;
}) {
  const colors = useTheme();
  const { focus } = useGraphView();
  const onX = focus === xId;
  const onY = focus === yId;
  const line = (on: boolean) => ({ stroke: on ? colors.primary : colors.textTertiary, strokeWidth: on ? 4 : 1.5, strokeLinecap: 'round' as const });
  return (
    <>
      <Rect x={left} y={top} width={right - left} height={bottom - top} fill={colors.surfaceMuted} opacity={0.55} />
      {yTicks.map((tick) => (Math.abs(y(tick) - bottom) < 1 ? null : <Line key={`y${tick}`} x1={left} x2={right} y1={y(tick)} y2={y(tick)} stroke={colors.border} strokeWidth={1} />))}
      {yTicks.map((tick) => (
        <SvgText key={`yl${tick}`} x={left - 6} y={y(tick) + 4} fontSize={12} fontWeight={onY ? '900' : '600'} fill={onY ? colors.primaryText : colors.textTertiary} textAnchor="end">
          {yText(tick)}
        </SvgText>
      ))}
      {xTicks.map((tick) => (
        <Line key={`x${tick}`} x1={x(tick)} x2={x(tick)} y1={bottom} y2={bottom + 4} stroke={colors.textTertiary} strokeWidth={1.2} />
      ))}
      {xTicks.map((tick) => (
        <SvgText key={`xl${tick}`} x={x(tick)} y={bottom + 17} fontSize={12} fontWeight={onX ? '900' : '600'} fill={onX ? colors.primaryText : colors.textTertiary} textAnchor={xTicks.length > 1 && x(tick) > right - 8 ? 'end' : 'middle'}>
          {xText(tick)}
        </SvgText>
      ))}
      <Line x1={left} x2={left} y1={top} y2={bottom} {...line(onY)} />
      <Line x1={left} x2={right} y1={bottom} y2={bottom} {...line(onX)} />
      {xLabel ? (
        <SvgText x={(left + right) / 2} y={bottom + 34} fontSize={12.5} fontWeight="800" fill={onX ? colors.primaryText : colors.textSecondary} textAnchor="middle">
          {xLabel}
        </SvgText>
      ) : null}
      {yLabel ? (
        <SvgText x={4} y={top - 11} fontSize={12.5} fontWeight="800" fill={onY ? colors.primaryText : colors.textSecondary}>
          {yLabel}
        </SvgText>
      ) : null}
    </>
  );
}

// A y title placed by hand, where something stands between it and the plot.
export function YTitle({ text, x = 4, y = 12, id = 'y' }: { text: string; x?: number; y?: number; id?: string }) {
  const colors = useTheme();
  return (
    <SvgText x={x} y={y} fontSize={12.5} fontWeight="800" fill={useGraphView().focus === id ? colors.primaryText : colors.textSecondary}>
      {text}
    </SvgText>
  );
}

// A named level across the plot (a threshold, a target).
export function Level({ x1, x2, y, color, text, tone, above = true }: { x1: number; x2: number; y: number; color: string; text?: string; tone?: string; above?: boolean }) {
  return (
    <>
      <Line x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={1.8} strokeDasharray="6 4" />
      {text ? (
        <SvgText x={x2 - 4} y={above ? y - 6 : y + 15} fontSize={12} fontWeight="800" fill={tone ?? color} textAnchor="end">
          {text}
        </SvgText>
      ) : null}
    </>
  );
}

// Reading a graph off: a line where the finger or mouse is, with the value of every curve there.
// Without `series` (a loop has no single value) it reads both axes. Put it last in the Canvas.
export function ReadOff({ x, y, left, right, top, bottom, domain, xText, series, yText, steps = false }: Plot & { steps?: boolean; x: Scale; y: Scale; domain: [number, number]; xText: (value: number) => string; yText?: (value: number) => string; series?: { name: string; color: string; at: (x: number) => number; text: (value: number) => string; y?: Scale }[] }) {
  const colors = useTheme();
  const pointer = useContext(Pointer);
  if (!pointer || pointer.x < left - 6 || pointer.x > right + 6 || pointer.y < top - 10 || pointer.y > bottom + 10) return null;
  const under = Math.min(right, Math.max(left, pointer.x));
  const py = Math.min(bottom, Math.max(top, pointer.y));
  const back = (scale: Scale, at: number, from: number) => from + (at - scale(from)) / (scale(from + 1) - scale(from));
  const value = Math.min(domain[1], Math.max(domain[0], back(x, under, domain[0])));
  const px = steps ? x(Math.round(value)) : under; // `steps`: only whole numbers were measured
  const lines = [xText(value), ...(series ?? []).map((s) => `${s.name} ${s.text(s.at(value))}`), ...(yText ? [yText(back(y, py, 0))] : [])];
  const width = Math.max(...lines.map((line) => line.length)) * 7 + 18;
  const boxX = px > (left + right) / 2 ? px - width - 10 : px + 10;
  const boxH = lines.length * 16 + 8;
  const boxY = Math.min(bottom - boxH, Math.max(2, top));
  return (
    <G>
      <Line x1={px} x2={px} y1={top} y2={bottom} stroke={colors.text} strokeWidth={1.2} />
      {yText ? <Line x1={left} x2={right} y1={py} y2={py} stroke={colors.text} strokeWidth={1.2} /> : null}
      {(series ?? []).map((s) => (
        <Circle key={s.name} cx={px} cy={(s.y ?? y)(s.at(value))} r={4.5} fill={s.color} stroke={colors.surface} strokeWidth={2} />
      ))}
      <Rect x={boxX} y={boxY} width={width} height={boxH} rx={8} fill={colors.surface} stroke={colors.borderStrong} strokeWidth={1} />
      {lines.map((line, i) => (
        <SvgText key={i} x={boxX + 8} y={boxY + 16 + i * 16} fontSize={12} fontWeight={i ? '700' : '900'} fill={colors.text}>
          {line}
        </SvgText>
      ))}
    </G>
  );
}

/** The value of a curve given as points, between them. */
export function valueAt(points: [number, number][], at: number): number {
  let i = 1;
  while (i < points.length - 1 && points[i][0] < at) i += 1;
  const [x0, y0] = points[i - 1];
  const [x1, y1] = points[i];
  return y0 + (y1 - y0) * Math.min(1, Math.max(0, (at - x0) / Math.max(1e-9, x1 - x0)));
}

// A small legend under a drawing.
export function Legend({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.legend}>
      {items.map((item) => (
        <View key={item.label} style={styles.legendItem}>
          <View style={[styles.swatch, { borderColor: item.color, borderStyle: item.dashed ? 'dashed' : 'solid' }]} />
          <Text style={styles.legendText}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

// A row of status chips (phase, valves…).
export function StatusRow({ title, chips }: { title: string; chips: { label: string; on: boolean }[] }) {
  const styles = useThemedStyles(createStyles);
  if (useGraphView().only) return null;
  return (
    <View style={styles.status}>
      <Text style={styles.statusTitle}>{title}</Text>
      <View style={styles.chips}>
        {chips.map((chip) => (
          <View key={chip.label} style={[styles.chip, chip.on && styles.chipOn]}>
            <Text style={[styles.chipText, chip.on && styles.chipTextOn]}>{chip.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// Systole and diastole as two bars sized by their duration, with a cursor.
export function BeatBar({ systole, diastole, cursor }: { systole: number; diastole: number; cursor?: number }) {
  const styles = useThemedStyles(createStyles);
  const beat = systole + diastole;
  if (useGraphView().only) return null;
  return (
    <View style={styles.beat}>
      <View style={styles.beatBar}>
        <View style={[styles.beatSys, { flex: systole }]}>
          <Text style={styles.beatSysText} numberOfLines={1}>{`Systole ${systole.toFixed(2)} s`}</Text>
        </View>
        <View style={[styles.beatDia, { flex: diastole }]}>
          <Text style={styles.beatDiaText} numberOfLines={1}>{`Diastole ${diastole.toFixed(2)} s`}</Text>
        </View>
        {cursor !== undefined ? <View style={[styles.beatCursor, { left: `${(cursor / beat) * 100}%` }]} /> : null}
      </View>
      <Text style={styles.beatNote}>{`One beat = ${beat.toFixed(2)} s`}</Text>
    </View>
  );
}

// Position along a list of timed segments, looping every `period` seconds.
export function locate<T extends { duration: number }>(segments: T[], time: number) {
  const period = segments.reduce((sum, segment) => sum + segment.duration, 0);
  const t = period > 0 ? ((time % period) + period) % period : 0;
  let start = 0;
  for (const segment of segments) {
    if (t < start + segment.duration) return { segment, fraction: (t - start) / Math.max(1e-6, segment.duration), t, period };
    start += segment.duration;
  }
  return { segment: segments[segments.length - 1], fraction: 1, t, period };
}

export function along(points: [number, number][], fraction: number): [number, number] {
  const n = points.length - 1;
  if (n <= 0) return points[0] ?? [0, 0];
  const x = Math.min(n, Math.max(0, fraction * n));
  const i = Math.min(n - 1, Math.floor(x));
  const r = x - i;
  return [points[i][0] + (points[i + 1][0] - points[i][0]) * r, points[i][1] + (points[i + 1][1] - points[i][1]) * r];
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    canvas: { width: '100%', maxWidth: 560, alignSelf: 'center' },
    legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 4 },
    legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    swatch: { width: 16, height: 0, borderTopWidth: 3 },
    legendText: { fontSize: 12, fontWeight: '700', color: colors.textTertiary },
    status: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    statusTitle: { fontSize: 15, fontWeight: '900', color: colors.text },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    chip: { maxWidth: '100%', borderRadius: 999, paddingVertical: 4, paddingHorizontal: 10, backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
    chipOn: { backgroundColor: colors.primarySubtle, borderColor: colors.primaryBorder },
    chipText: { fontSize: 12, fontWeight: '800', color: colors.textTertiary },
    chipTextOn: { color: colors.primaryText },
    beat: { gap: 4 },
    beatBar: { flexDirection: 'row', height: 24, borderRadius: 8, overflow: 'hidden' },
    beatSys: { backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
    beatSysText: { fontSize: 11, fontWeight: '800', color: colors.onPrimary },
    beatDia: { backgroundColor: colors.primarySubtle, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
    beatDiaText: { fontSize: 11, fontWeight: '800', color: colors.primaryText },
    beatCursor: { position: 'absolute', top: 0, bottom: 0, width: 3, marginLeft: -1.5, backgroundColor: colors.accent },
    beatNote: { fontSize: 12, fontWeight: '700', color: colors.textTertiary },
  });
}
