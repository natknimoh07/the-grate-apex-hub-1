/**
 * Saves a switch that is shown at once and saved behind it (a like). Taps while a save is running only
 * change what is wanted: one save runs at a time for each thing, and the last tap wins.
 * `onFail` gets what is really saved, to put the screen right. Pure: tests/latest-wins.test.mjs.
 */
export function latestWins(save: (id: string, on: boolean) => Promise<unknown>, onFail: (id: string, saved: boolean, error: unknown) => void) {
  const running = new Map<string, { wanted: boolean }>();
  return async (id: string, on: boolean) => {
    const busy = running.get(id);
    if (busy) { busy.wanted = on; return; }
    const job = { wanted: on };
    let saved = !on;
    running.set(id, job);
    try {
      while (job.wanted !== saved) {
        const next = job.wanted;
        await save(id, next);
        saved = next;
      }
    } catch (error) {
      onFail(id, saved, error);
    } finally {
      running.delete(id);
    }
  };
}
