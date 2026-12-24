import type { ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

import { webData } from '@/components/ui/web';

/**
 * Content that has just replaced other content (another part of a page, an answer's explanation) rises in
 * softly instead of jumping. Give it a `key` that changes with the content. CSS only (ui-css.ts): no
 * JavaScript runs while it plays, and reduced motion shows it at once.
 */
export function Enter({ children, kind = 'rise', style }: { children: ReactNode; kind?: 'rise' | 'pop'; style?: StyleProp<ViewStyle> }) {
  return <View {...webData({ enter: kind })} style={style}>{children}</View>;
}
