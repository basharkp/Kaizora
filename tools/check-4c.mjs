// Disposable loopback harness only. No record contents or identifiers in reports.
import { initialiseSchema, PREFERENCE_ID } from './schema.js';
import { openFixture, randomId, validateState, LIMIT, BYTES, estimate, validTitle } from './synthetic-4c.mjs';
let count = 0;
function assert(ok, name) {
  if (!ok) throw Error(name);
  count++;
}
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
async function rejects(operation, reason) {
  try { await operation(); } catch (e) {
    assert(e.message === reason || e.name === reason, 'expected ' + reason + ', got ' + e.name + ' ' + e.message);
    return;
  }
  throw Error('unexpected acceptance: ' + reason);
}
const name = () => 'synthetic-4c-' + randomId();
const day = '2028-02-29';
const next = '2028-03-01';
// Control local calendar getters only in the disposable document.
function clock(date) {
  const [year, month, number] = date.split('-').map(Number);
  Date.prototype.getFullYear = () => year;
  Date.prototype.getMonth = () => month - 1;
  Date.prototype.getDate = () => number;
}
clock(day);
const fields = { title: 'A', important: false, urgent: false, dueDate: null };
const now = '2026-01-01T00:00:00.000Z';
const preference = { id: PREFERENCE_ID, schemaVersion: 1, revision: 3, createdAt: now, updatedAt: now,
  language: 'ml', appearance: 'dark' };
const metadata = { key: 'database', id: randomId(), schemaVersion: 1, mutation: 7 };
function seed(key, row, meta = metadata, version = 1, unknown = false) {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(key, version);
    r.onupgradeneeded = () => {
      initialiseSchema(r.result, 0);
      const tx = r.transaction;
      tx.objectStore('meta').put(meta);
      if (row) tx.objectStore('preferences').add(row);
      if (unknown) r.result.createObjectStore('extra');
    };
    r.onerror = () => reject(r.error);
    r.onsuccess = () => resolve(r.result);
  });
}
async function preserved(key, row, meta = metadata, extra = false) {
  await new Promise((resolve, reject) => {
    const r = indexedDB.open(key, 1);
    r.onerror = () => reject(r.error);
    r.onsuccess = () => {
      const db = r.result;
      const tx = db.transaction(['meta', 'preferences']);
      const m = tx.objectStore('meta').get('database');
      const p = tx.objectStore('preferences').getAll();
      tx.oncomplete = () => {
        db.close();
        if (db.objectStoreNames.length === (extra ? 3 : 2) && equal(m.result, meta)
          && equal(p.result, row ? [row] : [])) resolve();
        else reject(Error('v1 changed'));
      };
    };
  });
  assert(true, 'v1 intact');
}

// Test instrumentation lives in the harness, never the storage operations.
async function interrupt(proto, method, when, work) {
  const original = proto[method];
  let fired = false;
  proto[method] = function (...args) {
    const result = original.apply(this, args);
    if (!fired) {
      try { fired = when(this, args, result); }
      catch (error) { fired = true; throw error; }
    }
    return result;
  };
  try { await work(); assert(fired, method); }
  finally { proto[method] = original; }
}

