import { View } from 'react-native';
import { G, Line, Path, Rect } from 'react-native-svg';

import { BEAT, TIMES, type MurmurBand, type SoundsState } from '@/data/simulations/sounds-jvp';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import { heartFrame, rounded } from '../organ-frames';

import { Part, Spotlight, useGraphView } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, linear, pathOf, YTitle, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

// SOUND_MID: the baseline of the phonocardiogram row.
const LAPTOP = { W: 400, H: 310, L: 14, R: 12, SOUND_MID: 104, JVP_TOP: 176, JVP_BOTTOM: 268, B: 0 };
const PHONE = { W: PHONE_W, H: 190, L: 8, R: 8, SOUND_MID: 78, JVP_TOP: 122, JVP_BOTTOM: 168, B: 0 };

function murmurPath(band: MurmurBand, x: (t: number) => number, SOUND_MID: number) {
  const points: string[] = [];
  const n = 30;
  const height = (s: number) => {
    switch (band.shape) {
      case 'diamond':
        return 26 * (1 - Math.abs(2 * s - 1));
      case 'plateau':
        return 18;
      case 'decrescendo':
        return 26 * (1 - s);
      default:
        return 10 + 6 * Math.sin(s * Math.PI * 6) ** 2;
    }
  };
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    const t = band.start + (band.end - band.start) * s;
    points.push(`${i === 0 ? 'M' : 'L'}${x(t).toFixed(1)} ${(SOUND_MID - height(s)).toFixed(1)}`);
  }
  for (let i = n; i >= 0; i--) {
    const s = i / n;
    const t = band.start + (band.end - band.start) * s;
    points.push(`L${x(t).toFixed(1)} ${(SOUND_MID + height(s)).toFixed(1)}`);
  }
  return `${points.join(' ')} Z`;
}

