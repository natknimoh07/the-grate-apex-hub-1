import { forwardRef, type ReactNode } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { Text } from '@/components/ui/text';

import { FloatingBack, FloatingBackProvider, useFloatingBack } from '@/components/floating-back';
import { useLayoutWidth, useRailRoom } from '@/components/side-panel-store';
import { useTabBarScroll } from '@/components/tab-bar-visibility';
import {
  CONTENT_MAX_WIDTH,
  isDesktopWidth,
  LEARNING_MAX_WIDTH,
  pageContainer,
  PROSE_MAX_WIDTH,
  Type,
  type ThemeColors,
} from '@/constants/theme';
import { useExperience } from '@/hooks/use-experience';
import { useThemedStyles } from '@/hooks/use-theme';

export const WIDE_MAX_WIDTH = 1480;

const WIDTHS = {
  prose: PROSE_MAX_WIDTH,
  learning: LEARNING_MAX_WIDTH,
  content: CONTENT_MAX_WIDTH,
  wide: WIDE_MAX_WIDTH,
} as const;

// The standard GRATEAPEX page: scrollable, transparent (the shell's
// atmosphere is the background), centred at an intentional max width,
// and padded at the bottom so nothing hides behind the floating tab bar.
export const Screen = forwardRef<
  ScrollView,
  {
    children: ReactNode;
    width?: keyof typeof WIDTHS;
    contentStyle?: StyleProp<ViewStyle>;
    background?: string;
    /** The page starts at the window's left edge, behind the slim side menu, so a picture at its top has no edge there. */
    underMenu?: boolean;
    /** How far down the page is, and how tall it is, while it scrolls. */
    onScrolled?: (y: number, contentHeight: number) => void;
    onContentHeight?: (contentHeight: number) => void;
  }
>(function Screen({ children, width = 'content', contentStyle, background, underMenu, onScrolled, onContentHeight }, ref) {
  const styles = useThemedStyles(createStyles);
  // The room the page really has (less the Ask AI panel while it is docked open).
  const windowWidth = useLayoutWidth();
  const railRoom = useRailRoom();
  const behind = underMenu ? railRoom : 0;
  const tabBarScroll = useTabBarScroll();
  // The page's Back button (and a lesson's timer), back in the corners when the learner scrolls up
  // (components/floating-back.tsx).
  const back = useFloatingBack();
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    tabBarScroll.onScroll(event);
    back.onScroll(event);
    onScrolled?.(event.nativeEvent.contentOffset.y, event.nativeEvent.contentSize.height);
  };
  const container = [
    styles.container,
    pageContainer(windowWidth, WIDTHS[width]),
    isDesktopWidth(windowWidth) && styles.containerDesktop,
    contentStyle,
  ];
  const body = (
    <>
      {children}
      <View style={styles.bottomSpace} />
    </>
  );
  return (
    <FloatingBackProvider value={back.register}>
    <ScrollView
      {...tabBarScroll}
      onScroll={onScroll}
      onContentSizeChange={(contentWidth, contentHeight) => {
        tabBarScroll.onContentSizeChange?.(contentWidth, contentHeight);
        onContentHeight?.(contentHeight);
      }}
      ref={ref}
      style={[styles.scroll, background ? { backgroundColor: background } : null, behind ? { marginLeft: -behind } : null]}
      // Behind the menu the words stay where they were: the same room is given back inside.
      contentContainerStyle={underMenu ? { paddingLeft: behind } : container}
      // A (thin) scrollbar on wide windows, so a laptop has something to grab (lib/web-scrolling.ts).
      showsVerticalScrollIndicator={isDesktopWidth(windowWidth)}
      keyboardShouldPersistTaps="handled"
    >
      {underMenu ? <View style={container}>{body}</View> : body}
    </ScrollView>
    <FloatingBack target={back.target} corner={back.corner} visible={back.visible} />
    </FloatingBackProvider>
  );
});

