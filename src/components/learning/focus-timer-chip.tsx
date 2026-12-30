// The focus timer inside lessons (owner, 2026-12-19): a small clock at the top right of a lesson page.
// Tap it to pick a block length and start; the X puts you back where you were. While it runs, the chip
// shows the countdown (Study or Rest) with a ring that fills. The clock itself is data/focus-timer.ts,
// so it keeps running when the learner leaves the lesson, and the full page is still at /learn/focus.
// It comes back in the top right corner when the learner scrolls up, like the Back button (owner,
// 2026-12-23; components/floating-back.tsx).
import { router } from 'expo-router';
import { type ReactNode, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { BoostChip } from '@/components/boost-chip';
import { useRegisterCorner } from '@/components/floating-back';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { barInks, GlassLayer } from '@/components/ui/glass';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { cssTransition } from '@/constants/motion';
import { elevation, FLOATING_CONTROL, Type, type ThemeColors } from '@/constants/theme';
import { clock, FOCUS_PRESETS, MIN_COUNTED_MINUTES, useFocusTotals } from '@/data/focus';
import {
  chooseFocusPreset,
  focusPhaseMs,
  focusPresetOf,
  pauseFocusTimer,
  remainingOf,
  startFocusTimer,
  stopFocusTimer,
  useFocusTimer,
} from '@/data/focus-timer';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// The running dot breathes with a CSS animation of opacity only (no JavaScript animation that never
// stops: AGENTS.md, "Phones: no JavaScript animation that never stops"). Reduced motion keeps it still.
const PULSE_CSS = `
@keyframes gaFocusPulse{from{opacity:.35}to{opacity:1}}
[data-focus-pulse]{animation:gaFocusPulse 1.1s ease-in-out infinite alternate}
@media (prefers-reduced-motion: reduce){[data-focus-pulse]{animation:none}}
`;
let pulseCssAdded = false;
function addPulseCss() {
  if (pulseCssAdded || typeof document === 'undefined') return;
  pulseCssAdded = true;
  const tag = document.createElement('style');
  tag.setAttribute('data-grateapex', 'focus-pulse');
  tag.textContent = PULSE_CSS;
  document.head.appendChild(tag);
}

/** The time on the clock, re-read every second while it runs. */
function useClockNow(running: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running]);
  return now;
}

/** A thin ring that fills as the block goes; plain SVG, one redraw a second. */
function Ring({ value, size, thickness, color, track, children }: { value: number; size: number; thickness: number; color: string; track: string; children?: ReactNode }) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={track} strokeWidth={thickness} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - clamped)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      {children}
    </View>
  );
}

/**
 * The small clock at the top right of a lesson. `floating` is the copy over the page while the learner
 * scrolls up: the same timer, on glass; `shown` false means it is away, so it does not redraw every second.
 */
