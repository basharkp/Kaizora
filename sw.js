'use strict';

// Generated release inventory only; worker logic below is maintained by hand.
// BEGIN RELEASE
const RELEASE = '2.0.8';
const ASSETS = {
  "assets/icons/apple-touch-icon.png": "553210691eb226aa655c6d1e07457c47f956c2171f1765b9c6b4f97ed220328f",
  "assets/icons/icon-192.png": "16f65ae027beca8af826063afe479c2c3baf1f622f109926b186fa47c5ba9b0f",
  "assets/icons/icon-512.png": "a4378f657da53732e189dea0bee6ef7588320a4cf8081c439541e9f0fe653aa3",
  "assets/icons/maskable-192.png": "4325352df49251374f91ebe0f7edadfb4a046886be4b9cdc1a8e942c9ae2a257",
  "assets/icons/maskable-512.png": "53bbb596da39a3bcfd04c144c8f0eaefd9b6f12bd8fc595a850dad05ad084bee",
  "assets/kaizora-mark.svg": "fefc4fd0b12b15bd2e4f210fe214a6629f278c869990b2ddd3c0005abaef6fe5",
  "css/base.css": "8949a203c0f06cdc6ebdae0d888e8453820f0039af962dd09da334542066b5d7",
  "css/components.css": "3c8d7d20eb8e8be2e83e95d5a02c67cee1ced36dc2cabdc27f683b27539d6151",
  "css/pwa.css": "2b36d96547ad0e398ade9409aeda6dd36be5ba96018f64f480419c136d222fa0",
  "css/shell.css": "00ad7f676886d2e58fc3fa5808f6902b231a3cde759d6cf6b818d5e845452e25",
  "css/tokens.css": "8f58c1c1fc73140b05d69819adfd8d623b7e68f5d7a60ec8ffa7b678a64c8f6b",
  "index.html": "379e9496322f4bc758694fd993925cc1a3fca52f572c8368b0fd70e22264c82d",
  "js/app.js": "498b406201299ba00953414526ae73751a8f8b599a400727e0b95fb550347f63",
  "js/appearance.js": "317f32c6c1ca9318b75fc661728dce209e7b5ca90761f74f15bd90d250d262fb",
  "js/data/backup.js": "6de129bcf19b12a7decbd279006ba8cd7e4cb1a7b1f368d3d7ced2bf2c619618",
  "js/data/database.js": "a89f804c7eccc4648b15d555df3160afcf3183df65d66d6c4199bc17955db06a",
  "js/data/origin.js": "21a907f602d1424f81c7afbceb61b74efe9bb08bcaab01a8f894494b3afa031c",
  "js/data/preferences.js": "e547ce930d6c564204977b8a612c5e4ef6c477bc58207265ad842624a817c082",
  "js/data/schema.js": "ed9077d3e87de350aa1b35816af997d759e236e4988fd2d77dc513895c8784e4",
  "js/i18n.js": "589d03d5c7dad271cf854a8b6ea199c3a361e330e470f97f6ab741a0acf618ad",
  "js/locales/en.js": "fdf215c964ce836887dda536ab6a2ac2136e4cceb638d85efc7359f36cf05d42",
  "js/locales/ml.js": "5ce1f21d2bacc66b8178c5de5ece2802b3969e877b2a8d0bbaa8dca1337a57e5",
  "js/modules.js": "56acf032b685ad51e28e2c29cfcba1538217c75806113ce0082bcda5ec621ec0",
  "js/pwa.js": "784c14c4178f413cf49f1528dc8c2334fc3b591e9d4bb0c3b6f2f0b9b47acfdf",
  "js/router.js": "d82a7a0400a00d55d1b5c3123048f93c977b93123a80dcec382d8b77bae70dcd",
  "js/ui/data-panel.js": "2c72104bc3a9957b8dd20e08720f2146c515d273954cd3cf6a680874bf25224c",
  "js/ui/icons.js": "902017010f06dda13c1fbd761f45f130f7f8e971a1625838f4718f27f4097423",
  "js/ui/navigation.js": "95b6eedbc8f22e2ecad52cb92a07cafa01a442800495819652cbc8e1418bba77",
  "js/ui/placeholder.js": "4a702aa56cdfe7bd2ecb892148d21c8c72a8f460032aa85da50f15593c1b1f8c",
  "js/views/home.js": "1baabe2729248f90f542d9d276d17ed770ec8ea1f357d4c742c9ce9358e6fc4e",
  "manifest.webmanifest": "5340f52b113635de65aa00af8c22df6557baf742b98a52e7e3ea4f47b553d63a"
};
// END RELEASE

