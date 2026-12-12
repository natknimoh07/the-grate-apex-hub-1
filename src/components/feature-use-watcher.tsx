import { useGlobalSearchParams, usePathname } from 'expo-router';
import { useEffect } from 'react';

import { featureForRoute, recordFeatureUse } from '@/data/feature-use';
import { useAuth } from '@/hooks/use-auth';

// Counts which features a learner opens, for Apex Wrapped's "most used" and "not tried
// yet" (data/feature-use-rules.ts). One component in the app shell, so the pages
// themselves don't change. Draws nothing.
export function FeatureUseWatcher() {
  const { user } = useAuth();
  const pathname = usePathname();
  const params = useGlobalSearchParams<Record<string, string | string[]>>();
  const feature = user ? featureForRoute(pathname, params) : null;
  useEffect(() => {
    if (feature) void recordFeatureUse(feature);
  }, [feature, pathname]);
  return null;
}
