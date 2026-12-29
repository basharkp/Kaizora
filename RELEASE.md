# Kaizora release and recovery procedure

Applies equally to Codex and Antigravity. Read AGENTS.md and PLAN.md, check Git,
obtain the scoped implementation approval, and allow only one coding agent to
edit. A release number is an application-file version, not a data-schema version.
Stage 3 is complete for the tested preference, backup, PWA and hosting foundation on release 2.0.7. Cloudflare Pages at https://kaizora.pages.dev/ is primary. GitHub provides version control. GitHub Pages is a preferences-only fallback. Stage 4 is ready for planning and separately approved synthetic-data development. Personal records require privacy verification and separate user acceptance. See [PLAN.md](PLAN.md) for evidence and open checks.

## Production policy from 2026-12-30

Use the verified 33-file manual Pages package for the current release. Keep the old GitHub Pages site available for preferences only. Review publishing triggers before future pushes and isolate deployment or obtain explicit retirement approval before any sensitive release. Require the exact production-origin application controls in [STORAGE.md](STORAGE.md). Future releases need fresh pins, live HTTPS verification and same-origin preservation tests. Preserve the original migration and historical checks below.

## Historical acceptance and Stage 3 boundary (2026-12-25)

The user confirms all nine Stage 2 phone tests passed (9/9, user-reported).
This documentation does not independently establish deployment version/date,
live byte/MIME verification, individual device/browser coverage or actual
screen-reader speech. Real live-to-live update verification remains pending,
including browser/installed-window waiting, activation and record preservation.
Retain all other unverified/environmental/linguistic checks in PLAN.md; Stage 2
is not declared fully complete.

Stage 3 architecture and database/preferences slice are approved in
[STORAGE.md](STORAGE.md). Slice 1 local results are accepted and the export-only
slice's local results are accepted, as are validation/preview slice 3 results.
Atomic restoration plus audit corrections are locally implemented as 2.0.6 for review; Stage 3 remains
incomplete pending user review/device and other recorded gates.
Continue the existing GitHub Pages deployment using
preferences and isolated synthetic test data only. No hosting/provider change,
paid service, new dependency, sensitive collection or automatic publication.
A dedicated hosting/privacy decision is mandatory before sensitive records.

For later approved storage releases, compare canonical synthetic IndexedDB
snapshots before/after complete and rejected updates, cache repair and recovery.
Shell readiness verifies shell files, not record persistence or backup validity.
Keep database and application versions separate; application startup owns reviewed
database upgrades. Worker install/activation/cache repair must never read, migrate
or delete private records. No skipWaiting, clients.claim, forced reload or broad
storage cleanup. A code rollback does not authorise a database downgrade: older
code must refuse incompatible writes and retain data. Database recovery follows
validated preview and confirmed atomic restoration, never Clear site data.
Local synthetic slice-1 tests now cover complete/rejected/waiting updates,
cache repair and unrelated-storage preservation, plus restart/offline preference
persistence. Exact results and limits are in PLAN.md; this is not a live-to-live
or installed-device result, backup validation or a future migration guarantee.

## Prepare and verify a release

1. Finish the approved application changes and review security/privacy, bugs,
   preservation and regressions. Use plain source files; no build or packages.
2. Choose a new numeric `major.minor.patch` version, greater than every published
   version. Never reuse a published version, including when reverting code.
   Reverting needs a new, higher release number. The first Stage 2 draft was
   `2.0.0`; its corrective release is `2.0.1`. The unpublished Stage 3
   preferences candidate was `2.0.2`; the export-only candidate was `2.0.3`;
   the validation/preview candidate was `2.0.4`; restoration was `2.0.5`;
   the audit-correction candidate is `2.0.6`. Read-only public-worker lookup on 2026-12-26 returned `2.0.1`;
   full live verification remains pending.
   Later stages need not change the major number.
