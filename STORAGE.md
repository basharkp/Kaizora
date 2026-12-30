# Kaizora local storage and recovery architecture

Stage 3 is complete for the tested preference, backup, PWA and hosting foundation on release 2.0.7. Cloudflare Pages at https://kaizora.pages.dev/ is primary. GitHub provides version control. GitHub Pages is a preferences-only fallback. Stage 4 design is approved. Slice 4A is complete for verified publishing isolation. Slice 4B is complete for the tested disabled 2.0.8 release. Slice 4C requires separate approval for planning and isolated synthetic development only. Personal access is disabled everywhere. Personal records require privacy verification and separate user acceptance. See [PLAN.md](PLAN.md) for evidence and open checks.

## Authorised scope and gates

- Retain the old GitHub Pages site as a preferences-only fallback until a separate retirement or deployment-isolation decision.
- Stage 3 is foundational: persist English/Malayalam and System/Light/Dark preferences, establish a small IndexedDB boundary, and implement validated local backups/recovery in approved slices.
- Use preferences and isolated synthetic test data only. Do not introduce a production sample-record module or seed fake personal records into the ordinary app.
- Dedicated hosting approved. Verify the controls below before any personal-record collection.
- No Tasks, timers, procrastination tools, questionnaires, scientific analysis, strategy collection, Firebase, TMDB or other later-stage features. Scientific evidence, content/translation rights and implementation gates remain unchanged.
- No automatic commit, push, deployment, data clearing or provider integration. One coding agent only.

## Slice 4B candidate boundary

The 2.0.8 candidate keeps preferences available across supported installations. The policy in js/data/origin.js denies personal access on every origin. The shipped mode is disabled and no approved release exists. A future review would need a production source literal and an approved numeric version matching the document release, a secure context and matching global, location and module origins at https://kaizora.pages.dev. HTTPS default port 443 normalises to the same origin. All distinct ports, previews, aliases, opaque origins and fallback hosts fail the private check. Paths, fragments, local/cache values and messages supply no permission. No runtime switch, remote configuration or cached grant. The browser origin boundary supplies neither user authentication nor encryption.

Only Home has a registered renderer. All other routes stay on translated placeholders. The corrected 2.0.8 candidate keeps the opener, transaction runner, store selectors, requests and all transaction callbacks inside database.js. The original preferences.js names re-export fixed operations. Only plain preference and metadata snapshots leave those operations after completion. Backup capabilities remain frozen and single-use. The backup module owns proposal validation and the writer consumes each proposal synchronously, then checks the saved record and identity/counter again inside the same transaction. Invalid or cancelled attempts cannot replay a proposal. Strict durability fallback, atomic record/meta writes, first failure retention, existing-only recovery and guarded reread remain required. No migration.

A caller cannot supply a transaction callback through the supported settings operations. Arbitrary compromised same-origin JavaScript can still use native IndexedDB, alter browser prototypes or read local downloads. Keep account and device controls in force.

Direct format-1 preflight and validation require primitive text and an optional cancellation function. Use the same inclusive 5 MiB UTF-8 byte limit on export, file selection, actual file bytes and direct text before scanning. The native picker strips one UTF-8 BOM after checking the original file size. Text checks bound input length before measuring encoded bytes. Preserve schema, scanner budgets, counter headroom and local-only validation. Unsupported files may be read locally before rejection. Select only preference backups.

An obsolete or newer schema refuses incompatible access. Preserve the original database on failure. No v2 recovery or rescue capability ships here. Separately authorised 4C may demonstrate migrations in isolated synthetic profiles. Prove recovery before migrating any real installation. Keep full read-only rescue separate from ordinary use and restore in future reviews.

## Approved Stage 4 design, pending implementation

These future contracts extend Stage 3. All current installations still use v1. See [RELEASE.md](RELEASE.md) for publishing isolation and [PLAN.md](PLAN.md) for behaviour and gates.

### Origin and recovery modes

Exact origin plus reviewed release mode limits where the application exposes features. It provides neither user authentication nor encryption. Anyone with browser-profile access or trusted-origin script control can potentially read local records. Downloads are plaintext. Verify policy at the UI, database, preview, export, import and worker boundaries. Routes, local flags, messages and imported fields cannot grant access.

| Mode | Permitted access |
| --- | --- |
| GitHub fallback | Keep the independent 2.0.7 v1 settings installation and explicit format-1 transfer. Never open Cloudflare storage. Only select preferences-only files there. The existing generic JSON picker may read a file locally before rejecting an unsupported version. |
| Preview, alias, unknown origin or ordinary development build | Deny private operations before rendering or opening task stores. Refuse full files before reading them where possible. Maintain only the separately allowed preferences path. Synthetic harnesses stay outside published files. |
| Disabled canonical release before migration | Keep v1 preferences and format 1. Detect existing v2 safely. Never create an empty replacement to resolve an incompatible connection. |
| Enabled reviewed release at exactly https://kaizora.pages.dev | Only after all applicable gates, permit approved v2 operations. Keep backup data local. |
| Trusted canonical recovery release after v2 | Use a higher PWA release compatible with v2. Disable task entry, listing, editing and task import. Preserve preference read/save and explicit format-1 export, preview and confirmed preference restore. Permit a separately labelled user-initiated full read-only format-2 rescue export after integrity checks and a private-file warning. Validate a full file locally without applying it. Defer full restore to an approved compatible recovery flow. |

