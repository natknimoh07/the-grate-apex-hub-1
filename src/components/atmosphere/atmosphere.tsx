import { StyleSheet, View } from 'react-native';

import { ChristmasAtmosphere } from '@/components/atmosphere/christmas-atmosphere';
import { ChristmasPage } from '@/components/atmosphere/christmas-scene';
import { type AtmosphereMood, useAtmospherePalette } from '@/components/atmosphere/config';
import { LivelyPage } from '@/components/atmosphere/lively-scene';
import { useChristmasTheme } from '@/components/atmosphere/use-christmas-theme';
import { useLivelyTheme } from '@/components/atmosphere/use-lively-theme';
import { isChristmasSeasonActive } from '@/data/christmas-season';

// Originate keeps its theme's plain base with a quiet seasonal layer during
// the temporary holiday period. The Christmas theme and the lively themes draw their own scenery instead.
export function Atmosphere(_props: { mood: AtmosphereMood }) {
  const { palette } = useAtmospherePalette();
  const christmas = useChristmasTheme();
  const lively = useLivelyTheme();
  return (
    <View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, { backgroundColor: palette.base }]}>
      {christmas ? <ChristmasPage /> : lively ? <LivelyPage scene={lively} /> : isChristmasSeasonActive() ? <ChristmasAtmosphere /> : null}
    </View>
  );
}