export function FocusTimerChip({ floating = false, shown = true }: { floating?: boolean; shown?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const state = useFocusTimer();
  const [open, setOpen] = useState(false);
  const running = state.endsAt !== null;
  const now = useClockNow(running && shown);
  const fullMs = focusPhaseMs(state.preset, state.phase);
  const remainingMs = remainingOf(state, now);
  const started = running || remainingMs < fullMs || state.phase === 'rest';
  const resting = state.phase === 'rest';
  const accent = resting ? colors.success : colors.primary;
  const timeColor = resting ? colors.successText : colors.primaryText;

  useEffect(() => {
    if (running) addPulseCss();
  }, [running]);

  const label = started
    ? `Focus timer: ${resting ? 'rest' : 'study'}, ${clock(remainingMs / 1000)} left${running ? '' : ', paused'}. Open it.`
    : 'Focus timer. Choose a study block and start it.';

  return (
    <>
      <Interactive
        onPress={() => setOpen(true)}
        accessibilityLabel={label}
        accessibilityRole="button"
        style={({ hovered, pressed }) => [
          styles.chip,
          floating ? [styles.chipFloating, elevation(colors, 2)] : null,
          started && styles.chipOn,
          started && !floating && (resting ? styles.chipRest : styles.chipStudy),
          hovered && (floating ? styles.chipFloatingHover : styles.chipHover),
          pressed && styles.chipPressed,
        ]}
      >
        {floating ? <GlassLayer radius={FLOATING_CONTROL / 2} inks={resting ? restInks : timerInks} /> : null}
        {started ? (
          <>
            <Ring value={fullMs ? 1 - remainingMs / fullMs : 0} size={26} thickness={3} color={accent} track={colors.border}>
              {running ? (
                <View
                  {...(({ dataSet: { focusPulse: '1' } }) as object)}
                  style={[styles.dot, { backgroundColor: accent }]}
                />
              ) : (
                <Icon name="timer" size={12} color={accent} />
              )}
            </Ring>
            <View>
              <Text style={[styles.time, { color: timeColor }]}>{clock(remainingMs / 1000)}</Text>
              <Text style={styles.phase}>{resting ? 'Rest' : running ? 'Study' : 'Paused'}</Text>
            </View>
          </>
        ) : (
          <Icon name="timer" size={20} color={floating ? colors.text : colors.textSecondary} />
        )}
      </Interactive>
      <FocusTimerSheet visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

/** The panel: choose a block, start, pause or stop. The X leaves the learner on the lesson. */
function FocusTimerSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const state = useFocusTimer();
  const totals = useFocusTotals();
  const running = state.endsAt !== null;
  const now = useClockNow(running && visible);
  const fullMs = focusPhaseMs(state.preset, state.phase);
  const remainingMs = remainingOf(state, now);
  const preset = focusPresetOf(state.preset);
  const resting = state.phase === 'rest';
  const started = running || remainingMs < fullMs;
  const focusedNow = resting ? 0 : Math.floor((fullMs - remainingMs) / 60_000);
  const accent = resting ? colors.success : colors.primary;

  return (
    <Sheet visible={visible} onClose={onClose} title="Focus timer" subtitle="Study in blocks. Focused minutes count for your streak." width={420}>
      {!started && !resting ? (
        <SegmentedControl label="Study and rest length" options={FOCUS_PRESETS.map((item) => ({ value: item.id, label: item.label }))} value={state.preset} onChange={chooseFocusPreset} />
      ) : null}
      <View style={styles.center}>
        <Ring value={fullMs ? 1 - remainingMs / fullMs : 0} size={170} thickness={10} color={accent} track={colors.border}>
          <Text style={styles.sheetPhase}>{resting ? 'REST' : 'STUDY'}</Text>
          <Text style={styles.sheetClock} accessibilityLiveRegion="polite">{clock(remainingMs / 1000)}</Text>
          <Text style={styles.sheetSmall}>{resting ? `${preset.rest} min rest` : `${preset.focus} min block`}</Text>
        </Ring>
      </View>
      {state.note ? <Text style={styles.note}>{state.note}</Text> : null}
      <View style={styles.actions}>
        {running ? (
          <Button label="Pause" variant="secondary" onPress={pauseFocusTimer} />
        ) : (
          <Button label={started ? 'Resume' : resting ? 'Start rest' : 'Start studying'} onPress={startFocusTimer} />
        )}
        {resting ? (
          <Button label="Skip rest" variant="ghost" onPress={stopFocusTimer} />
        ) : started ? (
          <Button label={focusedNow >= MIN_COUNTED_MINUTES ? `Stop and count ${focusedNow} min` : 'Stop'} variant="ghost" onPress={stopFocusTimer} />
        ) : null}
      </View>
      <Text style={styles.sheetSmall}>
        Keeps running if you leave the lesson. Today: {totals.today} min of focus.
      </Text>
      <Interactive
        onPress={() => {
          onClose();
          router.push(routes.focusTimer());
        }}
        accessibilityRole="link"
        accessibilityLabel="Open the full focus timer page"
      >
        <Text style={styles.link}>Open the full timer page</Text>
      </Interactive>
    </Sheet>
  );
}

// The words on the floating clock: the time in its colour, and "Study", "Rest" or "Paused" under it.
const timerInks = (colors: ThemeColors) => [...barInks(colors), colors.primaryText];
const restInks = (colors: ThemeColors) => [...barInks(colors), colors.successText];

const floatingTimer = (shown: boolean) => <FocusTimerChip floating shown={shown} />;

/** The Back link with the boost and the focus timer at the right end of the same row (lesson pages). `paid`: this lesson has given its XP. */
export function BackLinkWithTimer({ fallback, paid = false }: { fallback: Parameters<typeof BackLink>[0]['fallback']; paid?: boolean }) {
  const styles = useThemedStyles(createStyles);
  useRegisterCorner(floatingTimer);
  return (
    <View style={styles.row}>
      <BackLink fallback={fallback} style={styles.noMargin} />
      <View style={styles.corner}>
        <BoostChip single={!paid} />
        <FocusTimerChip />
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 18 },
    noMargin: { marginBottom: 0 },
    corner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    chip: { minWidth: FLOATING_CONTROL, height: FLOATING_CONTROL, borderRadius: FLOATING_CONTROL / 2, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, ...webStyle(cssTransition('transform, border-color, background-color')) },
    chipOn: { paddingLeft: 8, paddingRight: 14 },
    chipStudy: { borderColor: colors.primaryBorder, backgroundColor: colors.primarySubtle },
    chipRest: { borderColor: colors.successBorder, backgroundColor: colors.successSubtle },
    chipHover: { borderColor: colors.borderStrong },
    chipPressed: { transform: [{ scale: 0.95 }] },
    // The glass draws the fill and the edge.
    chipFloating: { borderWidth: 0, backgroundColor: 'transparent' },
    chipFloatingHover: { transform: [{ scale: 1.05 }] },
    dot: { width: 8, height: 8, borderRadius: 4 },
    time: { fontSize: 14, lineHeight: 16, fontWeight: '700', fontVariant: ['tabular-nums'] },
    phase: { fontSize: 10.5, lineHeight: 12, fontWeight: '700', color: colors.textSecondary },
    center: { alignItems: 'center', paddingVertical: 6 },
    sheetPhase: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, color: colors.textSecondary },
    sheetClock: { fontSize: 38, lineHeight: 44, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
    sheetSmall: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    note: { ...Type.headline, color: colors.text, textAlign: 'center' },
    actions: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 10 },
    link: { fontSize: 13.5, fontWeight: '700', color: colors.primaryText, textAlign: 'center', paddingVertical: 4 },
  });
}
