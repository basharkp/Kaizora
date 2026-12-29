import { readExistingSettings, writeExistingSettings } from './database.js';
import { DATABASE_VERSION, StorageFailure, exactKeys, timestamp, validatePreferenceRows, validatePreference } from './schema.js';

const validatedBackups = new WeakSet();
const snapshots = new WeakSet();
const comparisons = new WeakSet();
const proposals = new WeakMap();
const fields = ['id', 'schemaVersion', 'revision', 'createdAt', 'updatedAt', 'language', 'appearance'];
const sameRecord = (a, b) => a === b || Boolean(a && b && fields.every(key => a[key] === b[key]));
const copyRecord = record => record && Object.freeze(Object.fromEntries(fields.map(key => [key, record[key]])));
export const RESTORE_REVISION_LIMIT = 1000000000;
export const RESTORE_COUNTER_LIMIT = Number.MAX_SAFE_INTEGER - 1000000;
let backupGuarded = false;
let backupGeneration = 0;

export function isBackupGuarded() { return backupGuarded; }
export function setBackupGuard(guarded) {
  if (backupGuarded === guarded) return;
  backupGuarded = guarded;
  backupGeneration++;
}
function checkBackupGuard(generation = backupGeneration) {
  if (backupGuarded || generation !== backupGeneration) throw new StorageFailure('guarded');
}

export function sameSnapshot(first, second) {
  return Boolean(first && second && first.id === second.id && first.mutation === second.mutation);
}

function readSnapshot() {
  return readExistingSettings((transaction, result, fail) => {
    const meta = transaction.objectStore('meta').get('database');
    // Only the current singleton is supported. Two rows detect unexpected data
    // without loading an unbounded collection or silently omitting a record.
    const preferences = transaction.objectStore('preferences').getAll(null, 2);
    let remaining = 2;
    const received = () => {
      if (--remaining) return;
      try {
        validatePreferenceRows(preferences.result, meta.result);
        const records = preferences.result;
        const snapshot = Object.freeze({ records: Object.freeze(records.map(copyRecord)), stamp: Object.freeze({ id: meta.result.id, mutation: meta.result.mutation }) });
        snapshots.add(snapshot);
        result(snapshot);
      } catch (error) { fail(error); }
    };
    meta.onsuccess = received;
    preferences.onsuccess = received;
  });
}

export async function prepareBackup() {
  const generation = backupGeneration;
  checkBackupGuard(generation);
  const snapshot = await readSnapshot(); // Resolves only after transaction complete.
  checkBackupGuard(generation);
  const exportedAt = new Date().toISOString();
  // The envelope can add approved module keys later without prebuilding stores.
  // The freshness stamp stays in memory and is deliberately outside the file.
  const backup = {
    format: 'kaizora-backup', formatVersion: 1, exportedAt,
    schemaVersions: { database: DATABASE_VERSION, preferences: 1 },
    recordCounts: { preferences: snapshot.records.length, total: snapshot.records.length },
    records: { preferences: snapshot.records },
  };
  const blob = new Blob([`${JSON.stringify(backup, null, 2)}\n`], { type: 'application/json;charset=utf-8' });
  checkBackupGuard(generation);
  if (blob.size > 5 * 1024 * 1024) throw new StorageFailure('export');
  return {
    blob, stamp: snapshot.stamp, exportedAt, count: snapshot.records.length,
    filename: `kaizora-${exportedAt.slice(0, 10)}.backup.json`,
  };
}

export async function backupIsCurrent(stamp) {
  const generation = backupGeneration;
  checkBackupGuard(generation);
  const snapshot = await readSnapshot();
  checkBackupGuard(generation);
  return sameSnapshot(stamp, snapshot.stamp);
}

export function readPreviewSnapshot() { return readSnapshot(); }

export const BACKUP_LIMITS = Object.freeze({ bytes: 5 * 1024 * 1024, records: 10000, depth: 16 });

export class BackupValidationFailure extends Error {
  constructor(code) { super(code); this.name = 'BackupValidationFailure'; this.code = code; }
}

