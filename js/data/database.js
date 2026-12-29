import { DATABASE_VERSION, StorageFailure, initialiseSchema } from './schema.js';

// This trusted module URL, not a route or imported value, defines ownership.
export const DATABASE_NAME = `kaizora:${encodeURIComponent(new URL('../../', import.meta.url).pathname)}:data`;
let connection;
let opening;
let obsolete = false;
const listeners = new Set();

export function onDatabaseNotice(listener) { listeners.add(listener); }
function notify(code) { for (const listener of listeners) listener(code); }

export function storageFailure(error) {
  if (error instanceof StorageFailure) return error;
  if (error?.name === 'VersionError') return new StorageFailure('version');
  if (error?.name === 'QuotaExceededError') return new StorageFailure('quota');
  return new StorageFailure('unavailable');
}

export function openDatabase() {
  if (obsolete) return Promise.reject(new StorageFailure('version'));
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

// Only the two current stores are exposed; no generic repository/CRUD layer.
export async function settingsTransaction(mode, operation) {
  const database = await openDatabase();
  return runSettingsTransaction(database, mode, operation);
}

// Preview may inspect an existing connection, never open/create/upgrade one.
export function readExistingSettings(operation) {
  if (obsolete || !connection) return Promise.reject(new StorageFailure(obsolete ? 'version' : 'unavailable'));
  return runSettingsTransaction(connection, 'readonly', operation);
}

// Restoration never opens/creates/upgrades storage. Its signal may abort only
// an uncommitted transaction; no retry is made once a transaction has started.
export function writeExistingSettings(operation, signal) {
  if (obsolete || !connection) return Promise.reject(Object.assign(new StorageFailure(obsolete ? 'version' : 'unavailable'), { outcome: 'notStarted' }));
  return runSettingsTransaction(connection, 'readwrite', operation, signal, true);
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
