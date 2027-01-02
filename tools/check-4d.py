"""Run with python -B tools/check-4d.py using installed Chrome and Node 22+."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from importlib import import_module
from pathlib import Path
import http.server
import json
import re
import subprocess
import sys
import tempfile
import time

import release

baseline = import_module("check-4c")
ROOT = baseline.ROOT
FALLBACK = "d8bf6bbab259d0aa5d3475f4ba5a31d5cad5b608"
FIXTURE = (
    "check-4d.html", "check-4d.mjs", "synthetic-4c.mjs",
    "synthetic-4d-backup.mjs", "synthetic-4d-parser-worker.mjs",
)

DRIVER = """
import fs from 'node:fs/promises';
import path from 'node:path';

const [port, site, publicSite, downloads] = process.argv.slice(2);
const tools = 'http://127.0.0.1:' + port;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const check = (ok, label) => { if (!ok) throw Error(label); };
const errors = [];
const requests = [];
async function until(test, label) {
  for (let attempt = 0; attempt < 200; attempt++) {
    const value = await test();
    if (value) return value;
    await pause(25);
  }
  throw Error('Timed out: ' + label);
}

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once:true });
    ws.addEventListener('error', reject, { once:true });
  });
  let id = 0;
  const pending = new Map();
  const traffic = new Map();
  ws.addEventListener('message', event => {
    const msg = JSON.parse(event.data);
    const entry = pending.get(msg.id);
    if (entry) {
      pending.delete(msg.id);
      if (msg.error) entry.reject(Error(msg.error.message));
      else entry.resolve(msg.result);
    }
    if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.text);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push('console.error');
    if (msg.method === 'Network.requestWillBeSent') {
      const { requestId, documentURL, request } = msg.params;
      const entry = { url:request.url, documentURL, outcome:'observed' };
      requests.push(entry);
      traffic.set(requestId, entry);
    }
    if (msg.method === 'Network.responseReceived' || msg.method === 'Network.loadingFailed') {
      const entry = traffic.get(msg.params.requestId);
      if (entry) entry.outcome = msg.params.response ? 'HTTP ' + msg.params.response.status
        : msg.params.blockedReason || msg.params.errorText;
    }
  });
  return {
    call(method, params = {}) {
      const next = ++id;
      const result = Promise.withResolvers();
      pending.set(next, result);
      ws.send(JSON.stringify({ id:next, method, params }));
      return result.promise;
    },
    close: () => ws.close(),
  };
}

const debuggerInfo = await (await fetch(tools + '/json/version')).json();
const browser = await connect(debuggerInfo.webSocketDebuggerUrl);
async function tab(url) {
  const { targetId } = await browser.call('Target.createTarget', { url:'about:blank' });
  const target = await until(async () => (await (await fetch(tools + '/json/list')).json())
    .find(item => item.id === targetId), 'debug target');
  const page = await connect(target.webSocketDebuggerUrl);
  await page.call('Runtime.enable');
  await page.call('Network.enable');
  await page.call('Page.enable');
  await page.call('Page.navigate', { url });
  await until(() => evaluate(page, 'location.href === ' + JSON.stringify(url) + ' && document.readyState === "complete"').catch(() => false), url);
  return page;
}
async function evaluate(page, expression) {
  const reply = await page.call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (reply.exceptionDetails) throw Error(reply.exceptionDetails.exception?.description || reply.exceptionDetails.text);
  return reply.result.value;
}
async function state(page, id, expected) {
  const query = 'document.getElementById(' + JSON.stringify(id) + ')';
  try { return await until(() => evaluate(page, query + '?.dataset.state === ' + JSON.stringify(expected)), id + ' ' + expected); }
  catch (error) {
    throw Error(error.message + '. Actual: ' + await evaluate(page, query + '?.textContent'));
  }
}
async function select(page, filename) {
  const { root } = await page.call('DOM.getDocument');
  const { nodeId } = await page.call('DOM.querySelector', { nodeId:root.nodeId, selector:'#file' });
  await page.call('DOM.setFileInputFiles', { nodeId, files:[filename] });
}
const click = (page, id) => evaluate(page, 'document.getElementById(' + JSON.stringify(id) + ').click()');
async function tap(page, id) {
  const box = await evaluate(page, '(() => { const el = document.getElementById(' + JSON.stringify(id)
    + '); el.scrollIntoView({block:"center"}); const r = el.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2] })()');
  await page.call('Input.dispatchMouseEvent', { type:'mousePressed', x:box[0], y:box[1], button:'left', clickCount:1 });
  await page.call('Input.dispatchMouseEvent', { type:'mouseReleased', x:box[0], y:box[1], button:'left', clickCount:1 });
}
async function network(page, offline) {
  await page.call('Network.emulateNetworkConditions', { offline, latency:0, downloadThroughput:-1, uploadThroughput:-1 });
}