const BASE = new URL(self.registration.scope);
const PREFIX = `kaizora-shell:${encodeURIComponent(BASE.pathname)}:`;
const CACHE = `${PREFIX}${RELEASE}`;
const entries = Object.entries(ASSETS);
const expected = new Map(entries.map(([path, hash]) => [new URL(path, BASE).href, hash]));
const policy = "default-src 'none'; script-src 'self'; script-src-attr 'none'; style-src 'self'; style-src-attr 'none'; img-src 'self'; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none';";
let repairPromise;

async function digest(response) {
  const bytes = await response.arrayBuffer();
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), n => n.toString(16).padStart(2, '0')).join('');
}

function validType(url, response) {
  const path = new URL(url).pathname;
  const type = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (path.endsWith('.html')) return type === 'text/html';
  if (path.endsWith('.js')) return ['text/javascript', 'application/javascript'].includes(type);
  if (path.endsWith('.css')) return type === 'text/css';
  if (path.endsWith('.svg')) return type === 'image/svg+xml';
  if (path.endsWith('.png')) return type === 'image/png';
  return path.endsWith('.webmanifest') && ['application/manifest+json', 'application/json'].includes(type);
}

const shellKey = new URL('index.html', BASE).href;

function downloadURL(key) {
  return key === shellKey ? BASE.href : key;
}

async function valid(url, response) {
  return Boolean(response && response.status === 200 && !response.redirected &&
    expected.has(url) && new URL(url).origin === BASE.origin &&
    response.url === downloadURL(url) && response.type !== 'opaque' && validType(url, response) &&
    await digest(response.clone()) === expected.get(url));
}

async function complete() {
  if (!entries.length) return false;
  if (!(await caches.has(CACHE))) return false;
  const cache = await caches.open(CACHE);
  const results = await Promise.all([...expected.keys()].map(async url => valid(url, await cache.match(url))));
  return results.every(Boolean);
}

async function download(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    if (!expected.has(url) || new URL(url).origin !== BASE.origin) throw new Error('Unexpected release URL');
    const response = await fetch(downloadURL(url), { cache: 'no-store', credentials: 'omit', redirect: 'error', signal: controller.signal });
    if (!await valid(url, response)) throw new Error('Release asset unavailable or mismatched');
    return response;
  } finally { clearTimeout(timer); }
}

function repair() {
  if (repairPromise) return repairPromise;
  repairPromise = (async () => {
    const cache = await caches.open(CACHE);
    const missing = (await Promise.all([...expected.keys()].map(async url =>
      await valid(url, await cache.match(url)) ? null : url))).filter(Boolean);
    if (missing.length) await notify('CACHE_DAMAGED');
    // Settle every write before rejecting: installation cleanup must not race downloads.
    const results = await Promise.allSettled(missing.map(async url => cache.put(url, await download(url))));
    if (results.some(result => result.status === 'rejected') || !await complete()) throw new Error('Incomplete offline copy');
    // Only actual, fully verified repairs notify. CHECK and no-op REPAIR never do.
    if (missing.length) await notify('CACHE_REPAIRED');
  })().finally(() => { repairPromise = undefined; });
  return repairPromise;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try { await repair(); }
    catch (error) { await caches.delete(CACHE); throw error; }
  })());
});

function version(name) {
  if (!name.startsWith(PREFIX)) return null;
  const value = name.slice(PREFIX.length);
  return /^\d+\.\d+\.\d+$/.test(value) ? value.split('.').map(Number) : null;
}

function compare(a, b) {
  for (let i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] - b[i]; }
  return 0;
}

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // An evicted candidate must not erase the previous offline version.
    if (!await complete()) { try { await repair(); } catch { return; } }
    const older = (await caches.keys()).filter(name => version(name) && compare(version(name), version(CACHE)) < 0);
    older.sort((a, b) => compare(version(a), version(b)));
    // Keep the most recent previous release. Never claim or reload old clients.
    await Promise.all(older.slice(0, -1).map(name => caches.delete(name)));
  })());
});

