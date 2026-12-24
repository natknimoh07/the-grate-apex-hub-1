import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';

import { param } from '@/lib/routes';

/** Runs `open` once for each link that asks this page for `?open=<name>` ("Try it", "Share a post"). */
export function useOpenLink(name: string, open: () => void) {
  const params = useLocalSearchParams<{ open?: string | string[]; t?: string | string[] }>();
  const link = param(params.open) === name ? `${name}|${param(params.t) ?? ''}` : null;
  const seen = useRef<string | null>(null);
  const latest = useRef(open);
  useEffect(() => { latest.current = open; });
  useFocusEffect(useCallback(() => {
    if (!link || seen.current === link) return;
    seen.current = link;
    latest.current();
  }, [link]));
}