async function layouts(page) {
  for (const width of [320, 390]) {
    await page.call('Emulation.setDeviceMetricsOverride', { width, height:844, deviceScaleFactor:2, mobile:true });
    for (const scale of [100, 200]) {
      const layout = await evaluate(page, '(() => { document.documentElement.style.fontSize="' + scale
        + '%"; return document.documentElement.scrollWidth<=innerWidth && document.documentElement.lang==="en"'
        + ' && [...document.querySelectorAll("button")].every(el=>el.getBoundingClientRect().height>=44) })()');
      check(layout, 'layout at ' + width + ' CSS px and ' + scale + '% text');
    }
  }
  await evaluate(page, 'document.documentElement.style.fontSize=""');
}
const page = await tab(site);
await until(() => evaluate(page, 'document.querySelector("#choose").getAttribute("aria-disabled")==="false"'), 'resident worker');
await evaluate(page, 'import("./check-4d.mjs").then(m=>m.demo).then(()=>true)');
await layouts(page);
await evaluate(page, 'document.body.focus()');
await page.call('Input.dispatchKeyEvent', { type:'keyDown', key:'Tab', code:'Tab', windowsVirtualKeyCode:9 });
await page.call('Input.dispatchKeyEvent', { type:'keyUp', key:'Tab', code:'Tab', windowsVirtualKeyCode:9 });
check(await evaluate(page, 'document.activeElement.id === "prepare" && getComputedStyle(document.activeElement).outlineStyle !== "none"'), 'first keyboard focus and visual focus');
await page.call('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13,
  text:String.fromCharCode(13), unmodifiedText:String.fromCharCode(13) });