In recovery mode inspect the existing version safely, abort accidental creation/upgrade and retain v1 handling for unmigrated clients. A v2 preference change still checks identity, mutation, integrity and backup headroom, preserving all task and Today rows. Never hide omitted tasks behind a “full backup” label. On corrupt data, unknown schema, untrusted code or an unsafe exporter, fail closed for the affected operation. Preserve valid separately verifiable preference export when safe, freeze unsafe writes, retain the original database and seek reviewed repair. Test this recovery release **before** migrating. A 2.0.7 rollback on Cloudflare cannot open v2 safely. Never downgrade, delete, reset, transfer personal records to GitHub or assume an offline client immediately receives a disabling update.

### Ownership, durability and conflict rules

- Upgrade from 0 or 1 to 2 through ordered steps in one upgrade transaction. Validate existing meta, singleton preferences and store shape. Preserve identity, mutation, revisions, timestamps and values, changing only required structural metadata. Add tasks keyed by id and one optional today singleton. Keep schema versions separate. Abort on errors, stop on newer versions, close obsolete connections, explain blocked tabs and test interrupted upgrades with synthetic fixtures.
- Tasks schema 1 uses a cryptographically random opaque id, schemaVersion, revision, createdAt and updatedAt in canonical UTC for timestamps, a trimmed nonblank plain-text title up to 200 Unicode code points, boolean important and urgent, valid local calendar dueDate (YYYY-MM-DD or null) and UTC completedAt or null. Reject malformed Unicode. Generate IDs with browser crypto and insert with add. No history, behavioural events or inferred scores.
- Today schema 1 uses fixed identity, schemaVersion, revision, createdAt, updatedAt, local date, ordered pinned IDs (up to three) and hidden IDs. Reject overlap, duplicates and missing or completed references. Ignore expired choices and replace on explicit action. Never silently reapply an expired selection after clock changes. Explain restored date mismatches. Export stored choices consistently even when expired to preserve the saved state.
- Validate stored and incoming values. In one read/write transaction recheck database identity, expected revision and canonical record or absence, Today references and the current mutation. Recalculate affected state, enforce backup eligibility, advance changed revisions and mutation safely, then commit together. Preserve mutation >= every revision. Recheck global mutation for snapshot-dependent actions. Avoid asynchronous work that can end the transaction early. Reread on foreground return and payload-free tab hints. Preserve stale drafts for review, prevent stale resurrection and never use time as a conflict winner.
- Completion or confirmed permanent deletion removes Today references atomically. Offer export first, focus Cancel and explain previous unencrypted backups may retain deleted titles. No automatic purge, tombstone content, bulk wipe or silent resurrection. Reopening restores eligibility. Report success only on completion. Distinguish conflict, quota, abort and unknown outcome. Guard uncertain state until verified existing-connection reread, without automatic replay.

### Round-trip invariant and compatibility

**Every accepted state must export and restore into a fresh supported installation.** Prove this before accepting a migration, insert, edit, preference change, Today choice, completion, deletion or restore. Evaluate the resulting committed snapshot under the same version-specific rules used for export and restore. Check canonical UTF-8 bytes including escaping, counts, module keys, depth, scanner budgets, references, timestamp growth, revision ceilings and mutation headroom. Reserve worst-case envelope and metadata growth and enough space for safe completion, deletion and settings updates. Bound arrays separately from task counts. Reject an over-limit change atomically and explain recovery. Existing valid v1 states must remain recoverable. Resolve any historic high-revision incompatibility before upgrade through a separately reviewed lossless compatibility path. Block migration if proof fails.

- Preserve exact format-1 behaviour and limits. Before v2 rollout reconcile the existing 1,000,000,000 incoming-write ceiling with larger valid saved preference revisions. Require a tested, bounded version-specific recovery path for all admitted revisions, including replacement-generated values. Never silently clamp or reset counters. Block release if a valid locally generated backup cannot restore. Keep the 5 MiB, 10,000 total record and depth-16 bounds. Test exact limits, worst-case escapes, Malayalam, near-counter exhaustion, repeated merges, quota and interrupted writes. Browser quota and physical disk availability need separate checks.
- Explicit format 1 contains only preferences, including from v2. Warn that tasks and Today stay intact. A v1 import into v2 cannot write either personal store, even for empty input or preference replacement. Preserve current Stage 3 safety checks. Reject format 2 on the legacy fallback. Format 2 snapshots meta, preferences, tasks and Today in a single completed transaction. Export only portable records, counts, supported schema versions and UTC generation time. Keep freshness checks through download.
- Bound input before parsing. Reject duplicate decoded keys, duplicate IDs, unsupported fields, schemas, counts, dates, unsafe numbers and invalid links. Use plain text and allowlisted fields, validate the complete file and preview via an existing connection. Preserve local records by default. Missing or empty sections never instruct deletion. Require explicit approval of absent-local additions (including previously deleted IDs). Keep distinct IDs separate. Identical entries are no-ops. Block equal revision differences. For different revisions show both, keep or explicitly replace, retain local creation and identity, and advance beyond both revisions on replacement. Preserve exact incoming records for approved new IDs. Reconcile Today against the final open records. Reimport of an equivalent result is a no-op.
- Offer current export first. Bind an immutable single-use proposal to the exact reviewed snapshot and choices. Require unchecked destructive acknowledgement and separate confirmation for replacements. Recheck all stores, identity, mutation, limits, records and links inside one transaction. Abort the entire restore on change or error. Preserve existing strict durability, failure distinctions and guarded post-commit reread. No hidden import writes during preview.

## Storage choice and small boundaries

Use IndexedDB as the primary local database: asynchronous structured storage, indexed access when needed and transactions across stores suit later local records and atomic restoration. Its API complexity is contained in a small plain-JavaScript wrapper, not an ORM, generic repository framework or dependency. Do not add localStorage as a second private-record database or fallback. Cache Storage continues to contain public shell files only.

