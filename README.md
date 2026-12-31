# Kaizora

Kaizora is a planned evidence-informed personal development system. It aims to help the user understand behaviour, identify barriers, choose appropriate strategies and review improvement over time, alongside practical tools for daily priorities, focus and personal goals.

The guiding cycle is **Assess → Analyse → Intervene → Track → Adapt**. It applies where useful, without forcing psychological assessments into every feature. Preliminary source verification is recorded in RESEARCH.md; no clinical validity or effectiveness is established for Kaizora, and questionnaire redistribution/translation permissions remain unresolved.

## Original planned features

- Tasks organised by priority and urgency using the Eisenhower matrix, with a Today view showing the top 3.
- Procrastination tools: a "Just 5 minutes" timer, focus timer and "What's stopping me?" note.
- Movie and game wishlist with status and ratings; manual entry first, TMDB movie search later with separate approval.
- Bucket list with categories, target year and completion status.
- Prayer module, with requirements still to be confirmed.
- Daily motivational quote and personal favourites.
- Home screen with the top 3 tasks, an agreed prayer checklist and a quote.
- Local storage with export/import backups; optional future Firebase sync using the free Spark plan only, subject to separate approval and security review.
- Optional future exercise tracking, with scope still to be agreed.

## Proposed scientific capabilities

Subject to research, permissions and user approval:

- Initial personal and procrastination assessments.
- Behavioural profile and contributing-factor/trigger analysis.
- Personalised intervention recommendations.
- Daily check-ins and weekly self-review.
- Periodic reassessment and intervention effectiveness tracking.
- Progress analytics and personal development insights.
- Evidence-informed gamification without guilt or punitive mechanics.

Validated assessments, custom self-reflection and behavioural metrics must remain clearly distinguished. Kaizora must never diagnose mental health conditions or present correlations as causes. Instrument wording, scoring, permissions and scientific claims require verification before implementation. Prefer transparent rules before considering external AI services.

## Expanded research and roadmap

