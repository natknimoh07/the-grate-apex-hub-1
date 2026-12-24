import { useLocalSearchParams } from 'expo-router';

import { RunTheCell } from '@/components/games/run-the-cell';

// Run the Cell, the new Pathway Lab: /games/run-the-cell[?map=<map id>[&level=<level>]]
export default function RunTheCellScreen() {
  const { map, level } = useLocalSearchParams<{ map?: string; level?: string }>();
  return <RunTheCell mapId={map} level={level} />;
}