| Boundary | Responsibility |
| --- | --- |
| Database | Known database name, connection lifecycle, transactions and actionable failures |
| Schema | Initial stores, shared metadata validation and sequential reviewed upgrades |
| Preferences | Strict shell-settings validation, reads and revision-checked writes |
| Backup | Consistent export, bounded import validation, preview and confirmed atomic restoration |
| Interface | Bilingual status, choices, confirmations and committed-result announcements |

Use one stable application database name scoped to the trusted application path, independent of app release numbers and routes. Opening an unknown database, scanning all origin databases or broad cleanup is unnecessary. Namespacing avoids accidental collisions; it is not a security boundary. Changing an origin or application scope requires an explicit continuity plan, not an automatic empty-database replacement.

Initially create only these stores:

| Store | Initial contents |
| --- | --- |
| `meta` | Local database identity, supported schema metadata and monotonic mutation counter |
| `preferences` | Fixed singleton shell-settings ID; language `en` or `ml`; appearance `system`, `light` or `dark`; schema version, record revision, createdAt and updatedAt |

No task, note, assessment, intervention, check-in, trial, prayer, derived-analysis or speculative future-module stores are created. The initial upgrade creates foundational stores; no existing application-record storage needs conversion. Do not adopt unrelated legacy keys or interpret storage errors as first use.

Keep application release, structural database version, module record-schema version, record revision and backup-format version separate. Initial database/schema/backup versions begin at 1 when their owning slice is implemented. Database identity and concurrency counters remain local implementation metadata, not imported authority.

For future activated records, the common contract is stable opaque identity, owning module/type, schema version, current revision, createdAt and updatedAt. Generate new record identities with browser cryptographic randomness, never private-text hashes. The shell singleton has a fixed identity. Validate safe integer revisions/counters, known properties/types/enums and well-formed timestamps; timestamps describe the device clock and are not conflict-resolution authority.

Each future owning feature approves its own minimum payload, validation, indexes, backup adapter, retention/deletion semantics and migration. Module ownership is a code contract, not permission to collect data. All planned original modules and KBIE/KPIE/KPAE extend this database when approved; engines reuse canonical owning records rather than duplicate private facts. Occurrence/observation time remains separate from creation/update time, preserving precision, known offset/zone, explicit response states and original scheduling intent when relevant. Do not manufacture those fields for shell preferences or prebuild a universal scientific schema.

## Preferences, writes and concurrency

- Restore valid saved settings during startup. English/System are defaults when no preference exists; System remains the saved choice and follows device theme changes.
- Shell navigation, PWA initialisation and existing controls remain usable if storage is unsupported, denied, blocked or slow. Late reads must not overwrite a choice made while loading. Explicitly describe unsaved choices as temporary.
- Validate persisted reads as well as writes. Invalid/unknown stored data is not silently repaired, cleared or overwritten. Offer truthful status and recovery guidance; retain the original database.
- Save field changes through the preferences boundary, preserving the other field and checking the expected record revision within the write transaction. Advance the mutation counter in the same transaction. Do not overwrite a newer record from a stale whole-settings snapshot.
- Resolve writes and announce saved state only on transaction `complete`, not on an individual request's success. Abort/error must reject and preserve the prior committed state. Guard rapid selections and stale callbacks so an older response cannot claim the newest choice was saved.
- Notify other tabs with payload-free invalidation hints when supported; reread committed settings. Refresh on foreground as a fallback. A notification is not proof of a committed value.
- Close connections on `versionchange`, explain blocked upgrades, and request that other Kaizora tabs/installed windows close. Do not force reload, force worker activation or bypass existing waiting-update safeguards.
- Older code encountering an unsupported newer database must refuse writes and explain how to reopen compatible code. Never downgrade by deleting/recreating the database.

## Migrations

Use ordered version steps in the IndexedDB upgrade transaction, validating transformed data while preserving identities, values, response distinctions and timestamps. Abort on any failure; retain the previous database and offer retry/help. Do not clear records to fix a migration. Perform file reads, parsing, user confirmation and network work outside database transactions; avoid unrelated asynchronous waits that let transactions auto-commit.

Later migrations must include isolated synthetic success, failure/abort, blocked-connection and old-code tests before use. Use test-only schema upgrades to exercise rollback; do not ship dummy production migrations or future stores. Prefer additive migrations and delay destructive changes until a separately approved preservation/recovery design exists. A service-worker release is never a record migration.

## Versioned JSON export

Export a UTF-8 JSON envelope containing a Kaizora format identifier, backup-format version, exportedAt, supported module/schema versions, declared counts and current canonical records from activated stores. The approved export-only plan omits the earlier proposed diagnostic application version as well as all other debugging/device information. Internal database identity/counters, caches, generated views and private historical snapshots are excluded. Preserve supported record IDs, schema versions, canonical record revisions and save/observation timestamps; these portable record versions are distinct from the internal meta mutation counter. Import validation/preview remains read-only; the separate confirmed restoration flow is described below.

Read all included stores in one consistent read transaction. Complete the snapshot before creating the downloadable Blob. Use a neutral filename such as `kaizora-YYYY-MM-DD.backup.json`, without personal text; revoke temporary object URLs when safe. No automatic upload, sharing or external file processing. A requested download does not prove the file was retained: ask the user to verify it rather than claiming a guaranteed backup.

Display a clear warning: backup JSON is sensitive and unencrypted by Kaizora, anyone with file access may read it, and Downloads/cloud-sync/shared-device copies may persist. Keep it outside the repository and public folders. Old exports may contain previously deleted data and cannot be remotely erased. No encryption or password-lock feature is implied.

### Implemented export format 1 and slice 2 boundaries

