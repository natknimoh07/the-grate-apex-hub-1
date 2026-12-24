import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { isWeb, webStyle } from '@/components/ui/web';
import type { ThemeColors } from '@/constants/theme';
import { type Board, isStep, layoutOf } from '@/data/run-the-cell/board';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// The map of Run the Cell: substances (square) and steps (round) joined by pipes, a snake for a chain
// and a real ring for a cycle. The flow is CSS (transform only), so a phone is not kept busy.

export type CellState = 'covered' | 'picked' | 'right' | 'wrong' | 'high' | 'low' | 'stopped';
/** Seconds for one pipe; the flow ends at `stopAt` when a step is blocked. */
export type Flow = { seconds: number; stopAt?: number };

const HEIGHT = 60;
const ROW_GAP = 24;
const CSS = `
@keyframes gaPipeX{from{transform:translateX(0)}to{transform:translateX(100%)}}
@keyframes gaPipeY{from{transform:translateY(0)}to{transform:translateY(100%)}}
[data-pipe]{animation-timing-function:linear;animation-iteration-count:infinite}
[data-pipe^="x"]{animation-name:gaPipeX}
[data-pipe^="y"]{animation-name:gaPipeY}
[data-pipe$="-back"]{animation-direction:reverse}
@media (prefers-reduced-motion: reduce){[data-pipe]{animation:none}}
`;
let added = false;
function addCss() {
  if (added || typeof document === 'undefined') return;
  added = true;
  const tag = document.createElement('style');
  tag.setAttribute('data-grateapex', 'pipes');
  tag.textContent = CSS;
  document.head.appendChild(tag);
}

