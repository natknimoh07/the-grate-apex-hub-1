import { useImperativeHandle, useRef } from 'react';
import { StyleSheet, type TextInput as Field } from 'react-native';

import type { NoteEditorProps } from '@/components/learning/note-editor-types';
import { TextInput } from '@/components/ui/text';
import { Radius, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** Formatting is in the web app (note-editor.web.tsx); elsewhere a note is plain words. */
export const CAN_FORMAT = false;

export function NoteEditor({ ref, rich, onChange, height, label, placeholder, maxLength }: NoteEditorProps) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const field = useRef<Field>(null);
  useImperativeHandle(ref, () => ({ focusEnd: () => field.current?.focus(), blur: () => field.current?.blur(), undo: () => undefined, redo: () => undefined }), []);
  return (
    <TextInput
      ref={field}
      value={rich.text}
      onChangeText={(text) => onChange({ text, spans: [] })}
      placeholder={placeholder}
      placeholderTextColor={colors.textTertiary}
      accessibilityLabel={label}
      multiline
      maxLength={maxLength}
      style={[styles.input, { height }]}
    />
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    input: { borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, padding: 12, color: colors.text, fontSize: 14.5, lineHeight: 22, textAlignVertical: 'top' },
  });
