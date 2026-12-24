import { router } from 'expo-router';

import { AiFab } from '@/components/learning/ai-fab';

/** Apex AI, always in the lower right corner of Study (owner, 2026-12-23). The same button as "Ask AI" in a lesson. */
export function ApexAiFab() {
  return <AiFab label="Apex AI" name="Open Apex AI" role="link" onPress={() => router.push('/learn/chat' as never)} />;
}
