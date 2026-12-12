// A league's badge: the real stone or metal it is named after (data/league-gem-rules.ts).
import { useId } from 'react';
import { Platform } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Polygon, RadialGradient, Stop } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { GEM_NAMES, gemsLive, leagueGem, OLD_LEAGUE_EMOJI } from '@/data/league-gem-rules';
import { isPreviewHost } from '@/data/wrapped-rules';
import { LIVE_SITE } from '@/lib/live-site';

const preview = () => Platform.OS === 'web' && typeof window !== 'undefined' && isPreviewHost(window.location.hostname, LIVE_SITE.replace(/^https:\/\//, ''));

export function LeagueGem({ tier, size = 40 }: { tier: number; size?: number }) {
  const prefix = `gem${useId().replace(/[^A-Za-z0-9]/g, '')}`;
  const index = Math.max(0, Math.min(GEM_NAMES.length - 1, Math.round(tier) || 0));
  // Until Dec 16 the live app keeps the old badges (they go live with Apex Wrapped).
  if (!gemsLive(Date.now(), preview())) {
    return <Text style={{ fontSize: Math.round(size * 0.62), lineHeight: Math.round(size * 0.8) }}>{OLD_LEAGUE_EMOJI[index]}</Text>;
  }
  const shapes = leagueGem(index);
  const name = GEM_NAMES[index];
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