3. From the repository root, run:

   ```powershell
   python tools/release.py --write 2.0.6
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
then compares all 30 current candidate shell resources and sw.js itself with the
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
original file bytes. Stage 2 live-byte/MIME verification remains unverified in
this documentation unless separately evidenced; 9/9 phone confirmation and local
tests do not establish it. No publication or live verification is performed here.

During slice 1, a read-only public sw.js lookup returned HTTP 200 and release
2.0.1 to select the new unpublished version; the export slice repeats that lookup
with the same result. Neither lookup verifies all live bytes or MIME types.
The current candidate inventory/local prefix verification covers 30 assets plus
the worker (31 files); it never uploads data or deploys the app.

Export release checks must also exercise prepare/real synthetic download offline,
read-only snapshot integrity, generation time, local/other-tab stale detection,
missed-hint download verification, rapid clicks and URL retirement, storage/file
failures and denied downloads. Confirm exported JSON excludes internal metadata
and debugging/device information. Use ignored private profiles/download directories
and prove generated files are untracked/ignored; never put actual personal backups
in the repository or shell cache. Export never changes stored records. Existing
waiting activation/checksums/cache repair/CSP logic must remain intact. Local
export testing does not pass future import/restore or native-device/live checks.

Restoration release checks additionally cover default preservation, unchecked acknowledgement,
separate exact final review, immutable/single-use proposal binding, transaction-time
identity/mutation/full-record checks, equal-revision conflict refusal, empty/no-op
imports, practical integer headroom, aborted/partial/quota/unavailable writes,
commit-only messages, guarded refresh/recovery, concurrent tabs, repeated clicks,
subsequent saves and actual exported JSON. Compare complete canonical snapshots
after restore across restart, offline use, rejected/complete updates and cache
repair. Never upload fixtures or log imported contents. Local evidence cannot
complete physical-phone, native dialog/assistive technology or real live-to-live
checks; the prior 120.9 ms emulated validation delay remains a phone-testing item.

Audit-correction checks must preserve original independent evidence and compare
2.0.5 reproductions with 2.0.6 retests in separate contexts. Exercise prepare and
download checks already pending when guarded recovery starts, zero factory opens,
wrong/extra singleton rows across all transaction paths, disabled contrast/native
keys, truthful quota/abort/conflict/unknown outcomes, no-ops above write ceilings,
first-error preservation and native trusted Enter Review/Cancel/Confirm. Run the
corrected 33-case fuzz suite (27 escaped characters fit 164 raw token characters;
1e0 is numeric 1), complete unit/browser regressions and verify original evidence
hashes. Preserve numeric JSON semantics, safe bilingual text metadata, intentional
pre-JavaScript fallback, and environmental/clean-device/privacy gates.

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

## Cloudflare Pages Free local preparation and migration review

GitHub retains version control. Keep the existing GitHub Pages site, old installation, worker, records and cache available throughout testing. Freeze the old published release during migration. Review the existing GitHub Pages publishing trigger before any future push so a main-branch change cannot inadvertently replace the fallback. The output restriction below applies to the proposed Cloudflare package. Existing public GitHub content has its own publication boundary.

### Provider and cost checks (2026-12-27)

Cloudflare still documents new Pages projects via dashboard Workers & Pages > Create application > Get started > Drag and drop your files, with a project name and folder. Creation can publish the first upload immediately. Only proceed with separate explicit approval of the project and exact artifact. Confirm Pages Free is offered before proceeding. Stop on unavailable Pages, payment prompts or a different product. Cloudflare recommends Workers for new sites. Direct Upload cannot be converted to Git integration on the same project. Use the stable production project.pages.dev HTTPS hostname exclusively for Kaizora. Avoid branch/hash aliases for installation or real preferences. Keep the project under trusted account control with MFA and recovery access.

Free Pages currently lists 500 builds/month, one concurrent build and 20 minutes/build, 20,000 files/site, 25 MiB/file and a tighter 1,000-file dashboard upload cap. Static delivery includes SSL and advertised unlimited static requests/bandwidth. Recheck before setup. Use manual uploads only, with analytics, content injection, paid products, Functions, Git connection and automatic publishing off. No custom domain needed. Treat production and preview assets as public. Retain known-good release bytes independently of provider retention.

- [Direct Upload creation and restrictions](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [Free limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Pages product](https://www.cloudflare.com/products/pages/)
- [Serving and routing](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Headers](https://developers.cloudflare.com/pages/configuration/headers/)

### Prepare the exact folder locally

Use a trusted, idle checkout of the reviewed release. From the repository root run:

```powershell
python -B tools/release.py --check
python -B tools/prepare-pages.py
python -B tools/prepare-pages.py --verify
```

The build requires an absent dist/cloudflare-pages directory. The folder already prepared for this review needs only --verify. For another build, inspect and move the old output aside outside the upload tree first. Never merge or upload a failed/partial build. Keep the tree free of concurrent edits during preparation and verify immediately before any authorised dashboard selection. Select only dist/cloudflare-pages with index.html at its root. Never select dist or the repository. The tool has no network or upload step.

The pinned 2.0.7 candidate worker authenticates the reviewed path list against its local SHA-256 pin. Its 30 entries are cross-checked with release.check(), then copied byte-for-byte with sw.js and the separately pinned deploy/cloudflare/_headers and 404.html. Review new pins against approved release bytes for every subsequent release or control change. Never automatically trust regenerated pins. No directory-wide copy, dependencies, source maps, docs, tools, fixtures, backups or hidden Git content. Unknown/missing entries in asset folders, host controls or output, unsafe paths, links/reparse points, hard-linked files or different bytes fail verification. Other repository material stays outside the copy boundary. A malicious local writer with control of the verifier or approved files remains a trusted-device risk.

### Release 2.0.7 hosting correction and acceptance gate (2026-12-28)

Historical candidate review. Production acceptance is recorded above. GitHub Pages 2.0.6 is the fallback. The user's initial Cloudflare 2.0.6 test deployment served correct home bytes at / but returned HTTP 308 Location / at /index.html. The manifest lacked Content-Type. Both responses prevented a complete verified offline copy. The existing 404.html continues to suppress SPA fallback.

The logical index.html inventory key and checksum still identify the reviewed HTML. Installation and repair fetch the exact registration base directory URL and store the validated response under the logical key. The worker validates that same response URL on cache reads. Every other asset retains its exact scoped URL. The verifier applies the same mapping, includes sw.js and refuses redirects immediately. Require a single accepted MIME header and status 200 with exact bytes. For the manifest, the reviewed static rule detaches any prior Content-Type and sets application/manifest+json once. Check the actual network response for exactly one field before migration. See [Pages header ordering](https://developers.cloudflare.com/pages/configuration/headers/).

Before cutover, individually probe / and /index.html with redirects disabled. Record the host-specific /index.html response separately. The required HTML network URL is the directory itself. A redirect on any required network URL blocks acceptance. Only after explicit approval, test the production root with the existing release verifier and inspect the first response of every required URL. Require genuine HTTP 404 for missing JS, icons, private paths, backup names, .git/config, .env, PLAN.md and tools/release.py. Check these with fresh network requests outside worker control. Check the custom error body, HTTPS, correct MIME including manifest/worker, no HTML or JS transformation, and all 31 exact application bytes. Verify _headers is consumed as configuration. Confirm the restrictive CSP including frame-ancestors, framing denial, nosniff, no-referrer, denied camera/microphone/location, removed wildcard CORS and revalidation on mutable files. Check for conflicting defaults and stale edge responses. Retain existing meta/recovery CSP. Confirm offline cached document headers and recovery policy separately. No broad worker scope override or automatic activation.

Local checks passed 30 inventory checks and 31 strict file comparisons each at / and /Kaizora/ with a simulated 308 on direct index.html. The local fixture applied the manifest header explicitly and served a single application/manifest+json field. The verifier rejected eight fault cases per path including redirects, altered HTML, wrong/absent/duplicate MIME and missing worker. Chrome passed seven synthetic PWA groups on each path including offline restart, export, cache repair, waiting activation and IndexedDB preservation. Root Chrome also rejected five defective installations. See PLAN.md for scope.

TLS investigation of the existing Cloudflare test endpoint found Python default HTTPS verification failure (expired certificate, OpenSSL code 10). Windows curl verified HTTPS with a local security-software issuer. Python validated the existing GitHub endpoint. The failing certificate chain member is unresolved. Repeat with the stock verifier on a clean, correctly timed device with current trusted certificates. Keep normal TLS and device protections enabled. Stop on certificate errors. After separate publication approval require the command below to pass against the exact reviewed candidate, plus the header and browser checks above.

```powershell
python -B tools/release.py --verify-url https://kaizora.pages.dev/
```

### Migration acceptance and fallback

1. Verify production hostname, manifest id/start/scope and worker scope at /, installation icons and offline readiness. Use isolated synthetic data for initial cross-origin tests. Check clean-device CSP/console/network and no outgoing backup data. Test both languages/themes, touch, enlarged text, keyboard and screen-reader feedback at phone width.
2. Identify the old installed app by origin. Finish saves, pause edits and export current preferences. Check the unencrypted file exists and validates locally. Keep it private outside the repository. Preserve both installations. A new origin has independent IndexedDB, caches and worker registration.
3. Install from the canonical production URL. In the new installed context inspect saved settings first and back up any existing target. Validate the source file, compare values, and use the explicit review and confirmation flow only for intended changes. Retain matching no-ops and equal-revision conflict refusal. Stop on a conflict, stale comparison or uncertain outcome. Never clear storage or transfer internal metadata.
4. Confirm committed preferences after restart and cold offline opening, navigation, subsequent save and another verified export. Exercise offline synthetic restore, cancellation, malformed input and multi-tab preservation in isolated contexts. Verify the original installation still works. Require user phone acceptance before switching the authoritative copy. Keep edits on one origin at a time.
5. On failure, use the intact GitHub Pages installation and retain backups. If the new app received edits, export and reconcile them explicitly first. A hosting rollback changes served code only. Never downgrade storage, discard records or assume automatic sync. Retiring GitHub Pages or deleting either installation requires separate approval.
6. At the next separately approved real release on the same origin, check waiting with multiple clients, activation after closure, offline readiness and exact preference preservation. Origin migration cannot satisfy this outstanding requirement. Keep sensitive data blocked until the dedicated-origin, account/device, backup and privacy review has passed.
