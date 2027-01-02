// Non-shipping format 2 for the disposable Slice 4D fixture.
import { BYTES, LIMIT, estimate, validateTask, validateToday } from './synthetic-4c.mjs';
import { exactKeys, timestamp, validatePreference } from './schema.js';

export const limits = Object.freeze({
  bytes: BYTES, depth: 16, records: 10000, tasks: 9998, references: 9998,
  entries: 19998, properties: 100012, containers: 10009, tokens: 220023,
});
const modules = ['preferences', 'tasks', 'today'];
const versions = Object.freeze({ preferences: 1, tasks: 1, today: 1 });
const common = {
  id: 'id', schemaVersion: 'integer', revision: 'integer', createdAt: 'instant', updatedAt: 'instant',
};
const preference = { ...common, language: 'language', appearance: 'appearance' };
const task = { ...common, title: 'title', important: 'boolean', urgent: 'boolean', dueDate: 'dateOrNull', completedAt: 'instantOrNull' };
const today = { ...common, date: 'date', pinnedIds: ['id', 3], hiddenIds: ['id', limits.references], expired: 'boolean' };
const sections = { preferences: [preference, 1], tasks: [task, limits.tasks], today: [today, 1] };
const moduleNumbers = { preferences: 'integer', tasks: 'integer', today: 'integer' };
const envelope = {
  format: 'format', formatVersion: 'integer', exportedAt: 'instant',
  schemaVersions: moduleNumbers, recordCounts: { ...moduleNumbers, total: 'integer' }, records: sections,
};
// Widths are decoded UTF-16 code units. Every unit can occupy six raw characters.
const width = { id: 32, instant: 27, instantOrNull: 27, language: 2, appearance: 6,
  title: 400, date: 10, dateOrNull: 10, format: 14 };
const tokens = /^(?:0|[1-9][0-9]{0,15})$/;
const whitespace = char => char === ' ' || char === '\t' || char === '\r' || char === '\n';
export const fail = code => { throw Object.assign(new Error(code), { code }); };

function copy(row, fields) {
  return Object.fromEntries(Object.keys(fields).map(key => [key, row[key]]));
}

export function serializeBackup({ record, tasks, today: choice }, exportedAt = new Date().toISOString()) {
  if (!timestamp(exportedAt)) fail('invalid-date');
  const records = {
    preferences: record ? [copy(record, preference)] : [],
    tasks: tasks.map(row => copy(row, task)).sort((a, b) => a.id < b.id ? -1 : Number(a.id > b.id)),
    today: choice ? [copy(choice, today)] : [],
  };
  const blob = new Blob([JSON.stringify({
    format: 'kaizora-backup', formatVersion: 2, exportedAt, schemaVersions: versions,
    recordCounts: { preferences: records.preferences.length, tasks: records.tasks.length,
      today: records.today.length, total: records.preferences.length + records.tasks.length + records.today.length },
    records,
  })], { type: 'application/json;charset=utf-8' });
  if (blob.size > limits.bytes) fail('size');
  return blob;
}

export const sameStamp = (a, b) => Boolean(a && b && a.id === b.id && a.mutation === b.mutation);

export async function prepareBackup(owner, signal) {
  const snapshot = await owner.readForBackup(signal);
  const stamp = Object.freeze({ id: snapshot.meta.id, mutation: snapshot.meta.mutation });
  const exportedAt = new Date().toISOString();
  const blob = serializeBackup(snapshot, exportedAt);
  if (signal?.aborted) fail('cancelled');
  if (!sameStamp(stamp, await owner.readBackupStamp(signal))) fail('stale');
  return { blob, stamp, exportedAt, count: snapshot.tasks.length + Number(!!snapshot.record) + Number(!!snapshot.today) };
}