async function notify(type) {
  const clients = await self.clients.matchAll({ type: 'window' });
  for (const client of clients) {
    const url = new URL(client.url);
    if (url.origin === BASE.origin && [BASE.pathname, `${BASE.pathname}index.html`].includes(url.pathname)) {
      client.postMessage({ type, release: RELEASE });
    }
  }
}

// These two virtual resources come from the controlling worker, never a mixed
// network application release. They are public recovery UI, not cached records.
const recoveryScript = `
const status = document.querySelector('#status');
const retry = document.querySelector('#retry');
const reopen = document.querySelector('#reopen');
function preserveRoute() {
  const target = new URL(reopen.getAttribute('href'), location.href);
  const routes = ['#home', '#tasks', '#focus', '#wishlist', '#bucket-list', '#prayer', '#motivation'];
  target.hash = routes.includes(location.hash) ? location.hash : '';
  reopen.href = target.href;
}
preserveRoute();
window.addEventListener('hashchange', preserveRoute);
reopen.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  // A hash-only/same-URL anchor would otherwise leave the recovery document open.
  history.replaceState(null, '', reopen.href);
  location.reload();
});
let busy = false;
let retryQueued = false;
let watched;
let registration;
function show(message) {
  const [english, malayalam] = message.split(' / ');
  status.replaceChildren(document.createTextNode(english));
  if (malayalam) {
    const translated = document.createElement('span');
    translated.lang = 'ml'; translated.textContent = malayalam;
    status.append(document.createElement('br'), translated);
  }
}
function update() {
  if (registration?.waiting) show('Update ready. Close ALL Kaizora tabs and installed windows, then reopen. / പുതിയ പതിപ്പ് തയ്യാറാണ്. കൈസോറയുടെ എല്ലാ ടാബുകളും വിൻഡോകളും അടച്ച് വീണ്ടും തുറക്കുക.');
}
function watch() {
  registration.installing?.addEventListener('statechange', () => setTimeout(update, 0));
}
async function recover() {
  if (busy) { retryQueued = true; return; }
  busy = true; retry.disabled = true;
  show('Checking / പരിശോധിക്കുന്നു…');
  try {
    registration = await navigator.serviceWorker.getRegistration();
    if (watched !== registration) {
      watched = registration;
      registration.addEventListener('updatefound', watch);
      watch();
    }
    await registration.update().catch(() => {});
    const result = await new Promise((resolve, reject) => {
      const channel = new MessageChannel();
      const timer = setTimeout(() => { channel.port1.close(); reject(new Error('Timeout')); }, 45000);
      channel.port1.onmessage = event => { clearTimeout(timer); channel.port1.close(); resolve(event.data); };
      navigator.serviceWorker.controller.postMessage({ type: 'REPAIR' }, [channel.port2]);
    });
    if (result.complete) show('Offline copy repaired. Choose Reopen. / ഓഫ്‌ലൈൻ പകർപ്പ് തയ്യാറായി. വീണ്ടും തുറക്കുക.');
    else show('Reconnect and retry. If a new version is ready, close ALL Kaizora tabs and installed windows, then reopen. / ഇന്റർനെറ്റ് ബന്ധിപ്പിച്ച് വീണ്ടും ശ്രമിക്കുക. പുതിയ പതിപ്പ് തയ്യാറാണെങ്കിൽ കൈസോറയുടെ എല്ലാ ടാബുകളും വിൻഡോകളും അടച്ച് വീണ്ടും തുറക്കുക.');
    update();
  } catch { show('Reconnect and retry. / ഇന്റർനെറ്റ് ബന്ധിപ്പിച്ച് വീണ്ടും ശ്രമിക്കുക.'); }
  finally {
    busy = false; retry.disabled = false;
    if (retryQueued) { retryQueued = false; void recover(); }
  }
}
retry.addEventListener('click', recover);
window.addEventListener('online', recover);
if (navigator.onLine) void recover();
`;

const recoveryStyle = 'html{color-scheme:light dark}body{--bg:#f7f8f5;--text:#1d2d27;--accent:#246653;--surface:#fff;--border:#6c7f73;--focus:#285bc5;margin:1rem auto;padding:1rem;max-width:40rem;font:1rem/1.8 system-ui,sans-serif;color:var(--text);background:var(--bg);overflow-wrap:break-word}button,a{display:inline-block;box-sizing:border-box;min-height:48px;padding:12px;margin:8px 8px 8px 0;font:inherit;color:var(--accent)}button{border:1px solid var(--border);border-radius:8px;background:var(--surface)}button:disabled{border-style:dashed;cursor:wait}:focus-visible{outline:3px solid var(--focus);outline-offset:3px}@media(prefers-color-scheme:dark){body{--bg:#121a18;--text:#edf4ef;--accent:#91d5b5;--surface:#1b2622;--border:#819b8b;--focus:#b8ccff}}';

