// Stands in for data/community.ts in tests/cheers-delivery.test.mjs.
export const notes = { outcome: 'sent', calls: [] };
export async function sendCheerNote(...args) {
  notes.calls.push(args);
  return notes.outcome;
}
