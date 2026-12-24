// The learner's real username for a league row (security audit, 2026-12-24: the row used to show
// whatever name the app sent, so a learner could appear in the league as somebody else).
//
// A row is saved often, so this is kept cheap: a checked name is remembered here for six hours, then
// looked up in grate-apex-7 (feedUsers/{uid}, written by the server at sign-in), and the main project
// is read only when those two disagree with the app (e.g. just after a rename).
const KEEP_MS = 6 * 60 * 60_000;
const RECHECK_MS = 60_000;
const known = new Map(); // uid -> { name, at }

const clean = (name) => (typeof name === 'string' ? name.trim().toLowerCase() : '');
async function nameAt(admin, path) {
  if (!admin) return '';
  try {
    const snap = await admin.db.doc(path).get();
    return snap.exists ? clean(snap.data()?.username) : '';
  } catch {
    return ''; // out of reads for the day, or not reachable
  }
}

/** The name to show: the account's own. The app's word is taken only when no project can say. */
export async function realUsername({ mainAdmin, feedAdmin, uid, claimed, now = Date.now(), memory = known }) {
  const asked = clean(claimed);
  const kept = memory.get(uid);
  if (kept && now - kept.at < (kept.name === asked ? KEEP_MS : RECHECK_MS)) return kept.name;
  let name = await nameAt(feedAdmin, `feedUsers/${uid}`);
  if (!name || name !== asked) name = (await nameAt(mainAdmin, `users/${uid}`)) || name;
  if (!name) return asked;
  if (memory.size > 5000) memory.clear();
  memory.set(uid, { name, at: now });
  return name;
}
