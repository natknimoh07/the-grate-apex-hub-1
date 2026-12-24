import { useLocalSearchParams } from 'expo-router';

import { RunTheCellMap } from '@/components/games/run-the-cell';

// Playing Run the Cell: ?map=<map id>&level=<level>, or map=day / map=repair
export default function RunTheCellPlayScreen() {
  const { map, level } = useLocalSearchParams<{ map?: string; level?: string }>();
  return <RunTheCellMap mapId={map} level={level} play />;
}
