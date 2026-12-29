export const DATABASE_VERSION = 1;
export const PREFERENCE_ID = 'shell-settings';
export const DEFAULTS = Object.freeze({ language: 'en', appearance: 'system' });

export class StorageFailure extends Error {
  constructor(code) { super(code); this.name = 'StorageFailure'; this.code = code; }
}

export function exactKeys(value, keys) {
  return value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length
    && keys.every(key => Object.prototype.hasOwnProperty.call(value, key));
}

export function timestamp(value) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString() === value;
}

export function validChoice(key, value) {
  return key === 'language' ? ['en', 'ml'].includes(value)
    : key === 'appearance' && ['system', 'light', 'dark'].includes(value);
}

export function validateMeta(value) {
  if (!exactKeys(value, ['key', 'id', 'schemaVersion', 'mutation'])
    || value.key !== 'database' || typeof value.id !== 'string' || !/^[a-f0-9]{32}$/.test(value.id)
    || value.schemaVersion !== 1 || !Number.isSafeInteger(value.mutation) || value.mutation < 0) {
    throw new StorageFailure('invalid');
  }
}

export function validatePreference(value) {
  if (value === undefined) return;
  if (!exactKeys(value, ['id', 'schemaVersion', 'revision', 'createdAt', 'updatedAt', 'language', 'appearance'])
    || value.id !== PREFERENCE_ID || value.schemaVersion !== 1
    || !Number.isSafeInteger(value.revision) || value.revision < 1
    || !timestamp(value.createdAt) || !timestamp(value.updatedAt)
    || !validChoice('language', value.language) || !validChoice('appearance', value.appearance)) {
    throw new StorageFailure('invalid');
  }
}

// Every transaction sees the whole supported collection, bounded to two rows.
// A wrong singleton or an extra record is corruption, never an empty default.
export function validatePreferenceRows(rows, meta) {
  validateMeta(meta);
  if (!Array.isArray(rows) || rows.length > 1 || (rows.length && !rows[0])) throw new StorageFailure('invalid');
  const record = rows[0];
  validatePreference(record);
  if (record && record.revision > meta.mutation) throw new StorageFailure('invalid');
  return record;
}

export function initialiseSchema(database, oldVersion) {
  // Version 1 only. Future changes require their own reviewed migration.
  if (oldVersion !== 0) throw new StorageFailure('version');
  const identity = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
  database.createObjectStore('meta', { keyPath: 'key' }).add({ key: 'database', id: identity, schemaVersion: 1, mutation: 0 });
  database.createObjectStore('preferences', { keyPath: 'id' });
}
