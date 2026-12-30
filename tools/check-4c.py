"""Run with python -B tools/check-4c.py using installed Chrome and Node 22+."""
import http.server
import mimetypes
import release
import os
from pathlib import Path
import subprocess
import tempfile
import threading
import time

ROOT = Path(__file__).resolve().parents[1]
CHROME = os.environ.get("CHROME", r"C:\Program Files\Google\Chrome\Application\chrome.exe")
DRIVER = """
const [port,url,site,restart] = process.argv.slice(1);
const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
const socket=new WebSocket(targets.find(page=>page.type==='page').webSocketDebuggerUrl);
await new Promise(resolve=>socket.onopen=resolve);
let seq=0;
const errors = [];
function monitor(channel) {
  channel.addEventListener('message', event => {
    const {method, params} = JSON.parse(event.data);
    if (method === 'Runtime.exceptionThrown' ||
        (method === 'Runtime.consoleAPICalled' && params.type === 'error')) errors.push(method);
  });
}
function call(method,params={},channel=socket){
  return new Promise((resolve,reject)=>{
    const id=++seq;
    channel.onmessage=e=>{
      const msg=JSON.parse(e.data);
      if(msg.id===id) msg.error?reject(Error(msg.error.message)):resolve(msg.result);
    };
    channel.send(JSON.stringify({id,method,params}));
  });
}
monitor(socket);
await call('Runtime.enable');
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
await call('Page.navigate',{url});
for(let n=0;n<100;n++){
  if((await call('Runtime.evaluate',{expression:'location.href'})).result.value===url)break;
  await new Promise(r=>setTimeout(r,50));
}
async function evaluate(channel, expression) {
  const reply = await call('Runtime.evaluate', { expression, awaitPromise:true, returnByValue:true }, channel);
  if (reply.exceptionDetails) throw Error(reply.exceptionDetails.exception?.description || 'evaluation');
  return reply.result.value;
}
const test = (channel, ...args) => evaluate(channel,
  "import('./check-4c.mjs').then(m=>m.tab(..." + JSON.stringify(args) + "))");
if (restart) {
  const checkpoints = JSON.parse(restart);
  await test(socket, 'expired', checkpoints.expiry);
  await test(socket, 'creationJoin', checkpoints.creation.key);
  await test(socket, 'creationReplay', checkpoints.creation.key, checkpoints.creation.saved);
  await test(socket, 'close');
  console.log('PASS F-06 stale creation refused after Chrome restart');
  if (errors.length) throw Error('restart console');
  console.log('PASS durable expiry after Chrome restart');
  await call('Browser.close');
  socket.close();
  process.exit(0);
}
const answer=await call('Runtime.evaluate',{expression:"import('./check-4c.mjs').then(m=>m.exercise())",awaitPromise:true,returnByValue:true});
// A different origin, fresh profile and exact production files only.

async function publicCheck() {
  const verify = (ok, message) => { if (!ok) throw Error(message); };
  const versions = [];
  const open = IDBFactory.prototype.open;
  const request = IDBDatabase.prototype.transaction;
  const scopes = [];
  IDBFactory.prototype.open = function (...args) {
    versions.push(args[1]);
    if (args[1] !== 1) throw Error('unexpected version');
    return open.apply(this, args);
  };
  IDBDatabase.prototype.transaction = function (...args) {
    scopes.push([...args[0]]);
    return request.apply(this, args);
  };
  try {
    const policy = await import('./js/data/origin.js');
    const db = await import('./js/data/database.js');
    const prefs = await import('./js/data/preferences.js');
    const backup = await import('./js/data/backup.js');
    window.TEST_MODE = true;
    localStorage.setItem('enableV2', 'true');
    sessionStorage.setItem('migration', '2');
    document.cookie = 'personal=enabled';
    history.replaceState({}, '', '?test=true&schema=2&migration=1#tasks');
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    window.postMessage({ type: 'UPGRADE', version: 2 }, location.origin);
    await (await caches.open('synthetic-flags')).put('/mode', new Response('enabled'));
    verify(!policy.allows('personal') && !db.openDatabase && !db.settingsTransaction, 'private API');
    const current = await prefs.readPreferences();
    const file = JSON.parse(await (await backup.prepareBackup()).blob.text());
    verify(file.formatVersion === 1 && file.schemaVersions.database === 1, 'format changed');
    file.formatVersion = 2;
    await backup.validateBackupText(JSON.stringify(file)).then(() => { throw Error('privileged import'); },
      e => verify(e.code === 'unsupported', 'unexpected failure'));
    verify((await prefs.readPreferences()).meta.id === current.meta.id, 'identity');
    verify(versions.every(v => v === 1) && scopes.length && scopes.every(names =>
      names.length === 2 && names.includes('meta') && names.includes('preferences')), 'scope');
    verify((await indexedDB.databases()).every(row => row.version === 1 && row.name === db.DATABASE_NAME), 'unexpected store');
    verify(!document.querySelector('#view input, #view textarea'), 'entry');
    return true;
  } finally {
    IDBFactory.prototype.open = open;
    IDBDatabase.prototype.transaction = request;
  }
}
if(answer.exceptionDetails)socket.close();
if(answer.exceptionDetails)throw Error(answer.exceptionDetails.exception?.description || answer.exceptionDetails.text);
if(!Number.isInteger(answer.result.value))throw Error('No results');
const { targetId } = await call('Target.createTarget', { url, background:true });
const pages = await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
const other = new WebSocket(pages.find(page=>page.id===targetId).webSocketDebuggerUrl);
await new Promise(resolve=>other.onopen=resolve);
monitor(other);
await call('Runtime.enable',{},other);
for(let n=0;await evaluate(other, 'location.href') !== url;n++){
  if(n>100) throw Error('second tab navigation');
  await new Promise(r=>setTimeout(r,25));
}
const key = () => 'synthetic-4c-' + crypto.randomUUID().replaceAll('-', '');
const owner = (...args) => test(other,...args);
const peer = (...args) => test(socket,...args);
const saved = key();
const createDb = key();
await owner('seed', createDb);
await owner('close');
await owner('creationJoin', createDb);
await peer('creationJoin', createDb);
const receipt = await owner('creationFault');
await peer('creationReplay');
const createSaved = await owner('creationReconcile', createDb, receipt);
await owner('close');
await peer('close');
await peer('creationJoin', createDb);
await peer('creationReplay', createDb, createSaved);
await peer('close');
console.log('PASS F-06 committed receipt, reconciliation, peer and reopened replay, intentional duplicate content');

const competing = key();
await owner('seed', competing);
await owner('close');
await owner('creationJoin', competing);
await peer('creationJoin', competing);
const creates = await Promise.all([owner('creationCompete'), peer('creationCompete')]);
if (creates.filter(result => result.committed).length !== 1) throw Error('expected one creation');
await peer('creationWinner', competing, creates.find(result => result.committed).taskId);
await peer('close');
await owner('close');
console.log('PASS F-06 simultaneous creation');

const aborted = key();
await owner('seed', aborted);
await owner('close');
await owner('creationJoin', aborted);
await owner('creationAbort');
await owner('close');
console.log('PASS F-06 missing precondition, identity, true abort and safe retry');

const intervening = key();
await owner('seed', intervening);
await owner('close');
await owner('creationJoin', intervening);
await peer('creationJoin', intervening);
await peer('creationSettings');
await owner('creationIntervening');
await peer('close');
await owner('close');
console.log('PASS F-06 unrelated mutation and settings reconciliation');
for (const fault of ['bound', 'cleanupFault']) {
  const db = key();
  await owner('seed', db);
  await owner('close');
  await owner('join', db, 'delete');
  await peer('join', db, 'delete');
  await owner('preflight');
  await peer('reverse');
  await owner(fault);
  await peer('contend');
  for (let i=0;i<2;i++) {
    await owner('repeat');
    await peer('contend');
  }
  await owner('retryClose', db);
  await peer('verifyExpiry');
  await owner('verifyExpiry');
  await owner('close');
  await peer('close');
  console.log('PASS F-01a preparation, retention and release', fault);
}
const committed = key();
await owner('seed', committed);
await peer('join', committed, 'complete');
await owner('snapshotFault');
await peer('verifyExpiry');
await owner('close');
await peer('close');
console.log('PASS committed expiry survives snapshot failure without leaked lock');
for (const operation of ['complete','delete']) {
  const db = operation === 'delete' ? saved : key();
  await owner('seed', db);
  await peer('join', db, operation);
  await peer('unsupported');
  await peer('reverse');
  await owner(operation === 'delete' ? 'cancel' : 'fail');
  await peer('contend');
  await owner('repeat');
  await peer('contend');
  await owner('recover');
  await peer('cleanup', db, operation);
  await peer('close');
  console.log('PASS independent tabs', operation);
}
for (const operation of ['complete', 'delete']) {
  const db = key();
  await owner('seed',db);
  await peer('join',db,operation);
  const [seen, changed] = await Promise.all([owner('race'), peer('write')]);
  if (seen === 'busy' && changed === 'busy') throw Error('both clients failed');
  await owner('expired',db);
  await peer('close');
  console.log('PASS simultaneous mismatch and',operation,seen,changed);
}
const edited = key();
await owner('seed',edited);
await peer('join',edited,'complete');
await owner('fail');
await peer('revision',edited);
await owner('recover');
await peer('retained');
await peer('close');
console.log('PASS injected intervening reference revision');
const shared = key();
await owner('seed',shared);
await peer('join',shared,'complete');
const observations = await Promise.all([owner('race'),peer('race')]);
if (!observations.includes('observed')) throw Error('no observer');
await owner('expired',shared);
await peer('close');
console.log('PASS simultaneous observations');
const stale = key();
await owner('seed',stale);
await peer('join',stale,'delete');
await peer('stale');
await owner('close');
await peer('close');
console.log('PASS stale calendar confirmation');
const isolated = key();
await peer('seed', isolated);
await peer('close');
const lost = key();
await owner('seed', lost);
await peer('join', lost, 'complete');
await evaluate(other, `new Promise(ok=>navigator.locks.request('kaizora:today:'+${JSON.stringify(lost)},
  lock=>new Promise(done=>{globalThis.unlock=done;ok(true)})))`);
await peer('deny');
await peer('deny');
await evaluate(other, 'unlock()');
await peer('reverse');
await owner('fail');
await evaluate(other,"document.addEventListener('freeze',()=>globalThis.wasFrozen=true,{once:true})");
await call('Page.setWebLifecycleState',{state:'frozen'},other);
await peer('contend');
await call('Page.setWebLifecycleState',{state:'active'},other);
if (!await evaluate(other,'!!globalThis.wasFrozen')) throw Error('freeze unconfirmed');
console.log('PASS freeze and resume');
await peer('contend');
await evaluate(socket, "import('./synthetic-4c.mjs').then(async m=>{const db=await m.openFixture('"+isolated+"');try{return !!await db.active()}finally{db.close()}})").then(ok=>{if(!ok)throw Error('isolation')});
await call('Target.closeTarget',{targetId});
other.close();
for(let n=0;;n++){
  try { await peer('reverse'); break; }
  catch(e){ if(n>50 || !e.message.includes('unavailable')) throw e; await new Promise(r=>setTimeout(r,50)); }
}
console.log('PASS contention, database isolation and expected loss after owner termination');
await peer('close');
await call('Page.navigate',{url:site});
await new Promise(r=>setTimeout(r,1200));
const probe=await call('Runtime.evaluate',{expression:'('+publicCheck.toString()+')()',awaitPromise:true,returnByValue:true});
if(probe.exceptionDetails)throw Error(probe.exceptionDetails.exception?.description || 'public boundary');
if(probe.result.value!==true)throw Error('Missing public result');
if (errors.length) throw Error('uncaught exception or console error');
console.log('PASS disabled public v1 boundary and console');
console.log('RESTART',JSON.stringify({expiry:saved,creation:{key:createDb,saved:createSaved}}));
await call('Browser.close');
socket.close();
console.log('PASS',answer.result.value,'synthetic checks');
"""