// Preflight the known envelope before allocating the full JSON object graph.
// Decode one bounded string at a time to check duplicate keys and field widths.
export async function scan(text, cancelled) {
  let index = 0, checkpoint = 32768, slice = performance.now();
  let properties = 0, entries = 0, containers = 0, tokenCount = 0;
  const stack = [];

  function countToken() {
    if (++tokenCount > limits.tokens) fail('complexity');
  }

  function string(max) {
    const start = index++;
    let escaped = false;
    for (; index < text.length; index++) {
      if (index - start + 1 > max * 6 + 2) fail('string-length');
      if (!escaped && text[index] === '"') {
        let decoded;
        try { decoded = JSON.parse(text.slice(start, ++index)); }
        catch { fail('malformed'); }
        if (decoded.length > max) fail('string-length');
        return decoded;
      }
      escaped = !escaped && text[index] === '\\';
    }
    fail('malformed');
  }

  function value(shape) {
    countToken();
    if (typeof shape === 'object') {
      const array = Array.isArray(shape);
      if (text[index++] !== (array ? '[' : '{')) fail('invalid-type');
      if (stack.length >= limits.depth) fail('depth');
      if (++containers > limits.containers) fail('complexity');
      stack.push({ shape, array, state: 'first', count: 0, keys: array ? null : new Set() });
      return;
    }
    if (text[index] === '"' && Object.hasOwn(width, shape)) {
      string(width[shape]);
      return;
    }
    const start = index;
    while (index < text.length && !whitespace(text[index]) && !',]}'.includes(text[index])) {
      if (++index - start > 16) fail('invalid-token');
    }
    const token = text.slice(start, index);
    if (shape === 'integer' && tokens.test(token) && Number.isSafeInteger(Number(token))) return Number(token);
    if (shape === 'boolean' && (token === 'true' || token === 'false')) return;
    if (shape.endsWith('OrNull') && token === 'null') return;
    fail('invalid-token');
  }

  // The root also accepts leading JSON whitespace, charged to the byte limit.
  let root = false;
  if (cancelled()) fail('cancelled');
  while (index < text.length) {
    if (index >= checkpoint) {
      checkpoint = index + 32768;
      if (cancelled()) fail('cancelled');
      if (performance.now() - slice >= 8) {
        await new Promise(resolve => setTimeout(resolve, 0));
        if (cancelled()) fail('cancelled');
        slice = performance.now();
      }
    }
    if (whitespace(text[index])) { index++; continue; }
    if (!root) { root = true; value(envelope); continue; }
    const frame = stack.at(-1);
    if (!frame) fail('malformed');
    const end = frame.array ? ']' : '}';
    if ((frame.state === 'first' || frame.state === 'end') && text[index] === end) {
      stack.pop();
      index++;
      continue;
    }
    if (frame.state === 'end') {
      if (text[index++] !== ',') fail('malformed');
      frame.state = 'next';
    } else if (frame.array) {
      if (++frame.count > frame.shape[1] || ++entries > limits.entries) fail('array-limit');
      frame.state = 'end';
      value(frame.shape[0]);
    } else if (frame.state === 'colon') {
      if (text[index++] !== ':') fail('malformed');
      frame.state = 'value';
    } else if (frame.state === 'value') {
      frame.state = 'end';
      const scalar = value(frame.shape[frame.key]);
      if (frame.shape === envelope && frame.key === 'formatVersion' && scalar !== 2) fail('unsupported-format');
    } else {
      if (text[index] !== '"') fail('malformed');
      const key = string(14);
      if (frame.keys.has(key)) fail('duplicate-key');
      if (!Object.hasOwn(frame.shape, key)) fail('unknown-field');
      if (++properties > limits.properties) fail('complexity');
      countToken();
      frame.keys.add(key);
      frame.key = key;
      frame.state = 'colon';
    }
  }
  if (cancelled()) fail('cancelled');
  if (!root || stack.length) fail('malformed');
  return { properties, entries, containers, tokens: tokenCount };
}