export async function exercise() {
  assert(location.hostname === '127.0.0.1' && !(await indexedDB.databases()).length, 'fresh profile');
  await rejects(() => openFixture('ordinary'), 'scope');
  await rejects(() => openFixture(name()), 'version');
  assert(!(await indexedDB.databases()).length, 'accidental creation rolled back');
  const key = name();
  const blocker = await seed(key, preference);
  const blockedControl = new AbortController();
  let released = 0;
  await interrupt(EventTarget.prototype, 'removeEventListener', (target, args) => {
    if (target !== blockedControl.signal || args[0] !== 'abort') return false;
    released++;
    return true;
  }, () => rejects(() => openFixture(key, blockedControl.signal), 'blocked'));
  assert(released === 1, 'blocked signal detached immediately');
  blockedControl.abort();
  blocker.close();
  await preserved(key, preference);
  const newer = name();
  (await seed(newer, undefined, metadata, 3)).close();
  await rejects(() => openFixture(newer), 'VersionError');
  for (const [row, meta, extra, reason] of [
    [preference, metadata, true, 'invalid'], [preference, { ...metadata, mutation: 2 }, false, 'invalid'],
    [{ ...preference, revision: 1000000001 }, { ...metadata, mutation: 1000000001 }, false, 'headroom'],
    [preference, { ...metadata, mutation: LIMIT }, false, 'headroom'],
    [{ ...preference, language: 'unknown' }, metadata, false, 'invalid'],
  ]) {
    const id = name();
    (await seed(id, row, meta, 1, extra)).close();
    await rejects(() => openFixture(id), reason);
    await preserved(id, row, meta, extra);
  }
  for (const point of ['tasks', 'today', 'meta']) {
    const abort = new AbortController();
    await interrupt(point === 'meta' ? IDBObjectStore.prototype : IDBDatabase.prototype,
      point === 'meta' ? 'put' : 'createObjectStore', (self, args) => {
        if (args[0] !== point && self.name !== point) return false;
        abort.abort();
        return true;
      }, () => rejects(() => openFixture(key, abort.signal), 'cancelled'));
    await preserved(key, preference);
  }
  for (const language of ['en', 'ml']) for (const appearance of ['light', 'dark', 'system']) {
    const id = name();
    const row = { ...preference, language, appearance };
    (await seed(id, row)).close();
    const owner = await openFixture(id);
    const state = await owner.read();
    assert(equal(state.record, row) && equal(state.meta, { ...metadata, schemaVersion: 2 })
      && !state.tasks.length && !state.today, 'migration');
    owner.close();
  }
  const blank = name();
  (await seed(blank)).close();
  const empty = await openFixture(blank);
  assert((await empty.read()).record === undefined, 'empty settings');
  empty.close();
  // Previously unsupported format-1 incoming revisions must never be clamped.
  const ceiling = name();
  const high = { ...preference, revision: 1000000000 };
  (await seed(ceiling, high, { ...metadata, mutation: high.revision })).close();
  await rejects(() => openFixture(ceiling), 'headroom');
  await preserved(ceiling, high, { ...metadata, mutation: high.revision });
  const eligible = name();
  high.revision = 999000000;
  (await seed(eligible, high, { ...metadata, mutation: high.revision })).close();
  const near = await openFixture(eligible);
  const advance = await near.execute({ kind: 'settings', databaseId: metadata.id,
    language: 'en', appearance: 'light', revision: high.revision });
  assert(advance.record.revision === high.revision + 1, 'legacy increment');
  near.close();
  const a = await openFixture(key);
  const b = await openFixture(key);
  const id = metadata.id;
  const run = async (kind, params, owner = a, signal) => {
    const expected = kind === 'create' ? { mutation: (await owner.read()).meta.mutation } : {};
    return owner.execute({ kind, databaseId: id, ...expected, ...params }, signal);
  };
  const observe = date => { clock(date); return a.execute({ kind: 'observe' }); };
  const choose = (state, pins, hidden, date = day) => run('choose', {
    revision: state.today?.revision ?? 0, mutation: state.meta.mutation, day: date, pinnedIds: pins, hiddenIds: hidden });
  for (const title of ['a'.repeat(199), 'x'.repeat(200), '\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02', '\u{1f604}'.repeat(200)]) {
    assert(validTitle(title), 'valid text');
  }
  for (const title of ['','  ',' a','x'.repeat(201),'\ud800','\udfff','a\nb','a\u0000b']) {
    assert(!validTitle(title), 'invalid text');
  }
  const initial = await a.read();
  assert(!(await observe(day)).today, 'no navigation insertion');
  for (const patch of [{ important: 1 }, { urgent: null }, { extra: true }, { dueDate: '2027-02-29' },
    { dueDate: '0000-01-01' }, { dueDate: '2028-04-31' }, { dueDate: now }]) {
    await rejects(() => run('create', { fields: { ...fields, ...patch } }), 'invalid');
  }
  for (const title of ['A','B','C','D']) await run('create', { fields: { ...fields, title, dueDate: day } });
  const saved = await a.read();
  await rejects(() => run('create', { fields, databaseId: '0'.repeat(32) }), 'conflict');
  const invalid = { ...saved.tasks[0], revision: 0 };
  for (const bad of [invalid, { ...saved.tasks[0], id: 'bad' }, { ...saved.tasks[0], schemaVersion: 2 },
    { ...saved.tasks[0], updatedAt: day }, { ...saved.tasks[0], completedAt: false }]) {
    await rejects(() => validateState({ ...saved, tasks: [bad] }), 'invalid');
  }
  assert(equal(await b.read(), saved), 'invalid attempts unchanged');
  const ids = saved.tasks.map(task => task.id);
  const target = { id: ids[0], revision: 1 };
  await b.read();
  const edits = await Promise.allSettled([a,b].map((owner, i) =>
    run('edit', { ...target, fields: { ...fields, title: 'Edit' + i } }, owner)));
  assert(edits.filter(x => x.status === 'fulfilled').length === 1
    && edits.some(x => ['unavailable','conflict'].includes(x.reason?.message)), 'concurrent writers');
  await rejects(() => choose(saved, [], []), 'conflict');
  const current = await b.read();
  for (const [pins, hidden] of [[ids,[]],[[ids[0], ids[0]],[]],[[ids[0]],[ids[0]]], [[],[randomId()]], [[],[ids[1],ids[1]]]]) {
    await rejects(() => choose(current, pins, hidden), 'invalid');
  }
  const picked = await choose(current, ids.slice(0, 3), [ids[3]]);
  assert(equal(await observe(day), picked), 'same day');
  for (const method of ['cancel', 'quota']) {
    clock(next);
    const controller = new AbortController();
    await interrupt(IDBObjectStore.prototype, 'put', (store, args, request) => {
      if (store.name !== 'today') return false;
      if (method === 'cancel') request.onsuccess = () => controller.abort();
      else throw new DOMException('synthetic', 'QuotaExceededError');
      return true;
    }, () => rejects(() => method === 'cancel' ? a.active(controller.signal) : a.retryExpiry(),
      method === 'cancel' ? 'cancelled' : 'quota'));
    assert(equal(await b.read(), picked), 'expiry rollback');
  }
  clock(day);
  await a.retryExpiry();
  const expired = await observe(day);
  assert(expired.today.expired && equal(expired.today.pinnedIds, picked.today.pinnedIds)
    && expired.meta.mutation === picked.meta.mutation + 1, 'durable expiry');
  a.close();
  const reopened = await openFixture(key);
  assert(equal(await reopened.execute({ kind: 'observe' }), expired), 'clock reversal');
  reopened.close();
  const cancelled = AbortSignal.abort();
  await rejects(() => run('complete', target, b, cancelled), 'cancelled');
  const fresh = await b.read();
  const done = { ...target, revision: 2 };
  await interrupt(IDBObjectStore.prototype, 'put', store => {
    if (store.name !== 'today') return false;
    throw new DOMException('synthetic', 'QuotaExceededError');
  }, () => rejects(() => run('complete', done, b), 'quota'));
  assert(equal(await b.read(), fresh), 'atomic failure');
  const completed = await run('complete', done, b);
  assert(!completed.today.pinnedIds.includes(target.id) && completed.today.expired
    && completed.today.revision === fresh.today.revision + 1 && completed.meta.mutation === fresh.meta.mutation + 1, 'complete');
  await rejects(() => run('choose', { pinnedIds: [target.id], hiddenIds: [], day,
    mutation: completed.meta.mutation, revision: completed.today.revision }, b), 'invalid');
  const again = await run('reopen', { ...done, revision: 3 }, b);
  assert(!again.today.pinnedIds.includes(target.id), 'reopen');
  clock(next);
  const unhidden = await run('choose', { day: next, revision: again.today.revision,
    mutation: again.meta.mutation, pinnedIds: [ids[2]], hiddenIds: [ids[3]] }, b);
  assert(!unhidden.today.expired && unhidden.today.date === next, 'explicit replacement');
  const deletion = { id: ids[3], revision: 1, mutation: unhidden.meta.mutation, confirmed: true };
  await rejects(() => run('delete', { ...deletion, confirmed: false }, b), 'invalid');
  const removed = await run('delete', deletion, b);
  assert(!removed.today.hiddenIds.length && removed.tasks.length === 3, 'delete');
  await rejects(() => run('reopen', done, b), 'conflict');
  const prefs = await run('settings', { language: 'en', appearance: 'light', revision: 3 }, b);
  assert(equal(prefs.tasks, removed.tasks) && equal(prefs.today, removed.today), 'preference isolation');
  await rejects(() => run('settings', { language: 'ml', appearance: 'system', revision: 3 }, b), 'conflict');
  clock(day);
  const reversed = await b.execute({ kind: 'observe' });
  clock(next);
  assert(reversed.today.expired && equal(await b.execute({ kind: 'observe' }), reversed),
    'date mismatch and reverse are idempotent');
  const reset = await run('choose', { day: next, pinnedIds: [], hiddenIds: [],
    revision: reversed.today.revision, mutation: reversed.meta.mutation }, b);
  assert(!reset.today.pinnedIds.length && reset.today.revision === reversed.today.revision + 1, 'reset');
  await rejects(() => run('delete', deletion, b), 'conflict');
  await rejects(() => run('edit', { id: target.id, revision: 1, fields }, b), 'conflict');
  const oldWriter = await openFixture(key);
  const upgraded = indexedDB.open(key, 3);
  await new Promise((ok, fail) => {
    upgraded.onsuccess = () => { upgraded.result.close(); ok(); };
    upgraded.onerror = () => fail(upgraded.error);
  });
  await rejects(() => oldWriter.read(), 'closed');
  b.close();
  await rejects(() => b.read(), 'closed');
  await preservedCheck(key);
  const limitName = name();
  (await seed(limitName, preference)).close();
  const exhausted = await openFixture(limitName);
  exhausted.close();
  const setup = indexedDB.open(limitName, 2);
  await new Promise((ok, bad) => {
    setup.onsuccess = () => {
      const db = setup.result;
      const tx = db.transaction('meta', 'readwrite');
      tx.objectStore('meta').put({ ...metadata, schemaVersion: 2, mutation: LIMIT });
      tx.oncomplete = () => { db.close(); ok(); };
      tx.onabort = () => bad(tx.error);
    };
    setup.onerror = () => bad(setup.error);
  });
  const full = await openFixture(limitName);
  await rejects(() => run('create', { fields }, full), 'headroom');
  assert(!(await full.read()).tasks.length, 'no write on overflow');
  full.close();
  for (const kind of ['unknown', 'create']) {
    await rejects(() => a.execute({ kind, fields, databaseId: id, extra: 1 }), 'invalid');
  }
  // A damaged writer bypassing the revision convention must not be
  // silently overwritten by an older draft even when counters still match.
  const damaged = name();
  (await seed(damaged, preference)).close();
  const checked = await openFixture(damaged);
  const baseline = await run('create', { fields }, checked);
  const first = baseline.tasks[0];
  await new Promise((ok, bad) => {
    const native = indexedDB.open(damaged, 2);
    native.onsuccess = () => {
      const db = native.result;
      const tx = db.transaction('tasks', 'readwrite');
      tx.objectStore('tasks').put({ ...first, title: 'Other' });
      tx.oncomplete = () => { db.close(); ok(); };
      tx.onabort = () => bad(tx.error);
    };
    native.onerror = () => bad(native.error);
  });
  await rejects(() => run('edit', { id: first.id, revision: first.revision, fields }, checked), 'conflict');
  assert((await checked.read()).tasks[0].title === 'Other', 'canonical compare');
  checked.close();

  const cap = { meta: { ...metadata, schemaVersion: 2 }, tasks: [] };
  for (let n = 0; n < 9998; n++) cap.tasks.push({ ...fields, id: n.toString(16).padStart(32,'0'),
    schemaVersion: 1, revision: 1, createdAt: now, updatedAt: now, completedAt: null });
  validateState(cap);
  assert(estimate(cap) < BYTES, 'reserved count');
  await rejects(() => validateState({ ...cap, tasks: [...cap.tasks, cap.tasks[0]] }), 'capacity');
  const wide = '\u{1f600}'.repeat(200);
  let space = BYTES - estimate(cap);
  for (const row of cap.tasks) {
    if (space <= 799) break;
    row.title = wide;
    space -= 799;
  }
  cap.tasks.at(-1).title = 'x'.repeat(Math.min(space + 1, 200));
  space -= cap.tasks.at(-1).title.length - 1;
  for (let i = 2; space > 0; i++) {
    const delta = Math.min(space, 199);
    cap.tasks.at(-i).title = 'x'.repeat(delta + 1);
    space -= delta;
  }
  assert(estimate(cap) === BYTES, 'exact UTF-8 bound');
  validateState(cap);
  const last = cap.tasks.at(-1);
  last.completedAt = now;
  last.revision = 2;
  validateState(cap);
  assert(estimate(cap) === BYTES, 'completion within bound');
  const withToday = { ...cap, today: { ...picked.today, revision: 1,
    pinnedIds: [], hiddenIds: cap.tasks.slice(0,-1).map(row => row.id) } };
  validateState(withToday);
  withToday.today.expired = true;
  withToday.record = preference;
  validateState(withToday);
  assert(estimate(withToday) === BYTES, 'expiry and settings within bound');
  validateState({ ...withToday, tasks: cap.tasks.slice(0,-1) });
  assert(estimate({ ...withToday, tasks: cap.tasks.slice(0,-1) }) < BYTES, 'safe removal');
  cap.tasks.find(task => task.title.length < 200).title += 'X';
  await rejects(() => validateState(cap), 'capacity');
  for (const row of cap.tasks) row.title = '\u0d2e'.repeat(200);
  await rejects(() => validateState(cap), 'capacity');
  await rejects(() => validateState({ ...cap, tasks: [], meta: { ...cap.meta, mutation: LIMIT + 1 } }), 'headroom');
  // Simulate transaction-level quota on abort after queued writes.
  const limitBefore = await checkedSnapshot();
  async function checkedSnapshot() {
    const owner = await openFixture(damaged);
    const state = await owner.read();
    owner.close();
    return state;
  }
  const quotaOwner = await openFixture(damaged);
  await interrupt(IDBObjectStore.prototype, 'put', (store, args, req) => {
    if (store.name !== 'meta') return false;
    const transaction = store.transaction;
    req.onsuccess = () => {
      Object.defineProperty(transaction, 'error', { value: new DOMException('synthetic', 'QuotaExceededError') });
      transaction.abort();
    };
    return true;
  }, async () => {
    try { await run('create', { fields }, quotaOwner); }
    catch (error) {
      assert(error.message === 'quota' && error.outcome === 'aborted'
        && error.cause.name === 'QuotaExceededError', 'commit quota');
      return;
    }
    throw Error('expected abort');
  });
  const firstFault = new DOMException('synthetic first', 'UnknownError');
  let attempts = 0;
  await interrupt(IDBObjectStore.prototype, 'put', (store, args, request) => {
    if (store.name !== 'meta') return false;
    attempts++;
    const tx = store.transaction;
    request.onsuccess = () => {
      tx.onerror({ target: { error: firstFault } });
      Object.defineProperty(tx, 'error', { value: new DOMException('synthetic late', 'QuotaExceededError') });
      tx.abort();
    };
    return true;
  }, async () => {
    try { await run('create', { fields }, quotaOwner); }
    catch (error) {
      assert(error.message === 'quota' && error.outcome === 'aborted' && error.cause === firstFault,
        'quota classified with first cause');
      return;
    }
    throw Error('missed transaction quota');
  });
  assert(attempts === 1, 'no replay');
  quotaOwner.close();
  assert(equal(await checkedSnapshot(), limitBefore), 'quota unchanged');
  clock(day);
  for (const operation of ['complete', 'delete']) {
    const dbKey = name();
    (await seed(dbKey, preference)).close();
    const writer = await openFixture(dbKey);
    const second = await openFixture(dbKey);
    const add = () => run('create', { fields }, writer);
    await add();
    const pair = await add();
    const pins = pair.tasks.map(row => row.id);
    const selected = await run('choose', { day, pinnedIds: pins, hiddenIds: [],
      revision: 0, mutation: pair.meta.mutation }, writer);
    await second.read();
    for (const date of [next, day]) {
      clock(date);
      await interrupt(IDBObjectStore.prototype, 'put', store => {
        if (store.name !== 'today') return false;
        throw new DOMException('synthetic', 'QuotaExceededError');
      }, () => rejects(() => date === next ? writer.active() : writer.retryExpiry(), 'quota'));
    }
    await rejects(() => second.active(), 'unavailable');
    await writer.retryExpiry();
    await second.read();
    const edited = await run(operation, { id: pins[0], revision: 1,
      ...(operation === 'delete' ? { mutation: selected.meta.mutation + 1, confirmed: true } : {}) }, second);
    assert(edited.today.expired && equal(edited.today.pinnedIds, pins.slice(1)), 'E-03 ' + operation);
    assert(await writer.active() === null, 'pending stays closed');
    writer.close();
    second.close();
    const restarted = await openFixture(dbKey);
    assert(await restarted.active() === null, 'restart expired');
    const latest = await restarted.read();
    await run('choose', { day, pinnedIds: pins.slice(1), hiddenIds: [],
      revision: latest.today.revision, mutation: latest.meta.mutation }, restarted);
    assert((await restarted.active()).expired === false, 'reviewed reselection');
    restarted.close();
  }
  for (const title of ['\u200b','\u034f', '\u0d3e', '\u2066A\u2069','a\u202eb','\u200d\u200c','\u2800','\ufe0f']) {
    assert(!validTitle(title), 'invisible or bidi');
  }
  for (const title of ['A\u0301','\u0d15\u0d4d\u200d\u0d37','\u0d15\u0d4d\u200c\u0d37','\u{1f469}\u200d\u{1f4bb}']) {
    assert(validTitle(title), 'legitimate marks');
  }
  let invoked = 0;
  const list = ['A'];
  Object.defineProperty(list, '0', { get() { invoked++; return 'B'; } });
  await rejects(() => b.execute({ kind: 'choose', databaseId: id, revision: 1,
    mutation: 1, day, pinnedIds: list, hiddenIds: [] }), 'invalid');
  await rejects(() => b.execute({ kind: 'create', databaseId: id,
    fields: { ...fields, get title() { invoked++; return 'B'; } } }), 'invalid');
  const shadow = new AbortController().signal;
  Object.defineProperty(shadow, 'addEventListener', { get() { invoked++; } });
  await rejects(() => openFixture(name(), shadow), 'invalid');
  const extra = [];
  extra.unexpected = true;
  await rejects(() => b.execute({ kind: 'choose', databaseId: id, revision: 1,
    mutation: 1, day, pinnedIds: extra, hiddenIds: [] }), 'invalid');
  await rejects(() => b.execute({ kind: 'create', databaseId: id, fields:
    Object.defineProperty({ ...fields }, 'extra', { value: 1 }) }), 'invalid');
  assert(invoked === 0, 'no getter');
  for (const value of ['\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02', 'a\u0301', '\u0d15\u0d4d\u200d\u0d37']) {
    assert(validTitle(value), 'Unicode preserved');
  }
  for (const bad of [Object.create(AbortSignal.prototype), {}, Object.assign(new AbortController().signal,
    { removeEventListener() {} }), Object.assign(new AbortController().signal, { addEventListener() {} })]) {
    await rejects(() => openFixture(name(), bad), 'invalid');
  }
  const wideTasks = cap.tasks.slice(0, 1000);
  const activeRows = wideTasks.map(row => ({ ...row, completedAt: now, revision: 999999999 }));
  const budget = { ...cap, meta: { ...cap.meta, mutation: 1000000000 }, tasks: wideTasks };
  const transitioned = { ...budget, tasks: activeRows };
  const allRows = cap.tasks.map(row => ({ ...row, title: 'A' }));
  const maxIDs = allRows.map(row => row.id);
  const allChoices = { ...picked.today, pinnedIds: maxIDs.slice(0, 3), hiddenIds: maxIDs.slice(3) };
  const futureRows = allRows.map(row => ({ ...row, revision: LIMIT, updatedAt: '+010000-01-01T00:00:00.000Z' }));
  const actual = new Blob([JSON.stringify({ preferences: [preference], tasks: futureRows,
    today: [{ ...allChoices, expired: true }], counts: [1, futureRows.length, 1] })]).size;
  assert(estimate({ ...cap, tasks: allRows }) >= actual, 'compact metadata and reference count');
  const ascii = estimate({ ...budget, tasks: allRows.slice(0, 1) });
  for (const title of ['"', String.fromCharCode(92), String.fromCodePoint(0x0d15), String.fromCodePoint(0x1f600)]) {
    const delta = estimate({ ...budget, tasks: [{ ...allRows[0], title }] }) - ascii;
    assert(delta === new TextEncoder().encode(JSON.stringify(title)).length - 3, 'escaping');
  }
  assert(estimate(budget) >= new Blob([JSON.stringify(transitioned)]).size, 'completion growth');
  assert(estimate({ ...budget, tasks: wideTasks.slice(1) }) < estimate(budget), 'delete reserve');
  assert(estimate({ ...budget, record: preference }) === estimate(budget), 'reserved settings');
  assert(estimate({ ...budget, today: picked.today }) === estimate(budget), 'reserved Today');
  const noRoom = name();
  (await seed(noRoom, preference, { ...metadata, mutation: LIMIT - 17 })).close();
  await rejects(() => openFixture(noRoom), 'headroom');
  await preserved(noRoom, preference, { ...metadata, mutation: LIMIT - 17 });
  return count;
}

