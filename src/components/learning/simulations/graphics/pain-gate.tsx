import { View } from 'react-native';
import { Circle, Line, Path } from 'react-native-svg';

import { SPAN, type PainState } from '@/data/simulations/pain-gate';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { rounded } from '../organ-frames';
import { Part, useGraphView } from './graph-view';
import { Tag } from './kit';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, linear, pathOf, ReadOff, valueAt, type GraphicProps } from './shared';

const LAPTOP = { W: 400, H: 256, L: 40, R: 14, T: 28, B: 190 };
const PHONE = { W: PHONE_W, H: 180, L: 32, R: 10, T: 28, B: 140 };

export function PainGateGraphic({ state, baseline }: GraphicProps<PainState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const { only } = useGraphView();
  const x = linear([0, SPAN], [L, W - R]);
  const y = linear([0, 100], [B, T]);
  const clampY = (v: number) => y(Math.min(100, v));
  const total = (s: PainState) => s.fastTrace.map(([t, v], i) => [t, Math.min(100, v + s.slowTrace[i][1])] as [number, number]);
  const changed = Math.abs(baseline.factor - state.factor) > 1e-6 || baseline.fastTrace[0][1] !== state.fastTrace[0][1];
  const cursor = x(Math.min(SPAN, state.t));
  const open = state.factor;

  // the real spinal cord: the dorsal horn glows where the gate is worked, and the spinothalamic
  // tracts glow with the pain signal sent up to the brain
  const pain = Math.min(1, (state.fast + state.slow) / 100);
  const organ = {
    glow: { dorsal: rounded(0.3 + 0.5 * (1 - open), 0.05), st: rounded(pain * open, 0.05) },
    glowColor: { dorsal: '#9fd0ff', st: '#ff5a3a' },
  };

  const cord = <Organ3D scene="cord" frame={organ} label={`The spinal cord: ${Math.round(open * 100)}% of the pain signal passes the dorsal horn`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={cord}>
          <Fact label="Getting through:" value={`${Math.round(open * 100)}%`} tone={open < 0.999 ? 'success' : 'error'} />
          <Fact label="Fast pain (Aδ)" line={colors.primary} />
          <Fact label="Slow pain (C)" line={colors.warning} />
          {changed ? <Fact label="Total before" line={colors.textTertiary} dashed /> : null}
        </OrganRow>
      ) : cord}
      <Canvas width={W} height={H} label={`${state.t.toFixed(1)} s after the injury: fast pain ${Math.round(state.fast)}, slow pain ${Math.round(state.slow)}; ${Math.round(open * 100)}% of the pain signal gets through.`} readable>
        <Axes x={x} y={y} xTicks={[0, 5, 10, 15, 20]} yTicks={[0, 50, 100]} left={L} right={W - R} top={T} bottom={B} xLabel="Seconds after the injury" yLabel="Pain felt (0 to 100)" />
        <Part id="gate">
        {changed ? <Path d={pathOf(total(baseline), x, y)} stroke={colors.textTertiary} strokeWidth={2} strokeDasharray="5 4" fill="none" /> : null}
        </Part>
        <Part id="fast gate"><Path d={pathOf(state.fastTrace.map(([t, v]) => [t, Math.min(100, v)]), x, y)} stroke={colors.primary} strokeWidth={3} fill="none" /></Part>
        <Part id="slow gate"><Path d={pathOf(state.slowTrace.map(([t, v]) => [t, Math.min(100, v)]), x, y)} stroke={colors.warning} strokeWidth={3} fill="none" /></Part>
        <Line x1={cursor} x2={cursor} y1={T} y2={B} stroke={colors.accent} strokeWidth={2} />
        <Circle cx={cursor} cy={clampY(state.fast)} r={6} fill={colors.primary} stroke={colors.surface} strokeWidth={2} />
        <Circle cx={cursor} cy={clampY(state.slow)} r={6} fill={colors.warning} stroke={colors.surface} strokeWidth={2} />

        {phone || only ? null : <Tag x={W / 2} y={B + 52} text={`Pain signal getting through: ${Math.round(open * 100)}%${state.factor < 0.999 ? ' (turned down)' : ''}`} size={10} tone={open < 0.999 ? 'success' : 'error'} />}
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, SPAN]} xText={(v) => `${v.toFixed(1)} s`} series={[
          { name: 'Fast pain', color: colors.primary, at: (v) => Math.min(100, valueAt(state.fastTrace, v)), text: (v) => String(Math.round(v)) },
          { name: 'Slow pain', color: colors.warning, at: (v) => Math.min(100, valueAt(state.slowTrace, v)), text: (v) => String(Math.round(v)) },
        ]} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'Fast pain (Aδ)', color: colors.primary },
          { label: 'Slow pain (C, substance P)', color: colors.warning },
          ...(changed ? [{ label: 'Total before', color: colors.textTertiary, dashed: true }] : []),
        ]}
      />}
    </View>
  );
}