export function SoundsJvpGraphic({ state, time, reduceMotion }: GraphicProps<SoundsState>) {
  const colors = useTheme();
  const phone = usePhone();
  const size = useGraphSize(LAPTOP, PHONE, 60);
  const { W, H, L, R } = size;
  const { focus } = useGraphView();
  const more = size.B; // extra room (enlarged)
  const [SOUND_MID, JVP_TOP, JVP_BOTTOM] = [size.SOUND_MID + more * 0.25, size.JVP_TOP + more * 0.4, size.JVP_BOTTOM + more];
  const x = linear([0, BEAT], [L, W - R]);
  const yJ = linear([0, 20], [JVP_BOTTOM - 2, JVP_TOP + 4]);
  const moment = ((time % BEAT) + BEAT) % BEAT;
  const sound = (t: number, label: string, height: number, side: 'start' | 'middle' | 'end' = 'middle') => (
    <G key={label}>
      <Rect x={x(t) - 3} y={SOUND_MID - height} width={6} height={height * 2} rx={3} fill={colors.text} />
      <SvgText x={x(t)} y={SOUND_MID - height - (phone ? 3 : 5)} fontSize={12} fontWeight="900" fill={colors.text} textAnchor={side}>
        {label}
      </SvgText>
    </G>
  );
  const split = state.split > 0.02;
  const half = phone ? 26 : 46; // of the sound graph's height
  // the neck veins swell with the JVP waves; the ventricles squeeze in systole; the valves
  // closing (S1, S2) flash on the heart and great arteries
  const jvpNow = state.jvp.reduce((best, p) => (Math.abs(p[0] - moment) < Math.abs(best[0] - moment) ? p : best), state.jvp[0])[1];
  const systole = moment >= TIMES.s1 && moment < TIMES.a2;
  const sv = systole ? 1 - (moment - TIMES.s1) / (TIMES.a2 - TIMES.s1) : Math.min(1, (moment - TIMES.a2) / 0.35);
  const near = (t: number) => Math.abs(moment - t) < 0.05;
  const vein = 1 + rounded(jvpNow / 40, 0.01);
  const frame = heartFrame({
    lv: rounded(moment < TIMES.s1 ? 1 : sv),
    la: moment < TIMES.s1 ? 0 : 1,
    extra: {
      move: { ijv: [vein, 1, vein] },
      glow: { ventricles: near(TIMES.s1) ? 1 : 0, semilunar: near(TIMES.a2) || (split && near(TIMES.a2 + state.split)) ? 1 : 0 },
      glowColor: { ventricles: '#fff2b0', semilunar: '#fff2b0' },
    },
  });

  const organ = <Organ3D scene="neck-heart" frame={frame} label="The heart and the jugular veins of the neck, pulsing with each beat" />;
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          <Fact label="Heart sound" line={colors.text} />
          <Fact label="Murmur" line={colors.warning} />
          <Fact label="Jugular venous pulse" line={colors.primary} />
          <Fact label={`One beat, ${BEAT.toFixed(2)} s`} />
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label="Heart sounds, murmur and jugular venous pulse over one beat.">
        <Part id="timing sounds murmur waves">
        <Rect x={x(TIMES.s1)} y={6} width={x(TIMES.a2) - x(TIMES.s1)} height={phone ? 18 : 22} rx={4} fill={colors.primary} />
        <SvgText x={(x(TIMES.s1) + x(TIMES.a2)) / 2} y={phone ? 19 : 21} fontSize={phone ? 12 : 11} fontWeight="800" fill={colors.onPrimary} textAnchor="middle">
          {phone ? 'Systole' : 'Ventricular systole'}
        </SvgText>
        <Rect x={x(TIMES.a2)} y={6} width={x(BEAT) - x(TIMES.a2)} height={phone ? 18 : 22} rx={4} fill={colors.primarySubtle} />
        <SvgText x={(x(TIMES.a2) + x(BEAT)) / 2} y={phone ? 19 : 21} fontSize={phone ? 12 : 11} fontWeight="800" fill={colors.primaryText} textAnchor="middle">
          Diastole
        </SvgText>
        </Part>
        <YTitle text="Heart sounds: taller = louder" x={L} y={phone ? 44 : 50} />
        <Rect x={L} y={SOUND_MID - half} width={W - R - L} height={half * 2} fill={colors.surfaceMuted} opacity={0.55} />
        <Line x1={L} x2={L} y1={SOUND_MID - half} y2={SOUND_MID + half} stroke={focus === 'y' ? colors.primary : colors.textTertiary} strokeWidth={focus === 'y' ? 4 : 1.5} />
        <Line x1={L} x2={W - R} y1={SOUND_MID} y2={SOUND_MID} stroke={colors.borderStrong} strokeWidth={1} />
        <Part id="murmur">
        {state.murmur.map((band, i) => (
          <Path key={i} d={murmurPath(band, x, SOUND_MID)} fill={colors.warning} opacity={0.75} />
        ))}
        </Part>
        <Part id="sounds">
        {sound(TIMES.s1, 'S1', phone ? 18 : 30)}
        {split ? (
          <>
            {sound(TIMES.a2, 'A2', phone ? 15 : 24, 'end')}
            {sound(TIMES.a2 + state.split, 'P2', phone ? 11 : 18, 'start')}
          </>
        ) : (
          sound(TIMES.a2, 'S2', phone ? 14 : 24)
        )}
        </Part>
        <Axes x={x} y={yJ} xTicks={[0, 0.2, 0.4, 0.6, 0.8]} yTicks={[]} xText={(t) => (phone && t === 0.8 ? '0.8 s' : String(t))} xLabel={phone ? undefined : `Time in one beat (s), at 70 beats a minute`} yId="y2" left={L} right={W - R} top={JVP_TOP} bottom={JVP_BOTTOM} />
        <YTitle text="Neck vein (JVP): higher = more pressure" x={L} y={JVP_TOP - (phone ? 6 : 10)} id="y2" />
        <Spotlight id="waves"><Rect x={L} y={JVP_TOP} width={W - R - L} height={JVP_BOTTOM - JVP_TOP} fill={colors.accentSubtle} /></Spotlight>
        <Part id="waves">
        <Path d={pathOf(state.jvp, x, yJ)} stroke={colors.primary} strokeWidth={3} fill="none" />
        {state.jvpLabels.map((label) => {
          const point = state.jvp.reduce((best, p) => (Math.abs(p[0] - label.t) < Math.abs(best[0] - label.t) ? p : best), state.jvp[0]);
          const down = label.label === 'x' || label.label === 'y';
          return (
            <SvgText key={label.label} x={x(label.t)} y={down ? yJ(point[1]) + (phone ? 13 : 16) : yJ(point[1]) - (phone ? 5 : 8)} fontSize={12} fontWeight="900" fill={colors.primaryText} textAnchor="middle">
              {label.label}
            </SvgText>
          );
        })}
        </Part>
        {!reduceMotion ? <Line x1={x(moment)} x2={x(moment)} y1={6} y2={JVP_BOTTOM} stroke={colors.accent} strokeWidth={2.5} /> : null}
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'Heart sound', color: colors.text },
          { label: 'Murmur', color: colors.warning },
          { label: 'Jugular venous pulse', color: colors.primary },
        ]}
      />}
    </View>
  );
}
