import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';

import { CONDITIONS, FREQS, TYPES, type HearingState } from '@/data/simulations/hearing-loss';
import { useTheme } from '@/hooks/use-theme';

import { Organ3D } from '../organ-3d';
import type { OrganFrame } from '../organ-3d-types';
import { Part, Spotlight } from './graph-view';
import { Fact, OrganRow, PHONE_W, useGraphSize, usePhone } from './phone';
import { Axes, Canvas, Legend, ReadOff, type GraphicProps } from './shared';
import { SvgText } from './svg-text';

const LAPTOP = { W: 400, H: 250, L: 40, R: 24, T: 28, B: 210 };
const PHONE = { W: PHONE_W, H: 182, L: 32, R: 20, T: 26, B: 142 };

// The audiogram: hearing thresholds at each frequency, 0 dB at the top and worse hearing lower
// down. Circles: air conduction; brackets: bone conduction.
export function HearingLossGraphic({ state }: GraphicProps<HearingState>) {
  const colors = useTheme();
  const phone = usePhone();
  const { W, H, L, R, T, B } = useGraphSize(LAPTOP, PHONE);
  const x = (i: number) => L + 14 + (i / (FREQS.length - 1)) * (W - L - R - 14);
  const y = (db: number) => T + (Math.min(100, Math.max(-10, db)) + 10) / 110 * (B - T);
  const path = (v: number[]) => v.map((d, i) => `${i ? 'L' : 'M'}${x(i)} ${y(d)}`).join(' ');
  const right = state.ear === 0;
  const lesion = state.condition === 5 ? 'nerveR' : state.condition === 6 ? 'cortexL' : state.condition === 3 || state.condition === 4 ? 'cochleaR' : null;
  const frame: OrganFrame = {
    glow: { nerveR: 0.3, nerveL: 0.3, colliculi: 0.3, mgb: 0.3, cortexR: 0.3, cortexL: 0.3, ...(lesion ? { [lesion]: 1 } : {}), ...(state.condition === 3 || state.condition === 4 ? { cochleaL: 1 } : {}) },
    glowColor: { nerveR: '#ffcf5a', nerveL: '#ffcf5a', colliculi: '#ffcf5a', mgb: '#ffcf5a', cortexR: '#ffcf5a', cortexL: '#ffcf5a', ...(lesion ? { [lesion]: '#ff2a1a' } : {}), cochleaL: '#ff2a1a' },
  };
  const line = right ? colors.error : colors.primary;
  const organ = <Organ3D scene="hearing-pathway" frame={frame} height={240} label={`${CONDITIONS[state.condition]}: ${TYPES[state.readouts.type].toLowerCase()} hearing in the ${right ? 'right' : 'left'} ear.`} />;
  const nearest = (v: number) => Math.min(FREQS.length - 1, Math.max(0, Math.round(v)));
  return (
    <View style={{ gap: phone ? 4 : 10 }}>
      {phone ? (
        <OrganRow organ={organ}>
          <Fact label={`${right ? 'Right' : 'Left'} ear: ${TYPES[state.readouts.type].toLowerCase()}`} />
          <Fact label="Air conduction (circles)" line={line} />
          <Fact label="Bone conduction ([)" line={colors.textTertiary} dashed />
          <Fact label="Normal: 20 dB or less" line={colors.success} />
        </OrganRow>
      ) : organ}
      <Canvas width={W} height={H} label={`Audiogram of the ${right ? 'right' : 'left'} ear: average air conduction ${Math.round(state.readouts.air)} dB HL.`} readable>
        <Axes x={x} y={y} xTicks={FREQS.map((_, i) => i)} xText={(i) => (FREQS[i] >= 1000 ? `${FREQS[i] / 1000}k` : String(FREQS[i]))} yTicks={[0, 20, 40, 60, 80, 100]} left={L} right={W - R + 8} top={T} bottom={B} xLabel="Pitch of the sound (Hz), low to high" yLabel="Softest sound heard (dB HL)" />
        <Part id="normal air bone gap notch"><Rect x={L} y={T} width={W - R + 8 - L} height={y(20) - T} fill={colors.success} opacity={0.16} /></Part>
        <Spotlight id="gap">{FREQS.map((f, i) => <Line key={f} x1={x(i)} x2={x(i)} y1={y(state.bone[i])} y2={y(state.air[i])} stroke={colors.accent} strokeWidth={9} strokeLinecap="round" opacity={0.7} />)}</Spotlight>
        <Spotlight id="notch"><Rect x={x(3.6)} y={T} width={x(4.4) - x(3.6)} height={B - T} rx={6} fill={colors.accent} opacity={0.35} /></Spotlight>
        <Part id="bone gap">
          <Path d={path(state.bone)} stroke={colors.textTertiary} strokeWidth={1.5} strokeDasharray="5 4" fill="none" />
          {state.bone.map((d, i) => (
            <SvgText key={`b${i}`} x={x(i) - 9} y={y(d) + 5} fontSize={14} fontWeight="700" fill={colors.textSecondary} textAnchor="middle">
              [
            </SvgText>
          ))}
        </Part>
        <Part id="air gap notch">
          <Path d={path(state.air)} stroke={line} strokeWidth={2.5} fill="none" />
          {state.air.map((d, i) => (
            <Circle key={`a${i}`} cx={x(i)} cy={y(d)} r={phone ? 5 : 6} fill={colors.surface} stroke={line} strokeWidth={2.5} />
          ))}
        </Part>
        <ReadOff x={x} y={y} left={L} right={W - R} top={T} bottom={B} domain={[0, FREQS.length - 1]} steps xText={(v) => `${FREQS[nearest(v)]} Hz`} series={[
          { name: 'Air', color: line, at: (v) => state.air[nearest(v)], text: (v) => `${Math.round(v)} dB` },
          { name: 'Bone', color: colors.textTertiary, at: (v) => state.bone[nearest(v)], text: (v) => `${Math.round(v)} dB` },
        ]} />
      </Canvas>
      {phone ? null : <Legend
        items={[
          { label: 'Air conduction (circles)', color: line },
          { label: 'Bone conduction ([)', color: colors.textTertiary, dashed: true },
          { label: 'Normal: 20 dB or less', color: colors.success },
        ]}
      />}
    </View>
  );
}
