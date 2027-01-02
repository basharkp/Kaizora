// Non-shipping Slice 4C. Only the isolated driver imports this module.
import { PREFERENCE_ID, validChoice, validateMeta, validatePreferenceRows, exactKeys, timestamp } from './schema.js';

export const LIMIT = Number.MAX_SAFE_INTEGER - 1_000_000;
export const BYTES = 5 * 1024 * 1024;
export function requireState(condition, code = 'invalid') {
  if (!condition) throw Error(code);
}

function date(value) {
  return typeof value === 'string' && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)
    && !value.startsWith('0000') && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
}

export function validTitle(value) {
  return typeof value === 'string' && value.length <= 400 && value.trim() === value && value.length > 0
    && !/[\p{Cc}\p{Cs}\u2028\u2029]/u.test(value) && [...value].length <= 200
    && !/\p{Bidi_Control}/u.test(value)
    && /[^\p{White_Space}\p{Default_Ignorable_Code_Point}\p{M}\p{C}\u2800]/u.test(value);
}

const common = ['id', 'schemaVersion', 'revision', 'createdAt', 'updatedAt'];
function validateRow(row, fields, mutation) {
  requireState(exactKeys(row, common.concat(fields)) && row.schemaVersion === 1
    && Number.isSafeInteger(row.revision) && row.revision >= 1 && row.revision <= mutation
    && timestamp(row.createdAt) && timestamp(row.updatedAt));
}

export function validateTask(row, mutation) {
  validateRow(row, ['title', 'important', 'urgent', 'dueDate', 'completedAt'], mutation);
  requireState(typeof row.id === 'string' && /^[0-9a-f]{32}$/.test(row.id)
    && validTitle(row.title) && typeof row.important === 'boolean' && typeof row.urgent === 'boolean'
    && (row.dueDate === null || date(row.dueDate))
    && (row.completedAt === null || timestamp(row.completedAt)));
}

export function validateToday(row, tasks, mutation) {
  validateRow(row, ['date', 'expired', 'pinnedIds', 'hiddenIds'], mutation);
  requireState(row.id === 'today' && date(row.date) && typeof row.expired === 'boolean');
  const seen = new Set();
  for (const list of [row.pinnedIds, row.hiddenIds]) {
    requireState(Array.isArray(list) && list.length <= (list === row.pinnedIds ? 3 : tasks.size)
      && Object.keys(list).length === list.length);
    for (const id of list) {
      requireState(!seen.has(id) && tasks.get(id)?.completedAt === null);
      seen.add(id);
    }
  }
}

// Provisional capacity accounting only. Reserve envelope, preferences, singleton,
// punctuation, counter expansion and worst-case timestamp growth. No file writer.
export function estimate(state) {
  const encoder = new TextEncoder();
  const size = row => encoder.encode(JSON.stringify(row)).length;
  // Budget compact JSON, never construct a portable backup here. Reserve
  // 8 KiB for envelope, module tags, counts, preference and singleton bodies.
  // A 32-hex ID costs 35 bytes including quotes and separator. Reserve room
  // for the maximum disjoint lists even before the first daily selection.
  // Charge the maximum representation once. A normal lifecycle action
  // consumes this reservation, without allocating another one on each pass.
  return 8192 + state.tasks.reduce((sum, row) => {
    const worst = { ...row, revision: LIMIT, important: false, urgent: false,
      createdAt: '-000001-01-01T00:00:00.000Z', updatedAt: '-000001-01-01T00:00:00.000Z',
      completedAt: '-000001-01-01T00:00:00.000Z' };
    return sum + size(worst) + 1 + 35;
  }, 0);

}

export function validateState(state, admission = false) {
  const { meta, record, tasks, today } = state;
  requireState(meta?.schemaVersion === 2);
  validatePreferenceRows(record === undefined ? [] : [record], { ...meta, schemaVersion: 1 });
  requireState(meta.mutation <= LIMIT - (admission ? 1000000 : 0)
    && (record?.revision ?? 0) <= 1_000_000_000 - (admission ? 1000000 : 0), 'headroom');
  requireState(Array.isArray(tasks) && tasks.length <= 9998, 'capacity');
  const ids = new Map();
  for (const task of tasks) {
    validateTask(task, meta.mutation);
    requireState(!ids.has(task.id));
    ids.set(task.id, task);
  }
  if (today !== undefined) validateToday(today, ids, meta.mutation);
  requireState(estimate(state) <= BYTES, 'capacity');
}

