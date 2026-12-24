import { useLocalSearchParams } from 'expo-router';

import { MedTermPack } from '@/components/games/med-term-builder';

// One pack of Med Term Builder and its levels: ?pack=<pack id>
export default function MedTermPackScreen() {
  const { pack } = useLocalSearchParams<{ pack?: string }>();
  return <MedTermPack packId={pack} />;
}
