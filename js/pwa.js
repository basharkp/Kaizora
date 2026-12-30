import { documentRelease } from './data/origin.js';
import { text, translateElement } from './i18n.js';

// Stamped with index.html and sw.js by tools/release.py. No persistent settings.
const APP_RELEASE = '2.0.8';
const base = new URL('../', import.meta.url);
let registration;
let prompt;
let status = 'pwa.checking';
let installState = 'pwa.browser';
let busy = false;
let checkPromise;
let checkQueued = false;
let repairQueued = false;
let updateQueued = 0;
let cacheEpoch = 0;
let lastUpdate = 0;
const UPDATE_INTERVAL = 15 * 60 * 1000;
const standalone = matchMedia('(display-mode: standalone)');

function message(selector, key) {
  const element = document.querySelector(selector);
  if (!key) { if (element.childNodes.length) element.replaceChildren(); return; }
  if (element.textContent !== text(key)) translateElement(element, key);
}

export function renderPwa() {
  message('#pwa-status', status);
  message('#pwa-install-state', installState);
  message('#pwa-update', registration?.waiting ? 'pwa.update' : null);
  document.querySelector('#pwa-install').hidden = !prompt || standalone.matches || navigator.standalone === true;
  document.querySelector('#pwa-retry').disabled = busy;
  message('#pwa-retry', busy ? 'pwa.retryBusy' : 'pwa.retry');
  document.querySelector('#pwa-release').textContent = `${text('pwa.release')} ${APP_RELEASE}`;
}

function ask(worker, type) {
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => { channel.port1.close(); reject(new Error('Worker timeout')); }, 45000);
    channel.port1.onmessage = event => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(event.data);
    };
    worker.postMessage({ type }, [channel.port2]);
  });
}

function watch(worker) {
  if (!worker) return;
  worker.addEventListener('statechange', () => {
    if (worker.state === 'redundant') { status = 'pwa.failed'; renderPwa(); }
    if (worker.state === 'installed' || worker.state === 'activated') setTimeout(() => void check(false), 0);
  });
}

async function register() {
  registration = await navigator.serviceWorker.register(new URL('sw.js', base), { scope: base.href, updateViaCache: 'none' });
  if (registration.scope !== base.href) throw new Error('Unexpected worker scope');
  lastUpdate = Date.now(); // register() already initiates the browser's update check.
  registration.addEventListener('updatefound', () => watch(registration.installing));
  watch(registration.installing);
}

async function performCheck(repair, update) {
  busy = true;
  // Quiet foreground/message checks do not announce the same checking cycle.
  if (repair) status = 'pwa.preparing';
  renderPwa();
  try {
    // A failed first installation can remove the browser registration entirely.
    if (!registration || (!registration.active && !registration.installing && !registration.waiting)) await register();
    // Update failures never replace a working active version.
    if (navigator.onLine && (update === 2 || (update === 1 && Date.now() - lastUpdate >= UPDATE_INTERVAL))) {
      lastUpdate = Date.now();
      await registration.update().catch(() => {});
    }
    const worker = navigator.serviceWorker.controller || registration.active;
    if (!worker) { status = registration.waiting ? 'pwa.waiting' : registration.installing ? 'pwa.preparing' : 'pwa.failed'; return; }
    if (worker.scriptURL !== new URL('sw.js', base).href) throw new Error('Unexpected worker');
    const epoch = cacheEpoch;
    const result = await ask(worker, repair && navigator.onLine ? 'REPAIR' : 'CHECK');
    // A damage/repair notification invalidates an earlier in-flight answer.
    if (epoch !== cacheEpoch) { checkQueued = true; return; }
    if (result?.release !== APP_RELEASE || documentRelease() !== APP_RELEASE) {
      status = 'pwa.mismatch';
    } else if (!result.complete) {
      status = navigator.onLine ? 'pwa.failed' : 'pwa.missing';
    } else if (navigator.serviceWorker.controller === worker) {
      status = 'pwa.ready';
    } else {
      status = 'pwa.saved';
    }
  } catch {
    status = navigator.onLine ? 'pwa.failed' : 'pwa.missing';
  } finally {
    busy = false;
    renderPwa();
  }
}

function check(repair, update = 0) {
  if (checkPromise) {
    checkQueued = true; repairQueued ||= repair; updateQueued = Math.max(updateQueued, update);
    return checkPromise;
  }
  checkPromise = performCheck(repair, update).finally(() => {
    checkPromise = undefined;
    if (checkQueued) {
      const nextRepair = repairQueued, nextUpdate = updateQueued;
      checkQueued = false; repairQueued = false; updateQueued = 0;
      void check(nextRepair, nextUpdate);
    }
  });
  return checkPromise;
}

export function initPwa() {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); prompt = event; renderPwa();
  });
  window.addEventListener('appinstalled', () => {
    prompt = undefined; installState = 'pwa.installed'; renderPwa();
  });
  standalone.addEventListener('change', () => {
    installState = standalone.matches ? 'pwa.installed' : 'pwa.browser'; renderPwa();
  });
  if (standalone.matches || navigator.standalone === true) installState = 'pwa.installed';
  document.querySelector('#pwa-install').addEventListener('click', async () => {
    const offered = prompt; prompt = undefined; renderPwa();
    if (!offered) return;
    try {
      await offered.prompt();
      const choice = await offered.userChoice;
      installState = choice.outcome === 'accepted' ? 'pwa.accepted' : 'pwa.dismissed';
    } catch { installState = 'pwa.browser'; }
    renderPwa();
  });
  if (!isSecureContext || !('serviceWorker' in navigator) || !('caches' in window)) {
    status = 'pwa.unsupported'; renderPwa(); document.querySelector('#pwa-retry').hidden = true; return;
  }
  document.querySelector('#pwa-retry').addEventListener('click', () => void check(true, 2));
  navigator.serviceWorker.addEventListener('controllerchange', () => void check(false));
  navigator.serviceWorker.addEventListener('message', event => {
    if (event.source !== navigator.serviceWorker.controller || !['CACHE_DAMAGED', 'CACHE_REPAIRED'].includes(event.data?.type)) return;
    cacheEpoch++;
    if (event.data.type === 'CACHE_DAMAGED') {
      status = 'pwa.missing'; renderPwa();
      if (checkPromise) checkQueued = true;
    } else {
      status = 'pwa.checking'; renderPwa();
      void check(false); // Notification is a hint; verify the actual cache/version.
    }
  });
  window.addEventListener('online', () => void check(true, 1));
  window.addEventListener('offline', () => void check(false));
  window.addEventListener('pageshow', () => void check(false));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void check(false); });
  void check(true, 1);
}