// Format-1 preflight, not a JSON parser. Native JSON.parse remains mandatory.
// A current export has 18 properties and strings <=27 ASCII characters (the
// longest expanded-year UTC timestamp). These generous schema-derived budgets
// also inspect duplicate-record fixtures, but reject floods before JSON.parse.
export async function scanBackupStructure(text, cancelled = () => false) {
  const stack = [];
  let pendingString;
  let properties = 0;
  let entries = 0;
  let checkpoint = 65536;
  let sliceStarted = performance.now();
  const whitespace = char => char === ' ' || char === '\t' || char === '\r' || char === '\n';
  const reject = code => { throw new BackupValidationFailure(code); };
  if (text.length > BACKUP_LIMITS.bytes) reject('size');
  if (cancelled()) reject('cancelled');
  for (let index = 0; index < text.length; index++) {
    if (index >= checkpoint) {
      checkpoint = index + 65536;
      if (cancelled()) reject('cancelled');
      if (performance.now() - sliceStarted >= 8) {
        await new Promise(resolve => setTimeout(resolve, 0));
        if (cancelled()) reject('cancelled');
        sliceStarted = performance.now();
      }
    }
    const char = text[index];
    if (whitespace(char)) continue;
    const parent = stack[stack.length - 1];
    if (pendingString && char === ':' && parent?.type === '{') {
      let key;
      try { key = JSON.parse(pendingString); } catch { reject('malformed'); }
      if (['__proto__', 'prototype', 'constructor'].includes(key)) reject('unsafe');
      if (parent.keys.has(key)) reject('duplicateKeys');
      parent.keys.add(key);
      if (++properties > 32) reject('complexity');
    }
    pendingString = undefined;
    if (parent?.type === '[' && parent.next && char !== ']' && char !== ',') {
      parent.next = false;
      if (++entries > BACKUP_LIMITS.records) reject('records');
    }
    if (char === '"') {
      const start = index++;
      let escaped = false;
      for (; index < text.length; index++) {
        if (index - start + 1 > 164) reject('complexity'); // 27 full \\uXXXX escapes + quotes.
        if (!escaped && text[index] === '"') break;
        escaped = !escaped && text[index] === '\\';
      }
      if (index >= text.length) reject('malformed');
      pendingString = text.slice(start, index + 1);
    } else if (char === '{' || char === '[') {
      stack.push(char === '{' ? { type: char, keys: new Set() } : { type: char, next: true });
      if (stack.length > BACKUP_LIMITS.depth) reject('depth');
    } else if (char === '}' || char === ']') {
      if (!parent || parent.type !== (char === '}' ? '{' : '[')) reject('malformed');
      stack.pop();
    } else if (char === ',' || char === ':') {
      if (char === ',' && parent?.type === '[') parent.next = true;
    } else {
      const start = index;
      while (index + 1 < text.length && !whitespace(text[index + 1]) && !'{}[],:"'.includes(text[index + 1])) {
        if (++index - start + 1 > 64) reject('complexity');
      }
    }
  }
  if (stack.length) reject('malformed');
  if (cancelled()) reject('cancelled');
}

export async function validateBackupText(text, cancelled = () => false) {
  await scanBackupStructure(text, cancelled);
  if (cancelled()) throw new BackupValidationFailure('cancelled');
  let value;
  try { value = JSON.parse(text); } catch { throw new BackupValidationFailure('malformed'); }
  if (!exactKeys(value, ['format', 'formatVersion', 'exportedAt', 'schemaVersions', 'recordCounts', 'records'])) throw new BackupValidationFailure('format');
  if (value.format !== 'kaizora-backup' || value.formatVersion !== 1) throw new BackupValidationFailure('unsupported');
  if (!timestamp(value.exportedAt)) throw new BackupValidationFailure('format');
  if (!exactKeys(value.schemaVersions, ['database', 'preferences'])
    || value.schemaVersions.database !== 1 || value.schemaVersions.preferences !== 1) throw new BackupValidationFailure('unsupported');
  if (!exactKeys(value.records, ['preferences']) || !Array.isArray(value.records.preferences)) throw new BackupValidationFailure('format');
  const records = value.records.preferences;
  if (records.length > BACKUP_LIMITS.records) throw new BackupValidationFailure('records');
  if (!exactKeys(value.recordCounts, ['preferences', 'total'])
    || !Number.isSafeInteger(value.recordCounts.preferences) || !Number.isSafeInteger(value.recordCounts.total)
    || value.recordCounts.preferences !== records.length || value.recordCounts.total !== records.length) throw new BackupValidationFailure('counts');
  const ids = new Set();
  const canonical = records.map(record => {
    if (record && ids.has(record.id)) throw new BackupValidationFailure('duplicateRecords');
    try { validatePreference(record); } catch { throw new BackupValidationFailure('invalidRecord'); }
    // undefined is valid for a missing local row, never for an imported entry.
    if (!record) throw new BackupValidationFailure('invalidRecord');
    ids.add(record.id);
    return {
      id: record.id, schemaVersion: record.schemaVersion, revision: record.revision,
      createdAt: record.createdAt, updatedAt: record.updatedAt,
      language: record.language, appearance: record.appearance,
    };
  });
  if (canonical.length > 1) throw new BackupValidationFailure('duplicateRecords');
  const backup = {
    format: 'kaizora-backup', formatVersion: 1, exportedAt: value.exportedAt,
    schemaVersions: { database: 1, preferences: 1 },
    recordCounts: { preferences: canonical.length, total: canonical.length },
    records: { preferences: canonical },
  };
  backup.records.preferences = Object.freeze(canonical.map(copyRecord));
  for (const part of [backup.records, backup.schemaVersions, backup.recordCounts, backup]) Object.freeze(part);
  validatedBackups.add(backup);
  return backup;
}

