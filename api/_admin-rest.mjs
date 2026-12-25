// The few Firebase admin calls server/account-deletion.mjs needs, made with plain
// web requests and the service account (like api/push.mjs and api/reminders.mjs),
// in the same shape as the firebase-admin SDK. firebase-admin itself would not
// load on Vercel (FUNCTION_INVOCATION_FAILED, 2026-10-25). Files starting with
// "_" are not routes.
//
// Local checks: with FIRESTORE_EMULATOR_HOST / FIREBASE_AUTH_EMULATOR_HOST set
// (never on Vercel) it talks to the emulators instead, and reads sign-in tokens
// without a signature, as the emulators make them and as firebase-admin does there.
import { createRemoteJWKSet, decodeJwt, importPKCS8, jwtVerify, SignJWT } from 'jose';

import { adminToken, DATASTORE_SCOPE, serviceAccount } from './_admin.mjs';

const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
const AUTH_SCOPE = 'https://www.googleapis.com/auth/identitytoolkit';

class FieldValueSentinel {
  constructor(kind, value) {
    this.kind = kind;
    this.value = value;
  }
}
/** Did this error come from a project's free daily allowance being used up? (also what the server's REST helper throws) */
export const isQuotaError = (error) => error?.code === 'RESOURCE_EXHAUSTED' || /RESOURCE_EXHAUSTED|quota exceeded|\b429\b/i.test(String(error?.message ?? error ?? ''));

export const FieldValue = {
  increment: (n) => new FieldValueSentinel('increment', n),
  arrayRemove: (...values) => new FieldValueSentinel('arrayRemove', values),
  delete: () => new FieldValueSentinel('delete'),
};

function encode(value) {
  if (value === null || value === undefined) return { nullValue: null };
  if (typeof value === 'string') return { stringValue: value };
  if (value instanceof Date) return { timestampValue: value.toISOString() };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)])) } };
}

function decode(value) {
  if (!value || typeof value !== 'object') return null;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('referenceValue' in value) return value.referenceValue;
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(decode);
  if ('mapValue' in value) return Object.fromEntries(Object.entries(value.mapValue.fields ?? {}).map(([k, v]) => [k, decode(v)]));
  return null;
}

/** A field path for Firestore: segments that are not plain names are quoted. */
const fieldPath = (path) => path.split('.').map((part) => (/^[A-Za-z_][A-Za-z_0-9]*$/.test(part) ? part : `\`${part.replace(/[`\\]/g, '\\$&')}\``)).join('.');

