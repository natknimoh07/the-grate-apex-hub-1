import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';

import type { BasalState } from '@/data/simulations/basal-ganglia';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { rounded } from '../organ-frames';
import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, linear, pathOf, ReadOff, valueAt, type GraphicProps } from './shared';

const LAPTOP = { W: 400, H: 216, L: 28, R: 14, T: 28, B: 176 };
const PHONE = { W: PHONE_W, H: 178, L: 24, R: 10, T: 26, B: 138 };
const TRACE_T = 4; // seconds of movement drawn

// Hand position while trying to make one smooth movement from 0 to 1.
export function handTrace(s: BasalState): [number, number][] {
  const delay = Math.max(0, (s.brake - 100) / 100) * 1.2; // trouble starting
  const duration = 1.2 / (s.speed / 100);
  const points: [number, number][] = [];
  for (let i = 0; i <= 200; i++) {
    const t = (TRACE_T * i) / 200;
    const progress = Math.min(1, Math.max(0, (t - delay) / duration));
    const smooth = progress * progress * (3 - 2 * progress);
    const tremor = (s.rigidity / 100) * 0.06 * Math.sin(2 * Math.PI * 5 * t);
    const unwanted = (s.involuntary / 100) * (0.22 * Math.sin(2.3 * t) + 0.16 * Math.sin(5.1 * t + 1) + 0.1 * Math.sin(9.7 * t + 2));
    points.push([t, smooth + tremor + unwanted]);
  }
  return points;
}

export function BasalGangliaGraphic({ state, baseline, time, reduceMotion }: GraphicProps<BasalState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const x = linear([0, TRACE_T], [L, W - R]);
  const y = linear([-0.5, 1.5], [B, T]);
  const trace = handTrace(state);
  const changed = baseline.dopamine !== state.dopamine || baseline.striatum !== state.striatum || baseline.stn !== state.stn;
  const loop = TRACE_T + 1;
  const t = reduceMotion ? TRACE_T : Math.min(TRACE_T, ((time % loop) + loop) % loop);
  const dot = trace[Math.round((t / TRACE_T) * 200)];

  // the real basal nuclei inside a see-through brain: the striatum (caudate, putamen) glows with
  // its activity, the midbrain (substantia nigra) with its dopamine, the subthalamic nucleus with
  // its drive, and the thalamus dims as the pallidal brake on it rises
  const g = (v: number) => rounded(Math.max(0, Math.min(1, v)), 0.05);
  const organ = {
    glow: { caudate: g((state.striatalActivity - 60) / 120), putamen: g((state.striatalActivity - 60) / 120), midbrain: g(state.dopamine / 140), subthalamic: g(state.stn / 140), pallidus: g((state.brake - 60) / 120), thalamus: g((180 - state.brake) / 200) },
    glowColor: { caudate: '#ff8a6a', putamen: '#ff8a6a', midbrain: '#ffd25a', subthalamic: '#ffd25a', pallidus: '#ff5a4a', thalamus: '#9fd0ff' },
    color: { caudate: state.striatum < 80 ? '#8f8580' : '#c98a7a', midbrain: state.dopamine < 60 ? '#a39a96' : '#6f5f5c' },
  };

  const still = Math.max(0, (state.brake - 100) / 100) * 1.2; // the wait before the hand moves
  const picture = <Organ3D scene="brain-deep" frame={organ} label={`Basal nuclei: dopamine ${Math.round(state.dopamine)}%, striatal activity ${Math.round(state.striatalActivity)}%, brake on the thalamus ${Math.round(state.brake)}%`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={picture}>
          <Fact label="Brake" value={`${Math.round(state.brake)}% of normal`} />
          <Fact label="Hand" line={colors.primary} />
          {changed ? <Fact label="Before" line={colors.textTertiary} dashed /> : null}
          <Fact label="The place to reach (B)" line={colors.success} dashed />
        </OrganRow>
      ) : picture}
      <Canvas width={W} height={H} label={`Brake ${Math.round(state.brake)}% of normal. Speed ${Math.round(state.speed)}%, rigidity ${Math.round(state.rigidity)}%, unwanted movements ${Math.round(state.involuntary)}%.`} readable>
        <Axes x={x} y={y} xTicks={[0, 1, 2, 3, 4]} yTicks={[0, 1]} yText={(v) => (v ? 'B' : 'A')} left={L} right={W - R} top={T} bottom={B} xLabel="Time (s)" yLabel="Where the hand is: moving from A to B" />
        <Spotlight id="wait"><Rect x={x(0)} y={T} width={x(still) - x(0)} height={B - T} fill={colors.warningSubtle} /></Spotlight>
        <Part id="target move"><Line x1={L} x2={W - R} y1={y(1)} y2={y(1)} stroke={colors.success} strokeWidth={1.8} strokeDasharray="6 4" /></Part>
        <Part id="move wait extra">
          {changed ? <Path d={pathOf(handTrace(baseline), x, y)} stroke={colors.textTertiary} strokeWidth={2} strokeDasharray="5 4" fill="none" /> : null}
          <Path d={pathOf(trace, x, y)} stroke={colors.primary} strokeWidth={2.8} fill="none" strokeLinejoin="round" />
        </Part>
        {dot ? <Circle cx={x(dot[0])} cy={y(dot[1])} r={6} fill={colors.accent} stroke={colors.surface} strokeWidth={2} /> : null}
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, TRACE_T]} xText={(v) => `${v.toFixed(1)} s`} series={[{ name: 'Hand', color: colors.primary, at: (v) => valueAt(trace, v), text: (v) => `${Math.round(v * 100)}% of the way` }]} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'Hand', color: colors.primary },
          ...(changed ? [{ label: 'Before', color: colors.textTertiary, dashed: true }] : []),
          { label: 'The place to reach (B)', color: colors.success, dashed: true },
        ]}
      />}
    </View>
  );
}
