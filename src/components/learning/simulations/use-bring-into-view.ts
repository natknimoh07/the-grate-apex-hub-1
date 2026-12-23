import { useEffect, useRef } from 'react';
import type { View } from 'react-native';

import { isWeb } from '@/components/ui/web';

// Scrolls a new block (the "why?" question, the explanation) just into view when it
// appears, above the tab bar, so the learner does not have to look for it. Web only.
export function useBringIntoView(reduceMotion: boolean) {
  const ref = useRef<View>(null);
  useEffect(() => {
    if (!isWeb) return;
    const node = ref.current as unknown as HTMLElement | null;
    if (!node?.scrollIntoView) return;
    node.style.scrollMarginBottom = '96px';
    node.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [reduceMotion]);
  return ref;
}
