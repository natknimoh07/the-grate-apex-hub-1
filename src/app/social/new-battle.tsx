import { useLocalSearchParams } from 'expo-router';

import { BattleSetup } from '@/components/social/battle-setup';

// /social/new-battle[?course=<course id>] — set up an XP battle in three steps: who, what, rules.
export default function NewBattlePage() {
  const { course, t } = useLocalSearchParams<{ course?: string; t?: string }>();
  // `t` changes with every link that opens the page: a new battle starts from the beginning.
  return <BattleSetup key={`${t ?? ''}:${course ?? ''}`} course={course} planKey={t} />;
}