The owner adopted ER-01–ER-07 as preliminary research. The [61-candidate register](FEATURES.md#adopted-er-07-discovery-register) captures adopted priorities and dispositions, original discovery requirements and acceptance gates. The [expanded roadmap](PLAN.md#adopted-expanded-research-roadmap) preserves the original development sequence and requires approval for each slice. Compact mobile navigation remains in place, with grouped destinations introduced progressively as approved modules become available.

Slice 4C completed the isolated synthetic IndexedDB v2 foundation. Public 2.0.8 remains on IndexedDB v1 with personal-data access disabled, and GitHub Pages remains the protected preferences-only 2.0.7 fallback. Slice 4D is unstarted. The [research programme](RESEARCH.md#expanded-preliminary-research-programme) records the evidence and permissions still required.

## Technology and privacy

- Plain HTML, CSS and JavaScript; one codebase and deployment for a responsive website and installable PWA in supporting browsers. Mobile-first, with appropriate tablet/desktop layouts and planned offline use. English and Malayalam support; translations require review.
- Primary production app: https://kaizora.pages.dev/. GitHub hosts version control. Keep the legacy Pages installation for preference recovery only.
- Free services within their free usage limits; libraries, frameworks, build tools and external dependencies require explicit approval.
- All assessment results, tasks, notes, prayer records and other personal data are private and must stay out of this public repository.
- Sensitive information must not be transmitted externally without explicit approval. Future sync and service integrations retain separate approval and security requirements.

## Current development status

Stage 0 and Stage 1 shell acceptance are complete. Stage 2 phone tests passed 9/9. Malayalam review and browser and assistive-technology coverage limits remain open.

Stage 3 is complete for the tested preference, backup, PWA and hosting foundation on release 2.0.7. Cloudflare Pages at https://kaizora.pages.dev/ is primary. GitHub provides version control. GitHub Pages is a preferences-only fallback. Slice 4A is complete for verified publishing isolation. Slice 4B is complete for the tested disabled 2.0.8 release. Slice 4C is complete for the independently verified non-shipping synthetic IndexedDB v2 foundation. The public schema stays at v1. Personal access is disabled everywhere. Personal records require privacy verification and separate user acceptance. See [PLAN.md](PLAN.md) for evidence and open checks. See [STORAGE.md](STORAGE.md) for privacy requirements.

The essential-research exit review and feature-to-stage allocation are documented; preliminary planning is sufficient to prepare the basic Stage 1 implementation plan. Approved requirements and preliminary findings are recorded: R01/R02 are partially researched; R03/R04 documentation reviews are approved with scientific verification open; R05-R08 documentation review is approved with remaining scientific verification and permission gaps retained; R09/R10 are deferred to relevant stages. Scientific details and instrument permissions remain unresolved; closing preliminary planning does not establish scientific completion or app validity. Affected instruments remain blocked independently of the basic shell.

The shell retains responsive mobile/tablet/desktop layouts, semantic patterns/design tokens, English/Malayalam dictionaries and hash navigation. Every unfinished module stays labelled not yet implemented. Stage 2 installation/offline/waiting-update/recovery/CSP safeguards remain intact. Stage 3 adds shell preferences, local export, read-only validation/preview and explicitly confirmed atomic preferences restoration; no dependencies, paid services, analytics, integrations or personal-record collection/storage.

## Local Version 1 and progressive integration

The Version 1 target retains every original module: Tasks, procrastination tools, manual Wishlist, Bucket list, Prayer after requirements confirmation, Motivation and Home. Include local backup, supported PWA installation/offline use, English/Malayalam and release checks. Prayer cannot be called complete while its requirements are undecided; a placeholder is not an implemented module. All application modules are currently not yet implemented.

Optional original non-scored reflection, user-selected support choices, simple strategy feedback and weekly/manual reviews can be added progressively through existing stages; no compulsory daily logging, assessment or scientific score. KBIE, KPIE and KPAE share one modular application and local records. Future modules should extend the shared shell, interface patterns and text keys without rebuilding the whole application.

TMDB (Stage 7) and Firebase (Stage 12) remain planned, separately gated extensions; they need not block independent local modules or Stage 13 release checks. Validated assessments/reassessment, task-opportunity metrics, detailed delay analytics, advanced experiments, predictive analytics, unnecessary gamification and the optional Discovery Centre remain deferred or independently blocked. Exercise remains optional. No original requirement is removed.

Next: Stage 4 planning with synthetic fixtures under the existing approval workflow. Preserve the privacy and verification gates in PLAN.md.

## Local preview and review

From this repository in PowerShell, use the already installed Python standard library:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local shell](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Use HTTP rather than opening index.html directly, because JavaScript modules require an HTTP origin. This local-only server is for this computer; no publication or installation is required. Local verification also used an application-only preview under /Kaizora/ to check repository-prefixed paths.

Language and appearance settings save locally only when the status confirms success after transaction commit. A valid saved choice survives reload, restart and offline use while browser storage remains available. System follows the device theme. Storage failure leaves controls/navigation usable with clearly temporary choices; a stale-tab conflict never silently overwrites a newer record. Change a selection to retry saving (select a different option, then the desired value if needed), or reload to use saved settings. The hash route survives reload. No personal records are collected; browser eviction/data removal can still lose preferences.

For a local backup, choose Prepare backup in Local data and backups, check its UTC generation time and record count, then choose Download JSON. The file contains saved settings only; an empty settings store exports zero records, and temporary selections are not saved by exporting. Check your browser/Downloads folder to verify the actual file: the app reports prepared or download requested, never guaranteed disk saving. A later committed change, including another tab, disables a stale snapshot; prepare again. Downloads are checked against current storage as well. Previously downloaded files are not updated. Backup preparation/download are paused throughout restoration and guarded recovery. Pending operations and old links are retired; already-requested downloads cannot be recalled. Backup operations use the existing database connection and never initialise/reopen storage. If the connection is lost, finish safe recovery or reopen the app.

Backup JSON is unencrypted and readable by anyone with file access. Keep it private and outside this public repository, including shared/cloud-synced Downloads folders. Generation works locally/offline without an export network request or upload. Files use a neutral .backup.json filename covered by the existing ignore rule; test downloads stay in ignored private/. Foundational restoration is now implemented for preferences only; it does not authorise important-record collection or complete the pending device/privacy gates.

To inspect a backup, choose a local JSON file under Validate and preview a backup. The file stays on this device; it is never uploaded. Limits are 5 MiB, 10,000 total array entries and 16 nesting levels, with tighter format-1 token/property budgets; this version accepts only zero or one preference record. A valid preview shows the file generation time/count/schema and saved versus incoming language, appearance, revision and UTC timestamps. Duplicate records/keys, malformed, unsafe or unsupported files are rejected. Revision differences and conflicts are explained without overwriting anything. A changed database invalidates the comparison; Refresh comparison checks again. Clear preview, a cancelled selection or a new/rejected file removes the previous valid comparison. The preview remains read-only; writes require the separate Restore preferences flow. Native picker wording follows the browser/OS; Malayalam application copy remains provisional.

Restoration keeps current preferences by default. To replace differing settings, explicitly choose replacement, check the initially unchecked acknowledgement, choose Review proposed restore, inspect the exact proposed record, then separately Confirm restore. Cancel is focused during final review. Export current settings first and verify the actual download yourself. An empty backup never deletes settings; equal-revision conflicts are blocked. Already-matching settings require no write. Any cancellation, failure or stale data clears authorisation.

Into an empty preference store, supported backup fields are preserved exactly. Replacement retains local creation time, uses the approved backup settings, allocates a revision higher than both records and uses the update timestamp displayed in final review. Local database identity stays unchanged; operational metadata is never imported. Actual restore writes block imported revisions above 1,000,000,000 and reserve at least 1,000,000 safe integer increments. Valid exact/settings-equivalent no-ops need no write and are checked before those limits; equal-revision conflicts remain blocked. Ordinary local saves intentionally consume the reserve one safe increment at a time and stop at MAX_SAFE_INTEGER. Format validity and write eligibility are distinct. Unexpected preference rows or singleton identities block reads/writes/exports/restoration without repair or deletion.

Success means the write transaction completed and current saved settings were refreshed. If the transaction committed but refresh failed, the app says so and keeps editing guarded; use Retry saved-settings refresh or reopen. Do not automatically repeat restoration. A confirmed transaction abort rolls back both stores. Failed attempts require a fresh comparison without automatically claiming saved data changed. Quota/conflict messages stay distinct; an unverified outcome keeps editing/backups guarded and requires reopening, without a rollback or success claim. A closed page/device failure around commit is not guaranteed cancellation, and a retained export is needed to recover an earlier successfully replaced value.

Review all seven views, More navigation, both languages and System/Light/Dark. On desktop, use Tab/Shift+Tab, Enter and Escape and try native browser zoom at 200%. Resize to 320, 390, 768 and 1280 CSS pixels. Malayalam wording is provisional. Local screenshots and temporary verification scripts are in ignored private/stage1-review/; they are not application assets or intended commit content.

Stage 2 code caches a complete public shell, including both languages, under the exact application scope. The first download says the copy is saved; reopening under a matching controlling worker verifies offline readiness. After caching, cold offline reopening/reload and shell controls are supported while those files remain available. Browsers may evict caches. Reconnect and use Check / repair offline access; an independent bilingual recovery screen handles missing caches. A replacement waits for every Kaizora tab/window to close. Cache repair never reads, migrates or deletes private records. See [the release and recovery procedure](RELEASE.md). Source behaviour and phone confirmation do not substitute for undocumented live byte/MIME checks.

Stage 2 phone acceptance passed 9/9 and the installed GitHub update passed 7/7. Repeat the update procedure on the next production release. Earlier slice instructions below are historical.

Stage 3 slice 1 phone steps after separately approved publication: choose Malayalam/Dark and wait for saved status, then reload; test English/Light and System with a device appearance change; fully close/restart and confirm settings; after offline readiness, cold-open/reload in airplane mode and navigate all views; use two same-browser tabs to check committed settings refresh or a truthful stale-choice warning; inspect rotation/enlarged text, touch targets and focus. Report device/browser and website/installed context separately. These user tests are pending; do not clear site data, enter important records or run destructive simulations in your normal browser profile.

Export phone steps after separately approved publication: read the warning in both languages; prepare a settings backup and compare the displayed UTC time/count with the downloaded JSON; verify the actual file exists; change a saved preference locally and from another same-browser tab and confirm the old download link becomes unavailable; prepare again and test after cached cold offline opening; try rapid preparation, keyboard/touch, rotation/enlarged text and cancelling the browser download flow, checking that no saved-file success is claimed. Use preferences/synthetic data only. These manual/device checks remain pending.

## Project documents

- [Roadmap and development history](PLAN.md)
- [Release checksums, updates, recovery and CSP limits](RELEASE.md)
- [Approved local storage and backup architecture; implementation pending](STORAGE.md)
- [Scientific research register](RESEARCH.md)
- [Assessment planning](ASSESSMENTS.md)
- [Proposed behavioural engine specification](BEHAVIOURAL_ENGINE.md)
- [Proposed intervention engine specification](INTERVENTION_ENGINE.md)
- [Proposed progress and adaptation specification](PROGRESS_ENGINE.md)
- [Feature requirements and scope](FEATURES.md)
- [Development agent rules](AGENTS.md)
- [GitHub repository](https://github.com/basharkp/Kaizora)

Read AGENTS.md and PLAN.md before each task. Present an implementation plan and wait for approval before making changes.

## Local Pages package review

Cloudflare Pages serves disabled 2.0.8. GitHub remains the version-control host. The proposed Cloudflare Pages Free Direct Upload folder is generated locally from an approved inventory. The current checkout verifies the review3 package with `python -B tools/prepare-pages.py --verify`. Keep the previous 2.0.7 folder separate. Release 2.0.7 uses the canonical application directory for shell downloads. See [release and migration instructions](RELEASE.md) and [storage privacy boundaries](STORAGE.md).
