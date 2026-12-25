import { StyleSheet, View } from 'react-native';

import { ChristmasAtmosphere } from '@/components/atmosphere/christmas-atmosphere';
import { ChristmasPage } from '@/components/atmosphere/christmas-scene';
import { type AtmosphereMood, useAtmospherePalette } from '@/components/atmosphere/config';
import { useChristmasTheme } from '@/components/atmosphere/use-christmas-theme';
import { isChristmasSeasonActive } from '@/data/christmas-season';

// Originate keeps its theme's plain base with a quiet seasonal layer during
// the temporary holiday period. The Christmas theme draws its own scenery instead.
export function Atmosphere(_props: { mood: AtmosphereMood }) {
  const { palette } = useAtmospherePalette();
  const christmas = useChristmasTheme();
  return (
    <View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, { backgroundColor: palette.base }]}>
      {christmas ? <ChristmasPage /> : isChristmasSeasonActive() ? <ChristmasAtmosphere /> : null}
    </View>
  );
}
