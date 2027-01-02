import { type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { CAN_DRAW, DrawingPad } from '@/components/learning/drawing-pad';
import { CAN_FORMAT, NoteEditor } from '@/components/learning/note-editor';
import type { NoteEditorHandle } from '@/components/learning/note-editor-types';
import { AskForNotesSheet, DownloadNote, ShareNoteSheet } from '@/components/social/note-share';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { flushPads, loadPad, savePad, usePads } from '@/data/lesson-pads';
import { isEmptyPad, MAX_TEXT, type PadInfo, PAGE_STEP, pageHeightFor, richOf, type Stroke } from '@/data/lesson-pads-rules';
import { notesKeys, useNotesShortcut } from '@/hooks/use-notes-shortcut';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// The notes beside a lesson (owner, 2026-12-26): type, or write with a stylus. For laptops, tablets
// and other wide screens: in the empty column beside the lesson (`beside`), where it follows the
// reader down the page; on a narrower tablet, a "My notes" button that opens it. Phones have neither: there, only "Ask a friend for notes".

export const NOTES_MIN_WIDTH = 700;

export function LessonNotes({ info, beside }: { info: PadInfo; beside: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { width, height } = useWindowDimensions();
  const [open, setOpen] = useState(false);
  const field = useRef<NoteEditorHandle>(null);
  // The shortcut goes to the notes already beside the lesson (Esc comes back); otherwise it opens them.
  useNotesShortcut(() => {
    if (!open && beside && field.current) {
      // New notes are added after what is already there: the cursor goes to the end.
      field.current.focusEnd();
      return;
    }
    if (open) flushPads();
    setOpen(!open);
  }, width >= NOTES_MIN_WIDTH);
  // Phones have no room to write, but can ask a friend for theirs.
  if (width < NOTES_MIN_WIDTH) return <View style={styles.opener}><ShareOrAsk info={info} /></View>;

  const sheet = (
    <Sheet visible={open} onClose={() => { setOpen(false); flushPads(); }} title="My notes" subtitle={info.title} width={760}>
      {open ? <NotePad info={info} height={Math.max(320, height - 330)} autoFocus onEscape={() => { setOpen(false); flushPads(); }} /> : null}
    </Sheet>
  );
  if (!beside) {
    return (
      <View style={styles.opener}>
        <Button label="My notes" variant="secondary" size="sm" icon={<Icon name="edit" size={15} color={colors.text} />} shortcut={notesKeys()} onPress={() => setOpen(true)} />
        {sheet}
      </View>
    );
  }
  return (
    // Sticks to the top while the lesson scrolls, under the floating timer.
    <View style={[styles.sticky, webStyle({ position: 'sticky', top: 64 })]}>
      <Card style={styles.card}>
        <View style={styles.head}>
          <View style={styles.name}>
            <Text style={styles.title}>My notes</Text>
            {notesKeys() ? <Text style={styles.keys}>{notesKeys()}</Text> : null}
          </View>
          <Interactive onPress={() => setOpen(true)} accessibilityRole="button" style={styles.bigger}>
            <Text style={styles.biggerText}>Bigger</Text>
          </Interactive>
        </View>
        {/* One editor at a time: while the big one is open, this one rests. */}
        {open ? <Text style={styles.hint}>Open in the big view.</Text> : <NotePad info={info} height={Math.max(260, Math.min(520, height - 330))} field={field} onEscape={() => field.current?.blur()} />}
      </Card>
      {sheet}
    </View>
  );
}

export function NotePad({ info, height, autoFocus, field, onEscape }: { info: PadInfo; height: number; autoFocus?: boolean; field?: RefObject<NoteEditorHandle | null>; onEscape?: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const pad = usePads()[info.lessonId];
  const [ready, setReady] = useState<string | null>(null);
  const own = useRef<NoteEditorHandle>(null);
  const input = field ?? own;
  const [mode, setMode] = useState<'type' | 'write'>(() => (pad && !pad.text && pad.strokes.length && CAN_DRAW ? 'write' : 'type'));
  const [tool, setTool] = useState<number | 'erase'>(0);
  const [undo, setUndo] = useState<Stroke[][]>([]);
  const [history, setHistory] = useState({ undo: false, redo: false });
  const [wanted, setWanted] = useState(0);
  const [full, setFull] = useState(false);
  const inks = useMemo(() => [colors.text, colors.primaryText, colors.error, colors.successText], [colors]);
  const words = pad?.text ?? '';
  const spans = pad?.spans;
  const rich = useMemo(() => richOf({ text: words, spans }), [words, spans]);
  const strokes = pad?.strokes ?? [];
  const pageHeight = pageHeightFor(strokes, wanted);

  // The account's copy is looked for first, so a note from another device is not written over.
  useEffect(() => {
    let live = true;
    void loadPad(info.lessonId).finally(() => { if (live) setReady(info.lessonId); });
    return () => { live = false; flushPads(); };
  }, [info.lessonId]);

  const isReady = ready === info.lessonId;
  useEffect(() => { if (autoFocus && isReady) input.current?.focusEnd(); }, [autoFocus, isReady, input]);

  if (!isReady) return <Text style={styles.hint}>Getting your notes…</Text>;

  const draw = (next: Stroke[]) => {
    const fits = savePad(info, { strokes: next });
    setFull(!fits);
    if (fits) setUndo((list) => [...list.slice(-29), [...strokes]]);
  };
  const takeBack = () => {
    const before = undo[undo.length - 1];
    if (!before) return;
    setUndo(undo.slice(0, -1));
    savePad(info, { strokes: before });
  };

  return (
    <View style={styles.pad}>
      <View style={styles.top}>
        {CAN_DRAW ? (
          <View style={styles.modes}>
            <SegmentedControl label="Type or write" value={mode} onChange={setMode} options={[{ value: 'type', label: 'Type' }, { value: 'write', label: 'Write' }]} />
          </View>
        ) : null}
        {CAN_FORMAT && mode === 'type' ? (
          <>
            <Interactive onPress={() => input.current?.undo()} disabled={!history.undo} accessibilityLabel="Undo (Ctrl+Z)" style={({ hovered }) => [styles.arrow, hovered && styles.arrowHover]}>
              <Icon name="reply" size={18} color={colors.text} />
            </Interactive>
            <Interactive onPress={() => input.current?.redo()} disabled={!history.redo} accessibilityLabel="Redo (Ctrl+Y)" style={({ hovered }) => [styles.arrow, hovered && styles.arrowHover]}>
              <Icon name="forward" size={18} color={colors.text} />
            </Interactive>
          </>
        ) : null}
      </View>
      {mode === 'type' || !CAN_DRAW ? (
        // N is only a letter in here, so Esc is the way out.
        <NoteEditor
          ref={input}
          rich={rich}
          onChange={(next) => savePad(info, next)}
          onHistory={(undoable, redoable) => setHistory({ undo: undoable, redo: redoable })}
          onEscape={onEscape}
          label="Your notes for this lesson"
          placeholder="Type your notes for this lesson"
          maxLength={MAX_TEXT}
          height={height}
        />
      ) : (
        <>
          <View style={styles.tools}>
            {inks.map((ink, i) => (
              <Interactive key={i} onPress={() => setTool(i)} accessibilityRole="button" accessibilityLabel={`${['Ink', 'Blue', 'Red', 'Green'][i]} pen`} accessibilityState={{ selected: tool === i }} style={[styles.swatch, tool === i && styles.swatchOn]}>
                <View style={[styles.dot, { backgroundColor: ink }]} />
              </Interactive>
            ))}
            <Button label="Eraser" size="sm" variant={tool === 'erase' ? 'primary' : 'ghost'} onPress={() => setTool(tool === 'erase' ? 0 : 'erase')} />
            <Button label="Undo" size="sm" variant="ghost" disabled={!undo.length} onPress={takeBack} />
          </View>
          <ScrollView style={[styles.page, { maxHeight: height }]}>
            <DrawingPad strokes={strokes} onChange={draw} tool={tool} inks={inks} height={pageHeight} paper={colors.surfaceSunken} />
          </ScrollView>
          <Button label="Longer page" size="sm" variant="ghost" onPress={() => setWanted(pageHeight + PAGE_STEP)} />
          {full ? <Text style={styles.warning}>This page is full. Rub something out to write more.</Text> : null}
        </>
      )}
      <ShareOrAsk info={info} />
      <Text style={styles.hint}>{CAN_FORMAT && mode === 'type' ? 'Select words to change how they look or to hear them. ' : ''}Saved as you go.{onEscape && notesKeys() && mode === 'type' ? ' Press Esc to leave the notes.' : ''} Find them under Study, Practise, Review notes.</Text>
    </View>
  );
}

/** My note can be shared; with nothing written, a friend can be asked for theirs (owner, 2027-01-01). */
function ShareOrAsk({ info }: { info: PadInfo }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const pad = usePads()[info.lessonId];
  const [open, setOpen] = useState(false);
  const written = pad && !isEmptyPad(pad) ? pad : null;
  const [asking, setAsking] = useState(false);
  return (
    <>
      {written ? (
        <View style={styles.send}>
          <Button label="Share my notes" variant="secondary" size="sm" icon={<Icon name="share" size={15} color={colors.text} />} onPress={() => { setAsking(false); setOpen(true); }} />
          <DownloadNote pad={written} />
        </View>
      ) : (
        <Button style={styles.start} label="Ask a friend for notes" variant="secondary" size="sm" icon={<Icon name="comment" size={15} color={colors.text} />} onPress={() => { setAsking(true); setOpen(true); }} />
      )}
      {asking ? <AskForNotesSheet info={info} visible={open} onClose={() => setOpen(false)} /> : <ShareNoteSheet pad={open ? written : null} onClose={() => setOpen(false)} />}
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    opener: { alignSelf: 'flex-start', marginBottom: 12 },
    start: { alignSelf: 'flex-start' },
    sticky: { marginTop: 14, zIndex: 1 },
    card: { gap: 8, padding: 14 },
    head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    name: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    keys: { fontSize: 12, color: colors.textTertiary },
    title: { ...Type.headline, color: colors.text },
    bigger: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999 },
    biggerText: { fontSize: 13, fontWeight: '700', color: colors.primaryText },
    pad: { gap: 8 },
    send: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    top: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    modes: { flex: 1, minWidth: 0 },
    arrow: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    arrowHover: { backgroundColor: colors.surfaceMuted },
    tools: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
    swatch: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'transparent' },
    swatchOn: { borderColor: colors.primary },
    dot: { width: 16, height: 16, borderRadius: 8 },
    page: { flexGrow: 0, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md },
    hint: { fontSize: 12, lineHeight: 17, color: colors.textTertiary },
    warning: { fontSize: 12.5, lineHeight: 18, color: colors.error },
  });
}
