import { useEffect, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useLayoutWidth } from '@/components/side-panel-store';
import { CardGrid } from '@/components/ui/card-grid';
import { Icon, type IconName } from '@/components/ui/icon';
import { PressableCard } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Text } from '@/components/ui/text';
import { ORadius } from '@/constants/originate';
import { TABLET_BREAKPOINT, Type, type ThemeColors } from '@/constants/theme';
import { useAppGlow } from '@/hooks/use-app-glow';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// `featured` (owner, 2026-12-19: Apex High Yield "should stand out from the rest"): the tile is
// drawn in the brand colour with a soft glow that pulses.
export type Tile = { id: string; icon: IconName; title: string; detail: string; badge?: string; onPress: () => void; disabled?: boolean; hidden?: boolean; featured?: boolean };

// The pulse is a CSS animation of opacity only, which the browser runs off the main thread (a
// JavaScript animation that never stops made phones slow, see AGENTS.md). Reduced motion keeps
// the glow, still.
const GLOW_CSS = `
@keyframes gaTileGlow{from{opacity:.3}to{opacity:1}}
[data-tile-glow]{transition:opacity .8s ease-out}
[data-tile-glow="on"]{animation:gaTileGlow 1.7s ease-in-out infinite alternate}
[data-tile-glow="off"]{opacity:0}
@media (prefers-reduced-motion: reduce){[data-tile-glow="on"]{animation:none;opacity:.7}}
`;
let glowCssAdded = false;
function addGlowCss() {
  if (glowCssAdded || typeof document === 'undefined') return;
  glowCssAdded = true;
  const tag = document.createElement('style');
  tag.setAttribute('data-grateapex', 'tile-glow');
  tag.textContent = GLOW_CSS;
  document.head.appendChild(tag);
}

/**
 * The glow behind a featured tile; the tile itself stays the same size as the others. Also used for
 * the Question of the Day (`color`: the gold reward accent, `radius`: the card's corner) until it is answered.
 * `name` says which thing it is: it glows for one minute from when it is first seen (hooks/use-app-glow.ts).
 */
