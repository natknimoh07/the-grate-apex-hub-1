const CACHE_NAME = 'grateapex-pwa-v15';
// Study material kept for offline revision (question banks, lecture diagrams, and what
// Settings → Offline study saves: src/lib/offline-study.ts). A different prefix from
// CACHE_PREFIX on purpose: an app update must never delete what a learner saved.
const OFFLINE_CACHE = 'grateapex-offline-v1';
const CACHE_PREFIX = 'grateapex-pwa-';
const APP_SHELL = ['/', '/manifest.webmanifest', '/icons/grateapex-192-v2.png', '/icons/grateapex-512-v2.png'];
const CACHEABLE_DESTINATIONS = new Set(['font', 'image', 'script', 'style']);
// How long a question bank may take from the network before the saved copy is shown instead.
const BANK_WAIT_MS = 1500;

// A page names its entry script, and the entry script names EVERY page chunk of that version
// (the app loads each route on demand: /_expo/static/js/web/<route>-<hash>.js). A deploy removes
// the old chunks from the server, so a saved page whose chunks were never saved failed to load
// (owner, 2026-12-06: "app fails to download after updates"). Everything a version needs is saved
// together, and versions no saved page uses any more are removed (pruneOldVersions).
const STATIC_FILE = /\/_expo\/static\/[^"'\s<>]+\.(?:js|css)/g;
const ENTRY_FILE = /\/_expo\/static\/js\/web\/entry-[a-f0-9]+\.js/;
const isStatic = (pathname) => pathname.startsWith('/_expo/static/') && /\.(?:js|css)$/.test(pathname);

async function filesOfEntry(cache, entry) {
  try {
    const saved = await cache.match(entry);
    if (!saved) return [];
    const text = await saved.clone().text();
    return [...new Set([...text.matchAll(STATIC_FILE)].map((m) => m[0]))];
  } catch {
    return [];
  }
}

// What a saved page needs: the scripts and styles it names, its entry script and every chunk that names.
async function filesOfPage(cache, html) {
  const direct = [...new Set([...html.matchAll(STATIC_FILE)].map((m) => m[0]))];
  const entry = direct.find((file) => ENTRY_FILE.test(file)) || null;
  return { entry, direct, chunks: entry ? await filesOfEntry(cache, entry) : [] };
}

// Saved ONE FILE AT A TIME, at low priority (owner, 2026-12-06: "when I tap Biochemistry nothing
// opens"). Saving all ~100 files of a new version at once, right when the app opened, filled a
// phone's connection for a minute after every deploy, and the page the learner tapped waited behind
// them with a blank screen. On a slow connection or with data saver on, page chunks are not saved
// ahead at all (they are saved when opened; a missing one makes the app load the new version).
function slowConnection() {
  const connection = self.navigator && self.navigator.connection;
  if (!connection) return false;
  return connection.saveData === true || ['slow-2g', '2g', '3g'].includes(connection.effectiveType || '');
}

async function saveOneByOne(cache, files) {
  for (const file of files) {
    try {
      if (await cache.match(file)) continue;
      const response = await fetch(file, { priority: 'low', credentials: 'same-origin' });
      if (response.ok && response.type === 'basic') await cache.put(file, response);
    } catch { /* saving ahead is a favour */ }
  }
}

async function precacheShellAssets(cache, html, { pages = true } = {}) {
  const page = await filesOfPage(cache, html);
  await saveOneByOne(cache, page.direct);
  // The entry script is saved now, so the chunk list can be read from it.
  const chunks = page.entry ? await filesOfEntry(cache, page.entry) : [];
  if (pages && !slowConnection()) await saveOneByOne(cache, chunks);
  return { entry: page.entry, files: new Set([...page.direct, ...chunks]) };
}

// One 12 MB entry script per deploy piled up until the storage was full, and then no new script could
// be saved. Keep the version the learner is on now and the one they were on, drop the rest.
async function pruneOldVersions(cache, current, previousHtml) {
  try {
    if (!current.entry || !(await cache.match(current.entry))) return;
    const keep = new Set([current.entry]);
    const used = new Set(current.files);
    if (previousHtml) {
      const before = await filesOfPage(cache, previousHtml);
      if (before.entry) keep.add(before.entry);
      [...before.direct, ...before.chunks].forEach((file) => used.add(file));
    }
    for (const request of await cache.keys()) {
      if (new URL(request.url).pathname.startsWith('/_expo/static/')) continue;
      const saved = await cache.match(request);
      if (!saved || !(saved.headers.get('content-type') || '').includes('text/html')) continue;
      const page = await filesOfPage(cache, await saved.text());
      if (!page.entry) continue;
      // A page that names scripts about to be removed goes too: it would be served and then fail.
      if (!keep.has(page.entry)) await cache.delete(request);
      else [...page.direct, ...page.chunks].forEach((file) => used.add(file));
    }
    for (const request of await cache.keys()) {
      const path = new URL(request.url).pathname;
      if (isStatic(path) && !used.has(path)) await cache.delete(request);
    }
  } catch { /* tidying is optional */ }
}

// One refresh at a time: two at once could each remove what the other has just saved.
let shellWork = Promise.resolve();

function refreshShell(request, previous) {
  const work = shellWork.then(async () => {
    try {
      const response = await fetch(request.url, { cache: 'no-store', credentials: 'same-origin' });
      if (!response.ok || response.type !== 'basic' || response.redirected) return null;
      const copy = response.clone();
      const html = await response.clone().text();
      const cache = await caches.open(CACHE_NAME);
      const current = await precacheShellAssets(cache, html);
      await cache.put(request, copy);
      const before = previous ? await previous.text().catch(() => '') : '';
      await pruneOldVersions(cache, current, before);
      return response;
    } catch {
      return null;
    }
  });
  shellWork = work.catch(() => undefined);
  return work;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    // One missing file must never stop the worker from installing (a failed install
    // means no push at all), so each file is cached on its own and failures are ignored.
    try {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(APP_SHELL.map((url) => cache.add(url).catch(() => undefined)));
      const shell = await cache.match('/');
      // Only what the start page needs: a long install could be stopped by the browser, and then this
      // worker would never take over. The page chunks follow on the next open (refreshShell).
      if (shell) await precacheShellAssets(cache, await shell.text(), { pages: false });
    } catch { /* caching is optional */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // The 3D atlas (/atlas/...) is never touched by this worker: not the page, not its scripts, not its models. It is a
  // standalone viewer that changes whenever it is redeployed, and a saved copy (this worker used to fall back to one when
  // the connection was slow) left phones stuck on an old, broken version. The browser's normal checks keep it fresh:
  // the page is revalidated on every open (vercel.json) and its address carries a fresh ?v= stamp (src/lib/atlas-theme.ts).
  if (new URL(request.url).pathname.startsWith('/atlas/')) return;
  // Firebase's sign-in helper (/__/auth/..., proxied to Firebase by vercel.json for the installed
  // app's Google sign-in) always goes straight to the network and is never saved: a saved or
  // re-fetched copy loses the one-time sign-in result and leaves the learner on the login page.
  if (new URL(request.url).pathname.startsWith('/__/')) return;
  // Vercel Web Analytics (/_vercel/insights/...) always goes straight to the network.
  if (new URL(request.url).pathname.startsWith('/_vercel/')) return;
  // The 3D organs shown with the lesson simulations (/sim3d/...) use the atlas models: same rule.
  if (new URL(request.url).pathname.startsWith('/sim3d/')) return;
  // The Android app download (public/downloads) goes straight to the network: never saved.
  if (new URL(request.url).pathname.startsWith('/downloads/')) return;
  // Game builds (public/game-builds): played offline once played (or warmed up) online.
  // Online, every file comes from the network as usual (the browser's "has it changed?"
  // check keeps that cheap, so updates always show); a copy goes into the offline cache,
  // and the large engine file is written again only when it changed (ETag). Offline, the
  // saved copy is used. The original request is fetched as is, so the host's redirect
  // (play.html → /play) passes through untouched, and a redirected reply is never saved.
  const gamePath = new URL(request.url).pathname;
  if (gamePath.startsWith('/game-builds/')) {
    if (request.headers.has('range')) return;
    event.respondWith((async () => {
      const cache = await caches.open(OFFLINE_CACHE);
      try {
        const response = await fetch(request);
        if (response.status === 200 && response.type === 'basic' && !response.redirected) {
          const saved = await cache.match(gamePath);
          const tag = response.headers.get('etag');
          if (!saved || !tag || saved.headers.get('etag') !== tag) {
            event.waitUntil(cache.put(gamePath, response.clone()).catch(() => undefined));
          }
        }
        return response;
      } catch {
        return (await cache.match(gamePath)) || Response.error();
      }
    })());
    return;
  }

  if (request.mode === 'navigate') {
    // Serve the saved page shell immediately so repeat opens never stall on the network,
    // then refresh the shell (and pre-cache its scripts/styles) in the background.
    // AppUpdateWatcher still detects new versions and lets the learner choose when to reload.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = (await cache.match(request)) || (await cache.match(request, { ignoreSearch: true })) || (await cache.match('/'));
      if (cached) {
        event.waitUntil(refreshShell(request, cached.clone()));
        return cached;
      }
      try {
        const response = await fetch(request.url, { cache: 'no-store', credentials: 'same-origin' });
        if (response.ok && response.type === 'basic' && !response.redirected) {
          const copy = response.clone();
          event.waitUntil(cache.put(request, copy).catch(() => undefined));
        }
        return response;
      } catch {
        return Response.error();
      }
    })());
    return;
  }

  const url = new URL(request.url);

  // Question banks: the newest copy from the network (a cheap "has it changed?" check), saved for
  // offline study. The saved copy is used only when there is no connection, or when the network
  // takes longer than BANK_WAIT_MS (the download then finishes in the background, for next time).
  // Until 2026-11-07 the saved copy came first, so after a bank update a lesson's practice found
  // only the questions the old copy had (the Blood lesson: "110 questions", then 60 in the quiz).
  // A request that explicitly asks for a fresh copy (Settings → Offline study) goes to the network.
  if (url.pathname.startsWith('/curriculum/') && url.pathname.endsWith('.json')) {
    if (request.cache === 'reload' || request.cache === 'no-store') return;
    event.respondWith((async () => {
      const cache = await caches.open(OFFLINE_CACHE);
      const refresh = fetch(request.url, { cache: 'no-cache' }).then(async (response) => {
        if (response.ok) await cache.put(request, response.clone());
        return response;
      });
      event.waitUntil(refresh.catch(() => undefined));
      const cached = await cache.match(request);
      if (!cached) return refresh;
      const slow = new Promise((resolve) => setTimeout(() => resolve(null), BANK_WAIT_MS));
      const fresh = await Promise.race([refresh.then((response) => (response.ok ? response : null), () => null), slow]);
      return fresh || cached;
    })());
    return;
  }

  // Lecture diagrams: once seen, they are kept for offline study.
  if (url.pathname.startsWith('/figures/')) {
    if (request.cache === 'reload' || request.cache === 'no-store') return;
    event.respondWith((async () => {
      const cache = await caches.open(OFFLINE_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  // Only cache static, fingerprinted assets. App data and other requests must
  // always reach the network so an installed shortcut cannot pin stale content.
  if (!CACHEABLE_DESTINATIONS.has(request.destination)) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) {
      // Saving is a favour: a full cache must never stop the script from loading.
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      } catch { /* storage full: the script is still used this time */ }
    }
    return response;
  })());
});