function recovery() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>Kaizora · Offline recovery</title><link rel="stylesheet" href="${new URL('pwa-recovery.css', BASE).href}"><script defer src="${new URL('pwa-recovery.js', BASE).href}"></script></head><body><h1>Kaizora needs its offline files</h1><p>The offline copy is missing or incomplete. Connect to the internet and retry. Your browser data has not been cleared.</p><p lang="ml">കൈസോറയുടെ ഓഫ്‌ലൈൻ പകർപ്പ് ലഭ്യമല്ല അല്ലെങ്കിൽ അപൂർണ്ണമാണ്. ഇന്റർനെറ്റ് ബന്ധിപ്പിച്ച് വീണ്ടും ശ്രമിക്കുക. ബ്രൗസറിലെ വിവരങ്ങൾ നീക്കം ചെയ്തിട്ടില്ല.</p><p id="status" role="status" aria-live="polite">Reconnect to recover / <span lang="ml">ഇന്റർനെറ്റ് ബന്ധിപ്പിക്കുക</span></p><button id="retry" type="button">Retry / <span lang="ml">വീണ്ടും ശ്രമിക്കുക</span></button><a id="reopen" href="${BASE.href}">Reopen / <span lang="ml">വീണ്ടും തുറക്കുക</span></a><p>If an update is ready, close every Kaizora tab and installed window before reopening. Never clear site data to update.</p><p lang="ml">പുതിയ പതിപ്പ് തയ്യാറാണെങ്കിൽ എല്ലാ കൈസോറ ടാബുകളും വിൻഡോകളും അടച്ച് വീണ്ടും തുറക്കുക. പുതുക്കാൻ സൈറ്റ് വിവരങ്ങൾ നീക്കം ചെയ്യരുത്.</p></body></html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': policy, 'Cache-Control': 'no-store' } });
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  if (!url.search && ['pwa-recovery.js', 'pwa-recovery.css'].some(path => url.href === new URL(path, BASE).href)) {
    const script = url.pathname.endsWith('.js');
    event.respondWith(new Response(script ? recoveryScript : recoveryStyle, { headers: { 'Content-Type': script ? 'text/javascript; charset=utf-8' : 'text/css; charset=utf-8', 'Cache-Control': 'no-store' } }));
    return;
  }
  const shell = event.request.mode === 'navigate' && [BASE.pathname, `${BASE.pathname}index.html`].includes(url.pathname);
  const canonical = shell ? shellKey : url.href;
  if (!shell && (!expected.has(canonical) || url.search)) return;
  event.respondWith((async () => {
    try {
      if (shell && !await complete()) {
        try { await repair(); } catch { await notify('CACHE_DAMAGED'); return recovery(); }
      }
      const cache = await caches.open(CACHE);
      const response = await cache.match(canonical);
      if (await valid(canonical, response)) return response;
    } catch { /* Storage restrictions and eviction fail closed, never mix releases. */ }
    await notify('CACHE_DAMAGED');
    return shell ? recovery() : new Response('Kaizora offline file unavailable. Reopen online to repair.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  })());
});

self.addEventListener('message', event => {
  const port = event.ports?.[0];
  if (!port || typeof event.source?.url !== 'string' || !['CHECK', 'REPAIR'].includes(event.data?.type)) return;
  let source;
  try { source = new URL(event.source.url); } catch { return; }
  if (source.href !== event.source.url || source.username || source.password || source.origin !== BASE.origin || ![BASE.pathname, `${BASE.pathname}index.html`].includes(source.pathname)) return;
  event.waitUntil((async () => {
    let ready = false;
    try { if (event.data.type === 'REPAIR') await repair(); ready = await complete(); } catch { /* Report failure through the port. */ }
    if (!ready && event.data.type === 'REPAIR') await notify('CACHE_DAMAGED');
    port.postMessage({ release: RELEASE, complete: ready });
  })());
});
