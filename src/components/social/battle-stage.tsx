import { type CSSProperties, type ReactNode, useEffect } from 'react';
import { Image, ScrollView, type StyleProp, StyleSheet, Text as PlainText, type TextStyle, useWindowDimensions, View, type ViewStyle } from 'react-native';

import { uriOf } from '@/components/learning/illustration';
import { useLayoutWidth } from '@/components/side-panel-store';
import { ARENA_FONT, installArenaCss } from '@/components/social/battle-css';
import { useTabBarScroll } from '@/components/tab-bar-visibility';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { isWeb, webData, webStyle } from '@/components/ui/web';
import { ARENA_COLORS, BLUE, GOLD, RED } from '@/data/battle-arena-colors';
import { FixedPalette } from '@/hooks/use-theme';
import { useBattleMusicSwitch } from '@/lib/battle-sound';

// The battle arena (owner, 2026-12-30: "elevate it, give me spectacular"): a floodlit stadium with a blue and
// a red corner, sweeping lights and sparks. Our own 3D renders (scripts/battle-art/), the same in every theme:
// everything inside is drawn in the arena's colours. `mood` turns the lights down where there is reading.
// Browsers keep the pictures for a long time, so a changed one needs a new file name (-v2).
export type BattleArt = 'vs' | 'cup' | `tier-${string}`;
export const battleArt = (name: BattleArt | 'arena-tall' | 'arena-wide') => uriOf(`/images/battles/${name}-v1.webp`);

installArenaCss();

type Mood = 'grand' | 'calm' | 'focus';
const LIGHT: Record<Mood, number> = { grand: 1, calm: 0.62, focus: 0.34 };

/** The data-arena attribute for the rules in battle-css.ts, with their CSS variables. */
export const arena = (name: string, vars?: Record<string, string>) => ({ ...webData({ arena: name }), ...(isWeb && vars ? { style: vars as unknown as ViewStyle } : {}) });

/** Decoration only: the words beside it always say the same thing. */
export function BattlePicture({ name, width, height = width, style }: { name: BattleArt; width: number; height?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants" style={[{ width, height }, style]}>
      <Image source={{ uri: battleArt(name) }} style={{ width, height }} resizeMode="contain" />
    </View>
  );
}

/** The arena's big lettering, for a few words or a number. */
export function ArenaText({ children, size = 34, color = '#FFFFFF', style, glow = false, label }: { children: ReactNode; size?: number; color?: string; style?: StyleProp<TextStyle>; glow?: boolean; label?: string }) {
  return (
    <PlainText
      accessibilityLabel={label}
      style={[{ fontFamily: ARENA_FONT, fontSize: size, lineHeight: Math.round(size * 1.14), color, textAlign: 'center' }, !isWeb && styles.heavy, glow && { textShadowColor: `${color}99`, textShadowRadius: size / 2.4 }, style]}
    >
      {children}
    </PlainText>
  );
}

