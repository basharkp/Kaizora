import { text, translateElement } from '../i18n.js';
import { prepareBackup, backupIsCurrent, sameSnapshot, BACKUP_LIMITS, validateBackupText, readPreviewSnapshot, compareBackup, restorationDecision, prepareRestoration, discardRestoration, applyRestoration, setBackupGuard, isBackupGuarded } from '../data/backup.js';

const prepare = document.querySelector('#backup-prepare');
const download = document.querySelector('#backup-download');
const status = document.querySelector('#backup-status');
const generated = document.querySelector('#backup-generation');
const count = document.querySelector('#backup-record-count');
let prepared;
let state = 'idle';
let busy = false;
let sequence = 0;
let nativeClick = false;

function releaseUrl() {
  if (!prepared) return;
  prepared.blob = undefined;
  if (!prepared.url) return;
  const url = prepared.url;
  prepared.url = undefined;
  // A requested download may still be reading its Blob. Retire unused links
  // immediately, but allow requested URLs a bounded grace period to finish.
  if (prepared.requested) setTimeout(() => URL.revokeObjectURL(url), 60000);
  else URL.revokeObjectURL(url);
}

export function renderDataPanel() {
  status.dataset.state = state;
  const key = `backup.${state}`;
  if (status.textContent !== text(key)) translateElement(status, key);
  prepare.disabled = busy || isBackupGuarded();
  const visible = Boolean(prepared?.url) && !isBackupGuarded();
  const restoreFocus = !visible && document.activeElement === download;
  download.hidden = !visible;
  download.setAttribute('aria-disabled', String(busy || isBackupGuarded()));
  if (visible) {
    download.href = prepared.url;
    download.download = prepared.filename;
  } else download.removeAttribute('href');
  generated.hidden = !prepared;
  count.hidden = !prepared;
  const time = document.querySelector('#backup-generated-at');
  time.textContent = prepared?.exportedAt || '';
  if (prepared) time.dateTime = prepared.exportedAt;
  else time.removeAttribute('datetime');
  document.querySelector('#backup-count').textContent = prepared ? String(prepared.count) : '';
  if (restoreFocus) prepare.focus();
  renderPreview();
}

function invalidate(next) {
  if (!prepared) return;
  sequence++;
  busy = false;
  releaseUrl();
  state = next;
  renderDataPanel();
}

// The app owns this guard through verified refresh/recovery, not just a button.
export function guardBackupOperations(guarded) {
  setBackupGuard(guarded);
  sequence++; // Retire operations even when no prepared file exists yet.
  busy = false;
  releaseUrl();
  prepared = undefined;
  state = guarded ? 'guarded' : 'idle';
  renderDataPanel();
}

// Called with committed metadata only. It is never copied into backup JSON.
export function observeStoredPreferences(meta) {
  if (!meta && restoreBusy) restoreSignal?.abort();
  if (prepared) {
    if (!meta) invalidate('unverified');
    else if (!sameSnapshot(prepared.stamp, meta)) invalidate('outdated');
  }
  if (comparison && (!meta || !sameSnapshot(comparison.stamp, meta))) {
    dropAuthorisation();
    if (!restoreBusy) restoreState = 'stale';
    previewSequence++;
    comparison = undefined;
    previewState = meta ? 'stale' : 'unavailable';
    renderPreview();
  }
}

const fileInput = document.querySelector('#preview-file');
let previewSequence = 0;
let reader;
let validated;
let comparison;
let previewState = 'idle';

function clearPreview() {
  if (restoreBusy) return;
  dropAuthorisation();
  restoreState = 'idle';
  previewSequence++;
  if (reader?.readyState === FileReader.LOADING) reader.abort();
  reader = undefined;
  validated = undefined;
  comparison = undefined;
  previewState = 'idle';
  fileInput.value = '';
  renderPreview();
}

