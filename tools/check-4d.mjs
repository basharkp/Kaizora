import { initialiseSchema } from './schema.js';
import { BYTES, LIMIT, estimate, openFixture, randomId } from './synthetic-4c.mjs';
import { compareExisting, fail, limits, prepareBackup, sameStamp, serializeBackup, validateBytes } from './synthetic-4d-backup.mjs';

const date = '2030-04-05T08:00:00.000Z';
const row = (id, revision = 1) => ({ id, schemaVersion: 1, revision, createdAt: date, updatedAt: date });
const task = (id, title) => ({ ...row(id), title, important: false, urgent: true, dueDate: null, completedAt: null });
const preference = { ...row('shell-settings', 2), language: 'ml', appearance: 'dark' };
const taskId = n => n.toString(16).padStart(32, '0');
const demoTasks = [task(taskId(1), 'വായിക്കുക • Read 📚'), task(taskId(2), 'Quote " and slash \\ and á')];
const demoToday = { ...row('today', 3), date: '2030-04-05', pinnedIds: [taskId(1)],
  hiddenIds: [taskId(2)], expired: true };

function loopback() {
  if (location.hostname !== '127.0.0.1' || location.protocol !== 'http:'
    || new URL(import.meta.url).origin !== location.origin) fail('scope');
}

// Fixture setup is independent from every export and preview action.
export async function seedFixture({ record, tasks = [], today, mutation = Math.max(record?.revision ?? 0,
  today?.revision ?? 0, ...tasks.map(item => item.revision)) } = {}) {
  loopback();
  const name = 'synthetic-4c-' + randomId();
  await new Promise((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.onupgradeneeded = event => {
      initialiseSchema(request.result, event.oldVersion);
      const meta = request.transaction.objectStore('meta');
      const get = meta.get('database');
      get.onsuccess = () => meta.put({ ...get.result, mutation });
      if (record) request.transaction.objectStore('preferences').add(record);
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => { request.result.close(); resolve(); };
  });
  const initial = await openFixture(name);
  initial.close();
  if (tasks.length || today) {
    const connection = await existingForTest(name);
    try {
      await new Promise((resolve, reject) => {
        const tx = connection.transaction(['tasks', 'today'], 'readwrite');
        tx.oncomplete = resolve;
        tx.onabort = () => reject(tx.error);
        for (const item of tasks) tx.objectStore('tasks').add(item);
        if (today) tx.objectStore('today').add(today);
      });
    } finally { connection.close(); }
  }
  return { name, owner: await openFixture(name) };
}

function existingForTest(name) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name);
    request.onupgradeneeded = () => request.transaction.abort();
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

function readFile(file, signal) {
  if (file.size > limits.bytes) fail('size');
  return new Promise((resolve, reject) => {
    if (signal.aborted) fail('cancelled');
    const reader = new FileReader();
    const abort = () => reader.abort();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('file-read'));
    reader.onabort = () => reject(new Error('cancelled'));
    reader.onloadend = () => signal.removeEventListener('abort', abort);
    signal.addEventListener('abort', abort, { once: true });
    reader.readAsArrayBuffer(file);
  });
}

function fileParser() {
  const worker = new Worker('./synthetic-4d-parser-worker.mjs', { type: 'module' });
  const ready = Promise.withResolvers();
  let active;
  let sequence = 0;
  let unavailable = false;
  worker.onmessage = ({ data }) => {
    if (data.ready) { ready.resolve(); return; }
    if (!active || active.id !== data.id) return;
    const job = active;
    active = undefined;
    if (data.error) job.reject(new Error(data.error));
    else job.resolve(data.result);
  };
  worker.onerror = event => {
    event.preventDefault();
    unavailable = true;
    const error = new Error('validator-unavailable');
    ready.reject(error);
    active?.reject(error);
    active = undefined;
    worker.terminate();
  };
  return {
    ready: ready.promise,
    close: () => worker.terminate(),
    async parse(file, signal) {
      await ready.promise;
      if (active) await active.promise.catch(() => {});
      if (unavailable) fail('validator-unavailable');
      if (signal.aborted) fail('cancelled');
      const bytes = await readFile(file, signal);
      if (signal.aborted) fail('cancelled');
      const id = ++sequence;
      active = { ...Promise.withResolvers(), id };
      const cancel = () => worker.postMessage({ cancel: id });
      signal.addEventListener('abort', cancel, { once: true });
      try {
        worker.postMessage({ id, bytes }, [bytes]);
        return await active.promise;
      } finally {
        signal.removeEventListener('abort', cancel);
        if (active?.id === id) active = undefined;
      }
    },
  };
}

