import { View } from 'react-native';
import { Circle, G, Line, Path, Rect } from 'react-native-svg';

import { ARTERIAL, CARRIERS, saturationAt, TISSUE, type DissociationState } from '@/data/simulations/o2-dissociation';
import { useTheme } from '@/hooks/use-theme';

import { RedCell } from './anatomy/cells';
import { Part, Spotlight, useGraphView } from './graph-view';
import { Caption, Tag } from './kit';
import { Fact, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, linear, pathOf, ReadOff, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

const LAPTOP = { W: 400, H: 236, L: 40, R: 14, T: 30, B: 196 };
const PHONE = { W: PHONE_W, H: 178, L: 32, R: 10, T: 26, B: 138 };
const CELLS_W = 400;

function curve(s: DissociationState): [number, number][] {
  const pts: [number, number][] = [];
  for (let p = 0; p <= 150; p += 2) pts.push([p, saturationAt(p, s.p50, s.hill) * s.available * 100]);
  return pts;
}

// The lecture's dissociation curve, under the red cells themselves:
// leaving the lungs, at the chosen PO₂, and in the tissues — each coloured
// by how much O₂ its haemoglobin holds (cherry red with CO).
export function O2DissociationGraphic({ state, baseline, time, reduceMotion }: GraphicProps<DissociationState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { only } = useGraphView();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const x = linear([0, 150], [L, W - R]);
  const y = linear([0, 100], [B, T]);
  const sat = (p: number) => saturationAt(p, state.p50, state.hill) * state.available;
  const changed = Math.abs(baseline.p50 - state.p50) > 0.05 || baseline.available !== state.available;
  const co = 1 - state.available;
  const t = reduceMotion ? 0 : time;
  const groups = [
    { label: `Lungs · ${ARTERIAL}`, p: ARTERIAL, cx: 72 },
    { label: `Now · ${Math.round(state.po2)}`, p: state.po2, cx: 200 },
    { label: `Tissues · ${TISSUE}`, p: TISSUE, cx: 328 },
  ];

  const cells = (
    <Canvas width={CELLS_W} height={phone === 'small' ? 78 : 118} label="Red cells leaving the lungs, at the chosen PO₂ and in the tissues, coloured by the oxygen they hold.">
      {groups.map((g, gi) => (
        <G key={g.label}>
          {[0, 1, 2, 3, 4].map((k) => {
            const ang = (k / 5) * Math.PI * 2 + gi + t * 0.4;
            return <RedCell key={k} x={g.cx + Math.cos(ang) * 24 * (k % 2 ? 1 : 0.55)} y={38 + Math.sin(ang) * 16 * (k % 2 ? 1 : 0.55)} r={15} sat={sat(g.p)} co={co} tilt={ang} />;
          })}
          {phone === 'small' ? null : <Tag x={g.cx} y={84} text={g.label} size={phone ? 15 : 11} tone={gi === 1 ? 'primary' : gi === 0 ? 'success' : 'warning'} />}
          {phone === 'small' ? null : <Caption x={g.cx} y={112} anchor="middle" text={`${Math.round(sat(g.p) * 100)}% saturated`} tone="secondary" size={phone ? 14 : 11} />}
        </G>
      ))}
    </Canvas>
  );
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {only ? null : cells}
      {phone === 'small' && !only ? (
        <View style={{ flexDirection: 'row' }}>
          {groups.map((g) => (
            <View key={g.label} style={{ flex: 1, alignItems: 'center' }}>
              <Fact label={g.label} />
              <Fact label={`${Math.round(sat(g.p) * 100)}% full`} />
            </View>
          ))}
        </View>
      ) : null}
      <Canvas width={W} height={H} label={`${CARRIERS[state.carrier]}: P50 ${state.p50.toFixed(1)} mmHg; at PO₂ ${Math.round(state.po2)} mmHg saturation is ${Math.round(state.readouts.sat)}%.`} readable>
        <Axes x={x} y={y} xTicks={phone ? [0, 50, 100, 150] : [0, 25, 50, 75, 100, 125, 150]} yTicks={[0, 25, 50, 75, 100]} left={L} right={W - R} top={T} bottom={B} xLabel="PO₂: oxygen pressure around the blood (mmHg)" yLabel="Haemoglobin filled with O₂ (%)" />
        <Spotlight id="flat"><Rect x={x(60)} y={T} width={x(150) - x(60)} height={B - T} fill={colors.successSubtle} /></Spotlight>
        <Spotlight id="steep"><Rect x={x(10)} y={T} width={x(60) - x(10)} height={B - T} fill={colors.warningSubtle} /></Spotlight>
        <Part id="unload flat steep">
          <Line x1={x(TISSUE)} x2={x(TISSUE)} y1={T} y2={B} stroke={colors.warning} strokeWidth={1.8} strokeDasharray="6 4" />
          <Line x1={x(ARTERIAL)} x2={x(ARTERIAL)} y1={T} y2={B} stroke={colors.success} strokeWidth={1.8} strokeDasharray="6 4" />
          <SvgText x={x(TISSUE) + 5} y={B - 8} fontSize={12} fontWeight="800" fill={colors.warningText}>Tissues</SvgText>
          <SvgText x={x(ARTERIAL) + 5} y={B - 8} fontSize={12} fontWeight="800" fill={colors.successText}>Lungs</SvgText>
        </Part>
        <Part id="flat steep unload p50 shift">
          {changed ? <Path d={pathOf(curve(baseline), x, y)} stroke={colors.textTertiary} strokeWidth={2} strokeDasharray="5 4" fill="none" /> : null}
          <Path d={pathOf(curve(state), x, y)} stroke={colors.error} strokeWidth={3} fill="none" strokeLinejoin="round" />
        </Part>
        <Spotlight id="unload">
          <Path d={`M${x(ARTERIAL)} ${y(sat(ARTERIAL) * 100)}H${x(TISSUE)}V${y(sat(TISSUE) * 100)}`} stroke={colors.text} strokeWidth={3} fill="none" strokeLinejoin="round" />
        </Spotlight>
        <Spotlight id="p50">
          <Path d={`M${L} ${y(50 * state.available)}H${x(state.p50)}V${B}`} stroke={colors.text} strokeWidth={2.5} strokeDasharray="5 3" fill="none" />
        </Spotlight>
        <Circle cx={x(state.po2)} cy={y(state.readouts.sat)} r={6} fill={colors.error} stroke={colors.surface} strokeWidth={2} />
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, 150]} xText={(v) => `PO₂ ${Math.round(v)} mmHg`} series={[{ name: 'Filled', color: colors.error, at: (v) => sat(v) * 100, text: (v) => `${Math.round(v)}%` }]} />
      </Canvas>
      <Legend
        items={[
          { label: `${CARRIERS[state.carrier]}, P50 ${state.p50.toFixed(1)}`, color: colors.error },
          ...(changed ? [{ label: 'Before', color: colors.textTertiary, dashed: true }] : []),
        ]}
      />
    </View>
  );
}