await page.call('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
await state(page, 'export-status', 'prepared');
const tree = await page.call('Accessibility.getFullAXTree');
check(tree.nodes.some(node => node.role?.value === 'button' && node.name?.value === 'Choose backup file')
  && tree.nodes.filter(node => !node.ignored && node.role?.value === 'status').length >= 3, 'button name and live statuses in AX tree');
await browser.call('Browser.setDownloadBehavior', { behavior:'allow', downloadPath:downloads });
await tap(page, 'download');
await state(page, 'export-status', 'requested');
const file = path.join(downloads, 'kaizora-synthetic-format-2.backup.json');
const content = await until(() => fs.readFile(file, 'utf8').catch(() => undefined), 'actual Chrome download');
const downloaded = JSON.parse(content);
check(downloaded.recordCounts.total === 4 && downloaded.records.preferences[0].language === 'ml'
  && downloaded.records.tasks.some(row => row.title.includes('വായിക്കുക')), 'actual downloaded file fields');
await select(page, file);
await state(page, 'compare-status', 'ready');
check(await evaluate(page, 'document.querySelector("#compare-details").textContent.includes("2 identical")'), 'download reselected and compared');
await layouts(page);

const bad = path.join(downloads, 'invalid.json');
const slow = path.join(downloads, 'padded.json');
await fs.writeFile(bad, '{"formatVersion":3}');
await fs.writeFile(slow, content + ' '.repeat(5242880 - Buffer.byteLength(content)));
await select(page, bad);
await state(page, 'file-status', 'rejected');
check(await evaluate(page, 'document.querySelector("#compare-details").hidden'), 'rejection cleared comparison');
await select(page, slow);
await click(page, 'clear');
await state(page, 'file-status', 'idle');
await select(page, slow);
await select(page, file);
await state(page, 'compare-status', 'ready');
await evaluate(page, 'document.getElementById("file").dispatchEvent(new Event("cancel"))');
check(await evaluate(page, 'document.querySelector("#file-status").textContent === "File selection cancelled." && document.querySelector("#compare-details").hidden'), 'picker cancellation path');
await select(page, file);
await state(page, 'compare-status', 'ready');
console.log('PASS real download and file reselection, keyboard operation, live statuses, 320/390 CSS px at 100/200% text');

const firstFile = path.join(downloads, 'online.backup.json');
await fs.rename(file, firstFile);
await network(page, true);
await click(page, 'clear');
await select(page, firstFile);
await state(page, 'compare-status', 'ready');
await click(page, 'prepare');
await state(page, 'export-status', 'prepared');
await tap(page, 'download');
await state(page, 'export-status', 'requested');
await until(() => fs.readFile(file).catch(() => undefined), 'offline capture');
await network(page, false);
console.log('PASS loaded fixture offline: preparation, actual browser download and local file comparison');

const name = await evaluate(page, 'import("./check-4d.mjs").then(async m => (await m.demo).name)');
const peer = await tab(site + 'peer.html');
await click(page, 'prepare');
await state(page, 'export-status', 'prepared');
await evaluate(peer, 'import("./check-4d.mjs").then(m=>m.peerEdit(' + JSON.stringify(name) + '))');
await click(page, 'download');
await state(page, 'export-status', 'stale');
await click(page, 'refresh');
await state(page, 'compare-status', 'ready');
await evaluate(peer, 'import("./check-4d.mjs").then(m=>m.peerEdit(' + JSON.stringify(name) + ',true))');
await state(page, 'compare-status', 'stale');
check(await evaluate(page, 'document.querySelector("#compare-details").hidden'), 'peer invalidation has no stale detail');
await click(page, 'refresh');
await state(page, 'compare-status', 'ready');
await evaluate(peer, 'import("./check-4d.mjs").then(m=>m.peerEdit(' + JSON.stringify(name) + '))');
await evaluate(page, 'window.dispatchEvent(new Event("focus"))');
await state(page, 'compare-status', 'stale');
console.log('PASS independent peer: missed hint still blocks stale download and payload-free hint invalidates preview');

await click(page, 'prepare');
await state(page, 'export-status', 'prepared');
const namesBefore = await fs.readdir(downloads);
await evaluate(page, 'window.fixtureAnchorClick = HTMLAnchorElement.prototype.click;'
  + 'HTMLAnchorElement.prototype.click = () => { throw Error("injected dispatch failure"); }');
await click(page, 'download');
await state(page, 'export-status', 'unknown');
await evaluate(page, 'HTMLAnchorElement.prototype.click = window.fixtureAnchorClick; delete window.fixtureAnchorClick');
await click(page, 'download');
check(JSON.stringify(await fs.readdir(downloads)) === JSON.stringify(namesBefore), 'unknown dispatch did not retry');
console.log('PASS unknown download acknowledgement requires a fresh explicit request');

const initialHeap = await peer.call('Runtime.getHeapUsage');
const stats = await evaluate(peer, 'import("./check-4d.mjs").then(m=>m.exercise())');
const finalHeap = await peer.call('Runtime.getHeapUsage');
for (const group of stats.groups) console.log('PASS ' + group);
console.log(JSON.stringify({ ...stats, groups:stats.groups.length,
  testTabHeapBefore:initialHeap.usedSize, testTabHeapAfter:finalHeap.usedSize }));

async function publicCheck() {
  const check = (ok, label) => { if (!ok) throw Error(label); };
  const wait = async selector => {
    for (let attempt = 0; attempt < 150; attempt++) {
      if (document.querySelector(selector)) return;
      await new Promise(resolve => setTimeout(resolve, 30));
    }
    throw Error(selector);
  };
  const backup = await import('./js/data/backup.js');
  const settings = await import('./js/data/preferences.js');
  for (const language of ['ml', 'en']) {
    const selector = document.querySelector('#language');
    selector.value = language;
    selector.dispatchEvent(new Event('change'));
    await wait('#settings-status[data-state="saved"]');
    check((await settings.readExistingPreferences()).record.language === language, 'saved language');
    const file = await backup.prepareBackup();
    const text = await file.blob.text();
    const data = JSON.parse(text);
    check(data.formatVersion === 1 && data.schemaVersions.database === 1 && data.records.preferences[0].language === language,
      'preferences format 1 export');
    check((await backup.validateBackupText(text)).records.preferences[0].language === language, 'format 1 validation');
    const transfer = new DataTransfer();
    const incoming = structuredClone(data);
    incoming.records.preferences[0].language = 'ml';
    incoming.records.preferences[0].revision = 15;
    transfer.items.add(new File([JSON.stringify(incoming)], 'synthetic-format-1.json', { type:'application/json' }));
    const input = document.querySelector('#preview-file');
    input.files = transfer.files;
    input.dispatchEvent(new Event('change'));
    await wait('#preview-status[data-state="ready"]');
    check([...document.querySelectorAll('#preview-comparison span[lang="ml"]')]
      .some(node => node.innerText === 'മലയാളം' && node.getClientRects().length), 'visible Malayalam preview label');
    check((await settings.readExistingPreferences()).record.language === language, 'preview preserved preference');
    await backup.validateBackupText(text.replace('"formatVersion": 1', '"formatVersion": 2')).then(
      () => { throw Error('format 2 reached format 1 validator'); }, () => {});
  }
  return true;
}

for (const url of [publicSite, publicSite + 'Kaizora/']) {
  const response = await fetch(url + 'check-4d.html');
  check(response.status === 404, 'fixture excluded from public origin ' + url);
  const publicPage = await tab(url);
  await until(() => evaluate(publicPage, 'document.querySelector("#settings-status")?.dataset.state === "saved"'
    + ' || document.querySelector("#settings-status")?.dataset.state === "ready"'
    + ' || (document.querySelector("#language") && !document.querySelector("#language").disabled)'),
    'public preferences initialised');
  check(await evaluate(publicPage, '(' + publicCheck + ')()'), 'public settings and format 1 preview');
  publicPage.close();
}
for (const url of [site, publicSite, publicSite + 'Kaizora/']) {
  check((await fetch(url + 'tools/check-4d.mjs')).status === 404, 'tools path is excluded');
}
const external = requests.filter(({ url }) => !url.startsWith(site) && !url.startsWith(publicSite)
  && !url.startsWith('blob:' + site.slice(0,-1)));
// Track the already documented endpoint injection separately. Unexpected
// origins still fail, and any endpoint observation keeps the clean check open.
const endpoint = 'gc.kis.v2.scr.kaspersky-labs.com';
const injected = external.filter(({ url }) => new URL(url).hostname === endpoint);
const unknown = external.filter(({ url }) => new URL(url).hostname !== endpoint);
check(!unknown.length, 'unexpected request origins: ' + [...new Set(unknown.map(({ url }) => {
  const parsed = new URL(url);
  return parsed.host || parsed.protocol;
}))].join(', '));
check(errors.length === 0, 'browser console: ' + errors.join(', '));
console.log('PASS exact public 2.0.8 and fallback 2.0.7: format-1 export and preview, English and Malayalam stored preferences, exclusion and console');
if (injected.length) {
  const details = injected.map(({ documentURL, outcome }) => (documentURL.startsWith(site) ? 'fixture' : 'public copy') + ': ' + outcome);
  console.log('OPEN H-01: ' + injected.length + ' observed requests to ' + endpoint + ' (' + details.join(', ') + ')');
} else console.log('PASS no external requests observed in the monitored tabs; clean-device H-01 review remains open');
await browser.call('Browser.close');
browser.close();
page.close();
peer.close();
"""


def fallback_files():
    def blob(name):
        return subprocess.check_output(["git", "show", f"{FALLBACK}:{name}"], cwd=ROOT)

    worker = blob("sw.js")
    assert sha256(worker).hexdigest() == "cdcbc15cbd03cef60917cc650b312a9d8eee1db5364875fcd1464a3f52392bcf"
    inventory = json.loads(re.search(rb"const ASSETS = (\{.*?\});", worker, re.S).group(1))
    names = subprocess.check_output(["git", "ls-tree", "-r", "--name-only", FALLBACK], cwd=ROOT).decode().splitlines()
    assert set(names) == {*inventory, "sw.js", ".nojekyll"} and len(names) == 32
    files = {"/Kaizora/sw.js": worker}
    for name, digest in inventory.items():
        content = blob(name)
        assert sha256(content).hexdigest() == digest
        files["/Kaizora/" + name] = content
    assert blob(".nojekyll") == b""
    files["/Kaizora/"] = files["/Kaizora/index.html"]
    return files


class Loopback(baseline.Loopback):
    def end_headers(self):
        if self.server.synthetic:
            self.send_header("Content-Security-Policy", "default-src 'none'; script-src 'self'; worker-src 'self'; "
                             "style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
        super().end_headers()

    def do_GET(self):
        # The baseline server has an explicit root MIME override. This instance
        # also serves the fallback directory URL.
        if self.path != "/Kaizora/":
            return super().do_GET()
        if self.headers.get("Host") != self.server.address or self.path not in self.server.files:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(self.server.files[self.path])


def run():
    subprocess.run([sys.executable, "-B", str(ROOT / "tools/prepare-pages.py"), "--verify"], cwd=ROOT, check=True)
    fallback = fallback_files()
    print("PASS local fallback inventory, 30 checksums and worker pin", flush=True)
    with tempfile.TemporaryDirectory(prefix="kaizora-4d-") as temp, ThreadPoolExecutor(2) as pool:
        temp = Path(temp)
        downloads = temp / "downloads"
        downloads.mkdir()
        profile = temp / "profile"
        with (http.server.ThreadingHTTPServer(("127.0.0.1", 0), Loopback) as fixture,
              http.server.ThreadingHTTPServer(("127.0.0.1", 0), Loopback) as public):
            for server in (fixture, public):
                server.address = "127.0.0.1:" + str(server.server_port)
                server.synthetic = server is fixture
            folder = ROOT / "dist/cloudflare-pages-2.0.8-review3"
            public.files = {"/" + name: (folder / name).read_bytes() for name in [*release.SHELL, "sw.js"]}
            public.files.update(fallback)
            public.files["/"] = public.files["/index.html"]
            fixture.files = {"/" + name: (ROOT / "tools" / name).read_bytes() for name in FIXTURE}
            fixture.files["/"] = fixture.files["/check-4d.html"]
            fixture.files["/peer.html"] = b"<!doctype html><title>Disposable peer</title>"
            fixture.files["/schema.js"] = (ROOT / "js/data/schema.js").read_bytes()
            jobs = [pool.submit(server.serve_forever) for server in (fixture, public)]
            chrome = None
            try:
                chrome = subprocess.Popen([baseline.CHROME, "--headless=new", "--disable-background-networking",
                                           "--no-first-run", "--remote-debugging-port=0",
                                           "--user-data-dir=" + str(profile), "about:blank"],
                                          stderr=subprocess.DEVNULL)
                marker = profile / "DevToolsActivePort"
                for _ in range(150):
                    if marker.exists() or chrome.poll() is not None:
                        break
                    time.sleep(.1)
                if not marker.exists():
                    raise RuntimeError("Disposable Chrome did not start")
                port = marker.read_text(encoding="ascii").splitlines()[0]
                driver = temp / "driver.mjs"
                driver.write_text(DRIVER, encoding="utf-8")
                subprocess.run(["node", str(driver), port,
                                "http://" + fixture.address + "/", "http://" + public.address + "/", str(downloads)],
                               check=True, timeout=150)
                chrome.wait(timeout=15)
            finally:
                if chrome is not None and chrome.poll() is None:
                    chrome.terminate()
                    chrome.wait(timeout=15)
                for server in (fixture, public):
                    server.shutdown()
                for job in jobs:
                    job.result()


if __name__ == "__main__":
    run()
