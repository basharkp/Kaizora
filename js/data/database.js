import { DATABASE_VERSION, StorageFailure, DEFAULTS, PREFERENCE_ID, validChoice, validatePreferenceRows, validatePreference, initialiseSchema } from './schema.js';
import { takeRestoration, sameSnapshot, sameRecord, RESTORE_COUNTER_LIMIT } from './backup.js';
import { allows } from './origin.js';

// This trusted module URL, not a route or imported value, defines ownership.
export const DATABASE_NAME = `kaizora:${encodeURIComponent(new URL('../../', import.meta.url).pathname)}:data`;
let connection;
let opening;
let obsolete = false;
const listeners = new Set();

export function onDatabaseNotice(listener) {
  if (arguments.length !== 1 || typeof listener !== 'function') throw new StorageFailure('invalid');
  listeners.add(listener);
}
function notify(code) { for (const listener of listeners) listener(code); }

function storageFailure(error) {
  if (error instanceof StorageFailure) return error;
  if (error?.name === 'VersionError') return new StorageFailure('version');
  if (error?.name === 'QuotaExceededError') return new StorageFailure('quota');
  return new StorageFailure('unavailable');
}

function openDatabase() {
  if (!allows('preferences') || DATABASE_VERSION !== 1 || obsolete) return Promise.reject(new StorageFailure('version'));
  if (connection) return Promise.resolve(connection);
  if (opening) return opening;
  opening = new Promise((resolve, reject) => {
    let settled = false;
    let request;
    let upgradeError;
    const fail = error => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(storageFailure(error));
    };
    // A slow/blocked database must not leave the interface claiming it saved.
    const timer = setTimeout(() => fail(new StorageFailure('unavailable')), 4000);
    try {
      if (!globalThis.indexedDB) throw new StorageFailure('unavailable');
      request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      request.onblocked = () => fail(new StorageFailure('blocked'));
      request.onupgradeneeded = event => {
        try {
          if (settled) throw new StorageFailure('unavailable');
          initialiseSchema(request.result, event.oldVersion);
        } catch (error) {
          upgradeError = error;
          request.transaction.abort();
        }
      };
      request.onerror = () => fail(upgradeError || request.error);
      request.onsuccess = () => {
        const database = request.result;
        if (settled) { database.close(); return; }
        if (database.objectStoreNames.length !== 2
          || !database.objectStoreNames.contains('meta') || !database.objectStoreNames.contains('preferences')) {
          database.close(); fail(new StorageFailure('invalid')); return;
        }
        database.onversionchange = () => {
          obsolete = true;
          database.close();
          connection = undefined;
          notify('version');
        };
        database.onclose = () => {
          connection = undefined;
          notify(obsolete ? 'version' : 'unavailable');
        };
        connection = database;
        settled = true;
        clearTimeout(timer);
        resolve(database);
      };
    } catch (error) { fail(error); }
  }).finally(() => { opening = undefined; });
  return opening;
}

function runSettingsTransaction(database, mode, operation, signal, strict = false) {
  return new Promise((resolve, reject) => {
    let transaction;
    let result;
    let failure;
    const abort = () => {
      try { transaction?.abort(); } catch { /* Await the already queued complete/abort outcome. */ }
    };
    const cancel = () => {
      failure ||= new StorageFailure('cancelled');
      abort();
    };
    const cleanup = () => signal?.removeEventListener('abort', cancel);
    try {
      if (!allows('preferences') || database.version !== 1) throw new StorageFailure('version');
      if (signal?.aborted) throw new StorageFailure('cancelled');
      if (strict) {
        try { transaction = database.transaction(['meta', 'preferences'], mode, { durability: 'strict' }); }
        catch (error) {
          if (!(error instanceof TypeError)) throw error;
          transaction = database.transaction(['meta', 'preferences'], mode);
        }
      } else transaction = database.transaction(['meta', 'preferences'], mode);
      const fail = error => {
        failure ||= storageFailure(error);
        abort();
      };
      transaction.onabort = () => {
        cleanup();
        failure ||= storageFailure(transaction.error);
        failure.outcome = 'aborted';
        reject(failure);
      };
      transaction.onerror = event => { failure ||= storageFailure(event.target.error || transaction.error); };
      transaction.oncomplete = () => { cleanup(); resolve(result); };
      signal?.addEventListener('abort', cancel, { once: true });
      operation(transaction, value => { result = value; }, fail);
    } catch (error) {
      if (transaction) {
        failure ||= storageFailure(error);
        abort();
      } else reject(Object.assign(storageFailure(error), { outcome: 'notStarted' }));
    }
  });
}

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

