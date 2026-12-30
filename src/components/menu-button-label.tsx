import { useEffect, useState } from 'react';
import type { StyleProp, TextStyle } from 'react-native';

import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { cssTransition, MOTION } from '@/constants/motion';
import { MENU_LABEL_MS } from '@/data/menu-button-rules';
import { useMenuLabelRetired } from '@/data/navigation-settings';

/**
 * The words beside the side menu's open/slim button: shown for a few seconds, then faded out, and not
 * shown at all from a week after the first tap (data/menu-button-rules.ts). The icon and its
 * accessibility label stay. Give it a `key` of the button's state, so new words show again.
 */
export function MenuButtonLabel({ label, style }: { label: string; style: StyleProp<TextStyle> }) {
  const retired = useMenuLabelRetired();
  const [faded, setFaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setFaded(true), MENU_LABEL_MS);
    return () => clearTimeout(timer);
  }, []);
  if (retired) return null;
  return (
    <Text style={[style, webStyle(cssTransition('opacity', MOTION.standard * 2)) as TextStyle, { opacity: faded ? 0 : 1 }]} numberOfLines={1}>
      {label}
    </Text>
  );
}
