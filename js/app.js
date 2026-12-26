import { setLanguage, getLanguage, text, translateElement, translateShell } from './i18n.js';
import { initAppearance, setAppearance } from './appearance.js';
import { initNavigation } from './ui/navigation.js';
import { initRouter, renderRoute } from './router.js';
import { initPwa, renderPwa } from './pwa.js';
import { DATABASE_NAME, onDatabaseNotice } from './data/database.js';
import { DEFAULTS } from './data/schema.js';
import { readPreferences, readExistingPreferences, writePreferences } from './data/preferences.js';
import { initDataPanel, renderDataPanel, observeStoredPreferences, resetRestorationReview, guardBackupOperations } from './ui/data-panel.js';

const language = document.querySelector('#language');
const appearance = document.querySelector('#appearance');
const status = document.querySelector('#settings-status');
let snapshot;
let pending = {};
const localFields = new Set();
let saving = false;
let reading = false;
let usable = false;
let keepLocal = false;
let resync = false;
let obsolete = false;
let state = 'loading';
let lastFailure;
let channel;
let restoring = false;
let restoreIdentity;
let restoreMinimumMutation;

function renderStorage() {
  const key = `settings.${state}`;
  status.dataset.state = state;
  if (status.textContent !== text(key)) translateElement(status, key);
}

function showStorage(next) {
  state = obsolete ? 'version' : next;
  renderStorage();
}

function translate() {
  translateShell();
  renderRoute(false);
  renderPwa();
  renderStorage();
  renderDataPanel();
}

function applyPreferences(values) {
  if (values.language !== undefined) language.value = values.language;
  if (values.language !== undefined && values.language !== getLanguage()) {
    setLanguage(values.language);
    translate();
  }
  if (values.appearance !== undefined) setAppearance(values.appearance);
}

function matchesSaved() {
  const saved = snapshot?.record || DEFAULTS;
  return language.value === saved.language && appearance.value === saved.appearance;
}

async function refresh(forRestore = false) {
  if (obsolete) return false;
  if ((restoring && !forRestore) || saving || reading) { resync = true; return false; }
  reading = true;
  resync = false;
  const initial = !snapshot;
  try {
    const current = await (forRestore ? readExistingPreferences() : readPreferences());
    if (obsolete) return false;
    if (forRestore && (current.meta.id !== restoreIdentity || current.meta.mutation < restoreMinimumMutation)) throw { code: 'conflict' };
    snapshot = current;
    usable = true;
    observeStoredPreferences(current.meta);
    const saved = current.record || DEFAULTS;
    if (!keepLocal) applyPreferences(saved);
    else if (initial) {
      // A user may choose a language before the first database read finishes.
      // Restore only fields they have not changed while that read was pending.
      const untouched = {};
      for (const key of ['language', 'appearance']) {
        if (!localFields.has(key)) untouched[key] = saved[key];
      }
      applyPreferences(untouched);
    }
    showStorage(keepLocal ? (lastFailure || 'temporary') : (current.record ? 'saved' : 'defaults'));
    return true;
  } catch (error) {
    usable = false;
    observeStoredPreferences(null);
    pending = {};
    lastFailure = error.code || 'unavailable';
    showStorage(lastFailure);
    return false;
  } finally {
    reading = false;
    if (Object.keys(pending).length) void flush();
    else if (resync && !restoring) void refresh();
  }
}

async function flush() {
  if (restoring || obsolete || !usable || reading || saving || !Object.keys(pending).length) return;
  const patch = pending;
  pending = {};
  saving = true;
  showStorage('saving');
  try {
    const current = await writePreferences(patch, {
      databaseId: snapshot.meta.id, revision: snapshot.record?.revision || 0,
    });
    snapshot = current;
    observeStoredPreferences(current.meta);
    keepLocal = !matchesSaved();
    if (!keepLocal) localFields.clear();
    lastFailure = undefined;
    // Notification is only an invalidation hint, sent after transaction commit.
    try { channel?.postMessage('changed'); } catch { /* Foreground reread is the fallback. */ }
    showStorage(Object.keys(pending).length ? 'saving' : (keepLocal ? 'temporary' : 'saved'));
  } catch (error) {
    // Do not replay a stale patch. A new user choice is required after conflict.
    pending = {};
    keepLocal = true;
    usable = false;
    lastFailure = error.code || 'unavailable';
    showStorage(lastFailure);
    resync = lastFailure === 'conflict';
  } finally {
    saving = false;
    if (Object.keys(pending).length) void flush();
    else if (resync) void refresh();
  }
}

function changed(key, value) {
  if (restoring) { applyPreferences(snapshot?.record || DEFAULTS); return; }
  resetRestorationReview();
  keepLocal = true;
  localFields.add(key);
  lastFailure = undefined;
  pending[key] = value;
  if (obsolete) showStorage('version');
  else if (!usable) { showStorage('loading'); void refresh(); }
  else void flush();
}

setLanguage('en');
language.value = 'en';
language.addEventListener('change', () => {
  if (restoring) { applyPreferences(snapshot?.record || DEFAULTS); return; }
  setLanguage(language.value);
  // Do not translate an old "saved" message for a just-changed selection.
  showStorage(usable ? 'saving' : 'loading');
  translate();
  document.querySelector('#announcement').textContent = text('settings.languageChanged');
  changed('language', language.value);
});
translateShell();
initAppearance(value => changed('appearance', value));
initNavigation();
initRouter();
initPwa();
initDataPanel({
  begin() {
    if (restoring || obsolete || !usable || saving || reading || keepLocal || Object.keys(pending).length) return false;
    restoring = true;
    guardBackupOperations(true);
    restoreIdentity = snapshot.meta.id;
    restoreMinimumMutation = snapshot.meta.mutation;
    language.disabled = true;
    appearance.disabled = true;
    showStorage('restoring');
    return true;
  },
  async finish(committed, committedMeta, verifiedOutcome = true) {
    if (committed) {
      restoreMinimumMutation = committedMeta.mutation;
      // A committed restore is never replayed if notification/display fails.
      try { channel?.postMessage('changed'); } catch { /* Foreground reread remains available. */ }
    }
    const refreshed = await refresh(true);
    if (refreshed && verifiedOutcome) {
      restoring = false;
      guardBackupOperations(false);
      language.disabled = false;
      appearance.disabled = false;
      lastFailure = undefined;
      if (resync) void refresh();
    }
    return refreshed && verifiedOutcome;
  },
});
onDatabaseNotice(code => {
  obsolete = code === 'version';
  usable = false;
  observeStoredPreferences(null);
  showStorage(code);
});
try {
  channel = new BroadcastChannel(`${DATABASE_NAME}:preferences`);
  channel.onmessage = event => { if (event.data === 'changed') void refresh(); };
} catch { /* Optional API; revision checks remain authoritative without it. */ }
document.addEventListener('visibilitychange', () => { if (!document.hidden) void refresh(); });
window.addEventListener('focus', () => { void refresh(); });
renderStorage();
void refresh();
