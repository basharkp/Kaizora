// Run locally with node --experimental-vm-modules tools/check-origin.mjs.
// VM globals and the hypothetical approval exist only in memory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createContext, SourceTextModule } from 'node:vm';

const source = readFileSync(new URL('../js/data/origin.js', import.meta.url), 'utf8');
const primary = 'https://kaizora.pages.dev';
const version = '2.0.8';
let checks = 0;

async function check(expected, { origin = primary, secure = true, page = origin,
  asset = origin, release = version, code = source } = {}) {
  const context = createContext({
    URL, origin, isSecureContext: secure,
    location: { origin: page, search: '?enabled=true', hash: '#tasks' },
    document: { head: {}, querySelectorAll() { return [{ parentNode: this.head, content: release }]; } },
    localStorage: { enabled: true }, RELEASE_MODE: 'production', APPROVED_RELEASE: version,
  });
  const policy = new SourceTextModule(code, {
    context, initializeImportMeta(meta) { meta.url = asset + '/js/data/origin.js'; },
  });
  await policy.link(() => { throw Error('Unexpected dependency'); });
  await policy.evaluate();
  const { allows } = policy.namespace;
  assert.equal(allows('preferences'), true);
  assert.equal(allows('personal', primary, 'production'), expected);
  for (const scope of [undefined, null, {}, 'tasks', 'rescue', 'restore', '__proto__']) {
    assert.equal(allows(scope), false);
  }
  checks++;
}

// A positive control catches an accidentally vacuous origin matrix.
const approved = source.replace("RELEASE_MODE = 'disabled'", "RELEASE_MODE = 'production'")
  .replace('APPROVED_RELEASE = null', `APPROVED_RELEASE = '${version}'`);
await check(true, { code: approved });
for (const origin of [primary, 'https://basharkp.github.io', 'http://kaizora.pages.dev',
  'https://preview.kaizora.pages.dev', 'https://a12345.kaizora.pages.dev',
  'https://kaizora.pages.dev:8443', 'https://kaizora.pages.dev.example',
  'https://kaizora.pages.dev.', 'http://localhost', 'http://127.0.0.1', 'null', '']) {
  await check(false, { origin });
  if (origin !== primary) await check(false, { origin, code: approved });
}
for (const mismatch of [{ secure: false }, { page: 'null' }, { asset: 'https://example.org' },
  { release: '2.0.7' }, { release: null }]) {
  await check(false, { ...mismatch, code: approved });
}
await check(false, { code: source.replace("'disabled'", "'production'") });
await check(false, { code: approved.replace("'production'", "'unknown'") });
await check(false, { code: approved.replace(`'${version}'`, "''"), release: '' });
console.log(`PASS ${checks} policy scenarios`);

// Exercise actual public entry points in a separate process without IndexedDB.
// Any attempt to open storage before rejecting the input is a failure.
let opens = 0;
globalThis.indexedDB = { open() { opens++; throw Error('Unexpected open'); } };
const db = await import('../js/data/database.js');
// Check the actual document policy independently of release source scanning.
const { documentRelease } = await import('../js/data/origin.js');
const head = {};
const good = { parentNode: head, content: version };
for (const rows of [[], [good, good], [{ ...good, parentNode: {} }],
  ...['', ' ', '2', '2.0.x', '2.0.8-dev', '2.0.8 ', ' 2.0.8', null, 208].map(content => [{ ...good, content }])]) {
  globalThis.document = { head, querySelectorAll: () => rows };
  assert.equal(documentRelease(), null);
}
globalThis.document = { head, querySelectorAll: () => [good] };
assert.equal(documentRelease(), version);
delete globalThis.document;
console.log('PASS 12 rejected document markers and one valid control');

const backup = await import('../js/data/backup.js');
const preferences = await import('../js/data/preferences.js');
assert.equal(db.openDatabase, undefined);
const envelope = {
  format: 'kaizora-backup', formatVersion: 1, exportedAt: '2026-01-01T00:00:00.000Z',
  schemaVersions: { database: 1, preferences: 1 },
  recordCounts: { preferences: 0, total: 0 }, records: { preferences: [] },
};
const validate = value => backup.validateBackupText(JSON.stringify(value));
assert.deepEqual(await validate(envelope), envelope);
for (const patch of [{ formatVersion: 2 }, { enabled: true },
  { records: { preferences: [], tasks: [] } }, { schemaVersions: { database: 2, preferences: 1 } },
  { records: { preferences: [{ enabled: true }] } }]) {
  await assert.rejects(validate({ ...envelope, ...patch }));
}
assert.throws(() => backup.compareBackup(envelope, {}));
await assert.rejects(backup.applyRestoration({ enabled: true }));
await assert.rejects(preferences.writePreferences({ enabled: true }, { databaseId: 'x', revision: 0 }));
assert.equal(opens, 0);
for (const key of ['settingsTransaction', 'readExistingSettings', 'writeExistingSettings', 'openDatabase']) {
  assert.equal(key in db, false);
}
const callback = () => assert.fail('unexpected callback');
for (const call of [() => preferences.readPreferences(callback),
  () => preferences.readExistingPreferences(callback), () => backup.readPreviewSnapshot(callback),
  () => backup.prepareBackup(callback), () => backup.backupIsCurrent({}),
  () => preferences.writePreferences({ language: 'ml' }, { databaseId: 'x', revision: 1 })]) {
  await assert.rejects(call, { code: 'invalid' });
}
assert.equal(opens, 0);
console.log('PASS v1 control, 14 rejected calls, four absent raw APIs, zero opens');

for (const input of [null, undefined, 123, {}, [], new String('{}'), new Uint8Array(1)]) {
  for (const test of [backup.scanBackupStructure, backup.validateBackupText]) {
    await assert.rejects(test(input), { code: 'malformed' });
  }
}
for (const test of [backup.scanBackupStructure, backup.validateBackupText]) {
  await assert.rejects(test('{}', null), { code: 'malformed' });
  await assert.rejects(test('{}', () => false, true), { code: 'malformed' });
}
const valid = JSON.stringify(envelope);
const max = backup.BACKUP_LIMITS.bytes;
await backup.validateBackupText(valid.padEnd(max));
await assert.rejects(backup.validateBackupText(valid.padEnd(max + 1)), { code: 'size' });
const oversized = '"' + '\u00e9'.repeat(max / 2) + '"';
assert(oversized.length < max);
await assert.rejects(backup.validateBackupText(oversized), { code: 'size' });
await assert.rejects(backup.validateBackupText(valid, () => true), { code: 'cancelled' });
console.log('PASS 22 direct input, cancellation and UTF-8 limit checks');

const listeners = new Map();
const scope = primary + '/Kaizora/';
const worker = new SourceTextModule(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), {
  context: createContext({ URL, self: {
    registration: { scope }, addEventListener(type, action) { listeners.set(type, action); },
  } }),
});
await worker.link(() => assert.fail('Unexpected worker dependency'));
await worker.evaluate();
const message = listeners.get('message');
for (const url of [null, {}, '', '/Kaizora/', 'https://[', 'https://%', 'null', 'data:,x',
  'https://other.example/Kaizora/', primary + '/other/', scope + '../Kaizora/', scope.replace('://', '://x@')]) {
  message({ ports: [{}], source: { url }, data: { type: 'REPAIR' },
    waitUntil() { assert.fail('Unexpected repair'); } });
}
console.log('PASS 12 malformed or out-of-scope message sources ignored');