// A page title block: optional eyebrow, title, subtitle and actions.
export function PageHeader({
  title,
  subtitle,
  eyebrow,
  right,
  style,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const styles = useThemedStyles(createStyles);
  // The Originals: the original ScreenHeader — a 30pt title, muted subtitle, no eyebrow.
  // Hybrid: the original 30pt title over this app's eyebrow and subtitle.
  const experience = useExperience();
  const originals = experience === 'originals';
  const originate = experience === 'originate';
  const legacyTitle = !originate;
  return (
    <View style={[styles.pageHeader, originals && styles.legacyHeader, style]}>
      <View style={styles.sectionText}>
        {eyebrow && originate ? (
          // Originate: context above the title in plain sentence case (where you are, not a slogan).
          <Text style={styles.contextLine}>{eyebrow}</Text>
        ) : eyebrow && !originals ? <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text> : null}
        <Text style={[styles.pageTitle, legacyTitle && styles.legacyTitle, originate && styles.originateTitle]} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={[styles.pageSubtitle, originals && styles.legacySubtitle, originate && styles.originateSubtitle]}>{subtitle}</Text> : null}
      </View>
      {right ? <View style={styles.pageRight}>{right}</View> : null}
    </View>
  );
}

export function SectionHeader({
  title,
  subtitle,
  right,
  style,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.sectionHeader, style]}>
      <View style={styles.sectionText}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function Eyebrow({ children, style }: { children: string; style?: StyleProp<ViewStyle> }) {
  const styles = useThemedStyles(createStyles);
  const originate = useExperience() === 'originate';
  return (
    <View style={style}>
      <Text style={originate ? styles.contextLine : styles.eyebrow}>{originate ? children : children.toUpperCase()}</Text>
    </View>
  );
}

// Two columns on desktop (main + side), stacked on narrow screens. The same views at every
// width, only their styles change: opening the Ask AI side panel narrows the page, and a
// different tree there rebuilt everything inside, so "Explain it more simply" closed the
// panel it had just opened and a half-typed answer was lost (owner, 2026-11-12).
export function Columns({
  main,
  side,
  sideWidth = 340,
  gap = 24,
  sideFirstOnMobile = false,
  stretchSide = false,
  stacked = false,
}: {
  main: ReactNode;
  side: ReactNode;
  sideWidth?: number;
  gap?: number;
  sideFirstOnMobile?: boolean;
  /** The side column runs the whole height of the row, so something in it can stick while scrolling. */
  stretchSide?: boolean;
  /** One column whatever the width: the main part keeps all the room (a video with notes beside it). */
  stacked?: boolean;
}) {
  const desktop = isDesktopWidth(useLayoutWidth()) && !stacked;
  const mainColumn = <View key="main" style={desktop ? { flex: 1, minWidth: 0 } : undefined}>{main}</View>;
  const sideColumn = <View key="side" style={desktop ? [{ width: sideWidth }, stretchSide && { alignSelf: 'stretch' }] : undefined}>{side}</View>;
  return (
    <View style={desktop ? { flexDirection: 'row', alignItems: 'flex-start', gap } : { gap }}>
      {!desktop && sideFirstOnMobile ? [sideColumn, mainColumn] : [mainColumn, sideColumn]}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    scroll: { flex: 1, backgroundColor: 'transparent' },
    container: { paddingTop: 24, paddingBottom: 24 },
    containerDesktop: { paddingTop: 36 },
    bottomSpace: { height: 120 },
    pageHeader: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 16,
      marginBottom: 22,
    },
    pageTitle: { ...Type.title1, color: colors.text },
    pageSubtitle: { ...Type.body, color: colors.textSecondary, marginTop: 4 },
    pageRight: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1, maxWidth: '100%' },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 12,
    },
    sectionText: { flex: 1, minWidth: 0 },
    sectionTitle: { ...Type.title3, fontSize: 19, letterSpacing: -0.2, color: colors.text },
    sectionSubtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2, lineHeight: 18 },
    eyebrow: { ...Type.overline, color: colors.textTertiary, marginBottom: 6 },
    contextLine: { fontSize: 13, lineHeight: 18, fontWeight: '500', color: colors.textSecondary, marginBottom: 6 },
    originateTitle: { fontSize: 28, lineHeight: 34, letterSpacing: -0.5 },
    originateSubtitle: { marginTop: 6, maxWidth: 640 },
    legacyHeader: { alignItems: 'flex-start', marginBottom: 16 },
    legacyTitle: { fontFamily: undefined, fontSize: 30, lineHeight: undefined, fontWeight: '800', letterSpacing: -0.5 },
    legacySubtitle: { fontSize: undefined, color: colors.textTertiary, marginTop: 4, lineHeight: 20 },
  });
}
