import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Path, Pattern, Rect } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

/**
 * The background of a conversation: a faint pattern of our own (peaks, the "apex",
 * small stars and heartbeats) in the theme's colour. Still, and behind everything.
 */
export const ChatBackdrop = memo(function ChatBackdrop() {
  const colors = useTheme();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id="ga-chat" width={132} height={132} patternUnits="userSpaceOnUse">
            <Path d="M12 40 26 18l8 12 6-8 12 18" stroke={colors.primary} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.09} />
            <Path d="M96 20l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6Z" fill={colors.accent} opacity={0.12} />
            <Path d="M70 98h11l5-13 8 24 6-17 4 6h14" stroke={colors.primary} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.09} />
            <Path d="M30 92l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill={colors.primary} opacity={0.08} />
          </Pattern>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#ga-chat)" />
      </Svg>
    </View>
  );
});
