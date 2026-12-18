// Never let a slow database hold a page (2026-12-18: "I tap and it takes a while before something opens").
// Firebase can answer slowly on a weak connection, and keeps retrying quietly for about ten seconds when
// it cannot be reached (for example once the free daily reads are used up). Pages that have something
// good enough on the device use these two helpers to carry on after a short wait.

/**
 * The answer of `request`, unless it takes longer than `ms` and `fallback` (e.g. the copy saved on the
 * last visit) has something: then that. `request` is never cancelled, so its late answer can still be
 * saved for next time; and when there is no fallback the page simply waits for the request as before.
 */
export function answerOrFallback<T>(request: Promise<T>, fallback: () => Promise<T | null>, ms: number): Promise<T> {
  // A late failure of the request is not this page's problem (the caller still sees an early one).
  request.catch(() => undefined);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const slow = new Promise<T | null>((resolve) => {
    timer = setTimeout(() => {
      fallback().then(resolve, () => resolve(null));
    }, ms);
  });
  return Promise.race([request, slow])
    .then((value) => (value === null ? request : value))
    .finally(() => clearTimeout(timer));
}

/** Waits for `work` for at most `ms`. Never rejects: the caller carries on either way. */
export function waitAtMost(work: Promise<unknown>, ms: number): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    work.then(() => undefined, () => undefined),
    new Promise<void>((resolve) => { timer = setTimeout(resolve, ms); }),
  ]).finally(() => clearTimeout(timer));
}