const errors = {
  size: 'The file exceeds the 5 MiB limit.',
  'invalid-utf8': 'The file is not valid UTF-8.',
  'unsupported-format': 'This fixture accepts Kaizora backup format 2.',
  'unsupported-schema': 'The file uses an unsupported module schema.',
  'duplicate-key': 'The file contains a duplicate property.',
  'duplicate-id': 'The file contains a duplicate record ID.',
  'invalid-count': 'The declared counts do not match the file.',
  'invalid-today': 'The saved Today record or its task references are invalid.',
  'invalid-preferences': 'The file contains an invalid preferences record.',
  'invalid-task': 'The file contains an invalid task record.',
  'unknown-field': 'The file contains an unsupported field.',
  'file-read': 'The file could not be read.',
  'validator-unavailable': 'File validation is unavailable in this browser.',
};

function displayDetails(list, values) {
  list.replaceChildren(...values.map(value => {
    const item = document.createElement('li');
    item.textContent = value;
    return item;
  }));
  list.hidden = !values.length;
}

const controls = id => document.getElementById(id);
const enable = (id, enabled) => controls(id).setAttribute('aria-disabled', String(!enabled));
function status(id, state, content) {
  const node = controls(id);
  if (node.textContent !== content) node.textContent = content;
  node.dataset.state = state;
}

