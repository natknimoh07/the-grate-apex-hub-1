import { Image, View } from 'react-native';

import { uriOf } from '@/components/learning/illustration';

// The reward pictures (owner, 2026-12-30): our own 3D renders, made by scripts/reward-art/build.sh.
// Browsers keep them for a long time, so a changed picture needs a new file name (-v2).
export type RewardArtName = 'freeze' | 'freeze-empty' | 'freeze-used' | 'boost-15' | 'boost-2' | 'boost-25' | 'boost-3' | 'streak' | 'revive' | 'bag' | 'bag-open' | 'coin' | 'coins' | `badge-${string}`;

export const boostArt = (multiplier: number): RewardArtName => (multiplier >= 3 ? 'boost-3' : multiplier >= 2.5 ? 'boost-25' : multiplier >= 2 ? 'boost-2' : 'boost-15');

/** A month's badge (YYYY-MM), in colour; the grey one with a padlock stands for a badge not earned. */
export const badgeArt = (month: string, earned = true): RewardArtName => (earned ? `badge-${month.slice(5)}` : 'badge-empty');

/** Decoration only: the words beside it always say the same thing. */
export function RewardArt({ name, size }: { name: RewardArtName; size: number }) {
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants" style={{ width: size, height: size }}>
      <Image source={{ uri: uriOf(`/images/rewards/${name}-v1.webp`) }} style={{ width: size, height: size }} resizeMode="contain" />
    </View>
  );
}
