import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Stop } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

/** Quiet, static native take on soft aurora light, pine, stars and drifting snow. */
export function ChristmasAtmosphere() {
  const colors = useTheme();
  const { width, height } = useWindowDimensions();
  const branchX = width - 16;
  const branchY = Math.max(42, Math.min(76, height * 0.09));

  return (
    <View pointerEvents="none" accessible={false} style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <Defs>
          <RadialGradient id="holiday-pine-glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={colors.success} stopOpacity={0.11} />
            <Stop offset="1" stopColor={colors.success} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="holiday-berry-glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={colors.error} stopOpacity={0.075} />
            <Stop offset="1" stopColor={colors.error} stopOpacity={0} />
          </RadialGradient>
        </Defs>

        {/* Soft, theme-tinted glow inspired by React Bits' Aurora background. */}
        <Ellipse cx={width * 0.12} cy={height * 0.035} rx={width * 0.58} ry={height * 0.16} fill="url(#holiday-pine-glow)" />
        <Ellipse cx={width * 0.94} cy={height * 0.18} rx={width * 0.38} ry={height * 0.14} fill="url(#holiday-berry-glow)" />

        {/* A fine evergreen sprig with two warm ornaments near the page edge. */}
        <G fill="none" stroke={colors.successText} strokeLinecap="round" strokeLinejoin="round" opacity={0.13}>
          <Path d={`M${branchX} ${branchY} C${branchX - 13} ${branchY + 18} ${branchX - 28} ${branchY + 37} ${branchX - 45} ${branchY + 59}`} strokeWidth={1.4} />
          <Path d={`M${branchX - 8} ${branchY + 16} L${branchX - 30} ${branchY + 10} M${branchX - 9} ${branchY + 17} L${branchX - 2} ${branchY + 2}`} strokeWidth={1.2} />
          <Path d={`M${branchX - 20} ${branchY + 32} L${branchX - 42} ${branchY + 27} M${branchX - 20} ${branchY + 33} L${branchX - 12} ${branchY + 19}`} strokeWidth={1.2} />
          <Path d={`M${branchX - 32} ${branchY + 48} L${branchX - 51} ${branchY + 44} M${branchX - 32} ${branchY + 48} L${branchX - 24} ${branchY + 37}`} strokeWidth={1.1} />
        </G>
        <Circle cx={branchX - 17} cy={branchY + 24} r={2.1} fill={colors.accent} opacity={0.52} />
        <Circle cx={branchX - 37} cy={branchY + 43} r={1.7} fill={colors.error} opacity={0.52} />

        {/* Four small frost marks, spaced well apart so the page stays calm. */}
        {[
          [width * 0.09, height * 0.22, 3.1],
          [width * 0.9, height * 0.4, 2.6],
          [width * 0.17, height * 0.7, 2.4],
          [width * 0.78, height * 0.82, 2.9],
        ].map(([x, y, size], index) => (
          <G key={index} stroke={colors.textTertiary} strokeWidth={0.75} strokeLinecap="round" opacity={0.24}>
            <Path d={`M${x} ${y - size} V${y + size} M${x - size} ${y} H${x + size} M${x - size * 0.7} ${y - size * 0.7} L${x + size * 0.7} ${y + size * 0.7} M${x + size * 0.7} ${y - size * 0.7} L${x - size * 0.7} ${y + size * 0.7}`} />
          </G>
        ))}
      </Svg>
    </View>
  );
}