// Fixed places, so the sparks look scattered but never jump when the page is drawn again.
const EMBERS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 9) % 97}%`,
  size: 2 + ((i * 7) % 4),
  color: i % 3 === 0 ? GOLD : ((i * 37 + 9) % 97) < 50 ? BLUE : RED,
  vars: { '--dx': `${((i * 53) % 90) - 45}px`, '--t': `${7 + ((i * 5) % 7)}s`, '--d': `${-((i * 29) % 13)}s` },
}));

function Lights({ mood }: { mood: Mood }) {
  if (!isWeb) return null;
  return (
    <View style={[StyleSheet.absoluteFill, styles.noTouch, { opacity: mood === 'grand' ? 1 : 0.5 }]}>
      <View {...webData({ arena: 'beam-l' })} style={[styles.beam, styles.beamLeft]} />
      <View {...webData({ arena: 'beam-r' })} style={[styles.beam, styles.beamRight]} />
      {EMBERS.map((ember, i) => (
        <View key={i} {...webData({ arena: 'ember' })} style={[styles.ember, { left: ember.left as `${number}%`, width: ember.size, height: ember.size, backgroundColor: ember.color }, webStyle({ boxShadow: `0 0 ${ember.size * 3}px ${ember.color}` }), ember.vars as CSSProperties as ViewStyle]} />
      ))}
    </View>
  );
}

function MusicButton() {
  const [on, available, toggle] = useBattleMusicSwitch();
  if (!available) return null;
  return (
    <Interactive onPress={toggle} accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel="Battle music" style={styles.round}>
      <Icon name={on ? 'volume' : 'volumeOff'} size={20} color="#FFFFFF" />
    </Interactive>
  );
}

export function BattleStage({ children, mood = 'grand', heat = 0, onBack, backLabel = 'Back', top, footer, overlay, center = true, maxWidth = 720 }: {
  children: ReactNode;
  mood?: Mood;
  /** A run of right answers sets the edges of the stage alight. */
  heat?: 0 | 1 | 2;
  onBack?: () => void;
  backLabel?: string;
  /** Beside the Back and music buttons. */
  top?: ReactNode;
  /** Drawn over everything, never in the way of a tap. */
  overlay?: ReactNode;
  /** Stays at the bottom of the window. */
  footer?: ReactNode;
  /** Short content sits in the middle of the stage. */
  center?: boolean;
  maxWidth?: number;
}) {
  const width = useLayoutWidth();
  const { height } = useWindowDimensions();
  const tabBarScroll = useTabBarScroll();
  const picture = battleArt(width > height * 0.95 ? 'arena-wide' : 'arena-tall');
  return (
    <FixedPalette value={ARENA_COLORS}>
      <View style={styles.stage}>
        <View style={[StyleSheet.absoluteFill, styles.noTouch]} aria-hidden>
          <Image source={{ uri: picture }} style={[StyleSheet.absoluteFill, styles.picture, { opacity: LIGHT[mood] }]} resizeMode="cover" />
          <View style={[StyleSheet.absoluteFill, styles.veil]} />
        </View>
        {mood === 'focus' ? null : <Lights mood={mood} />}
        {heat ? <View {...webData({ arena: 'heat' })} style={[StyleSheet.absoluteFill, styles.noTouch, heat === 2 ? styles.blaze : styles.warm]} /> : null}
        <View style={styles.bar}>
          {onBack ? <Interactive onPress={onBack} accessibilityRole="button" accessibilityLabel={backLabel} style={styles.round}><Icon name="arrowLeft" size={20} color="#FFFFFF" /></Interactive> : <View style={styles.roundSpace} />}
          <View style={styles.barMiddle}>{top}</View>
          <MusicButton />
        </View>
        <ScrollView {...tabBarScroll} style={styles.flex} contentContainerStyle={[styles.scroll, center && styles.centered]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={[styles.inner, { maxWidth }]}>{children}</View>
        </ScrollView>
        {footer ? <View style={styles.footer}><View style={[styles.footerInner, { maxWidth }]}>{footer}</View></View> : null}
        {overlay ? <View style={[StyleSheet.absoluteFill, styles.noTouch]}>{overlay}</View> : null}
      </View>
    </FixedPalette>
  );
}

/** Slow golden rays behind the winner's cup. */
export function VictoryRays({ size }: { size: number }) {
  if (!isWeb) return null;
  return <View {...webData({ arena: 'rays' })} style={[styles.rays, styles.noTouch, { width: size, height: size, left: '50%', top: '50%', marginLeft: -size / 2, marginTop: -size / 2 }]} />;
}

/** 3 · 2 · 1, each number slammed on to the stage, with its drum. */
export function ArenaCount({ count, onCount }: { count: number; onCount?: (count: number) => void }) {
  useEffect(() => { onCount?.(count); }, [count]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <View style={styles.count}>
      <View key={`ring${count}`} {...webData({ arena: 'ring' })} style={[styles.countRing, { borderColor: count === 3 ? BLUE : count === 2 ? RED : GOLD }]} />
      <View key={count} {...webData({ arena: 'count' })} accessibilityLiveRegion="assertive">
        <ArenaText size={190} color={GOLD} glow>{count}</ArenaText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stage: { flex: 1, overflow: 'hidden', backgroundColor: '#04060F' },
  noTouch: { pointerEvents: 'none' },
  heavy: { fontWeight: '900' },
  picture: { width: '100%', height: '100%' },
  veil: isWeb ? webStyle({ backgroundImage: 'linear-gradient(to bottom, rgba(4,6,15,.55) 0%, rgba(4,6,15,.05) 22%, rgba(4,6,15,.12) 55%, rgba(4,6,15,.82) 100%)' }) : { backgroundColor: 'rgba(4,6,15,0.35)' },
  beam: { position: 'absolute', top: -40, width: 220, height: '115%' },
  beamLeft: { left: '6%', ...webStyle({ backgroundImage: 'linear-gradient(to bottom, rgba(110,180,255,.34), rgba(110,180,255,0) 78%)', clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)' }) },
  beamRight: { right: '6%', ...webStyle({ backgroundImage: 'linear-gradient(to bottom, rgba(255,120,105,.34), rgba(255,120,105,0) 78%)', clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)' }) },
  ember: { position: 'absolute', bottom: -10, borderRadius: 9 },
  warm: webStyle({ boxShadow: 'inset 0 0 90px rgba(255,198,61,.42)' }),
  blaze: webStyle({ boxShadow: 'inset 0 0 70px rgba(255,150,40,.75), inset 0 0 190px rgba(255,80,30,.45)' }),
  bar: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingTop: 12, minHeight: 56, zIndex: 2 },
  barMiddle: { flex: 1, minWidth: 0 },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(9,14,34,0.72)', borderWidth: 1, borderColor: 'rgba(148,176,255,0.28)' },
  roundSpace: { width: 44 },
  scroll: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 10, paddingBottom: 28 },
  centered: { justifyContent: 'center' },
  inner: { width: '100%', alignSelf: 'center', gap: 14 },
  footer: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, borderTopWidth: 1, borderTopColor: 'rgba(148,176,255,0.2)', backgroundColor: 'rgba(6,10,26,0.94)' },
  footerInner: { width: '100%', alignSelf: 'center', gap: 8 },
  rays: { position: 'absolute', ...webStyle({ backgroundImage: 'repeating-conic-gradient(from 0deg, rgba(255,198,61,.34) 0deg 7deg, transparent 7deg 20deg)', maskImage: 'radial-gradient(circle, #000 8%, transparent 68%)', WebkitMaskImage: 'radial-gradient(circle, #000 8%, transparent 68%)' }) },
  count: { alignItems: 'center', justifyContent: 'center', height: 340 },
  countRing: { position: 'absolute', width: 230, height: 230, borderRadius: 115, borderWidth: 6 },
});
