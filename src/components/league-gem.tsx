// A league's badge: the real stone or metal it is named after (data/league-gem-rules.ts).
import { useId } from 'react';
import Svg, { Circle, Defs, LinearGradient, Polygon, RadialGradient, Stop } from 'react-native-svg';

import { GEM_NAMES, leagueGem } from '@/data/league-gem-rules';

export function LeagueGem({ tier, size = 40 }: { tier: number; size?: number }) {
  const prefix = `gem${useId().replace(/[^A-Za-z0-9]/g, '')}`;
  const shapes = leagueGem(tier);
  const name = GEM_NAMES[Math.max(0, Math.min(GEM_NAMES.length - 1, Math.round(tier) || 0))];
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel={name} accessibilityRole="image">
      <Defs>
        {shapes.map((shape, i) => {
          if (shape.kind !== 'circle' || !shape.gradient) return null;
          const g = shape.gradient;
          const stops = g.stops.map(([offset, color], j) => <Stop key={j} offset={offset} stopColor={color} />);
          return g.kind === 'radial'
            ? <RadialGradient key={i} id={`${prefix}g${i}`} cx={g.cx} cy={g.cy} r={g.r}>{stops}</RadialGradient>
            : <LinearGradient key={i} id={`${prefix}g${i}`} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>{stops}</LinearGradient>;
        })}
      </Defs>
      {shapes.map((shape, i) => shape.kind === 'circle' ? (
        <Circle key={i} cx={shape.cx} cy={shape.cy} r={shape.r} fill={shape.gradient ? `url(#${prefix}g${i})` : shape.fill} fillOpacity={shape.opacity} />
      ) : (
        <Polygon
          key={i}
          points={shape.points.join(' ')}
          fill={shape.fill}
          fillOpacity={shape.opacity}
          stroke={shape.stroke}
          strokeOpacity={shape.stroke ? 0.3 : undefined}
          strokeWidth={shape.stroke ? 0.6 : undefined}
          strokeLinejoin="round"
        />
      ))}
    </Svg>
  );
}
