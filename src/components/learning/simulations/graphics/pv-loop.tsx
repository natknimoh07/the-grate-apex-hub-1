import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';

import { edpvr, type PvState } from '@/data/simulations/pv-loop';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { heartFrame, rounded } from '../organ-frames';

import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { along, Axes, BeatBar, Canvas, Legend, linear, locate, pathOf, ReadOff, StatusRow, YTitle, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

const LAPTOP = { W: 400, H: 300, L: 40, R: 14, T: 52, B: 256 };
const PHONE = { W: PHONE_W, H: 184, L: 34, R: 14, T: 44, B: 144 };

const PHASE_IDS = { Filling: 'filling', 'Isovolumetric contraction': 'squeeze', Ejection: 'ejection', 'Isovolumetric relaxation': 'relaxing' } as const;

export function PvLoopGraphic({ state, baseline, time, reduceMotion }: GraphicProps<PvState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const x = linear([0, 200], [L, W - R]);
  const y = linear([0, 160], [B, T]);
  const loopPath = (s: PvState) =>
    pathOf(
      s.segments.flatMap((segment) => segment.points.map(([v, p]) => [v, Math.min(160, p)] as [number, number])),
      x,
      y,
      true
    );

  let filling = '';
  for (let v = 10; v <= 200; v += 2) {
    const p = edpvr(v);
    if (p > 160) break;
    filling += `${v === 10 ? 'M' : 'L'}${x(v).toFixed(1)} ${y(p).toFixed(1)} `;
  }
  const vTop = Math.min(200, 10 + 160 / state.ees);

  const { segment, fraction, t } = locate(state.segments, time);
  const [dv, dp] = along(segment.points, fraction);
  const bracketY = T - 12;
  const phasePath = (name: string) => pathOf(state.segments.filter((s) => s.phase === name).flatMap((s) => s.points), x, y);
  const frame = heartFrame({ lv: rounded((dv - state.esv) / Math.max(1, state.edv - state.esv)), pressure: rounded(Math.min(1, dp / 140)), la: dv >= state.edv - 2 ? 0 : 1 });

  const organ = <Organ3D scene="heart" frame={frame} label={`The heart: left ventricle at ${Math.round(dv)} mL and ${Math.round(dp)} mmHg`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          {phone === 'small' && !reduceMotion ? <Fact label={segment.phase} /> : null}
          <Fact label="This beat" line={colors.primary} />
          {loopPath(baseline) !== loopPath(state) ? <Fact label="Before" line={colors.textTertiary} dashed /> : null}
          <Fact label="Contractility line" line={colors.accentText} dashed />
          <Fact label="Filling curve" line={colors.success} />
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label={`Pressure–volume loop. Stroke volume ${Math.round(state.sv)} mL.`} readable>
        <Axes x={x} y={y} xTicks={[0, 50, 100, 150, 200]} yTicks={phone ? [0, 80, 160] : [0, 40, 80, 120, 160]} left={L} right={W - R} top={T} bottom={B} xLabel="Left ventricular volume (mL)" />
        <YTitle text="Pressure (mmHg)" />
        <Part id="curve"><Path d={filling} stroke={colors.success} strokeWidth={2.2} fill="none" /></Part>
        <Part id="contractility"><Line x1={x(10)} y1={y(0)} x2={x(vTop)} y2={y(state.ees * (vTop - 10))} stroke={colors.accentText} strokeWidth={2} strokeDasharray="2 4" strokeLinecap="round" /></Part>
        <Part id="width filling squeeze ejection relaxing">
        <Path d={loopPath(baseline)} stroke={colors.textTertiary} strokeWidth={1.8} strokeDasharray="5 4" fill="none" />
        <Path d={loopPath(state)} stroke={colors.primary} strokeWidth={3} fill={colors.primarySubtle} fillOpacity={0.7} strokeLinejoin="round" />
        {state.opened ? (
          <>
            <Line x1={x(state.esv)} x2={x(state.esv)} y1={bracketY} y2={y(state.pes)} stroke={colors.primaryText} strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
            <Line x1={x(state.edv)} x2={x(state.edv)} y1={bracketY} y2={y(state.diastolic)} stroke={colors.primaryText} strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
            <Path d={`M${x(state.esv)} ${bracketY + 5}V${bracketY}H${x(state.edv)}V${bracketY + 5}`} stroke={colors.primaryText} strokeWidth={2} fill="none" />
            <Rect x={(x(state.esv) + x(state.edv)) / 2 - 42} y={bracketY - 12} width={84} height={18} rx={9} fill={colors.surface} />
            <SvgText x={(x(state.esv) + x(state.edv)) / 2} y={bracketY + 2} fontSize={13} fontWeight="900" fill={colors.primaryText} textAnchor="middle">
              {`SV ${Math.round(state.sv)} mL`}
            </SvgText>
          </>
        ) : null}
        </Part>
        {(['Filling', 'Isovolumetric contraction', 'Ejection', 'Isovolumetric relaxation'] as const).map((name) => (
          <Spotlight key={name} id={PHASE_IDS[name]}><Path d={phasePath(name)} stroke={colors.accent} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Spotlight>
        ))}
        {!reduceMotion ? <Circle cx={x(dv)} cy={y(Math.min(160, dp))} r={7} fill={colors.accent} stroke={colors.surface} strokeWidth={2.5} /> : null}
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, 200]} xText={(v) => `${Math.round(v)} mL`} yText={(p) => `${Math.round(p)} mmHg`} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'This beat', color: colors.primary },
          ...(loopPath(baseline) !== loopPath(state) ? [{ label: 'Before', color: colors.textTertiary, dashed: true }] : []),
          { label: 'Contractility line', color: colors.accentText, dashed: true },
          { label: 'Filling curve', color: colors.success },
        ]}
      />}
      {!reduceMotion && phone !== 'small' ? (
        <StatusRow
          title={segment.phase}
          chips={[
            { label: `Mitral ${segment.mitral ? 'open' : 'shut'}`, on: segment.mitral },
            { label: `Aortic ${segment.aortic ? 'open' : 'shut'}`, on: segment.aortic },
          ]}
        />
      ) : null}
      {phone === 'small' ? null : <BeatBar systole={state.systole} diastole={state.diastole} cursor={reduceMotion ? undefined : timeInBeat(t, state)} />}
    </View>
  );
}

// The loop starts at isovolumetric contraction; the bar starts at systole too.
function timeInBeat(t: number, state: PvState) {
  return Math.min(state.beat, t);
}
