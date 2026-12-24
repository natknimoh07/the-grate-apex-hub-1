// How Back works (owner, 2026-12-24): the app's Back button and the phone's or browser's Back follow
// the same list of visited pages, and finishing questions goes back to where they were started.
// Pure: tests/page-history.test.mjs. Used by both tab shells (components/app-tabs*.tsx).
//
// Every page visited is one entry, with its own parameters (`backBehavior="fullHistory"`), exactly like
// the browser's own list. The router changes the browser's list by how much this one grew or shrank
// (expo-router's useLinking), so each rule below must change the length by the pages it really adds or drops.
//
// - "Replace" swaps the current entry. (The router's own version cut the list at the wrong place, so a
//   finished quiz stayed behind its results and Back returned to it.)
// - Question pages never pile up: results → "practise my mistakes" → results is one entry.
// - Leaving a question page for the page under it ("Back to the course", Exit) goes back to it.

type Params = Record<string, unknown> | undefined;
type Entry = { type?: string; key: string; params?: Params };
type Route = { key: string; name: string; params?: Params };
type State = { key: string; index: number; routes: Route[]; history: Entry[] };
type Action = { type: string; target?: string; payload?: { name?: string; params?: Params } };
type Router = { getStateForAction: (state: any, action: any, options: any) => any };

/** Pages that ask questions, and the results after them. */
const QUESTION_PAGES: ReadonlySet<string> = new Set(['learn/quiz', 'learn/review', 'learn/hb-practice', 'learn/results', 'learn/apex', 'learn/mock-session']);
// Stamps that only make a link work twice; they do not make it another page.
const STAMPS: ReadonlySet<string> = new Set(['t', 'attempt']);

export const isQuestionPage = (name: string | undefined) => QUESTION_PAGES.has(name ?? '');

/** Everything the link asks for is what the visited page already shows. */
export function sameVisit(asked: Params, visited: Params): boolean {
  return Object.entries(asked ?? {}).every(([key, value]) => value === undefined || STAMPS.has(key) || String(visited?.[key] ?? '') === String(value));
}

export function pageHistoryRouter<T extends Router>(original: T): Pick<T, 'getStateForAction'> {
  const getStateForAction = (state: State, action: Action, options: unknown): unknown => {
    const opens = action.type === 'NAVIGATE' || action.type === 'JUMP_TO';
    const replaces = action.type === 'REPLACE';
    if ((!opens && !replaces) || (action.target && action.target !== state.key)) return original.getStateForAction(state, action, options);

    const from = state.routes[state.index];
    const to = state.routes.find((route) => route.name === action.payload?.name);
    if (!to) return original.getStateForAction(state, action, options);

    const under = state.history[state.history.length - 2];
    const leavesQuestions = isQuestionPage(from.name) && !isQuestionPage(to.name);
    if ((replaces || leavesQuestions) && to.key !== from.key && under?.key === to.key && sameVisit(action.payload?.params, under.params)) {
      return original.getStateForAction(state, { type: 'GO_BACK' }, options);
    }
    const swaps = replaces || (isQuestionPage(from.name) && isQuestionPage(to.name));
    if (!swaps) return original.getStateForAction(state, action, options);
    return original.getStateForAction({ ...state, history: state.history.slice(0, -1) }, replaces ? { ...action, type: 'JUMP_TO' } : action, options);
  };
  return { getStateForAction } as Pick<T, 'getStateForAction'>;
}
