import { useEffect, useRef, useState } from 'react';
import { type StyleProp, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';

import { NotePad, NOTES_MIN_WIDTH } from '@/components/learning/lesson-notes';
import { closeSidePanel, openSidePanel, updateSidePanel, useSidePanel, useSidePanelAvailable } from '@/components/side-panel-store';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { flushPads } from '@/data/lesson-pads';
import type { PadInfo } from '@/data/lesson-pads-rules';
import { notesKeys, useNotesShortcut } from '@/hooks/use-notes-shortcut';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// A lesson's own notes, opened beside a video or a question with a button or the shortcut (owner,
// 2027-01-01). On a computer they dock on the right, so the video keeps playing and the question stays
// in view; on a tablet they open as a sheet. What is written is the lesson's note (data/lesson-pads.ts).

const PANEL = 'lesson-notes';

/** The notes are docked beside the page now. */
export function useNotesDocked() {
  const docked = useSidePanelAvailable();
  return useSidePanel()?.id === PANEL && docked;
}

/** `inPage`: where the notes cannot dock, they open in the page under the button, not over it (videos). */
export function NotesHere({ infos, style, inPage }: { infos: readonly PadInfo[]; style?: StyleProp<ViewStyle>; inPage?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { width, height } = useWindowDimensions();
  const docked = useSidePanelAvailable();
  const panelOpen = useNotesDocked();
  const [sheetOpen, setSheetOpen] = useState(false);
  const from = useRef<HTMLElement | null>(null);
  const leave = useRef(() => {});
  const here = infos.length > 0 && width >= NOTES_MIN_WIDTH;
  const content = <NotesBody infos={infos} height={Math.max(260, height - (infos.length > 1 ? 330 : 250))} onEscape={() => leave.current()} />;
  const subtitle = infos.length === 1 ? infos[0].title : undefined;
  const key = infos.map((info) => info.lessonId).join();

  // The next question can be from another lesson: the open notes follow it, and close when it has none.
  useEffect(() => {
    if (!panelOpen) return;
    if (here) updateSidePanel(PANEL, { subtitle, content });
    else closeSidePanel(PANEL);
    // The note itself is read from its store, so only another lesson or size needs a new panel.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panelOpen, here, key, subtitle, height]);
  useEffect(() => () => closeSidePanel(PANEL), []);

  const close = () => {
    closeSidePanel(PANEL);
    setSheetOpen(false);
    flushPads();
    from.current?.focus?.({ preventScroll: true });
  };
  useEffect(() => { leave.current = close; });
  const toggle = () => {
    if (!here) return;
    if (panelOpen || sheetOpen) return close();
    from.current = typeof document === 'undefined' ? null : (document.activeElement as HTMLElement | null);
    if (docked) openSidePanel({ id: PANEL, title: 'My notes', subtitle, content });
    else setSheetOpen(true);
  };
  useNotesShortcut(toggle, here);
  if (!here) return null;
  const undocked = sheetOpen && !docked;
  return (
    <View style={style}>
      <Button
        style={styles.button}
        label={panelOpen || undocked ? 'Close notes' : 'My notes'}
        variant="secondary"
        size="sm"
        icon={<Icon name="edit" size={15} color={colors.text} />}
        shortcut={notesKeys()}
        onPress={toggle}
      />
      {inPage ? (undocked ? <Card style={styles.inPage}><NotesBody infos={infos} height={220} onEscape={close} plain /></Card> : null) : <Sheet visible={undocked} onClose={close} title="My notes" subtitle={subtitle} width={760}>
        {undocked ? <NotesBody infos={infos} height={Math.max(260, height - 360)} onEscape={close} plain /> : null}
      </Sheet>}
    </View>
  );
}

function NotesBody({ infos, height, onEscape, plain }: { infos: readonly PadInfo[]; height: number; onEscape: () => void; plain?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const [chosen, setChosen] = useState(infos[0]?.lessonId);
  const info = infos.find((item) => item.lessonId === chosen) ?? infos[0];
  if (!info) return null;
  return (
    <View style={plain ? styles.plain : styles.docked}>
      {infos.length > 1 ? (
        <View style={styles.pick}>
          <Text style={styles.label}>Add to the notes of</Text>
          {infos.map((item) => (
            <Interactive key={item.lessonId} onPress={() => setChosen(item.lessonId)} accessibilityRole="button" accessibilityState={{ selected: item === info }} style={[styles.choice, item === info && styles.choiceOn]}>
              <Text style={[styles.choiceText, item === info && styles.choiceTextOn]} numberOfLines={1}>{item.title}</Text>
            </Interactive>
          ))}
        </View>
      ) : null}
      <NotePad key={info.lessonId} info={info} height={height} autoFocus onEscape={onEscape} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    docked: { padding: 14, gap: 12 },
    button: { alignSelf: 'flex-start' },
    inPage: { marginTop: 10, padding: 14 },
    plain: { gap: 12 },
    pick: { gap: 6 },
    label: { fontSize: 12.5, color: colors.textSecondary },
    choice: { minHeight: 36, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border },
    choiceOn: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    choiceText: { fontSize: 13, color: colors.text },
    choiceTextOn: { fontWeight: '700', color: colors.primaryText },
  });
}
