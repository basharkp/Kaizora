import { settingsTransaction, readExistingSettings } from './database.js';
import { DEFAULTS, PREFERENCE_ID, StorageFailure, validChoice, validatePreferenceRows } from './schema.js';

function readCurrent(transaction, ready, fail) {
  const meta = transaction.objectStore('meta').get('database');
  const preferences = transaction.objectStore('preferences').getAll(null, 2);
  let remaining = 2;
  const received = () => {
    if (--remaining) return;
    try {
      const record = validatePreferenceRows(preferences.result, meta.result);
      ready({ meta: meta.result, record });
    } catch (error) { fail(error); }
  };
  meta.onsuccess = received;
  preferences.onsuccess = received;
}

export function readPreferences() {
  return settingsTransaction('readonly', (transaction, result, fail) => readCurrent(transaction, result, fail));
}

// Restore recovery must not initialise storage if a connection was lost.
export function readExistingPreferences() {
  return readExistingSettings((transaction, result, fail) => readCurrent(transaction, result, fail));
}

export function writePreferences(patch, expected) {
  if (!patch || !Object.keys(patch).length || Object.keys(patch).some(key => !validChoice(key, patch[key]))
    || !expected || typeof expected.databaseId !== 'string' || !Number.isSafeInteger(expected.revision) || expected.revision < 0) {
    return Promise.reject(new StorageFailure('invalid'));
  }
  const changes = { ...patch };
  const databaseId = expected.databaseId;
  const expectedRevision = expected.revision;
  return settingsTransaction('readwrite', (transaction, result, fail) => {
    readCurrent(transaction, current => {
      const revision = current.record?.revision || 0;
      if (current.meta.id !== databaseId || revision !== expectedRevision) throw new StorageFailure('conflict');
      if (revision === Number.MAX_SAFE_INTEGER || current.meta.mutation === Number.MAX_SAFE_INTEGER) throw new StorageFailure('invalid');
      const now = new Date().toISOString();
      const previous = current.record || DEFAULTS;
      const record = {
        id: PREFERENCE_ID, schemaVersion: 1, revision: revision + 1,
        createdAt: current.record?.createdAt || now, updatedAt: now,
        language: Object.prototype.hasOwnProperty.call(changes, 'language') ? changes.language : previous.language,
        appearance: Object.prototype.hasOwnProperty.call(changes, 'appearance') ? changes.appearance : previous.appearance,
      };
      const meta = { ...current.meta, mutation: current.meta.mutation + 1 };
      if (!Number.isSafeInteger(record.revision) || !Number.isSafeInteger(meta.mutation)) throw new StorageFailure('invalid');
      transaction.objectStore('preferences').put(record);
      transaction.objectStore('meta').put(meta);
      // These values are returned only by settingsTransaction's complete event.
      result({ meta, record });
    }, fail);
  });
}
