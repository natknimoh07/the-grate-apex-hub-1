import { useLocalSearchParams } from 'expo-router';

import { MedTermPack } from '@/components/games/med-term-builder';

// Playing Med Term Builder: ?pack=<pack id>&level=<level>, or pack=mix
export default function MedTermPlayScreen() {
  const { pack, level } = useLocalSearchParams<{ pack?: string; level?: string }>();
  return <MedTermPack packId={pack} level={level} play />;
}