export function CellBoard({ board, states = {}, badges = {}, flow, onCell, canTap }: {
  board: Board;
  states?: Record<number, CellState | undefined>;
  /** A small note on a cell, e.g. "+2 ATP". */
  badges?: Record<number, string | undefined>;
  flow?: Flow;
  onCell?: (index: number) => void;
  canTap?: (index: number) => boolean;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const reduced = useReducedMotion();
  const [width, setWidth] = useState(0);
  const moving = isWeb && !!flow && !reduced;
  useEffect(() => { if (moving) addCss(); }, [moving]);

  const cols = width >= 640 ? 4 : 2;
  const gap = cols === 4 ? 26 : 22;
  const { spots, rows, edges } = layoutOf(board, cols);
  const cellWidth = (width - gap * (cols - 1)) / cols;
  const at = (index: number) => ({ left: spots[index].col * (cellWidth + gap), top: spots[index].row * (HEIGHT + ROW_GAP) });
  const running = (from: number) => flow?.stopAt === undefined || from < flow.stopAt;

  return (
    <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)} style={{ height: rows * HEIGHT + (rows - 1) * ROW_GAP, width: '100%' }}>
      {width === 0 ? null : edges.map(([a, b]) => {
        const from = at(a);
        const to = at(b);
        const across = spots[a].row === spots[b].row;
        const back = across ? to.left < from.left : to.top < from.top;
        const place = across
          ? { left: Math.min(from.left, to.left) + cellWidth, top: from.top + HEIGHT / 2 - 7, width: gap, height: 14 }
          : { left: from.left + cellWidth / 2 - 7, top: Math.min(from.top, to.top) + HEIGHT, width: 14, height: ROW_GAP };
        const on = !!flow && running(a);
        return (
          <View key={`${a}-${b}`} pointerEvents="none" style={[styles.pipe, place]}>
            <View style={[styles.line, across ? { left: 0, right: 0, top: 6, height: 2 } : { top: 0, bottom: 0, left: 6, width: 2 }, on && styles.lineOn, !!flow && !on && styles.lineOff]} />
            <View style={[styles.head, across ? (back ? { left: -3, top: 0 } : { right: -3, top: 0 }) : back ? { top: -3, left: 0 } : { bottom: -3, left: 0 }, { transform: [{ rotate: across ? (back ? '180deg' : '0deg') : back ? '-90deg' : '90deg' }] }]}>
              <Icon name="chevronRight" size={14} color={on ? colors.primary : colors.borderStrong} strokeWidth={3} />
            </View>
            {moving && on ? (
              <View {...({ dataSet: { pipe: `${across ? 'x' : 'y'}${back ? '-back' : ''}` } } as object)} style={[StyleSheet.absoluteFill, webStyle({ animationDuration: `${flow.seconds}s` })]}>
                <View style={[styles.dot, across ? { left: -4, top: 3 } : { top: -4, left: 3 }, { width: 8, height: 8 }]} />
              </View>
            ) : null}
          </View>
        );
      })}
      {width === 0 ? null : board.cells.map((cell, index) => {
        const state = states[index];
        const step = isStep(index);
        const covered = state === 'covered';
        const tappable = !!onCell && (canTap ? canTap(index) : true);
        const name = covered ? (step ? `Step ${(index + 1) / 2}` : board.pathway ? 'What is made here?' : 'What comes here?') : cell.label;
        const said = { covered: ', empty', picked: ', chosen', right: ', right', wrong: ', not right', high: ', builds up', low: ', runs short', stopped: ', blocked' };
        return (
          <Interactive
            key={index}
            disabled={!tappable}
            dimDisabled={false}
            onPress={() => onCell?.(index)}
            accessibilityRole={tappable ? 'button' : 'text'}
            accessibilityLabel={`${name}${state ? said[state] : ''}${badges[index] ? `, ${badges[index]}` : ''}`}
            style={({ hovered, pressed }) => [
              styles.cell, at(index), { width: cellWidth, height: HEIGHT }, step ? styles.step : styles.substance,
              state && styles[state], tappable && (!state || covered) && (hovered || pressed) && styles.touch,
            ]}
          >
            <Text numberOfLines={3} style={[styles.text, step && styles.stepText, cell.label.length > 32 && !covered && styles.long, covered && styles.coveredText, state === 'low' && styles.lowText, state === 'stopped' && styles.stoppedText]}>{name}</Text>
            {badges[index] ? <View style={styles.badge}><Text style={styles.badgeText}>{badges[index]}</Text></View> : null}
          </Interactive>
        );
      })}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    pipe: { position: 'absolute' },
    line: { position: 'absolute', backgroundColor: colors.borderStrong },
    lineOn: { backgroundColor: colors.primary },
    lineOff: { opacity: 0.35 },
    head: { position: 'absolute', width: 14, height: 14 },
    dot: { position: 'absolute', borderRadius: 4, backgroundColor: colors.accent, borderWidth: 1, borderColor: colors.primary },
    cell: { position: 'absolute', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, borderWidth: 1.5 },
    substance: { borderRadius: 8, borderColor: colors.borderStrong, backgroundColor: colors.surface },
    step: { borderRadius: 29, borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle, paddingHorizontal: 12 },
    touch: { borderColor: colors.primary },
    text: { fontSize: 13, lineHeight: 16, fontWeight: '700', textAlign: 'center', color: colors.text },
    stepText: { fontWeight: '600', color: colors.primaryText },
    long: { fontSize: 12, lineHeight: 15 },
    covered: { borderStyle: 'dashed', borderColor: colors.primary, backgroundColor: 'transparent' },
    coveredText: { fontWeight: '600', color: colors.textSecondary },
    picked: { borderWidth: 3, borderColor: colors.primary },
    right: { borderWidth: 2.5, borderColor: colors.success, backgroundColor: colors.successSubtle },
    wrong: { borderWidth: 2.5, borderColor: colors.error, backgroundColor: colors.errorSubtle },
    high: { borderWidth: 3, borderColor: colors.error, backgroundColor: colors.errorSubtle },
    low: { borderStyle: 'dashed', backgroundColor: 'transparent' },
    lowText: { color: colors.textTertiary },
    stopped: { borderWidth: 3, borderColor: colors.error },
    stoppedText: { textDecorationLine: 'line-through', color: colors.error },
    badge: { position: 'absolute', bottom: -9, paddingHorizontal: 7, paddingVertical: 1, borderRadius: 9, backgroundColor: colors.primary },
    badgeText: { fontSize: 11.5, lineHeight: 15, fontWeight: '800', color: colors.onPrimary, fontVariant: ['tabular-nums'] },
  });
}
