import type { ReactNode } from 'react';

import { themeColorsFor } from '@/data/theme-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FixedExperience } from '@/hooks/use-experience';
import { FixedPalette } from '@/hooks/use-theme';

/**
 * The introduction looks the same for everyone (owner, 2027-01-02): OrigiNate in the
 * System theme (the device's light or dark), never the Apex or Legacy styling.
 * The interface and theme the learner chose apply once they leave it.
 */
export function SystemLook({ children }: { children: ReactNode }) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return (
    <FixedExperience value="originate">
      <FixedPalette value={themeColorsFor('originate', scheme, 'dark', 'newer')}>{children}</FixedPalette>
    </FixedExperience>
  );
}