// The number on the app icon = alerts still waiting in the notification centre.
// (Alerts with the same tag replace each other, so this is a fair unread count.)
async function syncBadge() {
  try {
    const waiting = (await self.registration.getNotifications()).length;
    if (waiting > 0) await navigator.setAppBadge?.(waiting);
    else await navigator.clearAppBadge?.();
  } catch { /* badges are optional */ }
}

// Push from the server (api/push.mjs): new messages while the app is closed or in the background.
// When the app is open on screen it shows its own toast, so no system alert then.
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data ? event.data.text() : '' }; }
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    // Apple's push service (iPhone and iPad) cancels a site's alerts after a few pushes
    // that show nothing, so there every push is shown, even with the app on screen.
    let apple = false;
    try {
      const subscription = await self.registration.pushManager.getSubscription();
      apple = Boolean(subscription && new URL(subscription.endpoint).hostname.endsWith('apple.com'));
    } catch { /* treat as not Apple */ }
    if (!apple && windows.some((client) => client.visibilityState === 'visible' && client.focused)) return;
    // Reminders (api/reminders.mjs) may carry a picture and action buttons, like a
    // widget outside the app: each action has its own page to open.
    const actions = Array.isArray(data.actions) ? data.actions.filter((a) => a && a.action && a.title).slice(0, 2) : [];
    await self.registration.showNotification(data.title || 'GrAte Apex Hub', {
      body: data.body || '',
      icon: '/icons/grateapex-192-v2.png',
      // The small monochrome mark Android shows in the status bar.
      badge: '/icons/badge-flame.png',
      image: data.image || undefined,
      tag: data.tag || undefined,
      renotify: Boolean(data.tag),
      actions: actions.map((a) => ({ action: a.action, title: a.title })),
      data: { href: data.href || '/', actionHrefs: Object.fromEntries(actions.map((a) => [a.action, a.href || data.href || '/'])) },
    });
    await syncBadge();
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const hrefs = event.notification.data?.actionHrefs || {};
  const href = (event.action && hrefs[event.action]) || event.notification.data?.href || '/';
  event.waitUntil((async () => {
    await syncBadge();
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows[0];
    if (existing) {
      try {
        await existing.focus();
        if ('navigate' in existing) await existing.navigate(href);
        return;
      } catch { /* some phones refuse: open the page in a new window instead */ }
    }
    await self.clients.openWindow(href);
  })());
});
