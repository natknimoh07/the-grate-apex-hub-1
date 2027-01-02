// Right answers in a row, as a heartbeat: one beat of an ECG for each (owner, 2026-12-30: the remarks
// "should not be isolated at the top of the question"). It is part of the answer that made it: a small
// trace beside "Correct", a strip of ECG paper at 3, 5, 7, 10 … or a new best, and it stays, small, on the
// next question. A miss is one skipped beat, never a telling-off. Never a pop-up, and nothing to press.
// Rules and words: data/learning/cheers.ts. The movement is CSS (ui-css.ts), once, and off with reduced motion.
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { webData } from '@/components/ui/web';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import type { RunView } from '@/data/learning/cheers';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** One beat, 40 wide and 40 high: P wave, QRS, T wave, back on the line at 26. */
const beat = (x: number) =>
  `L${x + 5} 26Q${x + 8} 20 ${x + 11} 26L${x + 15} 26L${x + 17} 29L${x + 20} 5L${x + 23} 35L${x + 25} 26L${x + 29} 26Q${x + 33} 17 ${x + 37} 26L${x + 40} 26`;
const beats = (from: number, count: number) => `M${from * 40} 26${Array.from({ length: count }, (_, i) => beat((from + i) * 40)).join('')}`;

/** `scale`: 1 is 40 high. The newest `fresh` beats are written in, the ones before are already there. */
function Trace({ count, scale, colour, width, fresh = 0, tail = 0 }: { count: number; scale: number; colour: string; width: number; fresh?: number; /** Flat line after the last beat: the paper still to come. */ tail?: number }) {
  const w = (count * 40 + tail) * scale + (tail ? 0 : 3); // room for the dot at the end
  const old = count - fresh;
  const end = count * 40;
  return (
    <View style={{ width: w, height: 40 * scale }} accessible={false} aria-hidden>
      {old > 0 ? <Line w={w} scale={scale} colour={colour} width={width} d={beats(0, old)} /> : null}
      {tail ? <Line w={w} scale={scale} colour={colour} width={width} d={`M${end} 26L${end + tail} 26`} faint /> : null}
      {fresh ? (
        // Two moves that cancel out uncover the line from left to right without stretching it.
        // Only as wide as the beats, so they are what takes the time, not the paper after them.
        <View {...webData({ enter: 'wipe' })} style={[styles.wipe, { width: end * scale + 5 }]}>
          <View {...webData({ enter: 'wipe-in' })} style={StyleSheet.absoluteFill}>
            <Line w={w} scale={scale} colour={colour} width={width} d={beats(old, fresh)} dot={end} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

function Line({ w, scale, colour, width, d, dot, faint }: { w: number; scale: number; colour: string; width: number; d: string; dot?: number; faint?: boolean }) {
  return (
    <Svg width={w} height={40 * scale} viewBox={`0 0 ${w / scale} 40`} style={StyleSheet.absoluteFill}>
      <Path d={d} stroke={colour} strokeWidth={width / scale} strokeLinejoin="round" strokeLinecap="round" fill="none" opacity={faint ? 0.3 : 1} />
      {dot ? <Circle cx={dot - 1.5} cy={26} r={(width * 1.5) / scale} fill={colour} /> : null}
    </Svg>
  );
}

/** The small one: beside "Correct", on the next question, and between flashcards. `fresh` writes in the newest beat. */
export function RunChip({ run, fresh = false }: { run: number; fresh?: boolean }) {
  const themed = useThemedStyles(createStyles);
  const colors = useTheme();
  if (run < 2) return null;
  return (
    <View style={themed.chip} accessible accessibilityLabel={`${run} right in a row`}>
      <Trace count={Math.min(run, 3)} scale={0.55} colour={colors.successText} width={1.7} fresh={fresh ? 1 : 0} />
      <Text style={themed.chipText}>{run} in a row</Text>
    </View>
  );
}

/** The strip at a milestone or a new best. */
export function RunStrip({ view }: { view: RunView }) {
  const themed = useThemedStyles(createStyles);
  const colors = useTheme();
  if (!view.cheer) return null;
  return (
    <View style={themed.strip} accessible accessibilityLiveRegion="polite" accessibilityLabel={`${view.cheer.title}. ${view.cheer.text}`}>
      <View style={themed.paper}>
        {/* ECG paper. */}
        <Svg width="100%" height={48} style={StyleSheet.absoluteFill}>
          <Path d={GRID} stroke={colors.accent} strokeWidth={1} opacity={0.22} />
        </Svg>
        <Trace count={Math.min(view.run, 6)} scale={1} colour={colors.accentText} width={2.4} fresh={Math.min(view.run, 6)} tail={600} />
      </View>
      <View style={themed.stripWords}>
        <Text style={themed.title}>{view.cheer.title}</Text>
        <Text style={themed.text}>{view.cheer.text}</Text>
      </View>
    </View>
  );
}

const GRID = [
  ...Array.from({ length: 80 }, (_, i) => `M${i * 12 + 0.5} 0V48`),
  ...Array.from({ length: 5 }, (_, i) => `M0 ${i * 12 + 0.5}H960`),
].join('');

const styles = StyleSheet.create({ wipe: { position: 'absolute', top: 0, bottom: 0, left: 0, overflow: 'hidden' } });

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    chip: { flexDirection: 'row', alignItems: 'center', gap: 7 },
    chipText: { ...Type.caption, fontWeight: '700', color: colors.successText, fontVariant: ['tabular-nums'] },
    strip: { borderRadius: Radius.md, overflow: 'hidden', borderWidth: 1, borderColor: colors.accent, backgroundColor: colors.accentSubtle },
    paper: { height: 48, paddingTop: 4, overflow: 'hidden' },
    stripWords: { paddingHorizontal: 14, paddingTop: 6, paddingBottom: 11, gap: 1 },
    title: { ...Type.title3, color: colors.accentText },
    text: { ...Type.callout, color: colors.text },
  });
}