/** An admin `{ auth, db, FieldValue }` for the project, or null without a service account. */
export function restAdmin(account = serviceAccount()) {
  const emulatorFirestore = process.env.FIRESTORE_EMULATOR_HOST;
  const emulatorAuth = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  if (!account && !emulatorFirestore) return null;
  const project = account?.project_id || 'grate-apex';
  const root = `projects/${project}/databases/(default)/documents`;
  const firestoreBase = emulatorFirestore ? `http://${emulatorFirestore}/v1` : 'https://firestore.googleapis.com/v1';
  const authBase = emulatorAuth ? `http://${emulatorAuth}/identitytoolkit.googleapis.com/v1` : 'https://identitytoolkit.googleapis.com/v1';
  const bearer = async (scope) => (emulatorFirestore ? 'owner' : adminToken(account, scope));

  async function call(url, { method = 'GET', body, scope = DATASTORE_SCOPE, allow404 = false } = {}) {
    const response = await fetch(url, {
      method,
      headers: { authorization: `Bearer ${await bearer(scope)}`, 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (allow404 && response.status === 404) return null;
    const text = await response.text();
    const data = text ? JSON.parse(text) : {};
    if (!response.ok) {
      const error = new Error(data?.error?.message || `${method} ${url} failed (${response.status})`);
      error.code = data?.error?.status === 'FAILED_PRECONDITION' || data?.error?.status === 'ALREADY_EXISTS' || data?.error?.status === 'ABORTED' ? 9 : data?.error?.status;
      throw error;
    }
    return data;
  }

  const docUrl = (path) => `${firestoreBase}/${root}/${path}`;

  /** One write that changes only the given fields (dotted names reach inside maps). */
  function updateWrite(path, changes, precondition) {
    const fields = {};
    const mask = [];
    const transforms = [];
    for (const [key, value] of Object.entries(changes)) {
      if (value instanceof FieldValueSentinel) {
        if (value.kind === 'delete') mask.push(fieldPath(key));
        else if (value.kind === 'increment') transforms.push({ fieldPath: fieldPath(key), increment: encode(value.value) });
        else if (value.kind === 'arrayRemove') transforms.push({ fieldPath: fieldPath(key), removeAllFromArray: { values: value.value.map(encode) } });
      } else {
        mask.push(fieldPath(key));
        setPath(fields, key.split('.'), encode(value));
      }
    }
    return {
      update: { name: `${root}/${path}`, fields },
      updateMask: { fieldPaths: mask },
      updateTransforms: transforms,
      ...(precondition ? { currentDocument: precondition } : {}),
    };
  }

  /**
   * Several writes in one step: all of them happen, or none. Each is { path, data } (the whole
   * document) or { path, changes } (some fields), with a `precondition` as in set() and update().
   * A lost race throws code 9. (Coins, 2026-12-24.)
   */
  async function commit(items) {
    const writes = items.map((item) => (item.changes
      ? updateWrite(item.path, item.changes, item.precondition ?? null)
      : { update: { name: `${root}/${item.path}`, fields: encode(item.data).mapValue.fields }, ...(item.precondition ? { currentDocument: item.precondition } : {}) }));
    await call(`${firestoreBase}/${root}:commit`, { method: 'POST', body: { writes } });
  }

  function docRef(path) {
    const parts = path.split('/');
    return {
      id: parts[parts.length - 1],
      path,
      get parent() {
        return collectionRef(parts.slice(0, -1).join('/'));
      },
      collection: (id) => collectionRef(`${path}/${id}`),
      async get() {
        const data = await call(docUrl(path), { allow404: true });
        return { exists: Boolean(data), id: parts[parts.length - 1], ref: docRef(path), updateTime: data?.updateTime ?? null, fields: data?.fields ?? null, data: () => (data ? decode({ mapValue: { fields: data.fields ?? {} } }) : undefined) };
      },
      /**
       * Writes the whole document. `precondition` makes it safe when two requests race:
       * { exists: false } only creates, { updateTime } only replaces the version that was
       * read. A lost race throws an error with code 9 (FAILED_PRECONDITION), so the caller
       * can read again and retry. (Used by api/battle.mjs.)
       */
      async set(data, precondition) {
        const fields = encode(data).mapValue.fields;
        const write = { update: { name: `${root}/${path}`, fields } };
        if (precondition?.updateTime) write.currentDocument = { updateTime: precondition.updateTime };
        else if (precondition && 'exists' in precondition) write.currentDocument = { exists: Boolean(precondition.exists) };
        await call(`${firestoreBase}/${root}:commit`, { method: 'POST', body: { writes: [write] } });
      },
      async delete() {
        await call(docUrl(path), { method: 'DELETE' });
      },
      /**
       * Changes only the given fields. The document must exist, unless `precondition` says otherwise:
       * { updateTime } (the version that was read), { exists: false } (creates it), null (either way).
       */
      async update(changes, precondition = { exists: true }) {
        await call(`${firestoreBase}/${root}:commit`, { method: 'POST', body: { writes: [updateWrite(path, changes, precondition)] } });
      },
    };
  }

  function collectionRef(path) {
    const parts = path.split('/');
    const id = parts[parts.length - 1];
    return {
      id,
      path,
      get parent() {
        return parts.length > 1 ? docRef(parts.slice(0, -1).join('/')) : null;
      },
      where: (field, op, value) => query(parts.length > 1 ? `${root}/${parts.slice(0, -1).join('/')}` : root, id, false, field, op, value),
      /** Every document, newest (or oldest) first by a field, up to `limit` (the feed move, 2026-12-18). */
      orderBy: (field, direction = 'asc') => query(parts.length > 1 ? `${root}/${parts.slice(0, -1).join('/')}` : root, id, false, null, null, null).orderBy(field, direction),
      /**
       * Up to `max` documents of this collection, in pages of 300. Each comes with its raw
       * Firestore `fields`, so a copy keeps timestamps as timestamps (learning move, 2026-12-13).
       */
      async list(max = 1000, start) {
        const docs = [];
        let pageToken = start;
        let nextPageToken = null;
        do {
          const params = new URLSearchParams({ pageSize: String(Math.min(300, max - docs.length)) });
          if (pageToken) params.set('pageToken', pageToken);
          const page = await call(`${docUrl(path)}?${params}`, { allow404: true });
          for (const item of page?.documents ?? []) {
            const fields = item.fields ?? {};
            const itemPath = item.name.slice(root.length + 1);
            docs.push({ id: itemPath.split('/').pop(), ref: docRef(itemPath), exists: true, fields, data: () => decode({ mapValue: { fields } }) });
          }
          pageToken = page?.nextPageToken;
          nextPageToken = pageToken ?? null;
        } while (pageToken && docs.length < max);
        // `nextPageToken` lets a caller carry on where it stopped (chat move, 2026-12-17).
        return { docs, nextPageToken };
      },
    };
  }

  const OPERATORS = { '==': 'EQUAL', 'array-contains': 'ARRAY_CONTAINS', '>': 'GREATER_THAN', '>=': 'GREATER_THAN_OR_EQUAL' };

  function query(parent, collectionId, allDescendants, field, op, value) {
    const extra = { order: null, max: null };
    const filters = field ? [{ field, op, value }] : [];
    const whereOf = () => {
      const all = filters.map((item) => ({ fieldFilter: { field: { fieldPath: fieldPath(item.field) }, op: OPERATORS[item.op] ?? 'EQUAL', value: encode(item.value) } }));
      return all.length > 1 ? { compositeFilter: { op: 'AND', filters: all } } : all[0];
    };
    const self = {
      where(nextField, nextOp, nextValue) {
        filters.push({ field: nextField, op: nextOp, value: nextValue });
        return self;
      },
      /** How many documents match, counted by the database: one read per 1,000, not one each (2026-12-25). */
      async count() {
        const structuredQuery = { from: [{ collectionId, allDescendants }], ...(filters.length ? { where: whereOf() } : {}) };
        const rows = await call(`${firestoreBase}/${parent}:runAggregationQuery`, { method: 'POST', body: { structuredAggregationQuery: { structuredQuery, aggregations: [{ alias: 'n', count: {} }] } } });
        const total = (Array.isArray(rows) ? rows : [rows]).find((row) => row?.result)?.result.aggregateFields?.n?.integerValue;
        if (total === undefined) throw new Error('The database gave no count.');
        return Number(total);
      },
      orderBy(orderField, direction = 'asc') {
        extra.order = { field: { fieldPath: fieldPath(orderField) }, direction: direction === 'desc' ? 'DESCENDING' : 'ASCENDING' };
        return self;
      },
      limit(count) {
        extra.max = count;
        return self;
      },
      async get() {
        const structuredQuery = { from: [{ collectionId, allDescendants }] };
        if (filters.length) structuredQuery.where = whereOf();
        if (extra.order) structuredQuery.orderBy = [extra.order];
        if (extra.max) structuredQuery.limit = extra.max;
        const rows = await call(`${firestoreBase}/${parent}:runQuery`, { method: 'POST', body: { structuredQuery } });
        const docs = (Array.isArray(rows) ? rows : []).filter((row) => row.document).map((row) => {
          const path = row.document.name.slice(root.length + 1);
          const fields = row.document.fields ?? {};
          return { id: path.split('/').pop(), ref: docRef(path), exists: true, fields, data: () => decode({ mapValue: { fields } }) };
        });
        return { docs };
      },
    };
    return self;
  }

  async function recursiveDelete(ref) {
    let pageToken;
    do {
      const page = await call(`${docUrl(ref.path)}:listCollectionIds`, { method: 'POST', body: { pageSize: 100, pageToken } });
      for (const collectionId of page.collectionIds ?? []) {
        let docsToken;
        do {
          const params = new URLSearchParams({ pageSize: '300', showMissing: 'true' });
          if (docsToken) params.set('pageToken', docsToken);
          const list = await call(`${docUrl(`${ref.path}/${collectionId}`)}?${params}`);
          for (const item of list.documents ?? []) await recursiveDelete(docRef(item.name.slice(root.length + 1)));
          docsToken = list.nextPageToken;
        } while (docsToken);
      }
      pageToken = page.nextPageToken;
    } while (pageToken);
    await call(docUrl(ref.path), { method: 'DELETE' });
  }

  /**
   * Creates the documents that do not exist yet, up to 500 a request, and leaves the ones that
   * do. Each item is `{ path, fields }` (raw, from list()) or `{ path, data }`. Returns how many
   * were created. A quota error throws (code RESOURCE_EXHAUSTED), so the caller can stop.
   */
  async function createMissing(items) {
    let created = 0;
    for (let i = 0; i < items.length; i += 500) {
      const writes = items.slice(i, i + 500).map((item) => ({
        update: { name: `${root}/${item.path}`, fields: item.fields ?? encode(item.data).mapValue.fields },
        currentDocument: { exists: false },
      }));
      const result = await call(`${firestoreBase}/${root}:batchWrite`, { method: 'POST', body: { writes } });
      for (const status of result.status ?? []) {
        const code = Number(status?.code) || 0;
        if (code === 0) created += 1;
        else if (code === 6 || code === 9) continue; // already there
        else {
          const error = new Error(status?.message || `Copy failed (${code})`);
          error.code = code === 8 ? 'RESOURCE_EXHAUSTED' : code;
          throw error;
        }
      }
    }
    return created;
  }

  const db = {
    createMissing,
    commit,
    doc: docRef,
    collection: collectionRef,
    collectionGroup: (id) => ({ where: (field, op, value) => query(root, id, true, field, op, value) }),
    recursiveDelete,
  };

  const auth = {
    /**
     * Checks a sign-in token. With checkRevoked (account deletion) it also asks Firebase
     * whether the account is disabled or its sign-ins were cancelled since this one (a
     * password change does that), as firebase-admin does (2026-11-10 audit: it used to skip this).
     */
    async verifyIdToken(token, checkRevoked = false) {
      let payload;
      if (emulatorAuth) {
        payload = decodeJwt(token);
        payload = { ...payload, sub: payload.sub ?? payload.user_id };
      } else {
        ({ payload } = await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${project}`, audience: project }));
      }
      if (!payload.sub) throw new Error('No user in the token.');
      if (checkRevoked) {
        const found = await call(`${authBase}/projects/${project}/accounts:lookup`, { method: 'POST', body: { localId: [payload.sub] }, scope: AUTH_SCOPE });
        const user = found?.users?.[0];
        if (!user) throw new Error('No such account.');
        if (user.disabled) throw new Error('This account is disabled.');
        if (Number(user.validSince || 0) > Number(payload.auth_time || 0)) throw new Error('This sign-in was cancelled.');
      }
      return { ...payload, uid: payload.user_id ?? payload.sub };
    },
    async deleteUser(uid) {
      try {
        await call(`${authBase}/projects/${project}/accounts:delete`, { method: 'POST', body: { localId: uid }, scope: AUTH_SCOPE });
      } catch (error) {
        if (/USER_NOT_FOUND/.test(String(error?.message))) {
          error.code = 'auth/user-not-found';
        }
        throw error;
      }
    },
    async createCustomToken(uid) {
      if (!account) throw new Error('No service account is available to mint a Live Quiz sign-in token.');
      const key = await importPKCS8(account.private_key, 'RS256');
      return new SignJWT({ uid })
        .setProtectedHeader({ alg: 'RS256', typ: 'JWT' })
        .setIssuer(account.client_email)
        .setSubject(account.client_email)
        .setAudience('https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit')
        .setIssuedAt()
        .setExpirationTime('1h')
        .sign(key);
    },
  };

  // `project` lets callers keep a small per-project cache (api/_app-data.mjs appDataRoute).
  return { auth, db, FieldValue, project };
}

function setPath(target, parts, value) {
  const [head, ...rest] = parts;
  if (!rest.length) {
    target[head] = value;
    return;
  }
  target[head] = target[head] ?? { mapValue: { fields: {} } };
  setPath(target[head].mapValue.fields, rest, value);
}
