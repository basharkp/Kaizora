# Kaizora release and recovery procedure

Applies equally to Codex and Antigravity. Read AGENTS.md and PLAN.md, check Git,
obtain the scoped implementation approval, and allow only one coding agent to
edit. A release number is an application-file version, not a data-schema version.
Stage 3 is complete for the tested preference, backup, PWA and hosting foundation on release 2.0.7. Cloudflare Pages at https://kaizora.pages.dev/ is primary. GitHub provides version control. GitHub Pages is a preferences-only fallback. Stage 4 architecture is approved. Slice 4A is complete for verified publishing isolation. Slice 4B is complete for the tested disabled release only. Slice 4C is complete for the independently verified non-shipping synthetic IndexedDB v2 foundation. No real installation upgrade is approved. Personal access is disabled everywhere. See [PLAN.md](PLAN.md) for the approval gates.

The owner accepted the independent Slice 4C result within the tested synthetic scope, with capacity and recovery requirements carried forward. The tools remain excluded from deployable packages. This closeout authorises neither a release nor any real installation upgrade. Cloudflare remains on disabled 2.0.8 with IndexedDB v1 and GitHub Pages remains on protected 2.0.7. See the [closeout record](PLAN.md#slice-4c-closeout).

## Focused 4C corrective verification

For F-01a require separate-tab preparation and retention runs for notification and listener faults, plus committed snapshot failure. Inject the second resolver factory exception without quota injection. Confirm zero calendar reads, zero transactions and an identical snapshot on failed setup. After an actual locked mismatch require immediate peer refusal across repeated failed retries. Verify one durable expiry, no command replay and fresh access by both tabs. See [storage contract](STORAGE.md).

Repeat the disposable driver below for F-01 through F-05. Expect 176 single-document checks, separate Chrome tab and lifecycle results, a disabled-shell result and committed expiry after a second Chrome launch. Keep both launches on the same disposable profile and loopback port. Require real Web Locks and independently loaded pages. Simulate calendar and quota only in fixture code. Confirm the freeze event, contention before observation, reference cleanup, rollback, controlled retry and the documented loss on owner termination. Check the reviewed package before and after, plus the 2.0.7 fallback and prior evidence. Preserve existing public pins. Quota and late transaction errors are controlled injections. A synthetic counter or byte estimate never authorises production recovery. [Review results and limitations](PLAN.md)

## 4C non-shipping test boundary

Run python -B tools/check-4c.py with existing Chrome and Node 22+ from the review checkout. Requires external writable temporary storage. The driver verifies the pinned review3 package first. It uses two random loopback ports, a fresh disposable browser profile, a synthetic module allowlist and a separate public application inventory. It never accepts a target host, profile or ordinary installation name. Generate fixtures in memory in that disposable context. Never upload or cache the runner, its source, logs or fixtures. Keep all tools outside both publishing artifacts. Keep release pins, recovery assets and historical audit packages intact. See [local results](PLAN.md).

## Slice 4D synthetic verification

Slice 4D is complete for the independently verified, owner-accepted non-shipping format-2 export and existing-only read-only preview scope. The [conditional closeout](PLAN.md#slice-4d-conditional-closeout) records the Android evidence, cleanup and deferred device and release gates. Personal access remains disabled, and the candidate awaits focused independent verification and separate Git approval.

Run python -B tools/check-4d.py with the existing Chrome and Node 22+ in a disposable local review environment with writable temporary storage. The driver uses two loopback ports, an exact fixture allowlist, verified public package and fallback bytes, a fresh Chrome profile and temporary synthetic downloads. Run the accepted 4C driver separately. The 4D driver serves no test files through the public allowlist. Keep fixture source, private outputs and logs outside releases, caches and publishing. Review results and pending device tests in [PLAN.md](PLAN.md#slice-4d-implementation-review).

The [English-first policy](PLAN.md#owner-approved-english-first-development) applies to new work. The 4D fixture is English and retains Malayalam data tests and the existing public language regressions. Disabling Malayalam selection in an application release requires separate review. Preserve the public selector, dictionaries, backups, pins and hosting controls for the current releases.

## Accepted production release 2.0.8

Owner confirmed manual Cloudflare publication of the approved review3 folder, 15/15 physical-phone acceptance and independent Google Colab strict TLS and live release verification. Codex confirmed 32/32 application bytes and MIME types, 32/32 header sets, 25/25 excluded paths returning the approved 404 and 31/31 matching fallback files. Protected GitHub Pages stayed at 2.0.7 with latest deployment 8943817662 unchanged. Matching bytes cannot establish complete Cloudflare history. Retain H-01, M-03 and [all open acceptance gates](PLAN.md). Earlier preparation holds are historical. Personal access remains disabled.

## Published review3 pins and historical preparation

The owner accepted independent N-01 verification for **dist/cloudflare-pages-2.0.8-review3**. Commit preparation only. Freeze review2 and the original candidate as audit evidence. The review2 instructions and pins below are historical. No upload. Preserve the approved 2.0.7 packages. Only js/ui/data-panel.js and sw.js differ from review2. All other 32 files match exactly, including the disabled policy and host controls.

- Package SHA-256 using the sorted method below: 6d3376e23f7151d9dce3066ade713320bf05a53be0cfa09d1818d7fad641a1c0.
- Independently pinned worker SHA-256: bd84d7230573b6954703cefed39847bab1feaf594ec9bdd2906674ffde56163e.
- Data panel SHA-256: 2c72104bc3a9957b8dd20e08720f2146c515d273954cd3cf6a680874bf25224c.

Require python -B tools/release.py --check and **python -B tools/prepare-pages.py --verify**. The second gate checks the independent worker pin and all output bytes. Both passed locally. Hold the exact verified bytes for separate commit and publication decisions. Preserve the open security and privacy gates in [PLAN.md](PLAN.md).

## Historical review2 evidence, excluded from publication

The archived review folder was dist/cloudflare-pages-2.0.8-review2. The previous 2.0.8 and approved 2.0.7 folders remain separate evidence. Keep both original folders and audit reports intact. Ignore historical output names and commands below when checking the corrective patch. All builds still deny personal access. Never upload dist or the repository.

| Pin | SHA-256 |
| --- | --- |
| Disabled policy | 21a907f602d1424f81c7afbceb61b74efe9bb08bcaab01a8f894494b3afa031c |
| Worker pinned separately in tools/prepare-pages.py | 12494bdec3d0dcbc872ffb8e49e1cb714fd3567e6293f5875a0e2f9a2ab177ef |
| 34 exact files, same sorted relative-path method below | 21a92cb05f7eaed3dd58b86f5fc4f9645dafe4e1b3590c8c3fb3cc0ef3afe7c9 |

Reproduce with the four commands below. **python -B tools/prepare-pages.py --verify is mandatory** immediately before acceptance and before any separately approved publication. The release checker validates structure, file type, link count, ancestor directories, markers and asset integrity. A worker logic edit can leave its inventory valid. Only the separate Pages pin approves the entire reviewed worker. The negative test appends a byte to a disposable worker, observes the release check pass, then requires rejection by the package verifier. Never auto-accept a newly generated hash. A fresh preparation needs an absent review2 output path. Refuse merges or overwriting evidence.

For a second local browser check, serve only the candidate shell at a fresh 127.0.0.1 origin in a disposable Chrome profile. Use synthetic preferences exclusively. With the existing isolated automation driver, read tools/check-settings.mjs locally, extract its exported function and evaluate the function in the shell document using browser automation. Wait for default settings first. Require true. Never serve the driver or add an application test route. Use the app directory as the relative module base. This probe writes only in that disposable profile and must never be run on an ordinary installation.

### Archived first candidate evidence

Production and the protected GitHub branch remain at 2.0.7. Keep the existing 33-file dist/cloudflare-pages evidence intact. Historical 2.0.7 paths and checks below refer to that release. The first 2.0.8 folder was **dist/cloudflare-pages-2.0.8**. No deployment approval. Never select dist itself.

The disabled policy digest is 96457de1056665cf23e5e298741f3591b14c70f71832394a93acf22454f80434. Worker SHA-256 is c9f003b1226bfa5a91b5ce7936e7af1e0bacc8cdf9c5429e8e806bfcd7726dae. The 34-file package digest is 5b0f5de0bdb82619604382c5b17c1ca430921471897f75f10e2cee90fd87e24c (sorted POSIX relative paths, each line lowercase file SHA-256, two spaces, path, LF). It contains 31 shell assets, sw.js, _headers and 404.html. The reviewed path list in tools/release.py restricts worker generation before stamping. The Pages tool checks the identical list, independent worker and control pins and exact source and output trees. Review every inventory or pin change. Source checks cannot prevent a manual upload of another folder.

Historical instructions for the initial review. Repeat locally using existing Node with VM modules and Python with temporary directory access on a hardlink-capable volume. The VM tests modify hypothetical approval only in memory. The package tests change temporary copies only. No test driver, fixture, profile, report or test route is included in the 34 files.

```powershell
node --experimental-vm-modules tools/check-origin.mjs
python -B tools/check-package.py
python -B tools/release.py --check
python -B tools/prepare-pages.py --verify
```

For a fresh authorised local preparation with an absent versioned folder, run python -B tools/prepare-pages.py before verification. Never merge or overwrite an existing candidate. Review under [PLAN.md](PLAN.md) before any external action. The fallback branch remains frozen. No new GitHub package is generated. Repeat independent HTTPS, bytes, MIME, worker scope, waiting updates, excluded probes and device checks after any separately approved release. Keep the public disabled rehearsal and future controlled trial gates below.

## Production policy from 2026-12-30

Use the verified 33-file manual Pages package for the current release. Keep the old GitHub Pages site available for preferences only. Review publishing triggers before future pushes and isolate deployment or obtain explicit retirement approval before any sensitive release. Require the exact production-origin application controls in [STORAGE.md](STORAGE.md). Future releases need fresh pins, live HTTPS verification and same-origin preservation tests. Preserve the original migration and historical checks below.

## Stage 4A publishing audit (2026-12-30)

### Accepted isolation result

The documentation-only main push at 1121e0b66b364840a647a6160372097ad07f394f left the fallback deployment and Actions history below unchanged. Release 2.0.7 matched on both hosts (31/31 each), with 18/18 excluded GitHub paths returning 404. Owner confirmed phone continuity 7/7. Cloudflare deployment history was inaccessible. Matching content cannot exclude a same-byte upload. Preserve the fallback lock and exact environment rule. Recheck after publishing or integration changes. Keep public previews free of private data and resolve the Windows Python TLS discrepancy before sensitive use. [Evidence and remaining gates](PLAN.md)

### Historical pre-proof baseline after owner migration

Steps 1?4 of the original procedure below are historical. Keep the selected source in place. [PLAN.md](PLAN.md) separates the dashboard evidence from public checks. GitHub Pages deployment 8943817662, run 52626392824 (#6), branch pages-preferences-2.0.7, commit d8bf6bbab259d0aa5d3475f4ba5a31d5cad5b608, tree 3f30143231eaa86af5b63377bb0f522ad3911a11. Main before proof is 2335a845572545730f0cf2c49c88eac230e13cdd.

- Both hosts matched the same 31 release files. SHA-256 of sorted lowercase file SHA-256 values followed individually by two spaces, relative path and LF: 82727a497fa9a300d54fc9c97a5a06bcbfa16afbb849c4f7b83cced4ea245c51. Include index.html for the directory response and sw.js. Adding empty .nojekyll produces the 32-file inventory digest 236769be1d96993ea13c37ac48493e6ab106938e12592414c56076e0bf888f9b. Worker SHA-256 cdcbc15cbd03cef60917cc650b312a9d8eee1db5364875fcd1464a3f52392bcf.
- GitHub network GET probes returned 404 for PLAN.md, RELEASE.md, STORAGE.md, README.md, AGENTS.md, tools/release.py, tools/prepare-pages.py, deploy/cloudflare/_headers, deploy/cloudflare/404.html, .git/config, .env, private/, private-data/, backups/, exports/, example.backup.json, js/data/tasks.js and js/views/tasks.js. These samples cover the project site. Public repository documents remain readable on GitHub.
- Before the authorised proof, refresh the refs, latest deployment and Actions jobs, sole environment rule and both live inventories. Obtain the Cloudflare production deployment ID and timestamp from the owner privately if available. Stop on drift. Verify a documentation-only diff against the recorded main parent. After the separately approved main push wait for queued jobs to settle, check for any new Pages job or deployment tied to that SHA, and repeat all checks against the pinned application files. Require unchanged fallback SHA, run and deployment, identical bytes and excluded responses, and Cloudflare manual history confirmation. Identical content alone cannot detect a same-byte redeployment.

Phone continuity: use the existing GitHub installation at https://basharkp.github.io/Kaizora/. Record the language and appearance privately, verify release 2.0.7, export settings locally and preview that preferences-only file without applying it. Confirm Tasks is unfinished. Close all windows, enable airplane mode, reopen from the same icon and compare settings. Reconnect, check Cloudflare separately at https://kaizora.pages.dev/ and report each result without sharing backups. Keep existing storage and installations intact.

**Hold routine pushes, including documentation.** The existing repository is public. Files pushed to main remain publicly readable through GitHub even after site isolation. Keep credentials, personal data, downloads and private evidence outside Git. Use only existing free features. Stop on a payment prompt, unavailable protection or unexpected configuration.

### Evidence from read-only checks

- [Repository](https://github.com/basharkp/Kaizora) and remote refs agree on main as default and only advertised branch, at `2335a845572545730f0cf2c49c88eac230e13cdd`. The public API reports Pages enabled, main unprotected and an empty repository ruleset list. There is no tracked workflow, CNAME or docs folder. Root contains .nojekyll and index.html. The latest commit changed five Markdown files only.
- [Actions](https://github.com/basharkp/Kaizora/actions) returned one generated workflow, `dynamic/pages/pages-build-deployment` (465940293), and five successful dynamic runs from main. [Run 52603245223](https://github.com/basharkp/Kaizora/actions/runs/52603245223) built, uploaded and deployed that documentation commit. [Deployment 8940957006](https://api.github.com/repos/basharkp/Kaizora/deployments/8940957006/statuses) succeeded at https://basharkp.github.io/Kaizora/. PLAN.md returned 200 there. Evidence strongly indicates branch publishing from main root. The exact source selector requires dashboard confirmation. Treat any main push as publishable.
- The [github-pages environment](https://api.github.com/repos/basharkp/Kaizora/environments/github-pages) lists a branch policy and the [selected deployment rules](https://api.github.com/repos/basharkp/Kaizora/environments/github-pages/deployment-branch-policies) returned only branch main. No reviewer or timer appeared. This is a separate setting from the Pages source. Its present rule could block the first fallback deployment.
- Anonymous Pages settings and latest-build requests returned 404. Actions permissions, collaborators, hooks and deploy keys returned 401. These responses leave private settings unknown. No authenticated provider connector was available. Git transport read access establishes no write authority. Public metadata cannot establish all external publishers, account security or effective administrator rights.
- Local release checks and the existing 33-file Cloudflare package verification passed. GitHub passed all 31 strict live comparisons. Cloudflare returned 200 with matching hashes on 31/31 using Windows curl with standard TLS. Root headers included enforcing CSP with frame-ancestors 'none', DENY, nosniff, no-referrer and restricted permissions. PLAN.md returned 404 there. Python's strict Cloudflare verifier failed on certificate expiry. Recheck the chain independently on a correctly timed clean device with current trusted certificates. Keep TLS validation and security software enabled.

### Read-only dashboard checklist for the owner

Inspect without saving. Record only the setting names, yes/no results, public release IDs and any discrepancies. Keep access tokens, private URLs, account details, recovery codes and screenshots with personal information private.

1. Sign in to GitHub, open **basharkp/Kaizora → Settings → Pages → Build and deployment**. Read Source, Branch and folder. Expect Deploy from a branch, main and /(root). Check the displayed site address, custom domain and HTTPS. Leave the page without pressing Save. [Publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Open **Actions → pages build and deployment**. Match the latest successful commit above. Look for queued jobs and any other workflow that uploads a site or calls Cloudflare. Open **Settings → Environments → github-pages** and check selected branches/tags, reviewers and bypass rights. Confirm only main is currently allowed. [Environment settings](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
3. Under **Settings**, inspect **Branches**, **Rules → Rulesets**, **Actions → General** (workflow token permissions and permitted actions), **Collaborators**, **Deploy keys**, **Webhooks**, and authorised GitHub Apps. Check who can change Pages, push, deploy, bypass protections or write workflows. Review personal tokens, active sessions and two-factor recovery in account settings. Require trusted maintainers, MFA, least privilege and no unexplained automation. Keep the generated Pages job available. [Branch protection and locking](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
4. In Cloudflare open **Workers & Pages → kaizora → Deployments**. Confirm Pages, the canonical production URL, the last successful manual upload and any preview/hash aliases. Inspect **Settings** for Git connections, automatic builds, hooks, domains, Functions, bindings, analytics and injected scripts. Compare with the approved static Direct Upload setup. Separately check external automation and credentials that could upload via API. Manual dashboard history alone cannot rule out another uploader. [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
5. Treat preview, hash and branch URLs as public. Review **Settings → General** for any existing preview access policy and verify its scope. Preview protection alone leaves the production hostname exposed. Never install from aliases, enter records there or place secrets in a package. Leave previews unchanged. [Preview access](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
6. Check Cloudflare **Manage account → Members** where available, account and personal API token permissions, login sessions and **My Profile → Authentication**. Confirm only trusted publishers, MFA and offline recovery access on both accounts. Review any role with account-wide or Workers/Pages write rights. Stop for a separate remediation decision on unexpected access. [Cloudflare roles](https://developers.cloudflare.com/fundamentals/manage-members/roles/) · [Two-factor authentication](https://developers.cloudflare.com/fundamentals/user-profiles/2fa/)

### Proposed isolation change requiring separate approval

1. Freeze main pushes and other publishers. Confirm dashboard evidence, no pending jobs and unchanged live bytes. Retain the old site, worker, installations and private backups. Use the reviewed Git object above as the immutable 2.0.7 source even after main advances. Worker SHA-256 is `cdcbc15cbd03cef60917cc650b312a9d8eee1db5364875fcd1464a3f52392bcf`. Stop on drift. Obtain explicit approval for the exact branch artifact, commit, single branch push, settings changes and resulting Pages publication.
2. Prepare an independent parentless branch named `pages-preferences-2.0.7` in the same repository using an isolated temporary Git index and exact blobs from the pinned commit. Preserve the working tree and real index. Include only the 30 reviewed worker entries at their original relative paths, sw.js and the existing empty .nojekyll (32 files). Exclude Markdown, tools, workflows, deploy controls, dist, tests, hidden extras and all private material. Check every path, mode and byte, including index.html. Never merge main into this branch. Retain the existing site URL and /Kaizora/ scope.
3. Push only that reviewed new branch without force. Verify its remote tree and lock the exact branch under **Settings → Branches → Add branch protection rule** using Lock branch and enforcement for administrators (disallow bypass). Keep force pushes and deletion forbidden. Confirm the effective protection. If unavailable for free, stop before switching. [GitHub lock behaviour](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
4. With main frozen, in **Settings → Environments → github-pages → Selected branches and tags** add the exact fallback branch as a branch only. Remove main once the fallback permission is present. Verify only the fallback is eligible. Under **Settings → Pages → Deploy from a branch**, select pages-preferences-2.0.7 and /(root), then Save. Expect a Pages deployment. Recheck both settings after saving because provider-managed settings may change. Stop on any mismatch, broadened rule or unexpected job. Leave the default repository branch main.
5. Confirm the successful job and deployment point to the fallback commit. From the pinned release verify 31 exact live responses including the worker, preferences-only format 1 and unchanged manifest scope. Check excluded paths such as PLAN.md and tools/release.py return 404 after propagation. Check the installed fallback with synthetic preferences, restart offline and verify backup recovery without clearing data. Recheck Cloudflare independently. Record only sanitised evidence.
6. After separate approval use the next ordinary reviewed documentation push to main as the isolation proof. Compare the source, environment, Pages run history, deployment SHA, worker and bytes before and after jobs settle. Require no publication from main and no Cloudflare deployment. Keep task code off publishing sources until this proof is accepted. Recheck future workflow, source, permission and integration changes. An administrator or authorised workflow can change the boundary.
7. If any step fails, freeze pushes and retain the last working installation. Check the job and rules before any retry. Only with renewed approval and the original verified clean main SHA still intact could both original settings be restored. Once main moves, use only reviewed fallback bytes for recovery. Never repoint to advancing main, unpublish, clear browser data or change Cloudflare to fix GitHub.

### Cloudflare boundary and proposed synthetic production test

Retain manual Free Direct Upload of the verified 33-file folder only, following the exact-folder instructions below. Exclude .nojekyll, .git, docs, source maps, fixtures, test switches, backups, private evidence, credentials, Functions and server scripts. Verify changes against freshly approved pins. Public repository access and static hosting are separate exposure paths.

Propose a split rehearsal for user agreement before any production trial.

1. Run full synthetic CRUD, migration, v1/v2 backup recovery and fault tests locally on an isolated loopback origin with a disposable profile and a test-only harness excluded from every upload. Verify the shipping gate separately. Keep public task access disabled.
2. After separate release approval, test a disabled candidate on the actual canonical site in a fresh phone profile with invented preferences only. Check delivered bytes, headers, network, denied entry/import, waiting activation, restart, offline behaviour and fallback independence. Require a v2-compatible recovery build before any v2 rollout.
3. To exercise the enabled candidate on the real hostname without making entry public, first demonstrate a free, owner-only access restriction covering production, direct files and aliases, with no bypass, on a disabled build. Verify an anonymous second device is denied, assess impact on existing installed clients and cached offline copies, and require explicit approval of that disruption. Preview-only access policies cannot cover the public production hostname. No suitable control has been verified. If unavailable, keep the public site disabled. A practical alternative for separate agreement is a private local HTTPS simulation of the canonical hostname on a disposable test device using existing trusted test tooling, with isolated storage and no public DNS change. This leaves live enabled behaviour unverified.
4. If controlled live access is proven and approved, use only a dedicated clean test profile, synthetic A-D tasks and a private local synthetic backup. Test migration, offline edits, restart, restore, worker update and recovery with collection disabled again. Verify disabled bytes before lifting restrictions. Preserve the profile and records. Older offline clients may retain enabled code. Require an agreed method, evidence limits, tested recovery, clean-device security checks and separate publication, privacy and real-use decisions. Stop if free isolation or preservation cannot be demonstrated.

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
