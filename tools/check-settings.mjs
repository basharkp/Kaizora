// Run in a fresh, disposable loopback profile only. The test driver supplies
// this function to the isolated page via browser automation, never the shell.
export async function checkSettings() {
  const check = (ok, name) => { if (!ok) throw Error(name); };
  check(location.hostname === '127.0.0.1', 'loopback required');
  const db = await import('./js/data/database.js');
  const settings = await import('./js/data/preferences.js');
  const backup = await import('./js/data/backup.js');
  const rejected = async operation => {
    try { await operation(); } catch (error) {
      check(error.code === 'invalid', 'expected validation failure');
      return;
    }
    throw Error('Unexpected acceptance');
  };
  const plain = value => {
    if (value == null || ['string', 'number', 'boolean'].includes(typeof value)) return;
    check([Object.prototype, Array.prototype].includes(Object.getPrototypeOf(value)), 'non-data result');
    for (const key of Reflect.ownKeys(value)) {
      const item = Object.getOwnPropertyDescriptor(value, key);
      check(typeof key === 'string' && Object.hasOwn(item, 'value'), 'accessor or symbol');
      plain(item.value);
    }
  };
  const current = await settings.readPreferences();
  check(!current.record, 'requires empty synthetic preferences');
  plain(current);
  for (const name of ['settingsTransaction', 'openDatabase', 'readExistingSettings', 'writeExistingSettings']) {
    check(!(name in db), 'raw storage API');
  }
  const expected = { databaseId: current.meta.id, revision: 0 };
  let calls = 0;
  const probe = (tx, done) => { calls++; done(tx.objectStore('meta').get('database')); };
  const before = IDBDatabase.prototype.transaction;
  let transactions = 0;
  IDBDatabase.prototype.transaction = function (...args) {
    transactions++;
    return before.apply(this, args);
  };
  try {
    for (const attempt of [
      () => db.readPreferences(probe), () => db.readExistingPreferences(probe),
      () => backup.readPreviewSnapshot(probe), () => backup.prepareBackup(probe),
      () => settings.writePreferences({ language: 'ml' }, expected, probe),
      () => settings.writePreferences({ get language() { calls++; return 'ml'; } }, expected),
      () => settings.writePreferences([], expected),
      () => settings.writePreferences({ language: 'ml' }, { ...expected, extra: true }),
      () => settings.writePreferences({ language: 'ml' }, { ...expected, revision: -1 }),
      () => settings.writePreferences({ language: 'ml' }, { ...expected, databaseId: '' }),
      () => backup.applyRestoration(probe), () => backup.backupIsCurrent({}, true),
    ]) await rejected(attempt);
    check(!calls && !transactions, 'invalid argument crossed boundary');
  } finally {
    IDBDatabase.prototype.transaction = before;
  }
  const snapshot = await backup.readPreviewSnapshot();
  plain(snapshot);
  const saved = await settings.writePreferences({ language: 'ml' }, expected);
  plain(saved);
  plain(await settings.readExistingPreferences());
  const file = await backup.prepareBackup();
  plain(file.stamp);
  check(file.blob instanceof Blob && await backup.backupIsCurrent(file.stamp), 'export');
  const incoming = await backup.validateBackupText(await file.blob.text());
  const comparison = backup.compareBackup(incoming, snapshot);
  const proposal = backup.prepareRestoration(comparison);
  let started = 0;
  IDBDatabase.prototype.transaction = function (...args) {
    started++;
    return before.apply(this, args);
  };
  try {
    for (const signal of [null, {}, probe, Object.create(AbortSignal.prototype)]) {
      const fresh = backup.prepareRestoration(comparison);
      await rejected(() => backup.applyRestoration(fresh, signal));
      await rejected(() => backup.applyRestoration(fresh));
    }
    check(!started && !calls, 'invalid signal started a transaction');
  } finally {
    IDBDatabase.prototype.transaction = before;
  }
  await backup.applyRestoration(proposal).then(() => { throw Error('stale write'); },
    error => check(error.code === 'conflict', 'stale proposal'));
  check((await settings.readPreferences()).record.revision === 1, 'saved row changed');
  const edited = await settings.writePreferences({ language: 'en' },
    { databaseId: current.meta.id, revision: 1 });
  const newer = await settings.writePreferences({ language: 'ml' },
    { databaseId: edited.meta.id, revision: 2 });
  plain(newer);
  const replacement = await backup.validateBackupText(JSON.stringify({
    ...incoming, records: { preferences: [edited.record] },
  }));
  const review = backup.compareBackup(replacement, await backup.readPreviewSnapshot());
  const accepted = backup.prepareRestoration(review, true);
  plain(accepted);
  const completed = await backup.applyRestoration(accepted);
  plain(completed);
  check(completed.record.revision === 4 && completed.meta.mutation === 4, 'restore counters');
  await rejected(() => backup.applyRestoration(accepted));
  return true;
}