| JSON field | Current contract |
| --- | --- |
| format / formatVersion | `kaizora-backup` / integer 1 |
| exportedAt | ISO UTC generation timestamp from the device clock, displayed verbatim with a UTC label; not a conflict-resolution authority |
| schemaVersions | `database: 1`, `preferences: 1`; supported definitions even when no settings record exists |
| recordCounts | preferences length and total, both 0 or 1 in the current app |
| records | preferences array, empty or containing the validated shell-settings record with id, schemaVersion, revision, createdAt, updatedAt, language and appearance |

Read meta and preferences together through the existing read-only transaction boundary. Only transaction completion resolves the snapshot. An empty settings store is valid, but invalid/missing metadata, unsupported records or storage failure must not be converted to an empty backup. Read at most two preference rows to detect unexpected additional records without unbounded loading; reject them rather than silently omitting data. No defaults are inserted, no metadata counter is advanced, and the database schema/version remain unchanged. Temporary/failed-save selections are excluded. JSON serialization and Blob/object URL creation happen after the read transaction finishes; a 5 MiB application output limit is enforced.

The format groups record arrays, schema versions and counts by module key. A future approved module can add its key and owning records to the same envelope and consistent read transaction, with its validator and reviewed database migration. Format version 1 can remain when envelope semantics stay compatible; incompatible changes need a new format version. Do not build a registry, speculative stores, scientific schemas or collection now. Future readers must explicitly support module/schema versions and reject unsupported input, never silently discard it; the current validator explicitly supports only database/preferences schema 1 and rejects unknown module keys. Future module approval must include new validators, revised resource budgets and export compatibility tests.

All preference reads/writes, backup snapshots and restoration use the shared validatePreferenceRows check inside their own transaction: validated meta, zero or one known singleton, exact record schema and revision <= local mutation. Read at most two rows to detect extras. Incorrect singleton identity or extra rows are integrity errors, never missing-data defaults; preserve unexpected records and metadata without repair/deletion.

The Local data and backups section uses Prepare backup and Download JSON controls. It shows the unencrypted-file warning, saved-data-only scope, generation time/count and polite bilingual state. Prepared means a file was generated in memory. Requested means the browser was asked to download it, with an instruction to verify the actual file; neither state confirms disk saving, success of browser permissions or cancellation. A visible timestamp labels a point-in-time snapshot, never an always-latest promise.

A memory-only freshness stamp uses database identity/mutation but is not included in JSON. App commits and cross-tab committed-state rereads invalidate mismatched prepared snapshots; current generation time remains visible with an outdated warning and no download link. Storage-verification failure similarly disables download with an unverified message. Optional BroadcastChannel absence falls back to foreground rereads; every download also performs a read-only freshness check, catching a missed hint or a commit during preparation. Hints themselves do not prove freshness. A commit after the final check can still make a point-in-time file old; later files/changes do not update earlier downloads. Reprepare explicitly rather than silently changing an already prepared file.

Backup preparation and freshness reads use only the existing compatible connection, never open/create/upgrade/repair. The app sets one authoritative backup guard at restoration entry and releases it only after verified refresh/recovery. Interface controls and operation handlers both enforce it; backend helpers check it before/after asynchronous work and after Blob construction. A guard generation rejects a result even if the guard entered and exited while it was pending. Entering the guard always advances the UI sequence, retires prepared URLs and pending results, and disables prepare/download. No new browser download may be requested while guarded. Already-requested URLs retain their bounded grace period; files already requested cannot be recalled. Navigation/recovery controls remain available.

Only one prepare/check operation runs at a time; sequence guards discard superseded/page-hidden async results. Repeated preparation retires the previous URL. Unused URLs are revoked immediately; URLs already requested for download receive a 60-second grace period (subject to browser timer scheduling) before revocation so cleanup does not interrupt reading. Page exit removes the current UI reference; normal document teardown also releases browser-owned URLs. Stale UI retains metadata only, not a separate Blob payload. No backup is persisted into IndexedDB, localStorage, caches or logs. No fetch/XHR/beacon/upload or external export service is used; existing PWA/device-environment traffic is separately assessed, not disabled or counted as export delivery.

Neutral `kaizora-YYYY-MM-DD.backup.json` filenames match the existing `*.backup.json` ignore rule. Actual synthetic downloads and test-generated files stay under ignored private/stage3-export/downloads/, including browser GUID filenames. No generated file is added to Git or uploaded. Ignore rules do not protect an accidentally renamed/published file: the UI still tells users to keep exports outside the public repository. Runtime data remains preferences only; the mandatory sensitive-data hosting/privacy gate remains open.

## Implemented validation/preview slice 3

The existing backup helper performs preflight and full validation; no new module/store/schema or dependency is introduced. The existing panel uses a labelled native file input, Clear preview and Refresh comparison. The preview itself never writes. A separate explicitly confirmed restoration section follows it; no automatic merge or replacement occurs. File validation never changes settings or interface language/theme. Record-ID/schema labels are bilingual; rendered language names carry validated en/ml lang attributes through safe text nodes/fragments. Disabled restoration buttons retain native disabled semantics with readable themed colours, a dashed border and non-action cursor; busy aria-disabled controls retain their existing handler guards/focus. Native file-picker language depends on browser/OS; application labels, status and comparisons are English/Malayalam. All decoded content is untrusted, rendered through textContent, and never used as HTML, links, paths, selectors, storage names or executable code. Selected file bytes are not uploaded, cached, persisted or logged. Page exit, clearing, cancellation and replacement discard in-memory results.

