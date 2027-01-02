import { useLocalSearchParams } from 'expo-router';

import { OnboardingTour } from '@/components/onboarding/onboarding-tour';
import { SystemLook } from '@/components/onboarding/system-look';
import { param } from '@/lib/routes';

// /onboarding[?replay=1] — the first-run introduction.
// New accounts are sent here once after signing in (app/_layout.tsx).
// Settings → "Replay the introduction" opens it with replay=1.
export default function OnboardingScreen() {
  const { replay } = useLocalSearchParams<{ replay?: string | string[] }>();
  return (
    <SystemLook>
      <OnboardingTour replay={param(replay) === '1'} />
    </SystemLook>
  );
}
