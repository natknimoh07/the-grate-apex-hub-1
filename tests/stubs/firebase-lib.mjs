// Stand-in for src/lib/firebase.ts: signed in as `state.uid` (null = signed out), never online.
export const state = { uid: null };
export const auth = {
  get currentUser() { return state.uid ? { uid: state.uid, getIdToken: async () => { throw new Error('offline'); } } : null; },
  authStateReady: async () => undefined,
  onAuthStateChanged: () => () => undefined,
};
export const db = {};
export const app = {};