export function compareBackup(backup, current) {
  if (!validatedBackups.has(backup) || !snapshots.has(current)) throw new StorageFailure('invalid');
  const incoming = backup.records.preferences[0];
  const saved = current.records[0];
  let kind;
  if (!incoming) kind = saved ? 'noIncoming' : 'empty';
  else if (!saved) kind = 'noCurrent';
  else if (['id', 'schemaVersion', 'revision', 'createdAt', 'updatedAt', 'language', 'appearance'].every(key => incoming[key] === saved[key])) kind = 'identical';
  else if (incoming.revision === saved.revision) kind = 'conflict';
  else kind = incoming.revision > saved.revision ? 'higher' : 'lower';
  const comparison = Object.freeze({ kind, incoming, saved, stamp: current.stamp });
  comparisons.add(comparison);
  return comparison;
}

export function restorationDecision(comparison) {
  if (!comparisons.has(comparison)) throw new StorageFailure('invalid');
  const { incoming, saved } = comparison;
  if (!incoming) return 'empty';
  if (sameRecord(incoming, saved)) return 'identical';
  if (saved && incoming.revision === saved.revision) return 'conflict';
  if (saved && incoming.language === saved.language && incoming.appearance === saved.appearance) return 'matching';
  if (incoming.revision > RESTORE_REVISION_LIMIT) return 'headroom';
  const revision = saved ? Math.max(saved.revision, incoming.revision) + 1 : incoming.revision;
  if (revision > RESTORE_COUNTER_LIMIT || Math.max(comparison.stamp.mutation + 1, revision) > RESTORE_COUNTER_LIMIT) return 'headroom';
  return saved ? 'replace' : 'add';
}

// The returned immutable object is a single-use capability, not DOM authority.
// Only real validated backups + completed local snapshots can mint one.
export function prepareRestoration(comparison, replace = false) {
  const kind = restorationDecision(comparison);
  if (kind !== 'add' && !(kind === 'replace' && replace === true)) throw new StorageFailure(kind);
  const { incoming, saved, stamp } = comparison;
  const record = copyRecord(saved ? {
    id: saved.id, schemaVersion: saved.schemaVersion,
    revision: Math.max(saved.revision, incoming.revision) + 1,
    createdAt: saved.createdAt, updatedAt: new Date().toISOString(),
    language: incoming.language, appearance: incoming.appearance,
  } : incoming);
  validatePreference(record);
  const proposal = Object.freeze({ kind, record, previous: saved, stamp, mutation: Math.max(stamp.mutation + 1, record.revision) });
  proposals.set(proposal, comparison);
  return proposal;
}

export function discardRestoration(proposal) { if (proposal) proposals.delete(proposal); }

export function applyRestoration(proposal, signal) {
  const comparison = proposals.get(proposal);
  if (!comparison) return Promise.reject(Object.assign(new StorageFailure('invalid'), { outcome: 'notStarted' }));
  proposals.delete(proposal); // Consumed even on abort/failure; never replay confirmation.
  return writeExistingSettings((transaction, result, fail) => {
    const meta = transaction.objectStore('meta').get('database');
    const preferences = transaction.objectStore('preferences').getAll(null, 2);
    let remaining = 2;
    const received = () => {
      if (--remaining) return;
      try {
        const saved = validatePreferenceRows(preferences.result, meta.result);
        if (!sameSnapshot(proposal.stamp, meta.result) || !sameRecord(saved, proposal.previous)) throw new StorageFailure('conflict');
        if (restorationDecision(comparison) !== proposal.kind) throw new StorageFailure('invalid');
        validatePreference(proposal.record);
        if (proposal.mutation > RESTORE_COUNTER_LIMIT || proposal.record.revision > RESTORE_COUNTER_LIMIT) throw new StorageFailure('headroom');
        const store = transaction.objectStore('preferences');
        if (proposal.kind === 'add') store.add(proposal.record);
        else store.put(proposal.record);
        const updated = { ...meta.result, mutation: proposal.mutation };
        transaction.objectStore('meta').put(updated);
        result({ meta: updated, record: proposal.record });
      } catch (error) { fail(error); }
    };
    meta.onsuccess = received;
    preferences.onsuccess = received;
  }, signal);
}