async function preservedCheck(key) {
  await new Promise((resolve, reject) => {
    const r = indexedDB.open(key, 1);
    r.onerror = () => r.error.name === 'VersionError' ? resolve() : reject(r.error);
    r.onsuccess = () => { r.result.close(); reject(Error('downgrade')); };
  });
  assert(true, 'old code refused');
}

// Each CDP page loads a separate module graph. No shared JS, messages or cache invalidation.
let client, snapshot, confirmed, selection;
let creationCommand, creationReceipt;

function createFrom(state) {
  return { kind: 'create', databaseId: state.meta.id, mutation: state.meta.mutation, fields };
}

async function expectOutcome(work, message, outcome) {
  try { await work(); }
  catch (error) {
    assert(error.message === message && error.outcome === outcome, 'expected ' + message + '/' + outcome);
    return error;
  }
  throw Error('unexpected success instead of ' + message);
}

function checkSingleCreate(before, after) {
  const ids = new Set(before.tasks.map(task => task.id));
  const added = after.tasks.filter(task => !ids.has(task.id));
  assert(after.meta.id === before.meta.id && after.meta.mutation === before.meta.mutation + 1
    && after.tasks.length === before.tasks.length + 1 && added.length === 1
    && added[0].revision === 1 && added[0].title === fields.title && added[0].completedAt === null
    && equal(after.tasks.filter(task => ids.has(task.id)), before.tasks), 'exact creation delta');
  return added[0];
}
export async function tab(action, key, operation) {
  clock(day);
  const quota = work => interrupt(IDBObjectStore.prototype, 'put', store => {
    if (store.name !== 'today') return false;
    throw new DOMException('synthetic', 'QuotaExceededError');
  }, () => rejects(work, 'quota'));
  const denied = work => rejects(work, 'unavailable');
  switch (action) {
    case 'seed': {
      (await seed(key, preference)).close();
      client = await openFixture(key);
      const add = async () => {
        const { meta } = await client.read();
        return client.execute({ kind: 'create', databaseId: meta.id, mutation: meta.mutation, fields });
      };
      await add();
      const pair = await add();
      await client.execute({ kind: 'choose', day, databaseId: metadata.id, revision: 0,
        mutation: pair.meta.mutation, pinnedIds: pair.tasks.map(t => t.id), hiddenIds: [] });
      break;
    }
    case 'join':
      client = await openFixture(key);
      snapshot = await client.read();
      confirmed = { kind: operation, databaseId: snapshot.meta.id, id: snapshot.tasks[0].id, revision: 1,
        ...(operation === 'delete' ? { confirmed: true, mutation: snapshot.meta.mutation } : {}) };
      selection = { kind: 'choose', day, databaseId: snapshot.meta.id, revision: snapshot.today.revision,
        mutation: snapshot.meta.mutation, pinnedIds: [], hiddenIds: [] };
      assert((await client.active()).pinnedIds.length === 2 && client.hasDisplay, 'initial display');
      break;
    case 'creationJoin':
      client = await openFixture(key);
      snapshot = await client.read();
      creationCommand = createFrom(snapshot);
      break;
    case 'creationFault': {
      const failure = Error('post-commit clone');
      await interrupt(globalThis, 'structuredClone', (_, args) => {
        if (args[0]?.tasks?.length !== snapshot.tasks.length + 1) return false;
        throw failure;
      }, async () => {
        const error = await expectOutcome(() => client.execute(creationCommand), 'snapshot', 'committed');
        creationReceipt = error.receipt;
        assert(error.cause === failure && Object.isFrozen(creationReceipt)
          && creationReceipt.databaseId === snapshot.meta.id
          && creationReceipt.mutation === snapshot.meta.mutation + 1
          && /^[0-9a-f]{32}$/.test(creationReceipt.taskId), 'committed receipt');
      });
      await interrupt(globalThis, 'structuredClone', (_, args) => {
        if (args[0]?.meta?.mutation !== creationReceipt.mutation) return false;
        throw Error('reconciliation snapshot');
      }, () => expectOutcome(() => client.read(), 'snapshot', 'read-failed'));
      const blocked = await expectOutcome(() => client.execute(creationCommand), 'reconcile', 'not-started');
      assert(equal(blocked.receipt, creationReceipt), 'failed read cannot clear reconciliation');
      await denied(() => client.retryExpiry());
      return creationReceipt;
    }
    case 'creationReconcile': {
      const saved = await client.read();
      const added = checkSingleCreate(snapshot, saved);
      assert(added.id === operation.taskId && saved.meta.mutation === operation.mutation, 'receipt matches durable row');
      await expectOutcome(() => client.execute(creationCommand), 'conflict', 'aborted');
      assert(equal(await client.read(), saved), 'no replay after reconciliation');
      const duplicateOnPurpose = await client.execute(createFrom(saved));
      const secondId = checkSingleCreate(saved, duplicateOnPurpose).id;
      assert(added.id !== secondId, 'explicit identical content with distinct id');
      return { command: creationCommand, state: await client.read() };
    }
    case 'creationReplay': {
      const original = operation?.command ?? creationCommand;
      await expectOutcome(() => client.execute(original), 'conflict', 'aborted');
      const after = await client.read();
      if (operation) assert(equal(after, operation.state), 'exact state across closure/restart');
      else checkSingleCreate(snapshot, after);
      break;
    }
    case 'creationCompete':
      try {
        return { committed: true, taskId: checkSingleCreate(snapshot, await client.execute(creationCommand)).id };
      } catch (error) {
        if (error.message === 'unavailable' || (error.message === 'conflict' && error.outcome === 'aborted')) {
          return { committed: false };
        }
        throw error;
      }
    case 'creationWinner': {
      const committed = await client.read();
      assert(checkSingleCreate(snapshot, committed).id === operation, 'single competing winner');
      await expectOutcome(() => client.execute(creationCommand), 'conflict', 'aborted');
      assert(equal(await client.read(), committed), 'losing submission preserved winner');
      break;
    }
    case 'creationAbort': {
      await expectOutcome(() => client.execute({ ...creationCommand, databaseId: randomId() }), 'conflict', 'aborted');
      await rejects(() => client.execute({ kind: 'create', databaseId: creationCommand.databaseId, fields }), 'invalid');
      assert(equal(await client.read(), snapshot), 'malformed or foreign command had zero effect');
      const controller = new AbortController();
      await interrupt(IDBObjectStore.prototype, 'add', (store, _, request) => {
        if (store.name !== 'tasks') return false;
        request.onsuccess = () => controller.abort();
        return true;
      }, () => expectOutcome(() => client.execute(creationCommand, controller.signal), 'cancelled', 'aborted'));
      assert(equal(await client.read(), snapshot), 'true abort preserved counts');
      checkSingleCreate(snapshot, await client.execute(creationCommand));
      break;
    }
    case 'creationIntervening': {
      await expectOutcome(() => client.execute(creationCommand), 'conflict', 'aborted');
      const state = await client.read();
      assert(state.meta.mutation === snapshot.meta.mutation + 1 && equal(state.tasks, snapshot.tasks),
        'unrelated committed change');
      assert(state.record.revision === snapshot.record.revision + 1 && state.record.language === 'en',
        'unrelated mutation preserved');
      break;
    }
    case 'creationSettings': {
      const { meta, record } = snapshot;
      const settings = { kind: 'settings', databaseId: meta.id, revision: record.revision,
        language: 'en', appearance: record.appearance };
      await interrupt(globalThis, 'structuredClone', (_, args) => {
        if (args[0]?.record?.revision !== record.revision + 1) return false;
        throw Error('settings snapshot');
      }, async () => {
        const error = await expectOutcome(() => client.execute(settings), 'snapshot', 'committed');
        assert(error.receipt.mutation === meta.mutation + 1 && !('taskId' in error.receipt), 'settings receipt');
      });
      await expectOutcome(() => client.execute(settings), 'reconcile', 'not-started');
      const saved = await client.read();
      await expectOutcome(() => client.execute(settings), 'conflict', 'aborted');
      assert(saved.record.language === 'en' && saved.record.revision === record.revision + 1
        && equal(await client.read(), saved), 'settings committed once');
      break;
    }
    case 'deny':
      clock(next);
      await denied(() => client.active());
      assert(!client.hasDisplay, 'denial clears display');
      break;
    case 'reverse':
      assert((await client.active()).pinnedIds.length === 2, 'no binding before grant');
      break;
    case 'fail':
      clock(next);
      await quota(() => client.active());
      client.close();
      break;
    case 'preflight': {
      clock(next);
      const original = Promise.withResolvers;
      const year = Date.prototype.getFullYear;
      const transaction = IDBDatabase.prototype.transaction;
      let samples = 0, opens = 0;
      Date.prototype.getFullYear = function () { samples++; return year.call(this); };
      IDBDatabase.prototype.transaction = function (...args) {
        opens++;
        return transaction.apply(this, args);
      };
      try {
        for (const fault of ['missing', 'throw-first', 'throw-second', 'invalid', 'settled', 'shared']) {
          let calls = 0, first;
          Promise.withResolvers = fault === 'missing' ? undefined : function () {
            calls++;
            if (fault === 'throw-first' || (calls === 2 && fault === 'throw-second')) throw Error('setup');
            const channel = original.call(Promise);
            if (calls === 1) first = channel;
            if (calls === 2 && fault === 'shared') return first;
            if (calls === 2 && fault === 'invalid') channel.resolve = null;
            if (calls === 2 && fault === 'settled') channel.resolve();
            return channel;
          };
          await rejects(() => client.execute(selection), fault.startsWith('throw') ? 'setup' : 'unavailable');
          assert(!client.hasDisplay, 'preflight invalidation');
          await denied(() => client.retryExpiry());
        }
      } finally {
        Promise.withResolvers = original;
        Date.prototype.getFullYear = year;
        IDBDatabase.prototype.transaction = transaction;
      }
      assert(samples === 0 && opens === 0 && equal(await client.read(), snapshot), 'no binding or write');
      break;
    }
    case 'bound': {
      clock(next);
      const original = Promise.withResolvers;
      const date = Date.prototype.getDate;
      let sampled = false, calls = 0;
      Date.prototype.getDate = function () { sampled = true; return date.call(this); };
      Promise.withResolvers = function () {
        if (sampled) throw Error('late allocation');
        const channel = original.call(Promise);
        if (++calls === 1) channel.reject = () => { throw Error('notification'); };
        return new Proxy(channel, {
          get(target, property) {
            if (sampled) throw Error('late channel lookup');
            return target[property];
          },
        });
      };
      try {
        await rejects(() => client.execute(selection), 'conflict');
        assert(sampled && calls === 2, 'prepared before binding');
      } finally {
        Promise.withResolvers = original;
        Date.prototype.getDate = date;
      }
      break;
    }
    case 'cleanupFault': {
      clock(next);
      const controller = new AbortController();
      await interrupt(EventTarget.prototype, 'removeEventListener', (target, args) => {
        if (target !== controller.signal || args[0] !== 'abort') return false;
        throw Error('listener cleanup');
      }, () => rejects(() => client.execute(selection, controller.signal), 'conflict'));
      break;
    }
    case 'retryClose':
      await interrupt(IDBDatabase.prototype, 'close', db => {
        if (db.name !== key) return false;
        throw Error('connection cleanup');
      }, () => client.retryExpiry());
      await denied(() => client.retryExpiry());
      break;
    case 'snapshotFault': {
      clock(next);
      await interrupt(globalThis, 'structuredClone', (target, args) => {
        if (!args[0]?.today?.expired) return false;
        throw Error('post-commit snapshot');
      }, async () => {
        try { await client.active(); }
        catch (error) {
          assert(error.message === 'snapshot' && error.outcome === 'committed', 'truthful post-commit failure');
          await denied(() => client.retryExpiry());
          return;
        }
        throw Error('missing snapshot error');
      });
      break;
    }
    case 'verifyExpiry': {
      const state = await client.read();
      assert(state.today.expired && state.today.revision === snapshot.today.revision + 1
        && state.meta.mutation === snapshot.meta.mutation + 1
        && equal(state.tasks, snapshot.tasks) && equal(state.today.pinnedIds, snapshot.today.pinnedIds),
      'one expiry, no replay');
      assert(await client.active() === null, 'peer sees committed expiry');
      break;
    }
    case 'stale':
      clock(next);
      await rejects(() => client.execute(selection), 'conflict');
      clock(day);
      await denied(() => client.active());
      await client.retryExpiry();
      assert(await client.active() === null, 'stale date cannot select');
      break;
    case 'cancel':
      clock(next);
      {
        const abort = new AbortController();
        await interrupt(IDBObjectStore.prototype, 'put', (store, args, request) => {
          if (store.name !== 'today') return false;
          request.onsuccess = () => abort.abort();
          return true;
        }, () => rejects(() => client.active(abort.signal), 'cancelled'));
      }
      client.close();
      break;
    case 'contend':
      await denied(() => client.active());
      assert(!client.hasDisplay, 'missed invalidation');
      await denied(() => client.execute(confirmed));
      await denied(() => client.execute(selection));
      assert(equal(await client.read(), snapshot), 'rollback across tabs');
      break;
    case 'revision': {
      // Deliberately bypass the cooperating writer protocol in this fixture
      // to challenge the retry identity with an intervening list revision.
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open(key, 2);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      try {
        await new Promise((resolve, reject) => {
          const tx = db.transaction(['meta', 'today'], 'readwrite');
          tx.oncomplete = resolve;
          tx.onabort = () => reject(tx.error);
          tx.objectStore('meta').put({ ...snapshot.meta, mutation: snapshot.meta.mutation + 1 });
          tx.objectStore('today').put({ ...snapshot.today, revision: snapshot.today.revision + 1,
            pinnedIds: snapshot.today.pinnedIds.slice(1) });
        });
      } finally { db.close(); }
      await denied(() => client.active());
      break;
    }
    case 'retained':
      assert(await client.active() === null, 'revised choices expired');
      {
        const state = await client.read();
        assert(state.today.revision === snapshot.today.revision + 2
          && equal(state.today.pinnedIds, snapshot.today.pinnedIds.slice(1)), 'retry keeps cleanup');
      }
      break;
    case 'repeat':
      await quota(() => client.retryExpiry());
      break;
    case 'recover':
      await client.retryExpiry();
      await denied(() => client.retryExpiry());
      break;
    case 'cleanup': {
      await rejects(() => client.execute(selection), 'conflict');
      if (operation === 'delete') await rejects(() => client.execute(confirmed), 'conflict');
      assert(await client.active() === null, 'durable mismatch');
      const reviewed = await client.read();
      assert(reviewed.today.expired && reviewed.today.revision === snapshot.today.revision + 1, 'one expiry');
      const result = await client.execute({ ...confirmed,
        ...(operation === 'delete' ? { mutation: reviewed.meta.mutation } : {}) });
      assert(result.today.expired && equal(result.today.pinnedIds, snapshot.today.pinnedIds.filter(id => id !== confirmed.id)), 'E-03 cleanup');
      break;
    }
    case 'race': {
      clock(next);
      try { await client.active(); return 'observed'; }
      catch (e) { if (e.message === 'unavailable') return 'busy'; throw e; }
    }
    case 'write': {
      clock(next);
      try {
        const result = await client.execute(confirmed);
        assert(result.today.expired && result.today.pinnedIds.length === 1, 'atomic mismatch');
        return 'written';
      } catch (e) {
        if (['unavailable', 'conflict'].includes(e.message)) return 'busy';
        throw e;
      }
    }
    case 'expired':
      client?.close();
      client = await openFixture(key);
      assert(await client.active() === null && (await client.read()).today.expired, 'survives restart');
      client.close();
      break;
    case 'unsupported':
      Object.defineProperty(navigator, 'locks', { configurable: true, value: undefined });
      try {
        await denied(() => client.active());
        await denied(() => client.execute(confirmed));
      } finally { delete navigator.locks; }
      for (const request of [undefined, () => { throw Error('request'); }, () => Promise.reject(Error('request'))]) {
        Object.defineProperty(navigator, 'locks', { configurable: true, value: { request } });
        try {
          await rejects(() => client.active(), request ? 'request' : 'unavailable');
          assert(!client.hasDisplay, 'failed grant invalidation');
        } finally { delete navigator.locks; }
      }
      break;
    case 'close': client.close(); break;
    default: throw Error('unknown tab case');
  }
  return true;
}
