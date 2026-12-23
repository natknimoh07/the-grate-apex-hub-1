import { View } from 'react-native';
import { Line, Path, Rect } from 'react-native-svg';

import { CONDITIONS, PHASES, type MenstrualState } from '@/data/simulations/menstrual-cycle';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { rounded } from '../organ-frames';
import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, linear, ReadOff, YTitle, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

const LAPTOP = { W: 400, H: 236, L: 40, R: 14, T: 50, B: 196 };
const PHONE = { W: PHONE_W, H: 184, L: 34, R: 10, T: 42, B: 146 };

// The uterus thickens with its endometrium and reddens as it is shed; the ovary glows with its
// hormones. Below, the four hormones across the cycle (each scaled to its own peak).
export function MenstrualCycleGraphic({ state }: GraphicProps<MenstrualState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const r = state.readouts;
  const x = linear([1, 28], [L, W - R]);
  const y = linear([0, 1.05], [B, T]);
  const line = (v: number[]) => {
    const max = Math.max(...v);
    return v.map((k, i) => `${i ? 'L' : 'M'}${x(1 + i * 0.5).toFixed(1)} ${y(k / max).toFixed(1)}`).join(' ');
  };
  const shedding = state.phase === 0 ? 1 : 0;
  const frame = {
    move: { uterus: rounded(0.95 + state.endometrium / 120, 0.01) },
    glow: { uterus: shedding ? 0.7 : 0, ovaryR: rounded(Math.min(1, (r.e2 / 400) * 0.5 + (r.p4 / 1000) * 0.5), 0.05) },
    glowColor: { uterus: '#ff2a1a', ovaryR: r.p4 > 300 ? '#ffd23a' : '#ffcf5a' },
  };
  const bands: [number, number, string][] = [
    [1, 5, PHASES[0]],
    [5, 14, PHASES[1]],
    [14, 26, PHASES[2]],
    [26, 28, ''],
  ];
  const hormones = [
    { id: 'fsh', name: 'FSH', from: 'pituitary', color: colors.primary, v: state.curves.fsh, dashed: true },
    { id: 'lh', name: 'LH', from: 'pituitary', color: colors.error, v: state.curves.lh, dashed: true },
    { id: 'estradiol', name: 'Estradiol', from: 'ovary', color: colors.success, v: state.curves.e2, dashed: false },
    { id: 'progesterone', name: 'Progesterone', from: 'ovary', color: colors.warning, v: state.curves.p4, dashed: false },
  ];
  const share = (v: number[]) => (day: number) => {
    const at = Math.min(v.length - 1, Math.max(0, (day - 1) * 2));
    const i = Math.min(v.length - 2, Math.floor(at));
    return (v[i] + (v[i + 1] - v[i]) * (at - i)) / Math.max(...v);
  };
  const organ = <Organ3D scene="female" frame={frame} height={250} label={`Day ${state.day}, ${PHASES[state.phase].toLowerCase()} phase (${CONDITIONS[state.condition].toLowerCase()}): endometrium ${r.endometrium.toFixed(1)} mm.`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          <Fact label={`Day ${state.day}: ${PHASES[state.phase].toLowerCase()}`} />
          {hormones.map((h) => <Fact key={h.id} label={h.name} line={h.color} dashed={h.dashed} />)}
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label={`FSH, LH, estradiol and progesterone over the cycle; now day ${state.day}.`} readable>
        <Axes x={x} y={y} xTicks={[1, 7, 14, 21, 28]} yTicks={[0, 0.5, 1]} yText={(v) => String(v * 100)} left={L} right={W - R} top={T} bottom={B} xLabel="Day of the cycle (day 1 = first day of bleeding)" yLabel="" />
        <YTitle text="Each hormone, % of its own peak" />
        <Part id="phases fsh lh estradiol progesterone">
          {bands.map(([a, b, label], i) => (
            <Rect key={i} x={x(a) + (i ? 1 : 0)} y={T - 22} width={x(b) - x(a) - (i ? 1 : 0)} height={18} rx={3} fill={i === 0 ? colors.errorSubtle : i === 2 ? colors.warningSubtle : colors.primarySubtle} />
          ))}
          {bands.map(([a, b, label], i) => (label ? <SvgText key={`c${i}`} x={(x(a) + x(b)) / 2} y={T - 9} fontSize={11.5} fontWeight="700" fill={colors.textSecondary} textAnchor="middle">{i === 0 ? 'Bleed' : label}</SvgText> : null))}
        </Part>
        <Spotlight id="phases"><Line x1={x(14)} x2={x(14)} y1={T} y2={B} stroke={colors.text} strokeWidth={2} strokeDasharray="4 3" /></Spotlight>
        {hormones.map((h) => (
          <Part key={h.id} id={h.id}><Path d={line(h.v)} stroke={h.color} strokeWidth={2.5} strokeDasharray={h.dashed ? '6 4' : undefined} fill="none" strokeLinejoin="round" /></Part>
        ))}
        <Line x1={x(state.day)} x2={x(state.day)} y1={T} y2={B} stroke={colors.accent} strokeWidth={2.5} />
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[1, 28]} xText={(v) => `Day ${Math.round(v)}`} series={hormones.map((h) => ({ name: h.name, color: h.color, at: share(h.v), text: (v: number) => `${Math.round(v * 100)}%` }))} />
      </Canvas>
      {phone ? null : <Legend items={hormones.map((h) => ({ label: `${h.name} (${h.from})`, color: h.color, dashed: h.dashed }))} />}
    </View>
  );
}
