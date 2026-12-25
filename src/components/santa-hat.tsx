import { useId } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';

import { santaHatOn } from '@/data/seasonal-logo';

// A Santa hat drawn in SVG to sit on the GRATEAPEX mark (owner, 2026-12-21). Its
// coordinates are in the mark's own picture space (617 × 495): the hat covers
// x 0–360 and y -60–200 of it, so `LogoMark` places it over the graduation cap.
// Colours are the hat's own, the same in light and dark themes.

export const HAT_BOX = { x: 0, y: -60, width: 360, height: 260 };

const OUTLINE = '#7A1018';

// Fur band: a row of overlapping circles along a gentle arch, drawn twice (outline
// first, then fill) so the whole band has one soft, fluffy outline.
const BAND = Array.from({ length: 9 }, (_, i) => ({
  x: 28 + i * 24,
  y: 134 - Math.sin((i / 8) * Math.PI) * 18 + i * 1.2,
}));
// Pompom: ring of small tufts around a round centre.
const POMPOM = { x: 284, y: 134 };
const TUFTS = Array.from({ length: 11 }, (_, i) => {
  const a = (i / 11) * Math.PI * 2;
  return { x: POMPOM.x + Math.cos(a) * 28, y: POMPOM.y + Math.sin(a) * 28 };
});

export function SantaHat({ width, height }: { width: number | string; height: number | string }) {
  // Each hat keeps its own colours. Shared names made every hat on the page use the first one's,
  // and lose them when that one was on a hidden page (the sign-in page, over the hidden Feed).
  const own = useId().replace(/[^a-z0-9]/gi, '');
  const red = `santaRed${own}`;
  const fur = `santaFur${own}`;
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`${HAT_BOX.x} ${HAT_BOX.y} ${HAT_BOX.width} ${HAT_BOX.height}`}
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient id={red} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#F25A4F" />
          <Stop offset="1" stopColor="#C1121F" />
        </LinearGradient>
        <LinearGradient id={fur} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FFFFFF" />
          <Stop offset="1" stopColor="#D7E2EE" />
        </LinearGradient>
      </Defs>

      {/* The red cap, flopping over to the right */}
      <Path
        d="M28 128 C24 72 44 22 94 -6 C130 -28 176 -34 206 -8 C236 18 262 66 284 134 L280 150 L28 150 Z"
        fill={`url(#${red})`}
        stroke={OUTLINE}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* Fold shadow and a shine */}
      <Path d="M130 -22 C136 20 168 54 210 92 C184 56 160 14 160 -30 Z" fill={OUTLINE} opacity={0.28} />
      <Path d="M46 70 C54 40 72 14 96 -2" fill="none" stroke="#FF9A8F" strokeWidth={5} strokeLinecap="round" opacity={0.7} />

      {/* Fur band */}
      <G>
        {BAND.map((p, i) => (
          <Circle key={`bo${i}`} cx={p.x} cy={p.y} r={24} fill={OUTLINE} stroke={OUTLINE} strokeWidth={5} />
        ))}
      </G>
      <G>
        {BAND.map((p, i) => (
          <Circle key={`bf${i}`} cx={p.x} cy={p.y} r={24} fill={`url(#${fur})`} />
        ))}
      </G>
      <Path
        d="M44 118 C60 112 74 112 90 116 M120 106 C138 102 156 102 174 108 M70 140 C92 136 112 136 132 140"
        fill="none"
        stroke="#B9C9DC"
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Pompom */}
      <G>
        {TUFTS.map((p, i) => (
          <Circle key={`po${i}`} cx={p.x} cy={p.y} r={13} fill={OUTLINE} stroke={OUTLINE} strokeWidth={5} />
        ))}
        <Circle cx={POMPOM.x} cy={POMPOM.y} r={30} fill={OUTLINE} stroke={OUTLINE} strokeWidth={5} />
      </G>
      <G>
        {TUFTS.map((p, i) => (
          <Circle key={`pf${i}`} cx={p.x} cy={p.y} r={13} fill={`url(#${fur})`} />
        ))}
        <Circle cx={POMPOM.x} cy={POMPOM.y} r={30} fill={`url(#${fur})`} />
      </G>
    </Svg>
  );
}

// On the intro screen the full logo picture (assets/images/grateapex-logo.png, 1024 × 1024)
// is shown instead of the mark; its mark sits at the same size, 9 px in and 202 px down from
// the top, so the hat goes at that spot as a share of the picture. Draws nothing outside
// the Christmas dates.
export function IntroSantaHat() {
  if (!santaHatOn()) return null;
  const pct = (n: number) => `${(n / 1024) * 100}%` as const;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: pct(9 + HAT_BOX.x),
        top: pct(202 + HAT_BOX.y),
        width: pct(HAT_BOX.width),
        height: pct(HAT_BOX.height),
      }}
    >
      <SantaHat width="100%" height="100%" />
    </View>
  );
}
