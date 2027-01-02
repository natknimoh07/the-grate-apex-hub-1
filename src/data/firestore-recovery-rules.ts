// When Firebase's browser copy breaks ("INTERNAL ASSERTION FAILED", crash report 2027-01-01: b815 "The transaction
// was aborted" on /learn), Firebase stops for the rest of that visit, so lists, saves and sync silently fail until
// the app is opened again. lib/firebase.ts then switches to memory for a week and opens the app again by itself,
// but only on pages where nothing is in progress: never in a lesson, quiz, chat or battle, where a reload would
// lose what the learner is doing.
const RESTING_PAGES = /^\/(?:(?:login|learn|explore|profile|settings|progress|social|games)?\/?)$/;

/** True for a page with no work in progress (home, Study, Explore, You, Settings, Connect, Games lists). */
export function safeToReloadFor(pathname: string): boolean {
  return RESTING_PAGES.test(pathname.replace(/\/+$/, '') || '/');
}