export function checkLegacy(meta, rows) {
  validateMeta(meta);
  const record = validatePreferenceRows(rows, meta);
  validateState({ meta: { ...meta, schemaVersion: 2 }, record, tasks: [] }, true);
}

export function step(n) {
  requireState(Number.isSafeInteger(n) && n >= 0 && n < LIMIT, 'headroom');
  return n + 1;
}

export function validateDay(day) { requireState(date(day)); }

// Only an explicitly seeded v1 fixture may be upgraded. A fresh fixture first
// runs the unchanged v1 initialiser in the driver.
function structure(db, tx, version) {
  const paths = { meta: 'key', preferences: 'id' };
  if (version === 2) Object.assign(paths, { tasks: 'id', today: 'id' });
  requireState(db.objectStoreNames.length === Object.keys(paths).length);
  for (const [name, key] of Object.entries(paths)) {
    const store = tx.objectStore(name);
    requireState(store.keyPath === key && !store.autoIncrement && !store.indexNames.length);
  }
}

function bounded(tx, store, count) {
  return tx.objectStore(store).getAll(null, count);
}

function collect(requests, receive, fail) {
  let remaining = requests.length;
  for (const request of requests) {
    request.onsuccess = () => {
      if (--remaining) return;
      try { receive(...requests.map(r => r.result)); }
      catch (error) { fail(error); }
    };
  }
}

function validateSignal(signal) {
  if (signal === undefined) return;
  requireState(signal instanceof AbortSignal
    && Object.getPrototypeOf(signal) === AbortSignal.prototype
    && !Object.hasOwn(signal, 'addEventListener') && !Object.hasOwn(signal, 'removeEventListener')
    && !Object.hasOwn(signal, 'aborted'));
  try { Object.getOwnPropertyDescriptor(AbortSignal.prototype, 'aborted').get.call(signal); }
  catch { throw Error('invalid'); }
}

function plain(input, nested = false) {
  requireState(input && typeof input === 'object');
  const list = Array.isArray(input);
  requireState(Object.getPrototypeOf(input) === (list ? Array.prototype : Object.prototype));
  if (list) requireState(input.length <= 9998 && Object.keys(input).length === input.length);
  for (const key of Reflect.ownKeys(input)) {
    if (list && key === 'length') continue;
    const field = Object.getOwnPropertyDescriptor(input, key);
    requireState(typeof key === 'string' && field?.enumerable && Object.hasOwn(field, 'value'));
    if (list) requireState(/^(0|[1-9][0-9]*)$/.test(key) && Number(key) < input.length
      && typeof field.value === 'string');
    else if (!nested && ['fields', 'pinnedIds', 'hiddenIds'].includes(key)) {
      requireState(Array.isArray(field.value) === (key !== 'fields'));
      plain(field.value, true);
    } else requireState(field.value === null || ['string', 'boolean', 'number'].includes(typeof field.value));
  }
}

export function openFixture(name, signal) {
  return new Promise((resolve, reject) => {
    requireState(typeof name === 'string' && location.hostname === '127.0.0.1' && location.protocol === 'http:' && new URL(import.meta.url).origin === location.origin
      && /^synthetic-4c-[0-9a-f]{32}$/.test(name), 'scope');
    validateSignal(signal);
    if (signal?.aborted) throw Error('cancelled');
    const request = indexedDB.open(name, 2);
    let stopped = false;
    let upgrade;
    let reason;
    function stop(error) {
      stopped = true;
      reason ||= error;
      if (upgrade) {
        try { upgrade.abort(); } catch { /* Completion may already be queued. */ }
      } else { cleanup(); reject(reason); }
    }
    const cancel = () => stop(Error('cancelled'));
    signal?.addEventListener('abort', cancel, { once: true });
    request.onblocked = () => stop(Error('blocked'));
    request.onupgradeneeded = event => {
      upgrade = request.transaction;
      try {
        requireState(!stopped && event.oldVersion === 1, 'version');
        const db = request.result;
        structure(db, upgrade, 1);
        collect([bounded(upgrade, 'meta', 2), bounded(upgrade, 'preferences', 2)], (rows, prefs) => {
          requireState(rows.length === 1);
          checkLegacy(rows[0], prefs);
          db.createObjectStore('tasks', { keyPath: 'id' });
          db.createObjectStore('today', { keyPath: 'id' });
          upgrade.objectStore('meta').put({ ...rows[0], schemaVersion: 2 });
        }, stop);
      } catch (error) { stop(error); }
    };
    const cleanup = () => signal?.removeEventListener('abort', cancel);
    request.onerror = () => { cleanup(); reject(reason || request.error); };
    request.onsuccess = () => {
      cleanup();
      const db = request.result;
      if (stopped) { db.close(); reject(Error('unknown')); return; }
      const owner = operations(db);
      owner.read().then(() => resolve(owner), error => { db.close(); reject(error); });
    };
  });
}

