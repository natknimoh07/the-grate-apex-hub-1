import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { CONTROL_HINTS } from '@/data/simulations/control-hints';
import { changedControls, controlText, coreControls, hasEffect } from '@/data/simulations/guide-activities';
import { controlRange, type SimChallenge, type SimDefinition, type SimValues } from '@/data/simulations/types';
import { useThemedStyles } from '@/hooks/use-theme';

import { SimSlider } from './slider';

// The sliders and choices of a simulation. The few that matter most show first; the rest
// open with "More controls". `lockAll` freezes everything (before a prediction is
// answered); in a challenge only the controls the learner may move are shown.
export function SimControls({
  definition,
  values,
  onChange,
  lockAll,
  challenge,
  checkEffect,
  show,
}: {
  definition: SimDefinition;
  values: SimValues;
  onChange: (key: string, value: number) => void;
  lockAll?: boolean;
  challenge?: SimChallenge;
  /** Say which controls do nothing with the present settings (not while the model runs). */
  checkEffect: boolean;
  /** Controls to show whatever else is folded away (the one an experiment moves). */
  show?: string[];
}) {
  const styles = useThemedStyles(createStyles);
  const [all, setAll] = useState(false);
  const { controls } = definition;
  const free = challenge ? controls.filter((control) => !challenge.locked?.includes(control.key)) : controls;
  const fixed = challenge ? controls.filter((control) => challenge.locked?.includes(control.key)) : [];
  const core = useMemo(() => coreControls(definition), [definition]);
  // Folded controls that are not at their normal setting stay in view, so nothing hidden is at work.
  const changed = changedControls(definition, values).map((control) => control.key);
  const first = challenge || all ? free : free.filter((control) => core.includes(control.key) || show?.includes(control.key) || changed.includes(control.key));
  const hidden = free.length - first.length;
  const idle = useMemo(
    () => (checkEffect ? new Set(definition.controls.filter((control) => !hasEffect(definition, control, values)).map((control) => control.key)) : new Set<string>()),
    [checkEffect, definition, values]
  );
  return (
    <View style={styles.wrap}>
      <View style={styles.grid}>
        {first.map((control) => {
          const value = values[control.key] ?? 0;
          const range = controlRange(control, challenge);
          const hint = control.hint ?? CONTROL_HINTS[definition.id]?.[control.key] ?? '';
          return (
            <View key={control.key} style={[styles.control, lockAll && styles.locked]}>
              <View style={styles.top}>
                <Text style={styles.label}>{control.label}</Text>
                <Text style={styles.value}>{controlText(control, value)}</Text>
              </View>
              {control.kind === 'slider' && range ? (
                <SimSlider
                  value={value}
                  min={range.min}
                  max={range.max}
                  step={control.step}
                  disabled={Boolean(lockAll)}
                  onChange={(next) => onChange(control.key, next)}
                  accessibilityLabel={control.label}
                  valueText={controlText(control, value)}
                />
              ) : null}
              {control.kind === 'choice' ? (
                <View style={styles.options} accessibilityRole="radiogroup" accessibilityLabel={control.label}>
                  {control.options.map((option) => {
                    const selected = option.value === value;
                    return (
                      <Interactive
                        key={option.value}
                        onPress={() => onChange(control.key, option.value)}
                        disabled={Boolean(lockAll)}
                        accessibilityRole="radio"
                        accessibilityState={{ checked: selected }}
                        accessibilityLabel={option.label}
                        style={[styles.option, selected && styles.optionOn]}
                      >
                        <Text style={[styles.optionText, selected && styles.optionTextOn]}>{option.label}</Text>
                      </Interactive>
                    );
                  })}
                </View>
              ) : null}
              <Text style={styles.hint}>{hint}</Text>
              {idle.has(control.key) ? <Text style={styles.idle}>Changes nothing with the other settings as they are now.</Text> : null}
            </View>
          );
        })}
      </View>
      {fixed.length ? <Text style={styles.hint}>{`Fixed for this challenge: ${fixed.map((control) => `${control.label} (${controlText(control, values[control.key] ?? 0)})`).join(', ')}`}</Text> : null}
      {!challenge && (hidden > 0 || all) && core.length < controls.length ? (
        <View style={styles.more}>
          <Button label={all ? 'Fewer controls' : `More controls (${hidden})`} size="sm" variant="ghost" onPress={() => setAll((value) => !value)} />
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 8 },
    more: { alignItems: 'flex-start' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    control: { flexGrow: 1, flexBasis: 260, minWidth: 0, backgroundColor: colors.surfaceMuted, borderRadius: 14, padding: 12, gap: 6 },
    locked: { opacity: 0.6 },
    top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
    label: { flexShrink: 1, fontSize: 14, fontWeight: '800', color: colors.text },
    value: { fontSize: 14, fontWeight: '900', color: colors.primaryText },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    option: { maxWidth: '100%', borderRadius: 999, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.surface, paddingVertical: 8, paddingHorizontal: 13 },
    optionOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    optionText: { fontSize: 13, fontWeight: '800', color: colors.textSecondary },
    optionTextOn: { color: colors.primaryText },
    hint: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    idle: { fontSize: 13, lineHeight: 18, fontWeight: '700', color: colors.warningStrong },
  });
}
