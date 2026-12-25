# Kaizora release and recovery procedure

Applies equally to Codex and Antigravity. Read AGENTS.md and PLAN.md, check Git,
obtain the scoped implementation approval, and allow only one coding agent to
edit. A release number is an application-file version, not a data-schema version.
No record migrations or Stage 3 storage are implemented here.

## Prepare and verify a release

1. Finish the approved application changes and review security/privacy, bugs,
   preservation and regressions. Use plain source files; no build or packages.
2. Choose a new numeric `major.minor.patch` version, greater than every published
   version. Never reuse a published version, including when reverting code.
   Reverting needs a new, higher release number. The first Stage 2 draft was
   `2.0.0`; the approved corrective draft is `2.0.1`. Later stages do not have
   to change the major number.
3. From the repository root, run:

   ```powershell
   python tools/release.py --write 2.0.1
   python tools/release.py --check
   ```

   Substitute the intended new version. `--write` stamps the HTML release meta,
   `APP_RELEASE` in js/pwa.js, and the generated block in sw.js. It hashes the
   final HTML/application files after stamping, using exact SHA-256 file bytes.
   It refuses a version at or below Git HEAD's worker version. An unpublished
   working draft can be regenerated while HEAD still contains an older version.
   This guard does not search all tags/history or remote publications: both
   agents must still establish the highest published version before choosing one.
   Neither command changes Git history or publishes anything.
4. Inspect the inventory diff: it must include index.html, manifest.webmanifest,
   every application JS/CSS file and local SVG/PNG asset, including **both**
   languages and all installation icons. The worker is self-contained and is
   deliberately outside its own inventory to avoid a circular checksum.
   Only the generated block is automatic; review changes to worker logic normally.
5. Run `--check` after any further edit to a cached file. A stale checksum is a
   failed check, not permission to weaken validation. Regenerate the unpublished
   draft and repeat affected tests. Documentation-only changes outside the shell
   inventory do not need an application-version bump.
6. Test under `/Kaizora/` in the isolated local environment. Test initial caching,
   controlled-version readiness, cold offline use, both languages, updates,
   failure/interruption, multiple tabs, eviction and recovery. Check console/CSP,
   scope, layouts and storage sentinels. Record actual/pending results in PLAN.md.
7. Review the complete diff and obtain review/publication approval. Do not commit,
   push or deploy automatically. Publish the complete source release together;
   never deliberately publish only the HTML, worker or dictionary subset.

The utility uses Python's standard library only. It is a maintenance/verification
command, not a runtime requirement or an application build step. SHA-256 here
detects incompatible/stale bytes; this is not code signing or protection against
someone who can replace both source files and the worker inventory.

## Verify GitHub Pages bytes after separately approved publication

Keep the root `.nojekyll` file so branch-based Pages hosting serves the static
files without Jekyll processing. Do not add minification, templating or asset
rewriting to a future Pages workflow without reviewing the release procedure.

```powershell
python tools/release.py --verify-url https://basharkp.github.io/Kaizora/
```

This first checks local metadata, hashes, manifest paths and icon headers/dimensions,
then compares all 25 shell resources and sw.js itself with the
published responses. It requires HTTP 200, no redirect, matching bytes and the
same Content-Type rules as the worker, including the worker script itself;
compression transfer details do not authorise changing the decoded asset bytes.
Only public URLs are requested. It does not deploy or upload local files.
`.nojekyll` is checked locally as a hosting control file; its public availability
is not an application requirement.

MIME base types are trimmed, lowercased and checked without parameters. Missing
or incorrect types fail verification even when all bytes match. Accepted values:
HTML `text/html`; CSS `text/css`; SVG `image/svg+xml`; PNG `image/png`;
JavaScript `text/javascript` or `application/javascript`; manifest
`application/manifest+json` or `application/json`. When introducing an asset type,
update both tools/release.py and sw.js and rerun parity/HTTP checks. No external
MIME dependency or additional runtime resource is used.

Icon references must be local repository-relative PNG paths without URL schemes,
hosts, query/fragment components, backslashes or traversal. Paths are resolved
before reading, and icon/inventory files cannot escape the repository through
symlinks/junctions. PNG checks require the signature, complete 33-byte IHDR
header, correct chunk type/length and positive declared dimensions matching the
manifest. This is header validation, not a full PNG decoder or CRC/pixel audit;
retain browser icon rendering checks for changed images.

If verification fails, retain the previous working release, investigate and retry
after Pages/CDN propagation. Do not mark deployment validation passed. A worker
also rejects missing, redirected, wrong-type or checksum-mismatched shell files.
The existing Stage 1 publication was independently verified to preserve all 17
original file bytes. Stage 2 live-byte verification remains pending until its
separately approved publication; local tests cannot establish that future result.

For local byte verification, substitute the local repository-prefix URL:

```powershell
python tools/release.py --verify-url http://127.0.0.1:4183/Kaizora/
```

## Cache ownership, updates and readiness

