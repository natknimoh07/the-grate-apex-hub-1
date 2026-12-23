import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { param } from '@/lib/routes';

/**
 * Which part of a page is showing (Study's Courses / Practise / Progress, Explore's parts, an open
 * Settings section). A link can choose it (`/learn?part=practise`); after that the learner does.
 * Pages stay mounted, so a new link to a page already open changes the part too; `t` (added by
 * "Find anything") lets the same link work twice.
 */
export function usePagePart<T extends string>(name: string, parts: readonly T[], first: T): [T, (part: T) => void] {
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const asked = param(params[name]);
  const link = asked ? `${asked}|${param(params.t) ?? ''}` : '';
  const valid = parts.find((part) => part === asked);
  const [part, setPart] = useState<T>(valid ?? first);
  const [seen, setSeen] = useState(link);
  if (link !== seen) {
    setSeen(link);
    if (valid) setPart(valid);
  }
  return [part, setPart];
}
