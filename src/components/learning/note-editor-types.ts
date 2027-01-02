import type { Ref } from 'react';

import type { Rich } from '@/data/note-format';

/** What the notes around the editor can ask of it. */
export type NoteEditorHandle = { focusEnd: () => void; blur: () => void; undo: () => void; redo: () => void };

export type NoteEditorProps = {
  ref?: Ref<NoteEditorHandle>;
  rich: Rich;
  onChange: (rich: Rich) => void;
  /** Whether there is something to undo and to redo. */
  onHistory?: (undo: boolean, redo: boolean) => void;
  onEscape?: () => void;
  height: number;
  label: string;
  placeholder: string;
  maxLength: number;
};