Check File.size before reading and actual byte length before decoding; limit 5 MiB. Abort superseded FileReader operations; decode fatal UTF-8 (one leading UTF-8 BOM is accepted by TextDecoder). A small format-1 structural preflight uses depth <=16, total array entries <=10,000, <=32 total object properties, <=164 raw characters per quoted token and <=64 per scalar token. Current genuine exports have 18 properties and strings <=27 decoded ASCII characters; 164 permits complete Unicode escaping of a longest timestamp. Thus ordinary exports, including maximum safe revisions and expanded-year UTC timestamps, fit. These are intentional current-format resource budgets, not a general JSON validator or future-module capacity promise.

The scanner tracks string/backslash boundaries, matching containers, decoded duplicate keys and forbidden __proto__/prototype/constructor keys. It scans linearly with bounded bookkeeping and checks for cancellation every 65,536 characters, yielding when the current slice exceeds 8 ms. Native JSON.parse is still mandatory for the full grammar. Scanner acceptance alone never validates a file: full exact own-key/type/version/count/record validation and canonical allowlisted projection follow. Malformed grammar may pass preflight and must then fail JSON.parse; duplicate keys that JSON.parse would collapse are rejected before parsing. Huge tokens/property floods fail before full parsing. Resource and timing evidence in PLAN.md is emulated, not a real-phone guarantee.

Accept exactly format kaizora-backup/version 1, strict ISO UTC exportedAt, schemaVersions database/preferences 1, exact declared safe-integer counts and exact records.preferences array. Current singleton supports 0/1 records with ID shell-settings, schemaVersion 1, positive safe-integer revision, strict ISO UTC createdAt/updatedAt and known language/theme choices. Reject missing/unknown properties, incompatible versions/modules, duplicate decoded keys/record IDs and invalid records. Do not repair or silently deduplicate. Device clocks can move backward; timestamps are validated for representation, not used to rank versions or establish provenance. All actual synthetic Stage 3 downloaded files and actual exporter combinations were checked for compatibility.

Compare only through an existing, compatible database connection and one completed readonly transaction. Preview never calls open/create/upgrade/repair. If storage is unavailable, retain the validated-file metadata with an unavailable comparison; do not substitute defaults or an empty database. Capture local database identity/mutation in memory, check again before displaying, and invalidate on committed local/other-tab/foreground rereads. Stale comparisons are hidden until explicitly refreshed; an empty file never means deletion. Identical, absent, same-revision conflict, higher and lower revisions are explained; a higher revision from a different database is not evidence of newer content. No comparison grants write authority.

Selection sequences and cooperative cancellation prevent an older result from resurfacing after a new, rejected or cleared selection. Refresh repeats readonly checks; its busy guard prevents overlaps while aria-disabled preserves keyboard focus. Validity means supported structure only, not authenticity, encryption or a successful restoration. Observed state is point-in-time: a change after the final read may precede a notification; restoration now rechecks inside its own write transaction.

## Implemented atomic preferences restoration (slice 4)

Only a validator-owned canonical backup and a completed existing-connection snapshot can create a comparison. These objects/records are immutable and privately registered; forged objects are rejected. Final review mints an immutable single-use proposal privately bound to the exact incoming record, full existing record/absence, local identity/mutation, action and proposed output values. DOM text and imported object keys never grant authority. Consuming, cancelling or invalidating a proposal removes its authority, including after failed writes. No operational metadata is restored.

The default choice keeps saved preferences. Differing revisions/settings allow only an explicit replacement choice, an initially unchecked acknowledgement and a separate final confirmation. Final review shows the exact resulting canonical record, with Cancel focused. Missing preferences can be added by explicit review/confirmation without a destructive acknowledgement. No incoming record means no deletion. Exact matches are no-ops; settings-equivalent differing revisions preserve local metadata without a write. Equal revisions with any differing canonical field, including timestamps, are blocked before settings equivalence. No higher-revision/timestamp winner is selected automatically. Duplicate file entries remain rejected, never merged.

Into an empty store, preserve the supported incoming record exactly. Replacement retains local id/schema/createdAt, copies only approved language/appearance, sets revision to max(current revision, incoming revision)+1 and uses the exact updatedAt generated/displayed for final review. That timestamp is prepared for the restore, not proof of actual commit time; clock ordering is not conflict authority. For an actual write, retain local database identity/schema and set mutation to max(current mutation+1, resulting revision), maintaining mutation >= record revision. Repeated imports after replacement see matching settings and do no further writes.

Defensive restore write limits are distinct from file-format validity and no-op classification. First evaluate empty input, exact record match, equal-revision conflict and settings-equivalent different revisions; valid no-ops do not advance anything and do not need write headroom. Equal-revision conflicts remain blocked. For actual writes only: imported revision <=1,000,000,000; resulting revision and mutation <= Number.MAX_SAFE_INTEGER-1,000,000 (9,007,199,253,740,991). This rejects huge untrusted version jumps and reserves at least one million numerical save increments. Ordinary trusted local saves intentionally increment by one up to MAX_SAFE_INTEGER, checking safe integers before writing and refusing exhaustion; the reserved band is usable by those future saves. The different ceilings are intentional. No cap was added to the format-1 validator; a valid file requiring an actual write may be ineligible at these boundaries. Normal user preferences are far below the ceiling. Test both sides of each boundary, unsafe integers and exact exhaustion; never clamp, reset or wrap a counter.

Restoration requires the existing compatible connection, never open/create/upgrade/repair. One readwrite transaction over meta/preferences validates both stores (including unexpected extra rows), identity, mutation, record presence, revision and every canonical saved field against the approved snapshot. It repeats eligibility validation and writes the approved preference plus generated local mutation atomically. All request callbacks remain inside the transaction; parsing, review and user interaction stay outside. Request strict durability; only a TypeError before transaction creation permits the standard-options compatibility fallback. No write transaction is retried. Promise settlement follows complete/abort events, including already-aborted interruption paths. The first transaction error is retained through later cancellation, request errors or cleanup. Error outcome is tagged only in memory as aborted or notStarted where known; it is never exported/persisted. A failed attempt invalidates comparison authorisation but uses refresh-required wording unless changed data was actually confirmed. Committed, confirmed-aborted, quota, conflict and unverified-outcome states are distinct; an unknown outcome keeps editing and backups guarded until reopening and is never automatically replayed.