function renderPreview() {
  const status = document.querySelector('#preview-status');
  const key = `preview.${previewState}`;
  if (status.textContent !== text(key)) translateElement(status, key);
  status.dataset.state = previewState;
  const refresh = document.querySelector('#preview-refresh');
  refresh.disabled = !validated;
  // Keep keyboard focus during a refresh; the handler rejects repeat activation.
  refresh.setAttribute('aria-disabled', String(!validated || previewState === 'checking'));
  const details = document.querySelector('#preview-details');
  details.hidden = !validated;
  document.querySelector('#preview-time').textContent = validated?.exportedAt || '';
  document.querySelector('#preview-count').textContent = validated ? String(validated.recordCounts.total) : '';
  const rows = document.querySelector('#preview-comparison');
  rows.replaceChildren();
  rows.hidden = !comparison;
  renderRestoration();
  if (!comparison) return;
  const message = document.createElement('p');
  translateElement(message, `preview.${comparison.kind}`);
  rows.append(message);
  for (const [name, record] of [['saved', comparison.saved], ['incoming', comparison.incoming]]) {
    const heading = document.createElement('h4');
    translateElement(heading, `preview.${name}`);
    rows.append(heading);
    const values = document.createElement('p');
    if (record) values.append(recordDescription(record));
    else values.textContent = text('preview.absent');
    rows.append(values);
  }
}

async function compareSelected(operation) {
  dropAuthorisation();
  restoreState = 'idle';
  comparison = undefined;
  previewState = 'checking';
  renderPreview();
  try {
    const current = await readPreviewSnapshot();
    if (operation !== previewSequence) return;
    const candidate = compareBackup(validated, current);
    const fresh = await backupIsCurrent(candidate.stamp, true);
    if (operation !== previewSequence) return;
    if (fresh) { comparison = candidate; previewState = 'ready'; }
    else previewState = 'stale';
  } catch {
    if (operation === previewSequence) previewState = 'unavailable';
  }
  if (operation === previewSequence) renderPreview();
}

async function selectPreview() {
  if (restoreBusy) return;
  const file = fileInput.files?.[0];
  clearPreview(); // Rejects and superseded reads must never retain an old valid preview.
  if (!file) return;
  const operation = previewSequence;
  previewState = 'checking';
  renderPreview();
  try {
    if (file.size > BACKUP_LIMITS.bytes) throw { code: 'size' };
    const bytes = await new Promise((resolve, reject) => {
      const active = new FileReader();
      reader = active;
      active.onload = () => resolve(active.result);
      active.onerror = () => reject(new Error('read'));
      active.onabort = () => reject({ code: 'cancelled' });
      active.readAsArrayBuffer(file);
    });
    if (operation !== previewSequence) return;
    if (bytes.byteLength > BACKUP_LIMITS.bytes) throw { code: 'size' };
    const source = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    const candidate = await validateBackupText(source, () => operation !== previewSequence);
    if (operation !== previewSequence) return;
    validated = candidate;
    await compareSelected(operation);
  } catch (error) {
    if (operation !== previewSequence) return;
    validated = undefined;
    comparison = undefined;
    previewState = error.code === 'size' ? 'size' : 'rejected';
    renderPreview();
  } finally {
    if (operation === previewSequence) reader = undefined;
  }
}

async function prepareFile() {
  if (busy || isBackupGuarded()) return;
  const operation = ++sequence;
  busy = true;
  releaseUrl();
  prepared = undefined;
  state = 'preparing';
  renderDataPanel();
  try {
    const candidate = await prepareBackup();
    if (operation !== sequence) return;
    prepared = candidate;
    // Catch a commit occurring while the snapshot/Blob was being prepared.
    const current = await backupIsCurrent(candidate.stamp);
    if (operation !== sequence) return;
    if (!current) { invalidate('outdated'); return; }
    prepared.url = URL.createObjectURL(candidate.blob);
    prepared.blob = undefined; // The URL owns its bytes; stale UI keeps metadata only.
    state = 'ready';
  } catch {
    if (operation !== sequence) return;
    releaseUrl();
    prepared = undefined;
    state = 'failed';
  } finally {
    if (operation === sequence) { busy = false; renderDataPanel(); }
  }
}

async function requestDownload(event) {
  if (isBackupGuarded()) { event.preventDefault(); return; }
  if (nativeClick) return; // The verified local download below uses this anchor.
  event.preventDefault();
  if (busy || !prepared?.url) return;
  const operation = sequence;
  busy = true;
  state = 'checking';
  renderDataPanel();
  try {
    const current = await backupIsCurrent(prepared.stamp);
    if (operation !== sequence) return;
    if (!current) { invalidate('outdated'); return; }
    // Read-only freshness verification is not a promise of filesystem success.
    busy = false;
    renderDataPanel();
    prepared.requested = true;
    nativeClick = true;
    download.click();
    nativeClick = false;
    state = 'requested';
  } catch {
    if (operation === sequence) invalidate('unverified');
  } finally {
    nativeClick = false;
    if (operation === sequence) { busy = false; renderDataPanel(); }
  }
}

