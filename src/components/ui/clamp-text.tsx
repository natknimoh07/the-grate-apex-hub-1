import { useState } from 'react';
import { type LayoutChangeEvent, Platform, type StyleProp, StyleSheet, type TextStyle, View } from 'react-native';

import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useThemedStyles } from '@/hooks/use-theme';

/** A description kept to two lines, with "More" only when some of it is hidden. Nothing is cut out of the text itself. */
export function ClampText({ children, style, lines = 2 }: { children: string; style?: StyleProp<TextStyle>; lines?: number }) {
  const styles = useThemedStyles(createStyles);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(Platform.OS !== 'web' && children.length > lines * 45);
  const onLayout = (event: LayoutChangeEvent) => {
    if (Platform.OS !== 'web' || open) return;
    const node = (event.nativeEvent as unknown as { target?: HTMLElement }).target;
    if (node) setHidden(node.scrollHeight > node.clientHeight + 2);
  };
  return (
    <View>
      <Text style={style} numberOfLines={open ? undefined : lines} onLayout={onLayout}>{children}</Text>
      {hidden ? (
        <Interactive onPress={() => setOpen(!open)} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={open ? 'Show less' : 'Show the whole description'} style={styles.more}>
          <Text style={styles.moreText}>{open ? 'Less' : 'More'}</Text>
        </Interactive>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    more: { alignSelf: 'flex-start', minHeight: 28, justifyContent: 'center', paddingRight: 12 },
    moreText: { fontSize: 13.5, fontWeight: '600', color: colors.primaryText },
  });
}