App coordination rejects restoration while settings are loading, saving, temporary/failed or incompatible. Local editing is guarded during the transaction and until a successful reread. Pending preference edits are never replayed over restored values. After commit, post the existing payload-free notification and reread current committed settings for display; cross-tab/foreground revision checks remain authoritative. Recovery uses readExistingPreferences, never the ordinary startup opening path, and verifies the same database identity with mutation at least the pre-operation/committed minimum. A lost connection, replaced identity or regressed counter cannot initialise storage or unlock editing. If refresh fails, keep editing guarded and show committed-versus-not-committed recovery distinctly. Retry refresh only, or reopen; never automatically repeat the restore. A later legitimate tab edit may become current after the restore and must be shown truthfully.

A write signal can abort an uncommitted operation on page exit/storage invalidation; page exit also discards backup/proposal references. An operation already committed cannot be cancelled or silently undone. Interface interruption after commit may lose the acknowledgement; reopening reads actual committed state. IndexedDB rollback is transaction failure recovery, not undo after successful replacement or a guarantee against device/power failure.

The ordered workflow below retains the architecture boundaries:

1. Choose a local file with a native labelled control. Inspect file size before reading. Parse as data only; never fetch links or execute imported content.
2. Validate the entire envelope, supported versions/modules, counts, allowed fields/types/enums, timestamps, IDs/revisions, nesting and resource limits. Rebuild accepted records from allowlisted fields; do not merge arbitrary keys into application objects or use imported object names as database/store names.
3. No older-format conversion or module adapter is shipped. Reject unsupported formats/versions/modules, malformed/truncated input and invalid records as a whole; never silently discard unsupported portions.
4. Build a read-only preview showing affected stores, incoming counts, unchanged duplicates, conflicts and exact additions/replacements/removals. Stage 3 initially previews settings only. Do not show raw imported markup or create links from imported text.
5. Keep current settings by default. Differing settings/revisions require explicit resolution. Offer export of the current state before replacement. Destructive replacement requires a separate initially unchecked acknowledgement and clearly labelled final confirmation. Cancellation has no writes.
6. Capture the mutation counter when previewing. In one readwrite transaction spanning all affected stores and meta, recheck that counter and expected current revisions, validate the resolved changes and apply the whole operation. If anything changed since preview, abort and request a fresh preview; confirmation of a stale preview is not authority to overwrite newer data.
7. Await transaction completion, then reread committed state for display. Never announce restore success on request success. On abort, error, quota failure or interruption before commit, retain the prior committed records. If a commit occurred but the interface closed before acknowledgement, reopening must read the committed state; do not promise that every interruption means rollback.

Never clear a store in one transaction and refill it in another. Do not delete/recreate the database, cache private backup payloads or keep hidden rollback copies. A failed transaction rolls back database changes; it does not provide undo after a successful replacement, guarantee survival of device failure, or replace a user-retained export. Request stronger transaction durability where supported and appropriate for restoration, without claiming an absolute power-loss guarantee or relying on nonstandard modes.

| Input situation | Decision |
| --- | --- |
| Identical ID/revision/content already present | Idempotent no-op, counted once |
| Repeated identical entry within the file | Reject the file; preserve approved validator behavior |
| Conflicting same-ID/same-revision content | Block restoration; no override or arbitrary winner |
| Older or differing revision/value | Preview conflict and preserve current by default; no timestamp-based last-writer-wins |
| Different IDs with similar text | No private-text matching or automatic merge |
| Unsupported format/module/schema | Reject whole import with explanation |
| Malformed, invalid, truncated, oversized or excessive nesting | Reject without data changes |

Initial approved validation limits: 5 MiB per file, 10,000 records and nesting depth 16, with tighter property/string limits for the actual shell-preference schema. These are application resource limits, not browser quota promises or permission to collect 10,000 records. Before a future module increases data capacity, review limits and ensure export/import remain compatible; never permit ordinary saves to create an otherwise supported backup that the app cannot restore.

No production safety/exclusion/deletion schema is added now. Before its owning later feature collects data, require restore rules that preserve current stricter recommendation exclusions, global disable and rejected insights; stale backups must not silently weaken them or resurrect deleted private records. Restoring removed content requires explicit restore approval. Deletion-marker/retention details stay gated with the owning feature.

## Proposed dedicated-origin migration boundary

The approved production host uses Cloudflare Pages Free manual Direct Upload. GitHub provides version control.

Treat migration as an independent installation. The old origin and new root each own their database identity, counters, cache and worker. Transfer only validated portable preferences by user-controlled local export, preview and confirmed atomic restoration. Verify actual download, pause concurrent edits, preserve the old origin and follow the conflict, offline, restart and fallback steps in [RELEASE.md](RELEASE.md). Keep live-to-live same-origin update proof pending. Sensitive records require a separate accepted privacy decision and the owning feature's safeguards.

## Privacy, storage availability and hosting gate

The dedicated HTTPS production origin isolates IndexedDB and worker registrations from GitHub project paths. Every script served on the production origin still shares access. Hosting administrators, compromised releases, injected scripts, privileged software and shared profiles can expose data. Browser eviction and unencrypted backup copies remain risks. Hosting requests expose network metadata.