export function mountBackupPanel(owner) {
  loopback();
  const input = controls('file');
  let parser;
  try {
    if (typeof Promise.withResolvers === 'function') parser = fileParser();
  } catch { /* A blocked worker leaves the file controls disabled. */ }
  const fileDetails = controls('file-details');
  const compareDetails = controls('compare-details');
  const urls = new Set();
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('kaizora:synthetic-4d') : undefined;
  let exportAction, fileAction, compareAction;
  let exportBusy = false;
  let prepared, selected, comparison;

  function clearExport(state, message) {
    exportAction?.abort();
    exportAction = prepared = undefined;
    exportBusy = false;
    enable('prepare', !!owner);
    enable('download', false);
    status('export-status', state, message);
  }

  function clearComparison(state = '', message = '') {
    compareAction?.abort();
    compareAction = comparison = undefined;
    enable('refresh', !!selected && !!owner);
    status('compare-status', state, message);
    displayDetails(compareDetails, []);
  }

  function clearFile(message) {
    fileAction?.abort();
    fileAction = selected = undefined;
    input.value = '';
    clearComparison();
    status('file-status', 'idle', message);
    displayDetails(fileDetails, []);
  }

  async function compare() {
    if (!selected || compareAction) return;
    clearComparison('checking', 'Checking the existing fixture.');
    if (!owner) {
      clearComparison('unavailable', 'File valid. No existing fixture connection is available.');
      return;
    }
    const action = new AbortController();
    compareAction = action;
    enable('refresh', false);
    try {
      const result = await compareExisting(owner, selected, action.signal);
      if (compareAction !== action) return;
      comparison = result;
      const lines = Object.entries({ Preferences: result.preferences, Tasks: result.tasks, Today: result.today })
        .map(([label, counts]) => {
          const { identical, incomingOnly, localOnly, equalRevisionConflict, incomingRevisionHigher, incomingRevisionLower } = counts;
          return label + ' — ' + identical + ' identical, ' + incomingOnly + ' file only, '
            + localOnly + ' fixture only, ' + equalRevisionConflict + ' equal-revision conflicts, '
            + incomingRevisionHigher + ' higher in file, ' + incomingRevisionLower + ' lower in file.';
        });
      const incoming = selected.records.preferences[0];
      if (incoming) lines.push('File preference — ' + incoming.language + ', ' + incoming.appearance + '.');
      if (result.savedPreference) {
        lines.push('Fixture preference — ' + result.savedPreference.language + ', ' + result.savedPreference.appearance + '.');
      }
      if (result.savedToday) lines.push('Fixture Today — ' + result.savedToday.date
        + (result.savedToday.expired ? ', stored as expired.' : ', current eligibility unchecked.'));
      if (result.writeHeadroom !== 'available') lines.push('The existing fixture has limited or exhausted counter headroom.');
      displayDetails(compareDetails, lines);
      status('compare-status', 'ready', 'File validated and compared with an existing fixture snapshot.');
    } catch (error) {
      if (compareAction !== action) return;
      if (['stale', 'conflict'].includes(error.message)) {
        clearComparison('stale', 'Fixture changed. Refresh the comparison.');
      } else if (error.message === 'reconcile') {
        clearComparison('unavailable', 'A previous fixture write needs reconciliation.');
      } else if (['version', 'invalid', 'headroom', 'capacity'].includes(error.message)) {
        clearComparison('unavailable', 'File valid. The existing fixture schema, records or counters need review.');
      } else clearComparison('unavailable', 'File valid. An existing fixture snapshot is unavailable.');
    } finally {
      if (compareAction === action) {
        compareAction = undefined;
        enable('refresh', true);
      }
    }
  }

  controls('choose').onclick = () => {
    if (controls('choose').getAttribute('aria-disabled') === 'true') return;
    clearFile('No file selected.');
    input.click();
  };
  input.addEventListener('cancel', () => clearFile('File selection cancelled.'));
  controls('clear').onclick = () => clearFile('Preview cleared.');
  controls('refresh').onclick = compare;
  input.onchange = async () => {
    if (!parser) return;
    const file = input.files?.[0];
    clearFile('No file selected.');
    if (!file) return;
    const action = new AbortController();
    fileAction = action;
    status('file-status', 'checking', 'Validating the selected file.');
    try {
      const result = await parser.parse(file, action.signal);
      if (fileAction !== action) return;
      selected = result;
      const counts = result.recordCounts;
      const lines = ['Format 2 · preferences schema 1 · tasks schema 1 · Today schema 1',
        'Generated ' + result.exportedAt,
        counts.total + ' records · ' + counts.preferences + ' preferences · ' + counts.tasks + ' tasks · ' + counts.today + ' Today'];
      if (result.omitted.length) lines.push('Omitted sections — ' + result.omitted.join(', ') + '.');
      const choice = result.records.today[0];
      if (choice) lines.push('File Today — ' + choice.date + (choice.expired ? ', stored as expired.' : ', current eligibility unchecked.'));
      lines.push(result.admission.capacity ? 'Records fit the provisional native byte reservation.'
        : 'Records exceed the provisional native byte reservation. Compatibility needs review.');
      if (result.admission.preferences === 'above-mutation-ceiling') {
        lines.push('The historical preference revision exceeds the current synthetic mutation ceiling.');
      } else if (result.admission.preferences === 'historical-revision') {
        lines.push('The historical preference revision exceeds one billion. Recovery compatibility needs review.');
      } else if (result.admission.preferences !== 'within-admission-headroom'
        || result.admission.revisions !== 'within-admission-headroom') {
        lines.push('Record revision exceeds an admission headroom limit. Recovery compatibility needs review.');
      } else lines.push('Record revisions fit the synthetic admission headroom.');
      displayDetails(fileDetails, lines);
      status('file-status', 'valid', 'File structure and records are valid.');
      await compare();
    } catch (error) {
      if (fileAction === action) status('file-status', 'rejected', errors[error.message] ?? 'The file is malformed or exceeds a format-2 limit.');
    }
  };

  controls('prepare').onclick = async () => {
    if (!owner || exportBusy) return;
    const action = new AbortController();
    exportAction = action;
    prepared = undefined;
    exportBusy = true;
    enable('prepare', false);
    enable('download', false);
    status('export-status', 'preparing', 'Preparing a snapshot.');
    try {
      const candidate = await prepareBackup(owner, action.signal);
      if (exportAction !== action) return;
      prepared = candidate;
      enable('download', true);
      status('export-status', 'prepared', 'Prepared ' + candidate.count + ' records at ' + candidate.exportedAt + '.');
    } catch (error) {
      if (exportAction !== action) return;
      if (error.message === 'reconcile') clearExport('unavailable', 'A previous fixture write needs reconciliation.');
      else if (error.message === 'stale') clearExport('stale', 'Fixture changed. Prepare a new backup.');
      else clearExport('unavailable', 'A verified snapshot is unavailable.');
    } finally {
      if (exportAction === action) {
        exportBusy = false;
        enable('prepare', true);
      }
    }
  };

  controls('discard').onclick = () => clearExport('idle', 'Prepared export discarded.');
  controls('download').onclick = async () => {
    if (exportBusy || !prepared) return;
    const action = exportAction;
    const candidate = prepared;
    let attempted = false;
    exportBusy = true;
    enable('prepare', false);
    enable('download', false);
    status('export-status', 'checking', 'Checking the prepared snapshot.');
    try {
      await owner.requestBackupDownload(candidate.stamp, () => {
        const link = document.createElement('a');
        const url = URL.createObjectURL(candidate.blob);
        urls.add(url);
        setTimeout(() => { if (urls.delete(url)) URL.revokeObjectURL(url); }, 30000);
        link.href = url;
        link.download = 'kaizora-synthetic-format-2.backup.json';
        link.hidden = true;
        document.body.append(link);
        attempted = true;
        try { link.click(); } finally { link.remove(); }
      }, action.signal);
      if (exportAction === action) clearExport('requested', 'Download requested. Check the saved file.');
    } catch (error) {
      if (exportAction !== action) return;
      if (error.message === 'busy-lock') {
        exportBusy = false;
        enable('prepare', true);
        enable('download', true);
        status('export-status', 'busy', 'The fixture is busy. Try the download again.');
      } else if (attempted) clearExport('unknown', 'Download outcome unknown. Check your saved files.');
      else clearExport('stale', 'The prepared snapshot could not be verified. Prepare a new backup.');
    }
  };

  function invalidate() {
    if (exportAction) clearExport('stale', 'Fixture changed. Prepare a new backup.');
    if (comparison || compareAction) clearComparison('stale', 'Fixture changed. Refresh the comparison.');
  }
  if (channel) channel.onmessage = ({ data }) => { if (data === 'changed') invalidate(); };
  async function checkFreshness() {
    const exportBefore = prepared;
    const comparisonBefore = comparison;
    if (!exportBefore && !comparisonBefore) return;
    const stamp = await owner.readBackupStamp().catch(() => undefined);
    if (exportBefore && prepared === exportBefore && !sameStamp(exportBefore.stamp, stamp)) {
      clearExport('stale', 'Fixture changed or unavailable. Prepare a new backup.');
    }
    if (comparisonBefore && comparison === comparisonBefore && !sameStamp(comparisonBefore.stamp, stamp)) {
      clearComparison('stale', 'Fixture changed or unavailable. Refresh the comparison.');
    }
  }
  window.addEventListener('focus', checkFreshness);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void checkFreshness(); });
  window.addEventListener('pagehide', event => {
    clearFile('Preview cleared.');
    clearExport('idle', 'Prepared export discarded.');
    if (!event.persisted) {
      parser?.close();
      channel?.close();
      owner?.close();
      for (const url of urls) URL.revokeObjectURL(url);
    }
  });
  clearExport('idle', owner ? 'Ready to prepare a backup.' : 'No existing fixture connection is available.');
  if (!parser) status('file-status', 'rejected', errors['validator-unavailable']);
  else parser.ready.then(() => {
    enable('choose', true);
    status('file-status', 'idle', 'Choose a format-2 backup file.');
  }, () => status('file-status', 'rejected', errors['validator-unavailable']));
}