export async function validateBytes(bytes, cancelled = () => false) {
  if (!(bytes instanceof ArrayBuffer)) fail('malformed');
  if (bytes.byteLength > limits.bytes) fail('size');
  if (cancelled()) fail('cancelled');
  let source;
  try { source = new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
  catch { fail('invalid-utf8'); }
  const work = await scan(source, cancelled);
  const data = JSON.parse(source);
  source = '';
  if (!exactKeys(data, Object.keys(envelope))) fail('invalid-envelope');
  if (data.format !== 'kaizora-backup' || data.formatVersion !== 2) fail('unsupported-format');
  if (!exactKeys(data.schemaVersions, modules)
    || modules.some(key => data.schemaVersions[key] !== versions[key])) fail('unsupported-schema');
  if (!timestamp(data.exportedAt)) fail('invalid-date');
  if (!exactKeys(data.recordCounts, [...modules, 'total'])) fail('invalid-count');
  const omitted = modules.filter(key => !Object.hasOwn(data.records, key));
  const records = Object.fromEntries(modules.map(key => [key, data.records[key] ?? []]));
  const total = modules.reduce((n, key) => n + records[key].length, 0);
  if (total > limits.records || data.recordCounts.total !== total
    || modules.some(key => data.recordCounts[key] !== records[key].length)) fail('invalid-count');
  const ids = new Map();
  for (const row of records.tasks) {
    if (ids.has(row.id)) fail('duplicate-id');
    try { validateTask(row, LIMIT); } catch { fail('invalid-task'); }
    ids.set(row.id, row);
  }
  try { if (records.preferences.length) validatePreference(records.preferences[0]); }
  catch { fail('invalid-preferences'); }
  const choice = records.today[0];
  if (choice) {
    if (!Array.isArray(choice.pinnedIds) || !Array.isArray(choice.hiddenIds)
      || choice.pinnedIds.length + choice.hiddenIds.length > limits.references) fail('invalid-today');
    try { validateToday(choice, ids, LIMIT); } catch { fail('invalid-today'); }
  }
  if (cancelled()) fail('cancelled');
  const revision = records.preferences[0]?.revision ?? 0;
  const reservedBytes = estimate({ tasks: records.tasks });
  return { ...data, records, omitted, work, admission: {
    reservedBytes, capacity: reservedBytes <= limits.bytes,
    preferences: revision > LIMIT ? 'above-mutation-ceiling' : revision > 1_000_000_000 ? 'historical-revision'
      : revision > 999_000_000 ? 'below-admission-headroom' : 'within-admission-headroom',
    revisions: records.tasks.some(row => row.revision > LIMIT - 1_000_000)
      || (choice?.revision ?? 0) > LIMIT - 1_000_000 ? 'below-admission-headroom' : 'within-admission-headroom',
  } };
}

function equalRow(a, b, fields) {
  return Object.keys(fields).every(key => Array.isArray(a[key])
    ? a[key].length === b[key].length && a[key].every((id, index) => id === b[key][index])
    : a[key] === b[key]);
}

function compareRows(incoming, local, fields) {
  const saved = new Map(local.map(row => [row.id, row]));
  const counts = { identical: 0, incomingOnly: 0, localOnly: 0, equalRevisionConflict: 0,
    incomingRevisionHigher: 0, incomingRevisionLower: 0 };
  for (const row of incoming) {
    const current = saved.get(row.id);
    if (!current) { counts.incomingOnly++; continue; }
    if (equalRow(row, current, fields)) counts.identical++;
    else if (row.revision === current.revision) counts.equalRevisionConflict++;
    else if (row.revision > current.revision) counts.incomingRevisionHigher++;
    else counts.incomingRevisionLower++;
    saved.delete(row.id);
  }
  counts.localOnly = saved.size;
  return counts;
}

export async function compareExisting(owner, candidate, signal) {
  if (!owner) fail('unavailable');
  const { meta, record, tasks, today: choice } = await owner.readForBackup(signal);
  const stamp = { id: meta.id, mutation: meta.mutation };
  const comparison = {
    stamp,
    preferences: compareRows(candidate.records.preferences, record ? [record] : [], preference),
    tasks: compareRows(candidate.records.tasks, tasks, task),
    today: compareRows(candidate.records.today, choice ? [choice] : [], today),
    savedPreference: record, savedToday: choice ? { date: choice.date, expired: choice.expired } : undefined,
    writeHeadroom: meta.mutation === LIMIT || record?.revision === 1_000_000_000 ? 'terminal'
      : meta.mutation > LIMIT - 1_000_000 || (record?.revision ?? 0) > 999_000_000 ? 'low' : 'available',
  };
  if (!sameStamp(stamp, await owner.readBackupStamp(signal))) fail('stale');
  return comparison;
}
