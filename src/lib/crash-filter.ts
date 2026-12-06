// Not the app's code, and nothing the learner sees, so not worth an email (crash reports
// 2026-10-25 to 12-04): scripts a browser puts into every page (Firefox for iPhone's
// __firefox__, a Safari extension's EmptyRanges), Google's sign-in script failing to set up
// its frame (getContext), Firebase finishing a Google pop-up that was already closed
// ("Pending promise was never set"), and work the page cancelled on purpose (AbortError).
const NOT_OURS = /__firefox__|EmptyRanges|Pending promise was never set/;

export function isNotOurCrash(problem: { name?: string; message?: string; stack?: string }) {
  const text = `${problem.name ?? ''}: ${problem.message ?? ''}`;
  if (NOT_OURS.test(text) || NOT_OURS.test(problem.stack ?? '')) return true;
  if (problem.name === 'AbortError') return true;
  return /getContext/.test(text) && /apis\.google\.com/.test(problem.stack ?? '');
}