function change(state, command, pending) {
  const { tasks, meta, today, record } = state;
  const now = new Date().toISOString();
  const fresh = id => ({ id, schemaVersion: 1, revision: 1, createdAt: now, updatedAt: now });
  const advance = row => ({ ...row, revision: step(row.revision), updatedAt: now });
  const same = (a, b) => a.length === b.length && a.every((id, i) => id === b[i]);
  const writes = [];
  function save(store, method, value) {
    writes.push({ store, method, value });
  }
  function choices(date, pins, hidden, expired) {
    if (!(pending && command.kind === 'choose') && today && today.date === date && today.expired === expired
      && same(pins, today.pinnedIds) && same(hidden, today.hiddenIds)) return;
    state.today = { ...(today ? advance(today) : fresh('today')), date, expired, pinnedIds: pins, hiddenIds: hidden };
    save('today', 'put', state.today);
  }
  if (command.kind === 'observe') {
    if (today && !today.expired && (today.date !== command.day || pending)) {
      choices(today.date, today.pinnedIds, today.hiddenIds, true);
    }
  } else {
    requireState(meta.id === command.databaseId, 'conflict');
    if (command.kind === 'choose') {
      requireState(meta.mutation === command.mutation && (today?.revision ?? 0) === command.revision, 'conflict');
      if (today || command.pinnedIds.length || command.hiddenIds.length) {
        choices(command.day, command.pinnedIds, command.hiddenIds, false);
      }
    } else if (command.kind === 'settings') {
      requireState((record?.revision ?? 0) === command.revision, 'conflict');
      if ((record?.language ?? 'en') !== command.language || (record?.appearance ?? 'system') !== command.appearance) {
        state.record = { ...(record ? advance(record) : fresh(PREFERENCE_ID)),
          language: command.language, appearance: command.appearance };
        save('preferences', 'put', state.record);
      }
    } else if (command.kind === 'create') {
      requireState(meta.mutation === command.mutation, 'conflict');
      const task = { ...fresh(randomId()), ...command.fields, completedAt: null };
      state.tasks = [...tasks, task];
      save('tasks', 'add', task);
    } else {
      const index = tasks.findIndex(t => t.id === command.id);
      const old = tasks[index];
      requireState(old && old.revision === command.revision, 'conflict');
      if (command.kind === 'delete') {
        requireState(meta.mutation === command.mutation, 'conflict');
        tasks.splice(index, 1);
        save('tasks', 'delete', old.id);
      } else {
        const patch = command.kind === 'edit' ? command.fields :
          { completedAt: command.kind === 'complete' ? old.completedAt ?? now : null };
        if (Object.keys(patch).some(key => old[key] !== patch[key])) {
          tasks[index] = { ...advance(old), ...patch };
          save('tasks', 'put', tasks[index]);
        }
      }
      if (today && ['complete', 'delete'].includes(command.kind)) {
        choices(today.date, today.pinnedIds.filter(id => id !== old.id),
          today.hiddenIds.filter(id => id !== old.id), today.expired || pending);
      }
    }
  }
  if (pending && command.kind !== 'choose' && today && state.today === today && !today.expired) {
    choices(today.date, today.pinnedIds, today.hiddenIds, true);
  }
  if (writes.length) {
    meta.mutation = step(meta.mutation);
    save('meta', 'put', meta);
    validateState(state);
  }
  return writes;
}

export function randomId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
}

function calendarDay() {
  const now = new Date();
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((value, index) => String(value).padStart(index ? 2 : 4, '0')).join('-');
  validateDay(day);
  return day;
}