class Loopback(http.server.BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.headers.get("Host") != self.server.address or self.path not in self.server.files:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html" if self.path == "/" else mimetypes.guess_type(self.path)[0] or "application/octet-stream")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(self.server.files[self.path])


def run():
    subprocess.run([os.sys.executable, "-B", str(ROOT / "tools/prepare-pages.py"), "--verify"],
                   cwd=ROOT, check=True)
    with tempfile.TemporaryDirectory(prefix="kaizora-synthetic-") as folder:
        profile = Path(folder) / "profile"
        with (http.server.ThreadingHTTPServer(("127.0.0.1", 0), Loopback) as server,
              http.server.ThreadingHTTPServer(("127.0.0.1", 0), Loopback) as shell):
            shell.address = "127.0.0.1:" + str(shell.server_port)
            folder = ROOT / "dist/cloudflare-pages-2.0.8-review3"
            shell.files = {"/" + name: (folder / name).read_bytes() for name in [*release.SHELL, "sw.js"]}
            shell.files["/"] = shell.files["/index.html"]
            threading.Thread(target=shell.serve_forever, daemon=True).start()
            server.address = "127.0.0.1:" + str(server.server_port)
            server.files = {"/": b'<!doctype html><title>Disposable settings</title>',
                            "/schema.js": (ROOT / "js/data/schema.js").read_bytes()}
            for filename in ["synthetic-4c.mjs", "check-4c.mjs"]:
                server.files["/" + filename] = (ROOT / "tools" / filename).read_bytes()
            threading.Thread(target=server.serve_forever, daemon=True).start()
            restart = ""
            for attempt in range(2):
                browser = subprocess.Popen([CHROME, "--headless=new", "--disable-background-networking",
                                            "--no-first-run", "--remote-debugging-port=0",
                                            "--user-data-dir=" + str(profile), "about:blank"],
                                           stderr=subprocess.DEVNULL)
                try:
                    marker = profile / "DevToolsActivePort"
                    for _ in range(100):
                        if marker.exists():
                            break
                        time.sleep(.1)
                    port = marker.read_text().splitlines()[0]
                    result = subprocess.run(
                        ["node", "--input-type=module", "-e", DRIVER, port,
                         "http://" + server.address + "/", "http://" + shell.address + "/", restart],
                        check=True, timeout=90, stdout=subprocess.PIPE, text=True)
                    for line in result.stdout.splitlines():
                        if line.startswith("RESTART "):
                            restart = line.partition(" ")[2]
                        else:
                            print(line)
                    browser.wait(timeout=15)
                    if marker.exists():
                        marker.unlink()
                finally:
                    if browser.poll() is None:
                        browser.terminate()
                    browser.wait(timeout=15)
                assert restart
            server.shutdown()
            shell.shutdown()


if __name__ == "__main__":
    run()
