import { useGlobalSearchParams, usePathname } from 'expo-router';
import { useEffect } from 'react';

import { readClassSelection } from '@/data/class-curriculum';
import { featureForRoute, recordFeatureUse } from '@/data/feature-use';
import { countFeatureOpen } from '@/data/usage';
import { usageForRoute } from '@/data/usage-rules';
import { useAuth } from '@/hooks/use-auth';
import { setAnalyticsClass } from '@/lib/analytics';

// Counts which features a learner opens, for Apex Wrapped's "most used" and "not tried
// yet" (data/feature-use-rules.ts). One component in the app shell, so the pages
// themselves don't change. Draws nothing. The same pages are also counted for the team
// (data/usage.ts), with the learner's class.
export function FeatureUseWatcher() {
  const { user } = useAuth();
  const pathname = usePathname();
  const params = useGlobalSearchParams<Record<string, string | string[]>>();
  const feature = user ? featureForRoute(pathname, params) : null;
  useEffect(() => {
    if (feature) void recordFeatureUse(feature);
  }, [feature, pathname]);

  const usage = user ? usageForRoute(pathname, params) : null;
  useEffect(() => {
    if (usage) countFeatureOpen(usage);
  }, [usage, pathname]);

  const selection = readClassSelection(user?.user_metadata);
  const classId = selection?.classId ?? null;
  const semester = selection?.semester ?? null;
  useEffect(() => {
    setAnalyticsClass(classId, semester);
  }, [classId, semester]);
  return null;
}
