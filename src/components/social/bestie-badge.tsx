import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { BESTIE_ART, type BestieLevelId } from '@/data/bestie-art';
import { BESTIE_LEVELS } from '@/data/besties-rules';

/** Our own friendship badge (data/bestie-art.ts). Nothing when there is no level. */
export function BestieBadge({ level, size = 18, faded = false }: { level: BestieLevelId | null | undefined; size?: number; /** Not reached yet. */ faded?: boolean }) {
  if (!level || !BESTIE_ART[level]) return null;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={BESTIE_LEVELS.find((item) => item.id === level)?.name} style={{ width: size, height: size, opacity: faded ? 0.35 : 1 }}>
      <SvgXml xml={BESTIE_ART[level]} width={size} height={size} />
    </View>
  );
}