- Registration URL stays `./sw.js`, scope `./`; production scope is `/Kaizora/`.
  No `Service-Worker-Allowed` broadening or root-origin registration.
- Cache name: `kaizora-shell:<encoded scope pathname>:<release>`. Only exact
  numeric release names for this scope are eligible for cleanup. Unknown names,
  other scopes and non-shell stores are never deleted.
- All shell files are required. Installation settles every download before
  rejecting/cleaning an incomplete candidate; it never changes the active cache.
- Controlled navigation/assets use a single release. There is no opportunistic
  newer-network fallback for a missing script, dictionary or stylesheet.
- A replacement waits until all old Kaizora tabs/windows close. No skipWaiting,
  clients.claim or automatic reload. Reloading one of several tabs is insufficient.
- Activation verifies the new cache before pruning older owned releases. The
  newest previous release is retained. No arbitrary rollback selector is provided;
  a faulty complete release requires a separately approved corrective release.
- Readiness compares HTML, application module and responding controlling-worker
  versions and verifies every cached file. A first uncontrolled page says the
  copy is saved, not that this page is verified. Readiness is a check at that
  moment; browsers can subsequently evict files. Rechecks occur on reopening,
  foregrounding, connectivity changes and the visible check/repair control.
- With an existing registration, shell foreground checks verify cached state without requesting a worker update or
  repairing files. Explicit Check / repair requests can check for updates at any
  time. Shell reconnection checks/repairs use a 15-minute per-tab in-memory update cooldown;
  register() already initiates an initial browser update check. There is no
  polling timer or persistent setting. Browsers may independently check workers
  during navigation according to their own lifecycle.
- Actual repairs broadcast scoped CACHE_DAMAGED / CACHE_REPAIRED hints to this
  worker's controlled Kaizora entry pages only. CHECK and unchanged REPAIR emit
  no repair-success messages. Each recipient accepts only its controller's
  message and performs a fresh read-only full-cache/release check before ready.
  Notifications invalidate stale in-flight results; queued checks coalesce and
  never automatically trigger another repair. A notification is not readiness.

## Recovery without clearing site data

1. If the app is open and the offline copy is damaged, reconnect and use
   **Check / repair offline access**. Reconnection also triggers a check/repair.
2. The worker downloads missing/invalid files only if they match its release.
   It never fills old-release gaps using newer incompatible files.
3. If reopening finds an incomplete/evicted cache, the worker provides a small
   independent bilingual recovery document. Its two reserved virtual resources,
   `pwa-recovery.js` and `pwa-recovery.css`, are supplied directly by that worker;
   do not create real application files with those names. They do not require a
   surviving app cache and are never cached as personal data.
4. Reconnect and choose Retry. Reconnection also attempts recovery, without
   reloading the document. After repair, choose Reopen yourself.
   With JavaScript enabled, Reopen retains an exact existing shell route
   (`#home`, `#tasks`, `#focus`, `#wishlist`, `#bucket-list`, `#prayer`,
   `#motivation`) through the URL API; other fragments fall back safely to Home.
   Its explicit click reloads even if the target URL matches the recovery page.
   Keep this allowlist aligned with future approved shell-route additions.
5. If the server has a newer release and the old bytes cannot be recovered, the
   recovery document checks for the new worker and explains closing **all**
   Kaizora tabs/installed windows. Close them and reopen online. The complete new
   worker can activate naturally. A failed update leaves the recovery screen
   available for retry. Never clear browser/site data to update.

If a browser also removes the registration, online reopening loads the website
and registers/caches again. If offline with neither files nor registration, the
browser's own offline page is unavoidable. Persistent storage restrictions can
prevent recovery until the browser permits caching; the website remains usable
online. Installation does not imply permanent retention or cross-browser/device
sync. Cache operations never read, migrate or delete personal records.

Recovery uses system light/dark CSS and explicit Malayalam language metadata in
static controls/status and dynamic messages. Installation outcomes remain visible
outside collapsed help in a polite live region. The update live region stays in
the DOM while empty; unchanged status text is not rewritten unnecessarily.
These structural checks do not substitute for native-device or screen-reader
speech tests, which remain publication/release gates as documented in PLAN.md.

## CSP and hosting boundary

The HTML's early enforcing CSP permits only required same-origin resources, no
inline script/handlers/styles or eval, and disables forms, base URLs and embedded
objects. The recovery document receives its own restrictive CSP response header
from the worker. The navigation-height CSSOM property update remains intentional
and must be retested on supported engines, rather than enabling unsafe-inline.

Normal GitHub Pages content cannot set arbitrary response headers. Meta CSP has
no report-only mode, cannot enforce frame-ancestors, and only applies after the
meta element. It does not set the worker's CSP: worker URLs/fetches/messages must
also be explicitly allowlisted. Same-origin permission covers the host origin,
not only this repository. Worker scope/cache names are not security isolation
from other same-origin sites, extensions or privileged device software. Future
private-data stages must review this hosting boundary before collecting records.
