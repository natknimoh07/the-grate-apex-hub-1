// A small in-memory stand-in for restAdmin() (api/_admin-rest.mjs), with the same preconditions.
export function memoryAdmin(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, { data: structuredClone(data), version: '1' }]));
  let clock = 1;
  const lost = () => Object.assign(new Error('precondition'), { code: 9 });
  const check = (path, precondition) => {
    const found = docs.get(path);
    if (precondition?.updateTime && found?.version !== precondition.updateTime) throw lost();
    if (precondition && 'exists' in precondition && Boolean(found) !== precondition.exists) throw lost();
  };
  const put = (path, data) => docs.set(path, { data: structuredClone(data), version: String(++clock) });
  const change = (path, changes) => put(path, { ...(docs.get(path)?.data ?? {}), ...changes });
  const wait = () => new Promise((done) => { setImmediate(done); });
  const doc = (path) => ({
    path,
    async get() { await wait(); const found = docs.get(path); return { exists: Boolean(found), id: path.split('/').pop(), updateTime: found?.version ?? null, data: () => (found ? structuredClone(found.data) : undefined) }; },
    async set(data, precondition) { await wait(); check(path, precondition); put(path, data); },
    async update(changes, precondition = { exists: true }) { await wait(); check(path, precondition); change(path, changes); },
  });
  const db = {
    doc,
    collection: (root) => ({ list: async () => ({ docs: [...docs].filter(([path]) => path.startsWith(`${root}/`)).map(([path, found]) => ({ id: path.split('/').pop(), data: () => found.data })) }) }),
    async commit(items) {
      await wait();
      items.forEach((item) => check(item.path, item.precondition));
      items.forEach((item) => (item.changes ? change(item.path, item.changes) : put(item.path, item.data)));
    },
  };
  return { db, read: (path) => docs.get(path)?.data, paths: () => [...docs.keys()] };
}