export let demo;
if (document.querySelector('[data-backup-fixture]')) {
  demo = seedFixture({ record: preference, tasks: demoTasks, today: demoToday });
  demo.then(({ owner }) => mountBackupPanel(owner), () => mountBackupPanel(undefined));
}

function check(condition, label) {
  if (!condition) throw new Error(label);
}

async function refused(work, code) {
  try { await work(); }
  catch (error) {
    check(!code || error.message === code, 'Expected ' + code + ', received ' + error.message);
    return error;
  }
  throw new Error('Unexpected acceptance of ' + code);
}

const encode = text => new TextEncoder().encode(text).buffer;
const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

async function committedEdit(name, stores, edit) {
  const db = await existingForTest(name);
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(stores, 'readwrite');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
      edit(tx);
    });
  } finally { db.close(); }
}

export async function peerEdit(name, announce = false) {
  loopback();
  const owner = await openFixture(name);
  try {
    const { meta, record } = await owner.read();
    await owner.execute({ kind: 'settings', databaseId: meta.id, revision: record?.revision ?? 0,
      language: record?.language === 'ml' ? 'en' : 'ml', appearance: 'light' });
    if (announce) {
      const channel = new BroadcastChannel('kaizora:synthetic-4d');
      channel.postMessage('changed');
      channel.close();
    }
  } finally { owner.close(); }
}

