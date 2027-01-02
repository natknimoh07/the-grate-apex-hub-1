// The notes shortcut (owner, 2027-01-01: "the notes you put down add it to the notes of that lesson",
// "make the shortcut just N"). Pure: tests/notes-shortcut.test.mjs.

type Key = Pick<KeyboardEvent, 'key' | 'ctrlKey' | 'altKey' | 'metaKey' | 'shiftKey'>;
type Target = { tagName?: string; type?: string; isContentEditable?: boolean } | null;

const NOT_TEXT = /^(button|checkbox|radio|range|submit|reset|file|color)$/;

/** N is a letter wherever the learner is typing. */
export const isTyping = (target: Target) =>
  Boolean(target && (target.isContentEditable || target.tagName === 'TEXTAREA' || (target.tagName === 'INPUT' && !NOT_TEXT.test(target.type ?? 'text'))));

/** N on its own, and not while typing. */
export const isNotesKey = (key: Key, target: Target) => key.key?.toLowerCase() === 'n' && !key.ctrlKey && !key.altKey && !key.metaKey && !key.shiftKey && !isTyping(target);

type Asked = { id: string; lessonId?: string };

/**
 * The lesson whose notes a question adds to: its own, or the lesson that lists it (past questions and the
 * original app's questions are kept by course). Null when it belongs to no lesson.
 */
export function lessonOfQuestion(question: Asked, lists: readonly { lessonId: string; course: string; ids: readonly string[] }[]): string | null {
  if (question.lessonId) return question.lessonId;
  const [, course, rest] = /^legacy:([^:]+):(.+)$/.exec(question.id) ?? [];
  if (!course) return null;
  // "match:a-b-c-d" is a round made of four questions: the first one's lesson. ":tf" and ":type" are forms of one.
  const ids = rest.startsWith('match:') ? rest.slice(6).split('-') : [rest.replace(/:(tf|type)$/, '')];
  for (const id of ids) {
    const found = lists.find((list) => list.course === course && list.ids.includes(id));
    if (found) return found.lessonId;
  }
  return null;
}