const choice = document.querySelector('#restore-choice');
const acknowledgement = document.querySelector('#restore-ack');
let proposal;
let restoreBusy = false;
let restoreState = 'idle';
let recovery = false;
let restoreSignal;
let restoreHooks;
let reviewSequence = 0;

function dropAuthorisation(resetChoice = true) {
  reviewSequence++;
  discardRestoration(proposal);
  proposal = undefined;
  acknowledgement.checked = false;
  if (resetChoice) choice.value = 'keep';
}

export function resetRestorationReview() {
  if (restoreBusy) return;
  dropAuthorisation();
  restoreState = 'idle';
  renderRestoration();
}

function recordDescription(record) {
  const fragment = document.createDocumentFragment();
  const language = document.createElement('span');
  language.lang = record.language;
  language.textContent = record.language === 'en' ? 'English' : 'മലയാളം';
  fragment.append(document.createTextNode(`${text('settings.language')}: `), language,
    document.createTextNode(`; ${text('settings.appearance')}: ${text(`theme.${record.appearance}`)}; ${text('preview.id')}: ${record.id}; ${text('restore.schema')}: ${record.schemaVersion}; ${text('preview.revision')}: ${record.revision}; ${text('preview.created')}: ${record.createdAt}; ${text('preview.updated')}: ${record.updatedAt}`));
  return fragment;
}

function renderRestoration() {
  let decision = 'empty';
  if (comparison && previewState === 'ready') decision = restorationDecision(comparison);
  const applicable = decision === 'add' || decision === 'replace';
  document.querySelector('#restore-controls').hidden = !applicable || restoreBusy;
  document.querySelector('#restore-replacement').hidden = decision !== 'replace';
  const checking = restoreState === 'checking';
  document.querySelector('#restore-review').disabled = !applicable || restoreBusy || (!checking && decision === 'replace' && (choice.value !== 'replace' || !acknowledgement.checked));
  document.querySelector('#restore-review').setAttribute('aria-disabled', String(checking || restoreBusy));
  document.querySelector('#restore-final').hidden = !proposal || restoreBusy;
  document.querySelector('#restore-proposed').replaceChildren(...(proposal ? [recordDescription(proposal.record)] : []));
  const key = `restore.${restoreState === 'idle' ? (comparison && previewState === 'ready' ? decision : 'idle') : restoreState}`;
  const status = document.querySelector('#restore-status');
  status.dataset.state = restoreState;
  if (status.textContent !== text(key)) translateElement(status, key);
  document.querySelector('#restore-recover').hidden = !recovery;
  document.querySelector('#restore-recover').setAttribute('aria-disabled', String(restoreBusy && !recovery));
  for (const control of [fileInput, document.querySelector('#preview-clear'), document.querySelector('#preview-refresh'), choice, acknowledgement]) {
    if (control === document.querySelector('#preview-refresh')) control.disabled = restoreBusy || !validated;
    else control.disabled = restoreBusy;
  }
}

async function reviewRestoration() {
  if (restoreBusy || restoreState === 'checking' || !comparison || previewState !== 'ready') return;
  const operation = previewSequence;
  const selected = comparison;
  const replace = choice.value === 'replace';
  const accepted = acknowledgement.checked;
  if (restorationDecision(selected) === 'replace' && (!replace || !accepted)) return;
  dropAuthorisation(false);
  const review = reviewSequence;
  restoreState = 'checking';
  renderRestoration();
  try {
    // Readonly check before review; the write transaction repeats full checks.
    if (!await backupIsCurrent(selected.stamp, true)) throw { code: 'conflict' };
    if (review !== reviewSequence || operation !== previewSequence || selected !== comparison || restoreBusy) return;
    proposal = prepareRestoration(selected, replace);
    acknowledgement.checked = accepted;
    restoreState = 'review';
    renderRestoration();
    document.querySelector('#restore-cancel').focus();
  } catch (error) {
    if (review !== reviewSequence || operation !== previewSequence) return;
    dropAuthorisation();
    restoreState = error.code === 'conflict' ? 'stale' : 'failed';
    comparison = undefined;
    previewState = error.code === 'conflict' ? 'stale' : 'unavailable';
    renderPreview();
  }
}