export async function exercise() {
  loopback();
  const groups = [];
  const empty = await seedFixture();
  const sample = await seedFixture({ record: preference, tasks: demoTasks, today: demoToday });
  const handles = [empty.owner, sample.owner];
  try {
    const emptyFile = await prepareBackup(empty.owner);
    const validEmpty = await validateBytes(await emptyFile.blob.arrayBuffer());
    check(validEmpty.recordCounts.total === 0 && !validEmpty.omitted.length, 'empty native envelope');
    const file = await prepareBackup(sample.owner);
    const text = await file.blob.text();
    const raw = JSON.parse(text);
    const validate = value => validateBytes(encode(JSON.stringify(value)));
    const result = await validateBytes(await file.blob.arrayBuffer());
    check(JSON.stringify(result.records) === JSON.stringify({ preferences: [preference], tasks: demoTasks, today: [demoToday] }),
      'canonical fields, references, Unicode and preferences');
    check(!text.endsWith('\n') && text.includes('വായിക്കുക') && !text.includes(file.stamp.id), 'compact portable file');
    for (const language of ['en', 'ml']) {
      for (const appearance of ['system', 'light', 'dark']) {
        const fixture = await seedFixture({ record: { ...preference, language, appearance } });
        try {
          const out = await prepareBackup(fixture.owner);
          const data = await validateBytes(await out.blob.arrayBuffer());
          check(data.records.preferences[0].language === language && data.records.preferences[0].appearance === appearance,
            'native preference pair preservation');
        } finally { fixture.owner.close(); }
      }
    }
    const omitted = JSON.parse(await emptyFile.blob.text());
    delete omitted.records.today;
    check((await validate(omitted)).omitted.includes('today'), 'zero-count omission');
    omitted.recordCounts.today = 1;
    await refused(() => validate(omitted), 'invalid-count');
    const emptyChoices = structuredClone(raw);
    emptyChoices.records.today[0].pinnedIds = [];
    emptyChoices.records.today[0].hiddenIds = [];
    check((await validate(emptyChoices)).records.today.length === 1, 'saved empty choices remain a record');
    groups.push('empty and populated canonical files, six preference pairs, omitted and saved empty sections');

    const padding = BYTES - file.blob.size;
    for (const extra of [-1, 0]) {
      const padded = encode(text + ' '.repeat(padding + extra));
      check(padded.byteLength === BYTES + extra, 'physical byte fixture');
      check((await validateBytes(padded)).recordCounts.total === 4, 'inclusive file limit');
    }
    await refused(() => validateBytes(encode(text + ' '.repeat(padding + 1))), 'size');
    check((await validateBytes(encode('\uFEFF' + text + ' '.repeat(padding - 3)))).recordCounts.total === 4, 'one BOM at byte cap');
    await refused(() => validateBytes(encode('\uFEFF\uFEFF' + text)));
    await refused(() => validateBytes(new Uint8Array([0xC0, 0xAF]).buffer), 'invalid-utf8');
    groups.push('5 MiB minus one, exact and plus one, BOM accounting and fatal UTF-8');

    const unicode = structuredClone(raw);
    unicode.records.tasks[0].title = 'ക\u0D4D\u200Dഷ a\u0301 😀';
    const escaped = JSON.stringify(unicode).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
    check((await validateBytes(encode(escaped))).records.tasks[0].title === unicode.records.tasks[0].title, 'decoded escapes');
    unicode.records.tasks[0].title = '😀'.repeat(200);
    const longestEscaped = JSON.stringify(unicode).replace(/[\ud800-\udfff]/g, c => '\\u' + c.charCodeAt(0).toString(16));
    check((await validateBytes(encode(longestEscaped))).records.tasks[0].title === unicode.records.tasks[0].title, '2,402-unit raw string');
    for (const title of ['😀'.repeat(201), 'x'.repeat(201), 'x\uD800', 'x\u2028', 'x\u202E', '\u0301', 'x\n', ' x']) {
      unicode.records.tasks[0].title = title;
      await refused(() => validate(unicode));
    }
    for (const [day, instant] of [['0001-01-01', '-271821-04-20T00:00:00.000Z'],
      ['9999-12-31', '+275760-09-13T00:00:00.000Z'], ['2028-02-29', '0000-01-01T00:00:00.000Z']]) {
      const value = structuredClone(raw);
      value.records.tasks[0].dueDate = day;
      value.records.tasks[0].updatedAt = instant;
      check((await validate(value)).records.tasks[0].updatedAt === instant, 'valid canonical date and UTC extremes');
    }
    for (const [key, value] of [['dueDate', '0000-01-01'], ['dueDate', '2027-02-29'], ['dueDate', '10000-01-01'],
      ['createdAt', '2030-04-05T24:00:00.000Z'], ['updatedAt', '+275760-09-13T00:00:00.001Z'],
      ['updatedAt', '2030-04-05T08:00:00+00:00']]) {
      const wrong = structuredClone(raw);
      wrong.records.tasks[0][key] = value;
      await refused(() => validate(wrong), value === '10000-01-01' ? 'string-length' : 'invalid-task');
    }
    for (const number of ['-0', '1e0', '1.0000000000000001', '9007199254740992', '1.0']) {
      await refused(() => validateBytes(encode(text.replace('"revision":1', '"revision":' + number))), 'invalid-token');
    }
    groups.push('literal and escaped Unicode, supplementary and combining text, dates, UTC extremes and exact numbers');

    for (const invalid of [text.slice(0, -1), text + 'true', text.replace('"tasks":[', '"tasks":[{} ,'),
      text.replace('"preferences":[', '"preferences":null,"today":['),
      text.replace('"important":false', '"important":0'), text.replace('"preferences":[', '"__proto__":[],"preferences":['),
      text.replace('"today":[', '"unexpected":[],"today":['), '['.repeat(16) + ']'.repeat(16),
      '['.repeat(17) + ']'.repeat(17), '[]', '{"x":' + '1'.repeat(500) + '}',
      text.replace('"title":"', '"title":"\\q')]) {
      await refused(() => validateBytes(encode(invalid)));
    }
    await refused(() => validateBytes(encode(text.replace('"formatVersion":2', '"formatVersion":3'))), 'unsupported-format');
    await refused(() => validateBytes(encode(text.replace('"schemaVersions":{"preferences":1', '"schemaVersions":{"preferences":2'))), 'unsupported-schema');
    await refused(() => validateBytes(encode(text.replace('"formatVersion":2', '"formatVersion":2,"format\\u0056ersion":2'))), 'duplicate-key');
    const duplicated = structuredClone(raw);
    duplicated.records.tasks[1].id = duplicated.records.tasks[0].id;
    await refused(() => validate(duplicated), 'duplicate-id');
    const duplicateSingleton = structuredClone(raw);
    duplicateSingleton.records.preferences.push(preference);
    await refused(() => validate(duplicateSingleton), 'array-limit');
    for (const mode of ['overlap', 'missing', 'completed', 'fourth']) {
      const broken = structuredClone(raw);
      const choice = broken.records.today[0];
      if (mode === 'overlap') choice.hiddenIds = [taskId(1)];
      if (mode === 'missing') choice.pinnedIds = [taskId(3)];
      if (mode === 'completed') broken.records.tasks[0].completedAt = date;
      if (mode === 'fourth') choice.pinnedIds = Array(4).fill(taskId(1));
      await refused(() => validate(broken), mode === 'fourth' ? 'array-limit' : 'invalid-today');
    }
    groups.push('malformed and unsupported input, duplicate decoded keys and IDs, singleton and reference protection');

    const tasks = Array.from({ length: limits.tasks }, (_, index) => ({
      ...task(taskId(index + 1), 'x'), dueDate: '9999-12-31',
      createdAt: '-000001-01-01T00:00:00.000Z', updatedAt: '+010000-01-01T00:00:00.000Z',
    }));
    let remaining = BYTES - estimate({ tasks });
    for (const item of tasks) {
      if (remaining >= 799) { item.title = '😀'.repeat(200); remaining -= 799; }
      else if (remaining) {
        const extra = Math.min(remaining, 199);
        item.title = 'x'.repeat(extra + 1);
        remaining -= extra;
      } else break;
    }
    check(!remaining && estimate({ tasks }) === BYTES, 'exact admitted 4C reservation');
    const ids = tasks.map(item => item.id);
    const choices = { ...demoToday, pinnedIds: ids.slice(0, 3), hiddenIds: ids.slice(3) };
    const maximum = await seedFixture({ tasks, record: preference, today: choices });
    handles.push(maximum.owner);
    const full = await prepareBackup(maximum.owner);
    const fullData = await validateBytes(await full.blob.arrayBuffer());
    check(full.blob.size <= BYTES && fullData.admission.reservedBytes === BYTES && fullData.recordCounts.total === limits.records,
      'actual maximum native file fits the reservation');
    for (const key of ['entries', 'properties', 'containers', 'tokens']) {
      check(fullData.work[key] === limits[key], 'exact scanner ceiling ' + key);
    }
    const fullText = await full.blob.text();
    await refused(() => validateBytes(encode(fullText.replace('"tasks":[', '"tasks":[' + JSON.stringify(tasks.at(-1)) + ','))), 'array-limit');
    const allHidden = await serializeBackup({ tasks, record: preference, today: { ...choices, pinnedIds: [], hiddenIds: ids } }).arrayBuffer();
    check((await validateBytes(allHidden)).work.entries === limits.entries, 'all hidden maximum');
    const worker = new Worker('./synthetic-4d-parser-worker.mjs', { type: 'module' });
    let mainTickMax = 0;
    let ticks = 0;
    let lastTick = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      mainTickMax = Math.max(mainTickMax, now - lastTick);
      lastTick = now;
      ticks++;
    }, 10);
    const workerMs = await new Promise((resolve, reject) => {
      worker.onerror = reject;
      worker.onmessage = ({ data }) => {
        if (data.ready) {
          full.blob.arrayBuffer().then(bytes => worker.postMessage({ id: 1, bytes }, [bytes]), reject);
          return;
        }
        if (data.result?.work.entries === limits.entries) resolve(data.milliseconds);
        else reject(new Error('maximum worker output'));
      };
    }).finally(() => { clearInterval(timer); worker.terminate(); });
    const previous = await maximum.owner.read();
    await maximum.owner.execute({ kind: 'complete', id: ids[0], databaseId: previous.meta.id, revision: 1 });
    await maximum.owner.execute({ kind: 'settings', databaseId: previous.meta.id, revision: 2,
      language: 'ml', appearance: 'system' });
    const transitioned = await prepareBackup(maximum.owner);
    const transition = await validateBytes(await transitioned.blob.arrayBuffer());
    check(transition.records.today[0].pinnedIds.length === 2 && transition.records.tasks[0].completedAt
      && transition.records.preferences[0].appearance === 'system' && transition.admission.reservedBytes === BYTES,
    'actual completion, settings and expired reference removal at reserve ceiling');
    const capacityOnly = structuredClone(raw);
    capacityOnly.records.tasks = Array.from({ length: 4900 }, (_, index) => task(taskId(index + 1), '😀'.repeat(200)));
    capacityOnly.recordCounts.tasks = 4900;
    capacityOnly.recordCounts.total = 4902;
    const structurallyValid = await validate(capacityOnly);
    check(!structurallyValid.admission.capacity, 'file validity distinct from 4C reservation');
    groups.push('9,998 tasks, full references, four scanner ceilings, exact 4C byte reservation and lifecycle transitions');

    const legacy = structuredClone(raw);
    for (const [revision, expected] of [[999_000_000, 'within-admission-headroom'],
      [999_000_001, 'below-admission-headroom'], [1_000_000_000, 'below-admission-headroom'],
      [1_000_000_001, 'historical-revision'], [Number.MAX_SAFE_INTEGER, 'above-mutation-ceiling']]) {
      legacy.records.preferences[0].revision = revision;
      const validated = await validate(legacy);
      check(validated.records.preferences[0].revision === revision && validated.admission.preferences === expected,
        'exact historical preference revision and admission classification');
    }
    const terminal = await seedFixture({ record: preference });
    handles.push(terminal.owner);
    await committedEdit(terminal.name, ['meta', 'preferences'], tx => {
      tx.objectStore('preferences').put({ ...preference, revision: 1_000_000_000 });
      const store = tx.objectStore('meta');
      const request = store.get('database');
      request.onsuccess = () => store.put({ ...request.result, mutation: LIMIT });
    });
    check((await prepareBackup(terminal.owner)).stamp.mutation === LIMIT, 'terminal state remains exportable');
    check((await compareExisting(terminal.owner, result)).writeHeadroom === 'terminal', 'terminal comparison warning');
    groups.push('historical revisions, safe-integer ceiling and terminal valid v2 export');

    const instrument = [
      [IDBFactory.prototype, 'open'], [IDBFactory.prototype, 'deleteDatabase'],
      [IDBDatabase.prototype, 'createObjectStore'], [IDBDatabase.prototype, 'deleteObjectStore'],
      ...['put', 'add', 'delete', 'clear'].map(method => [IDBObjectStore.prototype, method]),
    ];
    const calls = instrument.map(([target, method]) => [target, method, target[method]]);
    const sampleBefore = await sample.owner.readForBackup();
    try {
      for (const [target, method] of calls) target[method] = () => { throw new Error('unsafe storage call ' + method); };
      const changed = structuredClone(raw);
      changed.records.tasks[0].title = 'Equal revision conflict';
      changed.records.tasks[1].revision = 2;
      changed.records.tasks.push(task(taskId(3), 'Incoming only'));
      changed.recordCounts.tasks++;
      changed.recordCounts.total++;
      const conflict = await compareExisting(sample.owner, await validate(changed));
      check(conflict.tasks.equalRevisionConflict === 1 && conflict.tasks.incomingRevisionHigher === 1
        && conflict.tasks.incomingOnly === 1, 'comparison categories');
      const archived = await compareExisting(sample.owner, validEmpty);
      check(archived.tasks.localOnly === 2 && archived.savedToday.expired, 'local-only records and archive');
      await refused(() => compareExisting(undefined, result), 'unavailable');
      const controller = new AbortController();
      const stopped = compareExisting(sample.owner, result, controller.signal);
      controller.abort();
      await refused(() => stopped, 'cancelled');
      check(JSON.stringify(sampleBefore) === JSON.stringify(await sample.owner.readForBackup()) && !sample.owner.hasDisplay,
        'preview is read-only, opens nothing and preserves Today eligibility');
    } finally {
      for (const [target, method, original] of calls) target[method] = original;
    }
    groups.push('comparison categories, cancellation, zero preview write/open/create/upgrade calls');

    const receiptFixture = await seedFixture();
    const receiptOwner = receiptFixture.owner;
    handles.push(receiptOwner);
    const start = await receiptOwner.read();
    const command = { kind: 'create', databaseId: start.meta.id, mutation: start.meta.mutation,
      fields: { title: 'F-06 fixture', important: false, urgent: false, dueDate: null } };
    const clone = globalThis.structuredClone;
    let failure;
    try {
      globalThis.structuredClone = value => { if (value?.meta) throw Error('injected response failure'); return clone(value); };
      failure = await refused(() => receiptOwner.execute(command), 'snapshot');
    } finally { globalThis.structuredClone = clone; }
    check(failure.outcome === 'committed' && Object.isFrozen(failure.receipt), 'F-06 immutable committed receipt');
    await refused(() => prepareBackup(receiptOwner), 'reconcile');
    await refused(() => compareExisting(receiptOwner, validEmpty), 'reconcile');
    check((await refused(() => receiptOwner.execute(command), 'reconcile')).outcome === 'not-started', 'guard retained through backup attempts');
    const reconciled = await receiptOwner.read();
    check(reconciled.tasks.length === 1 && reconciled.tasks[0].id === failure.receipt.taskId, 'fresh explicit reconciliation');
    await refused(() => receiptOwner.execute(command), 'conflict');
    await peerEdit(receiptFixture.name);
    const passive = await receiptOwner.readForBackup();
    await refused(() => receiptOwner.execute({ ...command, mutation: passive.meta.mutation }), 'conflict');
    check((await receiptOwner.read()).tasks.length === 1, 'passive read does not prime future command eligibility');
    groups.push('F-06 receipt and replay guard, plus unchanged lastSeen on passive reads');

    const live = await seedFixture({ tasks: demoTasks, today: { ...demoToday, date: '0001-01-01', expired: false } });
    handles.push(live.owner);
    const put = IDBObjectStore.prototype.put;
    try {
      IDBObjectStore.prototype.put = () => { throw new DOMException('fixture quota', 'QuotaExceededError'); };
      await refused(() => live.owner.active(), 'quota');
    } finally { IDBObjectStore.prototype.put = put; }
    const historic = await prepareBackup(live.owner);
    let dispatched = false;
    await refused(() => live.owner.requestBackupDownload(historic.stamp, () => { dispatched = true; }), 'busy-lock');
    check(!dispatched && !(await live.owner.readForBackup()).today.expired, 'retained lock and passive archival read');
    await live.owner.retryExpiry();
    await refused(() => live.owner.requestBackupDownload(historic.stamp, () => { dispatched = true; }), 'stale');
    const current = await prepareBackup(live.owner);
    await live.owner.requestBackupDownload(current.stamp, () => { dispatched = true; });
    check(dispatched, 'dispatch after fresh verification');
    await committedEdit(live.name, ['meta'], tx => {
      const store = tx.objectStore('meta');
      const request = store.get('database');
      request.onsuccess = () => store.put({ ...request.result, id: randomId() });
    });
    await refused(() => live.owner.requestBackupDownload(current.stamp, () => { throw Error('unexpected dispatch'); }), 'conflict');
    live.owner.close();
    await refused(() => compareExisting(live.owner, validEmpty), 'closed');
    const versionChange = await seedFixture();
    handles.push(versionChange.owner);
    const priorVersion = await prepareBackup(versionChange.owner);
    await new Promise((resolve, reject) => {
      const request = indexedDB.open(versionChange.name, 3);
      request.onupgradeneeded = () => request.result.createObjectStore('unknown-fixture-store');
      request.onblocked = () => reject(new Error('obsolete fixture was not closed'));
      request.onerror = () => reject(request.error);
      request.onsuccess = () => { request.result.close(); resolve(); };
    });
    await refused(() => compareExisting(versionChange.owner, result), 'version');
    await refused(() => versionChange.owner.requestBackupDownload(priorVersion.stamp, () => { throw Error('unexpected dispatch'); }), 'version');
    const staleOwner = await seedFixture();
    handles.push(staleOwner.owner);
    for (const operation of [owner => prepareBackup(owner), owner => compareExisting(owner, validEmpty)]) {
      const racingOwner = {
        readForBackup: staleOwner.owner.readForBackup,
        async readBackupStamp() {
          await peerEdit(staleOwner.name);
          return staleOwner.owner.readBackupStamp();
        },
      };
      await refused(() => operation(racingOwner), 'stale');
    }
    let cancelled = false;
    const oversizedWork = validateBytes(encode(' '.repeat(BYTES - text.length - 100) + text), () => cancelled);
    setTimeout(() => { cancelled = true; }, 0);
    await refused(() => oversizedWork, 'cancelled');
    groups.push('retained expiry lock, stale mutation/identity, unsupported version-change and cancelled scanner');
    return { groups, maxBytes: full.blob.size, transitionedBytes: transitioned.blob.size, workerMs, mainTickMax, ticks,
      browser: navigator.userAgent };
  } finally {
    for (const owner of handles) owner.close();
  }
}
