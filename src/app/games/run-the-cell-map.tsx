import { useLocalSearchParams } from 'expo-router';

import { RunTheCellMap } from '@/components/games/run-the-cell';

// One map of Run the Cell and its levels: ?map=<map id>
export default function RunTheCellMapScreen() {
  const { map } = useLocalSearchParams<{ map?: string }>();
  return <RunTheCellMap mapId={map} />;
}