function existingConnection() {
  if (obsolete || !connection) throw new StorageFailure(obsolete ? 'version' : 'unavailable');
  return connection;
}

// Only module-private functions receive a transaction. Complete resolves plain data.
export async function readPreferences() {
  if (arguments.length) throw new StorageFailure('invalid');
  return runSettingsTransaction(await openDatabase(), 'readonly', readCurrent);
}

export async function readExistingPreferences() {
  if (arguments.length) throw new StorageFailure('invalid');
  return runSettingsTransaction(existingConnection(), 'readonly', readCurrent);
}

function dataFields(input) {
  if (!input || Object.getPrototypeOf(input) !== Object.prototype) throw new StorageFailure('invalid');
  const values = {};
  for (const key of Reflect.ownKeys(input)) {
    const field = Object.getOwnPropertyDescriptor(input, key);
    if (typeof key !== 'string' || !field?.enumerable || !Object.hasOwn(field, 'value')) throw new StorageFailure('invalid');
    Object.defineProperty(values, key, field);
  }
  return values;
}

export async function writePreferences(patch, expected) {
  if (arguments.length !== 2) throw new StorageFailure('invalid');
  const changes = dataFields(patch);
  const stamp = dataFields(expected);
  const keys = Object.keys(changes);
  if (!keys.length || keys.some(key => !validChoice(key, changes[key]))
    || Object.keys(stamp).length !== 2 || !Object.hasOwn(stamp, 'databaseId') || !Object.hasOwn(stamp, 'revision')
    || typeof stamp.databaseId !== 'string' || !/^[a-f0-9]{32}$/.test(stamp.databaseId)
    || !Number.isSafeInteger(stamp.revision) || stamp.revision < 0) throw new StorageFailure('invalid');
  const { databaseId, revision: expectedRevision } = stamp;
  return runSettingsTransaction(await openDatabase(), 'readwrite', (transaction, result, fail) => {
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
      // These values are returned only by the transaction complete event.
      result({ meta, record });
    }, fail);
  });
}

// The backup module owns the single-use confirmation. Consume it before any
// transaction, even when the signal or existing connection is invalid.
export async function applyRestoration(proposal, signal) {
  let database;
  try {
    takeRestoration(proposal);
    if (arguments.length > 2 || (signal !== undefined && (!(signal instanceof AbortSignal)
      || signal.addEventListener !== EventTarget.prototype.addEventListener
      || signal.removeEventListener !== EventTarget.prototype.removeEventListener))) {
      throw new StorageFailure('invalid');
    }
    // Native getter also rejects objects merely inheriting AbortSignal.prototype.
    if (signal !== undefined) {
      try { Object.getOwnPropertyDescriptor(AbortSignal.prototype, 'aborted').get.call(signal); }
      catch { throw new StorageFailure('invalid'); }
    }
    database = existingConnection();
  } catch (error) {
    throw Object.assign(storageFailure(error), { outcome: 'notStarted' });
  }
  return runSettingsTransaction(database, 'readwrite', (transaction, result, fail) => {
    readCurrent(transaction, ({ meta, record }) => {
      if (!sameSnapshot(proposal.stamp, meta) || !sameRecord(record, proposal.previous)) throw new StorageFailure('conflict');
      validatePreference(proposal.record);
      if (proposal.mutation > RESTORE_COUNTER_LIMIT || proposal.record.revision > RESTORE_COUNTER_LIMIT) {
        throw new StorageFailure('headroom');
      }
      const store = transaction.objectStore('preferences');
      if (proposal.kind === 'add') store.add(proposal.record);
      else store.put(proposal.record);
      const updated = { ...meta, mutation: proposal.mutation };
      transaction.objectStore('meta').put(updated);
      result({ meta: updated, record: proposal.record });
    }, fail);
  }, signal, true);
}