async function confirmRestoration() {
  if (restoreBusy || !proposal || !comparison || previewState !== 'ready') return;
  const approved = proposal;
  if (approved.kind === 'replace' && (choice.value !== 'replace' || !acknowledgement.checked)) { resetRestorationReview(); return; }
  if (!restoreHooks?.begin()) {
    dropAuthorisation();
    restoreState = 'blocked';
    renderRestoration();
    document.querySelector('#restore-status').focus();
    return;
  }
  restoreBusy = true;
  recovery = false;
  restoreState = 'applying';
  restoreSignal = new AbortController();
  renderRestoration();
  document.querySelector('#restore-status').focus();
  let committed = false;
  let committedMeta;
  let failure;
  try {
    committedMeta = (await applyRestoration(approved, restoreSignal.signal)).meta;
    committed = true; // Only transaction complete resolves this promise.
  } catch (error) { failure = error; }
  dropAuthorisation();
  comparison = undefined;
  const uncertain = !committed && !['aborted', 'notStarted'].includes(failure?.outcome);
  previewState = committed || failure?.code === 'conflict' ? 'stale' : 'refreshRequired';
  previewSequence++;
  const refreshed = await restoreHooks.finish(committed, committedMeta, !uncertain);
  recovery = !refreshed && !uncertain;
  restoreBusy = !refreshed || uncertain;
  restoreState = uncertain ? 'uncertainRecovery' : recovery ? (committed ? 'committedRecovery' : 'failedRecovery')
    : (committed ? 'success' : failure?.code === 'conflict' ? 'stale' : failure?.code === 'quota' ? 'quota' : 'failed');
  renderPreview();
}

async function recoverRestoration() {
  if (!recovery) return;
  recovery = false;
  renderRestoration();
  document.querySelector('#restore-status').focus();
  const committed = restoreState === 'committedRecovery';
  const refreshed = await restoreHooks.finish(false);
  recovery = !refreshed;
  restoreBusy = recovery;
  restoreState = refreshed ? (committed ? 'success' : 'failed') : restoreState;
  renderRestoration();
}

export function initDataPanel(hooks) {
  restoreHooks = hooks;
  choice.addEventListener('change', () => { if (!restoreBusy) { dropAuthorisation(false); restoreState = 'idle'; renderRestoration(); } });
  acknowledgement.addEventListener('change', () => {
    if (restoreBusy) return;
    reviewSequence++;
    discardRestoration(proposal); proposal = undefined; restoreState = 'idle'; renderRestoration();
  });
  document.querySelector('#restore-review').addEventListener('click', () => { void reviewRestoration(); });
  document.querySelector('#restore-cancel').addEventListener('click', () => {
    if (restoreBusy) return;
    dropAuthorisation(); restoreState = 'cancelled'; renderRestoration(); document.querySelector('#restore-status').focus();
  });
  document.querySelector('#restore-confirm').addEventListener('click', () => { void confirmRestoration(); });
  document.querySelector('#restore-recover').addEventListener('click', () => { void recoverRestoration(); });
  fileInput.addEventListener('change', () => { void selectPreview(); });
  fileInput.addEventListener('cancel', clearPreview);
  document.querySelector('#preview-clear').addEventListener('click', clearPreview);
  document.querySelector('#preview-refresh').addEventListener('click', () => {
    if (!restoreBusy && validated && previewState !== 'checking') void compareSelected(++previewSequence);
  });
  prepare.addEventListener('click', () => { void prepareFile(); });
  download.addEventListener('click', event => { void requestDownload(event); });
  window.addEventListener('pagehide', () => {
    restoreSignal?.abort();
    dropAuthorisation();
    if (restoreBusy) {
      previewSequence++;
      validated = undefined;
      comparison = undefined;
      fileInput.value = '';
    } else clearPreview();
    sequence++;
    busy = false;
    releaseUrl();
    prepared = undefined;
    state = 'idle';
    renderDataPanel();
  });
  renderDataPanel();
}