export function Glow({ name, children, color, radius: cornerRadius, active = true, soft = false }: { name: string; children: ReactNode; color?: string; radius?: number; active?: boolean; soft?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const originate = useExperience() === 'originate';
  const { glowing, seenRef } = useAppGlow(name, active);
  useEffect(addGlowCss, []);
  const radius = cornerRadius ?? (originate ? ORadius.card : 22);
  const tint = color ?? colors.primary;
  // `soft`: a faint, wide halo (hex alpha on the colour) instead of the bright one, for the Question of the Day (owner, 2026-12-20: "reduce the intensity").
  const shadow = soft ? `0px 0px 18px 0px ${tint}40` : `0px 0px 20px 4px ${tint}, 0px 0px 3px 2px ${color ?? colors.primaryBorder}`;
  const glow = Platform.OS === 'web' ? { dataSet: { tileGlow: glowing ? 'on' : 'off' } } : {};
  return (
    <View ref={seenRef} style={styles.glowWrap}>
      {active ? <View
        pointerEvents="none"
        {...glow}
        style={[styles.glow, { borderRadius: radius, boxShadow: shadow } as never, Platform.OS !== 'web' && { opacity: glowing ? 0.7 : 0 }]}
      /> : null}
      {children}
    </View>
  );
}

/**
 * Uniform tiles: every tile has the same layout (icon, title, up to two
 * lines, an optional badge) and the same width and height, in every row; an
 * unfinished last row keeps its tiles the same size. `columns` is the most per
 * row; narrower space shows fewer.
 *
 * Phones (under the tablet width): two compact tiles per row, with the icon
 * above the title and two lines of detail, so a long list of tools is a short
 * grid instead of a tall stack of near-empty cards.
 */
export function TileGrid({ tiles, columns = 2 }: { tiles: readonly Tile[]; columns?: number }) {
  return <TileCards tiles={tiles} columns={columns} />;
}

function TileCards({ tiles, columns }: { tiles: readonly Tile[]; columns: number }) {
  const styles = useThemedStyles(createStyles);
  // Originate: the same tiles as flat bordered cards; the icon sits on its own
  // in the brand colour instead of in a tinted square.
  const originate = useExperience() === 'originate';
  const colors = useTheme();
  const compact = useLayoutWidth() < TABLET_BREAKPOINT;
  const iconColor = originate ? colors.primaryText : colors.accentText;
  const visible = tiles.filter((tile) => !tile.hidden);

  if (compact) {
    return (
      <CardGrid maxColumns={2} minItemWidth={140} gap={10}>
        {visible.map((tile) => {
          const card = (
            <PressableCard key={tile.id} onPress={tile.onPress} disabled={tile.disabled} accessibilityLabel={`${tile.title}. ${tile.detail}`} tone={tile.featured ? 'primary' : 'surface'} style={[styles.compactTile, tile.featured && styles.featuredTile, tile.disabled && styles.off]}>
              <View style={styles.compactTop}>
                <View style={[styles.icon, styles.compactIcon, originate && styles.iconPlain]}><Icon name={tile.icon} size={20} color={tile.featured ? colors.primaryText : iconColor} /></View>
                {tile.badge ? <Pill label={tile.badge} tone="gold" /> : null}
              </View>
              <Text style={styles.compactTitle} numberOfLines={2}>{tile.title}</Text>
              <Text style={styles.compactDetail} numberOfLines={2}>{tile.detail}</Text>
            </PressableCard>
          );
          return tile.featured ? <Glow key={tile.id} name={`tile:${tile.id}`}>{card}</Glow> : card;
        })}
      </CardGrid>
    );
  }

  return (
    <CardGrid maxColumns={columns} minItemWidth={250}>
      {visible.map((tile) => {
        const card = (
          <PressableCard key={tile.id} onPress={tile.onPress} disabled={tile.disabled} accessibilityLabel={`${tile.title}. ${tile.detail}`} tone={tile.featured ? 'primary' : 'surface'} style={[styles.tile, tile.featured && styles.featuredTile, tile.disabled && styles.off]}>
            <View style={[styles.icon, originate && styles.iconPlain]}><Icon name={tile.icon} size={20} color={tile.featured ? colors.primaryText : iconColor} /></View>
            <View style={styles.text}>
              <View style={styles.head}>
                <Text style={styles.title} numberOfLines={1}>{tile.title}</Text>
                {tile.badge ? <Pill label={tile.badge} tone="gold" /> : null}
              </View>
              <Text style={styles.detail} numberOfLines={2}>{tile.detail}</Text>
            </View>
          </PressableCard>
        );
        return tile.featured ? <Glow key={tile.id} name={`tile:${tile.id}`}>{card}</Glow> : card;
      })}
    </CardGrid>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    tile: { flexGrow: 1, flexDirection: 'row', alignItems: 'flex-start', gap: 14, paddingVertical: 16 },
    off: { opacity: 0.6 },
    // Featured tile: a stronger border; the glow sits behind it (see Glow).
    featuredTile: { borderColor: colors.primary, borderWidth: 1.5 },
    glowWrap: { flexGrow: 1 },
    glow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
    icon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accentSubtle },
    iconPlain: { width: 24, height: 24, backgroundColor: 'transparent', alignItems: 'flex-start' },
    text: { flex: 1, minWidth: 0, gap: 3 },
    head: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 24 },
    title: { ...Type.headline, color: colors.text, flexShrink: 1 },
    // Room for both lines on every tile, so every tile is the same height.
    detail: { fontSize: 13.5, lineHeight: 20, minHeight: 40, color: colors.textSecondary },

    // Phones: a square-ish tile, icon above the words.
    compactTile: { flexGrow: 1, padding: 14, gap: 6 },
    compactTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 36, marginBottom: 2 },
    compactIcon: { width: 36, height: 36, borderRadius: 12 },
    compactTitle: { fontSize: 15, lineHeight: 20, fontWeight: '700', color: colors.text, minHeight: 20 },
    // Two lines reserved, so tiles in a row stay the same height.
    compactDetail: { fontSize: 12.5, lineHeight: 17, minHeight: 34, color: colors.textSecondary },
  });
}