// Only the retained lock callback can issue this operation. Never upgrade on retry.
function persistExpiry(name, binding) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name);
    let blocked = false;
    request.onblocked = () => { blocked = true; reject(Error('blocked')); };
    request.onupgradeneeded = () => request.transaction.abort();
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const close = () => {
        try { db.close(); } catch { /* Connection cleanup cannot change the commit outcome. */ }
      };
      if (blocked || db.version !== 2) {
        close();
        reject(Error('version'));
        return;
      }
      operations(db, binding).finally(close).then(resolve, reject);
    };
  });
}

function operations(db, retryBinding) {
  let closed = false;
  let versionChanged = false;

  let lastSeen;
  let pendingReceipt;
  let fixtureIdentity;
  // Compare all validated scalar fields and both ordered ID arrays. Key order
  // is irrelevant. Never retain references to the caller's mutable snapshot.
  function matches(previous, current) {
    return previous === current || Boolean(previous && current && Object.keys(previous).every(key =>
      Array.isArray(previous[key]) ? previous[key].length === current[key].length
        && previous[key].every((value, index) => value === current[key][index])
        : previous[key] === current[key]));
  }
  let displayed;
  let generation = 0;
  function invalidate() {
    generation++;
    displayed = undefined;
  }
  const close = () => { invalidate(); closed = true; db.close(); };
  db.onversionchange = () => { versionChanged = true; close(); };
  db.onclose = () => { invalidate(); closed = true; };
  function backupReadable() {
    requireState(!versionChanged && db.version === 2, 'version');
    requireState(!closed, 'closed');
    requireState(fixtureIdentity, 'unavailable');
    requireState(!pendingReceipt, 'reconcile');
  }
  function run(command, signal, guard, passive) {
    const prior = lastSeen;
    return new Promise((resolve, reject) => {
      if (passive) backupReadable();
      else requireState(!closed, 'closed');
      if (command && pendingReceipt) {
        throw Object.assign(Error('reconcile'), { outcome: 'not-started', receipt: pendingReceipt });
      }
      if (signal?.aborted) throw Error('cancelled');
      const names = ['meta', 'preferences', 'tasks', 'today'];
      const mode = command ? 'readwrite' : 'readonly';
      let tx;
      try { tx = db.transaction(names, mode, { durability: 'strict' }); }
      catch (e) {
        if (!(e instanceof TypeError)) throw e;
        tx = db.transaction(names, mode);
      }
      let failure, result, receipt;
      const fail = error => {
        failure ||= error;
        try { tx.abort(); } catch { /* Completion decides. */ }
      };
      const cancel = () => fail(Error('cancelled'));
      const cleanup = () => {
        try { signal?.removeEventListener('abort', cancel); }
        catch { /* Listener cleanup must never decide the transaction outcome. */ }
      };
      tx.oncomplete = () => {
        if (guard) guard.committed = true;
        cleanup();
        if (passive) {
          try {
            backupReadable();
            requireState(!signal?.aborted, 'cancelled');
            resolve(result);
          } catch (error) { reject(error); }
          return;
        }
        try {
          if (!retryBinding) lastSeen = structuredClone(result);
          if (!command) {
            fixtureIdentity ??= result.meta.id;
            pendingReceipt = undefined;
          }
          resolve(result);
        } catch (cause) {
          if (command) {
            lastSeen = undefined;
            pendingReceipt = receipt;
            reject(Object.assign(Error('snapshot'), { cause, outcome: 'committed', receipt }));
          } else {
            reject(Object.assign(Error('snapshot'), { cause, outcome: 'read-failed' }));
          }
        }
      };
      tx.onerror = e => { failure ||= e.target.error; };
      tx.onabort = () => {
        cleanup();
        let reason = 'aborted';
        try {
          reason = [failure, tx.error].some(e => e?.name === 'QuotaExceededError') ? 'quota'
            : failure?.message || tx.error?.name || reason;
        } catch { /* Preserve the abort even if diagnostics are unavailable. */ }
        reject(Object.assign(Error(reason), { cause: failure || tx.error, outcome: 'aborted' }));
      };
      try {
        signal?.addEventListener('abort', cancel, { once: true });
        structure(db, tx, 2);
        if (passive === 'stamp') {
          collect([bounded(tx, 'meta', 2)], rows => {
            requireState(rows.length === 1 && rows[0]?.schemaVersion === 2);
            const meta = rows[0];
            validateMeta({ ...meta, schemaVersion: 1 });
            requireState(meta.id === fixtureIdentity && meta.mutation <= LIMIT, 'conflict');
            result = Object.freeze({ id: meta.id, mutation: meta.mutation });
          }, fail);
          return;
        }
        collect(names.map(name => bounded(tx, name, name === 'tasks' ? 9999 : 2)), (meta, prefs, tasks, today) => {
          requireState(meta.length === 1 && prefs.length <= 1 && today.length <= 1);
          result = { meta: meta[0], record: prefs[0], tasks, today: today[0] };
          validateState(result);
          if (passive) {
            requireState(result.meta.id === fixtureIdentity, 'conflict');
            return;
          }
          if (!command) {
            if (pendingReceipt) {
              requireState(result.meta.id === pendingReceipt.databaseId
                && result.meta.mutation >= pendingReceipt.mutation, 'conflict');
            }
            return;
          }
          if (retryBinding) {
            requireState(meta[0].id === retryBinding.id && result.today?.date === retryBinding.date, 'conflict');
          } else {
            const day = calendarDay();
            if (result.today && !result.today.expired && result.today.date !== day) {
              guard.binding = { id: meta[0].id, date: result.today.date };
            }
            if (command.kind === 'observe') command.day = day;
            if (command.kind === 'choose') requireState(!guard.binding && command.day === day, 'conflict');
          }
          if (command.id) {
            requireState(matches(prior.tasks.find(task => task.id === command.id),
              tasks.find(task => task.id === command.id)), 'conflict');
          }
          if (command.kind === 'create') {
            requireState(prior?.meta.id === command.databaseId && prior.meta.mutation === command.mutation, 'conflict');
          }
          if (command.kind === 'settings') requireState(matches(prior.record, result.record), 'conflict');
          if (command.kind === 'choose' || command.kind === 'delete') {
            requireState(matches(prior.today, result.today), 'conflict');
          }
          const writes = change(result, command, Boolean(retryBinding || guard.binding));
          if (!retryBinding) {
            receipt = { databaseId: result.meta.id, mutation: result.meta.mutation };
            if (command.kind === 'create') receipt.taskId = result.tasks.at(-1).id;
            Object.freeze(receipt);
          }
          for (const { store, method, value } of writes) {
            tx.objectStore(store)[method](value);
          }
        }, fail);
      } catch (error) { fail(error); }
    });
  }

  if (retryBinding) return run({ kind: 'observe' });

  const lockName = 'kaizora:today:' + db.name;
  function backupRead(kind, signal) {
    validateSignal(signal);
    return run(undefined, signal, undefined, kind);
  }

  let retry;
  // The caller can fail before the Web Lock callback settles. Only a committed
  // expiry ends a retained callback. No signal or connection owns its lifetime.
  async function coordinated(command, signal) {
    requireState(typeof navigator.locks?.request === 'function'
      && typeof Promise.withResolvers === 'function', 'unavailable');
    // Prepare both channels before requesting the lock. A preparation error
    // must precede any calendar sample, transaction or binding obligation.
    let settled = false;
    const premature = () => { settled = true; };
    function prepareChannel() {
      const { promise, resolve, reject } = Promise.withResolvers() ?? {};
      requireState(promise instanceof Promise && typeof resolve === 'function'
        && typeof reject === 'function', 'unavailable');
      promise.then(premature, premature);
      return { promise, resolve, reject };
    }
    const failure = prepareChannel();
    const gate = prepareChannel();
    // A settled or shared channel could release the grant immediately.
    await Promise.resolve();
    requireState(!settled && gate.promise !== failure.promise, 'unavailable');
    const guard = { binding: undefined, committed: false, error: undefined };
    const name = db.name;
    let busy = false;
    async function retryExpiry() {
      requireState(!busy, 'unavailable');
      busy = true;
      try {
        await persistExpiry(name, guard.binding);
        gate.resolve();
        retry = undefined;
        await held;
      } finally {
        // Reset only the busy flag. Failed writes leave the grant pending.
        busy = false;
      }
    }

    const held = navigator.locks.request(lockName,
      { mode: 'exclusive', ifAvailable: true }, async lock => {
        requireState(lock, 'unavailable');
        try {
          return await run(command, signal, guard);
        } catch (error) {
          if (!guard.binding || guard.committed) throw error;
          retry = retryExpiry;
          guard.error = error;
          try {
            failure.reject(error);
          } catch {
            // Preserve the transaction error if notification itself throws.
            failure.resolve(guard);
          } finally {
            // Even a reporting failure cannot settle the Web Lock callback
            // before the private expiry transaction has completed.
            await gate.promise;
          }
        }
      });
    const result = await Promise.race([held, failure.promise]);
    if (result === guard) throw guard.error;
    return result;
  }

  return Object.freeze({
    close,
    async retryExpiry() {
      requireState(retry, 'unavailable');
      await retry();
    },
    // Invalidation indicator only. Every use of choices must call active again.
    get hasDisplay() { return Boolean(displayed); },
    // Raw state for preservation assertions only. Never use as daily suggestions.
    read: () => run(),
    readForBackup: signal => backupRead('snapshot', signal),
    readBackupStamp: signal => backupRead('stamp', signal),
    async requestBackupDownload(stamp, dispatch, signal) {
      validateSignal(signal);
      requireState(exactKeys(stamp, ['id', 'mutation']) && typeof dispatch === 'function');
      const { id, mutation } = stamp;
      backupReadable();
      requireState(!signal?.aborted, 'cancelled');
      requireState(typeof navigator.locks?.request === 'function', 'unavailable');
      return navigator.locks.request(lockName, { mode: 'exclusive', ifAvailable: true }, async lock => {
        requireState(lock, 'busy-lock');
        const current = await backupRead('stamp', signal);
        backupReadable();
        requireState(!signal?.aborted, 'cancelled');
        requireState(current.id === id && current.mutation === mutation, 'stale');
        dispatch();
      });
    },
    async active(signal) {
      invalidate();
      validateSignal(signal);
      const current = generation;
      const { today } = await coordinated({ kind: 'observe' }, signal);
      requireState(current === generation, 'unavailable');
      displayed = Boolean(today && !today.expired);
      return today && !today.expired ? today : null;
    },
    async execute(input, signal) {
      invalidate();
      plain(input);
      validateSignal(signal);
      const cmd = structuredClone(input);
      const shapes = {
        create: ['mutation', 'fields'], edit: ['id', 'revision', 'fields'], complete: ['id', 'revision'],
        reopen: ['id', 'revision'], delete: ['id', 'revision', 'mutation', 'confirmed'],
        settings: ['language', 'appearance', 'revision'],
        choose: ['day', 'pinnedIds', 'hiddenIds', 'revision', 'mutation'],
        observe: [],
      };
      requireState(cmd && typeof cmd.kind === 'string' && Object.hasOwn(shapes, cmd.kind));
      const extra = cmd.kind === 'observe' ? [] : ['databaseId'];
      requireState(exactKeys(cmd, ['kind', ...extra, ...shapes[cmd.kind]]));
      if (extra.length) requireState(typeof cmd.databaseId === 'string' && /^[0-9a-f]{32}$/.test(cmd.databaseId));
      if ('revision' in cmd) requireState(Number.isSafeInteger(cmd.revision) && cmd.revision >= 0);
      if ('mutation' in cmd) requireState(Number.isSafeInteger(cmd.mutation) && cmd.mutation >= 0);
      if ('day' in cmd) validateDay(cmd.day);
      if ('fields' in cmd) {
        requireState(exactKeys(cmd.fields, ['title', 'important', 'urgent', 'dueDate']));
        validateTask({ ...cmd.fields, id: '0'.repeat(32), schemaVersion: 1, revision: 1,
          createdAt: new Date(0).toISOString(), updatedAt: new Date(0).toISOString(), completedAt: null }, 1);
      }
      if (cmd.kind === 'delete') requireState(cmd.confirmed === true);
      if (cmd.kind === 'settings') requireState(validChoice('language', cmd.language) && validChoice('appearance', cmd.appearance));
      if (cmd.kind === 'choose') {
        requireState(Array.isArray(cmd.pinnedIds) && Array.isArray(cmd.hiddenIds)
          && cmd.pinnedIds.length <= 3 && cmd.hiddenIds.length <= 9998);
      }
      return coordinated(cmd, signal);
    },
  });
}
