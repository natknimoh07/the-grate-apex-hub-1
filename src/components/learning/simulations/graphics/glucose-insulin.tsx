import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';

import { END, type GlucoseInsulinState } from '@/data/simulations/glucose-insulin';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { levelGlow } from '../organ-frames';
import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, Level, linear, pathOf, ReadOff, valueAt, type GraphicProps } from './shared';

const LAPTOP = { W: 400, H: 226, L: 40, R: 14, T: 28, B: 186 };
const PHONE = { W: PHONE_W, H: 178, L: 30, R: 10, T: 26, B: 138 };

// The pancreas glows with the insulin its β cells secrete; below, blood glucose after the drink,
// with a healthy person's curve and the level above which glucose spills into the urine.
export function GlucoseInsulinGraphic({ state }: GraphicProps<GlucoseInsulinState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const x = linear([0, END], [L, W - R]);
  const y = linear([0, 22], [B, T]);
  const pts = (c: number[]) => c.map((v, i) => [i * 5, Math.min(22, v)] as [number, number]);
  const g = state.readouts.glucose;
  const frame = {
    glow: { pancreas: levelGlow(state.insulin), kidneys: g > 10 ? 0.35 : 0 },
    glowColor: { pancreas: '#ffcf5a', kidneys: '#9fd0ff' },
  };
  const peakAt = state.curve.indexOf(Math.max(...state.curve));
  const mmol = (v: number) => `${v.toFixed(1)} mmol/L`;
  const organ = <Organ3D scene="endocrine-abdomen" frame={frame} label={`${state.time} minutes: glucose ${g.toFixed(1)} mmol/L, insulin ${Math.round(state.readouts.insulin)}% of fasting.`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          <Fact label="Glucose" value={mmol(g)} />
          <Fact label="This person" line={colors.primary} />
          <Fact label="Healthy person" line={colors.textTertiary} dashed />
          <Fact label="Insulin" value={`${Math.round(state.readouts.insulin)}%`} />
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label={`Blood glucose over four hours; now ${g.toFixed(1)} mmol/L at ${state.time} minutes.`} readable>
        <Axes x={x} y={y} xTicks={[0, 60, 120, 180, 240]} yTicks={[0, 5, 10, 15, 20]} left={L} right={W - R} top={T} bottom={B} xLabel="Minutes after the drink" yLabel="Blood glucose (mmol/L)" />
        <Spotlight id="urine"><Rect x={L} y={T} width={W - R - L} height={y(10) - T} fill={colors.warningSubtle} /></Spotlight>
        <Part id="urine"><Level x1={L} x2={W - R} y={y(10)} color={colors.warning} tone={colors.warningText} text="Above this, glucose in urine" /></Part>
        <Part id="rise fall healthy type1 urine"><Path d={pathOf(pts(state.normal), x, y)} stroke={colors.textTertiary} strokeWidth={2} strokeDasharray="5 4" fill="none" /></Part>
        <Part id="rise fall type1 urine"><Path d={pathOf(pts(state.curve), x, y)} stroke={colors.primary} strokeWidth={3} fill="none" strokeLinejoin="round" /></Part>
        <Spotlight id="rise"><Path d={pathOf(pts(state.curve).slice(0, peakAt + 1), x, y)} stroke={colors.accent} strokeWidth={7} strokeLinecap="round" fill="none" /></Spotlight>
        <Spotlight id="fall"><Path d={pathOf(pts(state.curve).slice(peakAt), x, y)} stroke={colors.accent} strokeWidth={7} strokeLinecap="round" fill="none" /></Spotlight>
        <Line x1={x(state.time)} x2={x(state.time)} y1={T} y2={B} stroke={colors.accent} strokeWidth={2} />
        <Circle cx={x(state.time)} cy={y(Math.min(22, g))} r={6} fill={colors.primary} stroke={colors.surface} strokeWidth={2} />
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, END]} xText={(v) => `${Math.round(v)} min`} series={[
          { name: 'This person', color: colors.primary, at: (v) => valueAt(pts(state.curve), v), text: mmol },
          { name: 'Healthy', color: colors.textTertiary, at: (v) => valueAt(pts(state.normal), v), text: mmol },
        ]} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'This person', color: colors.primary },
          { label: 'Healthy person', color: colors.textTertiary, dashed: true },
        ]}
      />}
    </View>
  );
}