Before real tasks, review and isolate GitHub publishing triggers, restrict publishing rights with MFA, verify the exact asset allowlist and prevent sensitive functionality reaching fallback or preview deployments. Verify production TLS, CSP, framing, MIME, third-party injection and network behaviour on a clean device.

Require an application-level check of the exact HTTPS production origin before enabling personal entry, opening personal stores, saving or restoring personal records. Fail closed on aliases, previews, GitHub Pages and unknown origins. Keep development fixtures synthetic. Test these restrictions independently of deployment controls. Review minimum fields, retention, deletion, shared-device access, unencrypted export handling and recovery. Test offline persistence, updates, concurrency, migrations, conflict handling and rollback with synthetic data. Require separate user privacy and functional acceptance before first real use.

Before sensitive records, the user must approve a documented hosting/privacy decision and mitigation, considering completely free options: a dedicated browser profile used only for trusted Kaizora content, reviewing/removing untrusted same-origin content/workers through a separately approved action, or a dedicated free hosting origin using the existing repository. A profile reduces practical exposure but does not change the same-origin boundary; a dedicated origin still needs trusted code/device protection. A purchased custom domain is not a completely free prerequisite. No provider change, signup, account connection, paid billing or publication is authorised here. Any future origin move requires user-controlled export/import and installed-app testing because storage does not automatically transfer across origins.

Browser data is best-effort by default. Quotas and eviction differ by browser; a shell cache and IndexedDB can both be removed. Storage estimates are approximate and origin-wide, not Kaizora-only capacity. Later offer an explicit persistence request and display granted/denied/unsupported accurately; persistence is not a backup, sync or protection against explicit browser-data deletion, private-session cleanup, device loss or device-level access. Do not probe private-browsing status. Shared-device users may access the same browser profile and exported files; no authentication/app-lock protection is implemented. Website/installed-PWA storage continuity is platform-specific and requires tests.

Keep personal data, secrets and actual backups out of the public repository, logs, URLs, fixtures, error text and network traffic. Existing ignored private directories are not protection for accidentally published content. Use only synthetic fixtures in isolated browser profiles and loopback-only application fixtures; no sensitive data or raw backup upload to tools/services. No browser-wide storage clearing or modification of unrelated keys/databases/caches. Cache repair never reads, migrates or deletes private records.

## Planned files and interface

| File | Responsibility / slice |
| --- | --- |
| `js/data/database.js`, `js/data/schema.js`, `js/data/preferences.js` | First coding slice: initial schema, connection/transaction handling and validated preference persistence |
| `js/data/backup.js` | Later slices: consistent snapshot, validation/preview and atomic restore |
| `js/ui/data-panel.js` | Later backup/status panel as needed; do not create an empty framework now |
| Existing `js/app.js`, `js/appearance.js`, `index.html`, locale files | Initialisation, preference events and truthful bilingual saved/temporary status |
| Existing `css/components.css` | Only necessary storage-status/panel styles using existing tokens |
| Existing `js/pwa.js`, `sw.js` | Release marker/inventory regeneration only unless a separately approved defect needs correction |
| `PLAN.md`, `STORAGE.md`, `README.md`, `FEATURES.md`, `RELEASE.md` | Decisions, acceptance, actual/pending checks and data-preserving recovery instructions |

Use a small Local data and backups panel near existing installation/offline help, without a new route or feature module. Storage status, export, file selection, readonly preview, clear/refresh and confirmed atomic restoration are implemented; persistence requests remain absent/gated. No general clear-all control. Use bilingual keys, native labelled controls, polite status announcements, useful errors, predictable focus, visible focus and adequate touch targets. Retain provisional Malayalam review and instrument-language gates.

## Sequence and acceptance matrix

### Slice 1: database and preferences, approved and locally implemented

The boundary below records slice 1 as implemented in 2.0.2, not authority for another feature. That slice used three data files and existing app/appearance/HTML/dictionaries, without a panel module, stylesheet, dependency or framework. Database name under the production path remains `kaizora:%2FKaizora%2F:data`, structural version 1; settings are created on explicit changes, not seeded on first use. No backup format existed in slice 1; the separately approved slice 2 above now adds export only.

Scope: create `js/data/database.js`, `js/data/schema.js` and `js/data/preferences.js`; open initial database version 1 with only meta/preferences; load/save the existing language and appearance controls. Keep the API limited to the connection/transaction operations and settings functions actually used. No generic module registry, unused indexes, CRUD framework or additional record types.

Historical slice instructions and original acceptance matrix follow. The dated closeout in PLAN.md supersedes pending slice statuses.

Integrate through `js/app.js` and `js/appearance.js`, with only the necessary `index.html`, English/Malayalam dictionary and component-style changes for a labelled, polite storage status. Preserve navigation/focus and PWA startup while handling slow/failed reads. Replace the current always-temporary explanation with truthful loading/saved/temporary/error copy, and keep the last committed state distinct from an unsaved current selection. Handle late startup reads, rapid setting changes and concurrent-tab revision conflicts without losing newer values or making premature saved announcements.

Exercise initial database creation, missing settings defaults, committed setting writes, aborted writes/quota failure, unsupported/denied storage, invalid persisted preferences, blocked upgrades/versionchange and stale-tab writes in an isolated synthetic profile. Only test-owned fixtures may be removed there. Recheck shell routes/history/More, both languages, System theme following and explicit overrides, 320/390/768/1280 widths, 200% reflow/enlarged text, keyboard/focus, console/CSP and cold offline/restart persistence. Compare known unrelated storage sentinels and preferences across shell repair and local complete/rejected update scenarios. Test-only synthetic upgrade fixtures must not add a production version-2 migration. Record blocked checks honestly if the existing tools/environment cannot execute them; do not add dependencies without approval.

