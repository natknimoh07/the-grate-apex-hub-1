import { StyleSheet, View } from 'react-native';

import { ChristmasAtmosphere } from '@/components/atmosphere/christmas-atmosphere';
import { type AtmosphereMood, useAtmospherePalette } from '@/components/atmosphere/config';
import { isChristmasSeasonActive } from '@/data/christmas-season';

// Originate keeps its theme's plain base with a quiet seasonal layer during
// the temporary holiday period.
export function Atmosphere(_props: { mood: AtmosphereMood }) {
  const { palette } = useAtmospherePalette();
  return (
    <View pointerEvents="none" accessible={false} style={[StyleSheet.absoluteFill, { backgroundColor: palette.base }]}>
      {isChristmasSeasonActive() ? <ChristmasAtmosphere /> : null}
    </View>
  );
}
