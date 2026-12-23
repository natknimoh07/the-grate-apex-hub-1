import { View } from 'react-native';
import { Circle, Path, Rect } from 'react-native-svg';

import { autoregulated, co2Factor, PLATEAU_HIGH, PLATEAU_LOW, type CerebralState } from '@/data/simulations/cerebral-flow';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { rounded } from '../organ-frames';

import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, linear, pathOf, ReadOff, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

const LAPTOP = { W: 400, H: 290, L: 40, R: 14, T: 44, B: 240 };
const PHONE = { W: PHONE_W, H: 180, L: 34, R: 14, T: 28, B: 140 };

export function CerebralFlowGraphic({ state, baseline }: GraphicProps<CerebralState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const x = linear([0, 200], [L, W - R]);
  const y = linear([0, 200], [B, T]);
  const curve = (factor: number) => {
    const points: [number, number][] = [];
    for (let cpp = 0; cpp <= 200; cpp += 2) points.push([cpp, Math.min(200, autoregulated(cpp) * factor)]);
    return pathOf(points, x, y);
  };
  const point = (s: CerebralState) => [x(Math.max(0, Math.min(200, s.cpp))), y(Math.min(200, s.flow))] as const;
  const [cx, cy] = point(state);
  const [bx, by] = point(baseline);
  const changedCo2 = Math.abs(state.co2 - 40) > 0.5;
  // the brain's arteries glow with the flow through them; a starved brain turns pale and grey
  const flow = Math.max(0, Math.min(1.6, state.flow / 100));
  const frame = {
    glow: { arteries: rounded(0.15 + 0.5 * Math.min(1, flow / 1.4), 0.05) },
    glowColor: { arteries: '#ff6a4a' },
    color: { brain: flow < 0.6 ? '#b9b7c9' : flow > 1.3 ? '#e6a4a0' : '#ddb5b0' },
  };

  const organ = <Organ3D scene="brain-arteries" frame={frame} label={`The brain and its arteries: blood flow ${Math.round(state.flow)}% of normal`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          <Fact label="ICP" value={`${Math.round(state.icp)} mmHg`} />
          <Fact label="PCO₂" value={`${Math.round(state.co2)} mmHg`} />
          {changedCo2 ? <Fact label="At PCO₂ 40" line={colors.textTertiary} dashed /> : null}
          {state.cushing ? <Fact label="Cushing’s reflex active" tone="warning" /> : <Fact label="Perfusion = mean BP − ICP" />}
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label={`Cerebral blood flow ${Math.round(state.flow)}% of normal at a perfusion pressure of ${Math.round(state.cpp)} mmHg.`} readable>
        <Axes x={x} y={y} xTicks={[0, 50, 100, 150, 200]} yTicks={phone ? [0, 100, 200] : [0, 50, 100, 150, 200]} left={L} right={W - R} top={T} bottom={B} xLabel={phone ? 'Perfusion pressure (mmHg)' : 'Perfusion pressure = mean BP − ICP (mmHg)'} yLabel="Flow (% of normal)" />
        <Part id="plateau">
        <Rect x={x(PLATEAU_LOW)} y={T} width={x(PLATEAU_HIGH) - x(PLATEAU_LOW)} height={B - T} fill={colors.successSubtle} opacity={0.6} />
        <SvgText x={(x(PLATEAU_LOW) + x(PLATEAU_HIGH)) / 2} y={T + 16} fontSize={phone ? 12 : 11} fontWeight="800" fill={colors.successText} textAnchor="middle">
          {phone ? 'Autoregulation' : 'Autoregulation range'}
        </SvgText>
        </Part>
        <Spotlight id="low"><Rect x={L} y={T} width={x(PLATEAU_LOW) - L} height={B - T} fill={colors.errorSubtle} /></Spotlight>
        <Spotlight id="high"><Rect x={x(PLATEAU_HIGH)} y={T} width={W - R - x(PLATEAU_HIGH)} height={B - T} fill={colors.warningSubtle} /></Spotlight>
        <Part id="plateau low high co2">
        {changedCo2 ? <Path d={curve(1)} stroke={colors.textTertiary} strokeWidth={2} strokeDasharray="5 4" fill="none" /> : null}
        <Path d={curve(co2Factor(state.co2))} stroke={colors.primary} strokeWidth={3} fill="none" />
        </Part>
        {Math.abs(bx - cx) > 1 || Math.abs(by - cy) > 1 ? <Circle cx={bx} cy={by} r={6} fill="none" stroke={colors.textTertiary} strokeWidth={2} /> : null}
        <Circle cx={cx} cy={cy} r={8} fill={colors.accent} stroke={colors.surface} strokeWidth={2.5} />
        {state.cushing && !phone ? (
          <>
            <Rect x={L + 8} y={B - 34} width={170} height={22} rx={11} fill={colors.warningSubtle} />
            <SvgText x={L + 93} y={B - 19} fontSize={12} fontWeight="900" fill={colors.warningText} textAnchor="middle">
              Cushing’s reflex active
            </SvgText>
          </>
        ) : null}
        {phone ? null : <SvgText x={W - R} y={T - 16} fontSize={12} fontWeight="800" fill={colors.textSecondary} textAnchor="end">
          {`ICP ${Math.round(state.icp)} · PCO₂ ${Math.round(state.co2)} mmHg`}
        </SvgText>}
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, 200]} xText={(v) => `${Math.round(v)} mmHg`} series={[{ name: 'Flow', color: colors.primary, at: (v) => Math.min(200, autoregulated(v) * co2Factor(state.co2)), text: (v) => `${Math.round(v)}%` }]} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: `Flow curve at PCO₂ ${Math.round(state.co2)}`, color: colors.primary },
          ...(changedCo2 ? [{ label: 'At PCO₂ 40', color: colors.textTertiary, dashed: true }] : []),
          ...(Math.abs(bx - cx) > 1 || Math.abs(by - cy) > 1 ? [{ label: 'Before (open circle)', color: colors.textTertiary }] : []),
        ]}
      />}
    </View>
  );
}
