import { View } from 'react-native';
import { Circle, G, Line, Path, Rect } from 'react-native-svg';

import { CYCLE_PHASES, phaseAt, type CycleState } from '@/data/simulations/cardiac-cycle';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { heartFrame, rounded } from '../organ-frames';

import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, BeatBar, Canvas, Legend, linear, pathOf, ReadOff, StatusRow, valueAt, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

// BAND: the phase band at the top.
const LAPTOP = { W: 400, H: 336, L: 40, R: 12, BAND: 26, P_TOP: 48, P_BOTTOM: 186, B: 0, V_TOP: 220, V_BOTTOM: 296 };
const PHONE = { W: PHONE_W, H: 196, L: 32, R: 8, BAND: 14, P_TOP: 37, P_BOTTOM: 105, B: 0, V_TOP: 134, V_BOTTOM: 174 };

const SHORT = ['Atrial', 'IVC', 'Ejection', 'IVR', 'Filling'];

export function CardiacCycleGraphic({ state, values, time, reduceMotion }: GraphicProps<CycleState>) {
  const colors = useTheme();
  const phone = usePhone();
  const size = useGraphSize(LAPTOP, PHONE, 80);
  const { W, H, L, R, BAND, P_TOP } = size;
  const more = size.B; // extra room (enlarged): shared by the two graphs
  const [P_BOTTOM, V_TOP, V_BOTTOM] = [size.P_BOTTOM + more * 0.65, size.V_TOP + more * 0.65, size.V_BOTTOM + more];
  const paused = values.paused === 1 || reduceMotion;
  const moment = paused ? state.moment : ((time % state.beat) + state.beat) % state.beat;
  const x = linear([0, state.beat], [L, W - R]);
  const yP = linear([0, 130], [P_BOTTOM, P_TOP]);
  const yV = linear([40, 140], [V_BOTTOM, V_TOP]);
  const phase = phaseAt(moment, state.bounds);
  const info = CYCLE_PHASES[phase];
  const series = (key: 'lv' | 'ao' | 'la') => pathOf(state.samples.map((s) => [s.t, s[key]] as [number, number]), x, yP);
  const volume = pathOf(state.samples.map((s) => [s.t, s.volume] as [number, number]), x, yV);
  const at = (key: 'lv' | 'ao' | 'la' | 'volume') => (t: number) => valueAt(state.samples.map((s) => [s.t, s[key]] as [number, number]), t);
  const step = state.beat > 0.9 ? 0.2 : 0.1;
  const times = Array.from({ length: Math.floor(state.beat / step + 0.02) + 1 }, (_, i) => Math.round(i * step * 10) / 10);
  const mmHg = (v: number) => `${Math.round(v)} mmHg`;
  const active = (window: { start: number; end: number }) =>
    window.start <= window.end ? moment >= window.start && moment < window.end : moment >= window.start || moment < window.end;
  const nearest = state.samples.reduce((best, s) => (Math.abs(s.t - moment) < Math.abs(best.t - moment) ? s : best), state.samples[0]);

  // the real heart beats with the model: chambers fill and squeeze, the ventricle glows with its
  // pressure, and the conduction system's wave shows as a glow over the atria, then the ventricles
  const atrialWave = state.conduction.slice(0, 2).some(active) ? 1 : 0;
  const ventricularWave = state.conduction.slice(3).some(active) ? 1 : 0;
  const frame = heartFrame({
    lv: rounded((nearest.volume - state.esv) / Math.max(1, state.edv - state.esv)),
    la: phase === 0 ? 0 : 1,
    pressure: rounded(nearest.lv / 130),
    atria: atrialWave,
    ventricles: ventricularWave,
  });

  const organ = <Organ3D scene="heart" frame={frame} label={`The heart in ${info.name.toLowerCase()}`} />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          {phone === 'small' ? <Fact label={info.name} /> : null}
          <Fact label="Left ventricle" line={colors.primary} />
          <Fact label="Aorta" line={colors.textSecondary} dashed />
          <Fact label="Left atrium" line={colors.accentText} />
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label={`One heartbeat at ${Math.round(values.hr)} per minute. Now: ${info.name}.`} readable>
        <Part id="phases ventricle aorta atrium volume valves">{CYCLE_PHASES.map((p, i) => {
          const x0 = x(state.bounds[i]);
          const x1 = x(state.bounds[i + 1]);
          return (
            <G key={p.name}>
              <Rect x={x0 + 1} y={4} width={Math.max(0, x1 - x0 - 2)} height={BAND - 6} rx={4} fill={p.systole ? colors.primary : colors.primarySubtle} opacity={i === phase ? 1 : 0.55} />
              {!phone && x1 - x0 > 30 ? (
                <SvgText x={(x0 + x1) / 2} y={20} fontSize={11} fontWeight="800" fill={p.systole ? colors.onPrimary : colors.primaryText} textAnchor="middle">
                  {SHORT[i]}
                </SvgText>
              ) : null}
            </G>
          );
        })}</Part>
        <Axes x={x} y={yP} xTicks={[]} yTicks={phone ? [0, 60, 120] : [0, 40, 80, 120]} yLabel="Pressure (mmHg)" xId="" left={L} right={W - R} top={P_TOP} bottom={P_BOTTOM} />
        <Axes x={x} y={yV} xTicks={times} yTicks={[50, 100]} xText={(t) => (phone && t === times[times.length - 1] ? `${t} s` : String(t))} xLabel={phone ? undefined : 'Time in the beat (s)'} yLabel="Ventricular volume (mL)" yId="y2" left={L} right={W - R} top={V_TOP} bottom={V_BOTTOM} />
        <Part id="aorta"><Path d={series('ao')} stroke={colors.textSecondary} strokeWidth={2} fill="none" strokeDasharray="6 3" /></Part>
        <Part id="atrium"><Path d={series('la')} stroke={colors.accentText} strokeWidth={2} fill="none" /></Part>
        <Part id="ventricle"><Path d={series('lv')} stroke={colors.primary} strokeWidth={2.6} fill="none" strokeLinejoin="round" /></Part>
        <Part id="volume"><Path d={volume} stroke={colors.success} strokeWidth={2.6} fill="none" strokeLinejoin="round" /></Part>
        <Spotlight id="valves">
          <Path d={series('lv')} stroke={colors.primary} strokeWidth={2.6} fill="none" />
          <Path d={series('ao')} stroke={colors.textSecondary} strokeWidth={2} fill="none" strokeDasharray="6 3" />
          <Path d={series('la')} stroke={colors.accentText} strokeWidth={2} fill="none" />
          {state.bounds.slice(1, 5).map((t, i) => (
            <G key={t}>
              <Line x1={x(t)} x2={x(t)} y1={P_TOP} y2={V_BOTTOM} stroke={colors.text} strokeWidth={1.2} strokeDasharray="3 3" />
              <Circle cx={x(t)} cy={yP(at(i === 1 || i === 2 ? 'ao' : 'la')(t))} r={7} fill="none" stroke={colors.accentText} strokeWidth={3} />
            </G>
          ))}
        </Spotlight>
        <Line x1={x(moment)} x2={x(moment)} y1={4} y2={V_BOTTOM} stroke={colors.accent} strokeWidth={2.5} />
        <Circle cx={x(moment)} cy={yP(nearest.lv)} r={5} fill={colors.accent} stroke={colors.surface} strokeWidth={2} />
        <Circle cx={x(moment)} cy={yV(nearest.volume)} r={5} fill={colors.accent} stroke={colors.surface} strokeWidth={2} />
        <ReadOff x={x} y={yP} left={L} right={W - R} top={P_TOP} bottom={V_BOTTOM} domain={[0, state.beat]} xText={(t) => `${t.toFixed(2)} s: ${CYCLE_PHASES[phaseAt(t, state.bounds)].name}`} series={[
          { name: 'Left ventricle', color: colors.primary, at: at('lv'), text: mmHg },
          { name: 'Aorta', color: colors.textSecondary, at: at('ao'), text: mmHg },
          { name: 'Left atrium', color: colors.accentText, at: at('la'), text: mmHg },
          { name: 'Volume', color: colors.success, at: at('volume'), text: (v) => `${Math.round(v)} mL`, y: yV },
        ]} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'Left ventricle', color: colors.primary },
          { label: 'Aorta', color: colors.textSecondary, dashed: true },
          { label: 'Left atrium', color: colors.accentText },
          { label: 'Volume', color: colors.success },
        ]}
      />}
      {phone === 'small' ? null : <StatusRow
        title={info.name}
        chips={[
          { label: `Mitral & tricuspid ${info.av ? 'open' : 'shut'}`, on: info.av },
          { label: `Aortic & pulmonary ${info.semilunar ? 'open' : 'shut'}`, on: info.semilunar },
        ]}
      />}
      {phone === 'small' ? null : <BeatBar systole={state.systole} diastole={state.diastole} />}
    </View>
  );
}