Use RELEASE.md to generate a new unpublished release/inventory after establishing the highest published version; changes to `js/pwa.js` and `sw.js` are limited to generated release metadata/inventory. Retain worker logic, waiting activation, checksum validation, exact cache ownership, recovery behaviour and restrictive CSP. Run local inventory/served-byte checks; do not publish. Update the five planning/recovery documents only as needed to distinguish this slice's implemented settings from pending backups and Stage 2 checks.

User phone steps after separate publication approval: (1) choose Malayalam/Dark and wait for saved status, then reload; (2) test English/Light and System, changing device appearance while System is selected; (3) fully close the browser/app, restart and confirm settings; (4) after verified shell caching, cold-open in airplane mode and confirm settings/navigation; (5) use two same-browser tabs, change settings and confirm the other tab refreshes without silently restoring stale values; (6) check enlarged text, rotation, touch/focus and truthful saved/temporary messages. These are proposed tests, not performed now. Destructive/quota/invalid-data simulations remain isolated, never in the user's normal profile.

Exit: settings and failure states pass recorded local checks and required user phone acceptance; unresolved coverage remains explicit. Local results are recorded in PLAN.md; phone acceptance remains pending. This slice cannot complete Stage 3: export, import preview, restoration and their migration/backup tests remain pending. No backup controls, persistence-request control, record-entry UI, sensitive collection or later-stage features are included. Further application edits require the next scoped approval.

| Slice | Scope and approval boundary |
| --- | --- |
| Documentation | This approved change: Stage 2 confirmation, architecture and review/testing plan; no runtime changes |
| 1 - approved, local results accepted | Database lifecycle, initial schema, preference persistence/status and isolated tests; required device/phone acceptance remains pending |
| 2 - approved, local results accepted | Consistent JSON export, unencrypted warning, visible generation time, stale detection and download lifecycle; phone acceptance pending |
| 3 - approved, local results accepted | Bounded validation and read-only import preview; phone checks pending; no preview writes |
| 4 - approved, locally implemented | Explicit confirmation, checked atomic preferences restoration, conflicts and guarded recovery; user review pending |
| 5 - final validation/user gate | Local failure/migration/update regressions included with restoration; user-confirmed phone and other outstanding acceptance remain pending |

The matrix below defines Stage 3 requirements. Slice 1 persistence/transaction and slice 2 export/freshness/failure/responsive/local PWA results are recorded in PLAN.md; device and live checks remain pending; slice 3 validation/preview and slice 4 restoration local results are also recorded there. Passing an export, preference or synthetic upgrade test cannot establish unimplemented restoration/migration behaviour or complete Stage 3.

| Area | Required acceptance evidence |
| --- | --- |
| Persistence | Both languages and all three appearance modes survive reload, browser process restart and cold offline reopening; System follows device changes |
| Errors | Unsupported, denied, blocked, invalid and quota-failing storage gives truthful temporary/recovery state; no deletion, false saved result or broken shell |
| Round trip | Empty-store restore preserves canonical backup fields; replacement deliberately creates the reviewed new local revision/time while retaining local creation time; repeated matching imports are no-ops; export stays available |
| Untrusted files | Malformed/truncated/version/module/type/enum/timestamp/duplicate-conflict/oversize/depth/hostile-text cases reject or require resolution with no unintended writes or execution |
| Abort and interruption | Inject failures after partial requests but before commit; compare prior snapshot after abort; separately test interruption after commit before UI acknowledgement |
| Migrations | Isolated synthetic upgrade preserves records; abort retains prior schema/data; blocked/versionchange and old-code/new-schema cases are safe |
| Multiple tabs | Concurrent settings edits and rapid choices do not lose newer values; a changed preview aborts restoration; notification hints reread committed state |
| Updates/recovery | Complete and rejected updates preserve record snapshots; shell repair/eviction simulations preserve IndexedDB and unrelated-storage sentinels |
| Security/privacy | CSP stays restrictive; safe DOM and known-storage boundaries; no private caches, payload logs, credentials or new external requests |
| Accessibility/regression | 320/390px phone, 768/1280px, English/Malayalam, themes, 200% reflow/text, keyboard/focus/status, navigation/history, console and offline checks |
| User gate | Exact steps and actual browser/device results recorded; required phone acceptance confirmed; outstanding Stage 2 checks retained |

Phone steps after the relevant slice is approved, implemented, locally tested and separately published: select Malayalam/Dark and reload; test English/Light/System; fully close/restart and cold-open offline; export a synthetic/settings backup, change settings, preview and cancel, then restore explicitly; repeat the import; reject a malformed synthetic file; confirm keyboard/touch/enlarged text and committed-result messages; verify preservation after a separately approved update. Backup steps apply only when implemented. Do not clear real site data or simulate failure in the user's ordinary profile. Browser/PWA-context sharing and real live-to-live updates remain separately reported, never inferred from local fixtures.

Before editing code and after each implementation diff, review security/privacy, bugs, data integrity and regressions with severity, impact, fix, actual evidence and unresolved risks. Storage/backup failure tests are meaningful checks, not a scientific validation claim. No sensitive records or later-stage features may begin because the architecture is documented.

## Technical references and limits

These platform sources were consulted during Stage 3 planning on 2026-12-25; they inform engineering boundaries, not scientific validity. No new source lookup or browser test was performed for this documentation slice.

- [IndexedDB characteristics and origin/transaction boundaries](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Basic_Terminology)
- [IndexedDB upgrades, connection coordination and transactions](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)
- [Transaction completion means committed, not merely individual-request success](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/complete_event) (consulted during slice 1 implementation)
- [Browser quotas, persistence and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)

All scientific sources, unresolved permissions, original module requirements and independent feature approvals in the existing research/assessment/engine specifications remain unchanged.
