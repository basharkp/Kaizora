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

## Technology and privacy

- Plain HTML, CSS and JavaScript; one codebase and deployment for a responsive website and installable PWA in supporting browsers. Mobile-first, with appropriate tablet/desktop layouts and planned offline use. English and Malayalam support; translations require review.
- Planned GitHub Pages hosting with repository-relative asset paths. Local-first, completely free within approved free-service limits; no cross-device sync promise before the separately approved Firebase stage.
- Free services within their free usage limits; libraries, frameworks, build tools and external dependencies require explicit approval.
- All assessment results, tasks, notes, prayer records and other personal data are private and must stay out of this public repository.
- Sensitive information must not be transmitted externally without explicit approval. Future sync and service integrations retain separate approval and security requirements.

## Current development status

Stage 0 remains complete. Stage 1’s seven-view bilingual shell is published at https://basharkp.github.io/Kaizora/ and the user has confirmed successful Stage 1 phone tests. Malayalam linguistic sign-off and documented browser/assistive-technology gaps remain open. Functional modules, questionnaires, scientific scoring and personal records remain unimplemented. Stage 2 PWA/security work is implemented locally for review; it is not deployed or complete and still requires separately approved publication and confirmed Stage 2 phone tests.

The essential-research exit review and feature-to-stage allocation are documented; preliminary planning is sufficient to prepare the basic Stage 1 implementation plan. Approved requirements and preliminary findings are recorded: R01/R02 are partially researched; R03/R04 documentation reviews are approved with scientific verification open; R05-R08 documentation review is approved with remaining scientific verification and permission gaps retained; R09/R10 are deferred to relevant stages. Scientific details and instrument permissions remain unresolved; closing preliminary planning does not establish scientific completion or app validity. Affected instruments remain blocked independently of the basic shell.

The shell retains responsive mobile/tablet/desktop layouts, semantic patterns/design tokens, English/Malayalam dictionaries and hash navigation. Every unfinished module stays labelled not yet implemented. Approved Stage 2 adds supported installation, offline caching, safe waiting updates, recovery and restrictive CSP, using the same source/deployment architecture. No dependencies, paid services, analytics, integrations, persistent settings or personal-data storage have been added.

## Local Version 1 and progressive integration

The Version 1 target retains every original module: Tasks, procrastination tools, manual Wishlist, Bucket list, Prayer after requirements confirmation, Motivation and Home. Include local backup, supported PWA installation/offline use, English/Malayalam and release checks. Prayer cannot be called complete while its requirements are undecided; a placeholder is not an implemented module. All application modules are currently not yet implemented.

Optional original non-scored reflection, user-selected support choices, simple strategy feedback and weekly/manual reviews can be added progressively through existing stages; no compulsory daily logging, assessment or scientific score. KBIE, KPIE and KPAE share one modular application and local records. Future modules should extend the shared shell, interface patterns and text keys without rebuilding the whole application.

TMDB (Stage 7) and Firebase (Stage 12) remain planned, separately gated extensions; they need not block independent local modules or Stage 13 release checks. Validated assessments/reassessment, task-opportunity metrics, detailed delay analytics, advanced experiments, predictive analytics, unnecessary gamification and the optional Discovery Centre remain deferred or independently blocked. Exercise remains optional. No original requirement is removed.

Next: review Stage 2 changes, screenshots and actual/pending results in PLAN.md. Stage 2 publication requires separate approval; no commit, push or deployment was performed during this task. Stage 3 has not started.

## Local preview and review

From this repository in PowerShell, use the already installed Python standard library:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local shell](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Use HTTP rather than opening index.html directly, because JavaScript modules require an HTTP origin. This local-only server is for this computer; no publication or installation is required. Local verification also used an application-only preview under /Kaizora/ to check repository-prefixed paths.

Language and appearance choices are temporary, kept only in memory and reset on full reload. The hash route survives reload. Persistent settings require separate implementation approval. No personal records are collected or saved, and no personal-data storage is read, modified or cleared by the shell.

Review all seven views, More navigation, both languages and System/Light/Dark. On desktop, use Tab/Shift+Tab, Enter and Escape and try native browser zoom at 200%. Resize to 320, 390, 768 and 1280 CSS pixels. Malayalam wording is provisional. Local screenshots and temporary verification scripts are in ignored private/stage1-review/; they are not application assets or intended commit content.

Stage 2 local code caches a complete public shell, including both languages, under the exact application scope. The first download says the copy is saved; reopening under a matching controlling worker verifies offline readiness. After caching, cold offline reopening/reload and shell controls are supported while those files remain available. Browsers may evict caches. Reconnect and use Check / repair offline access; an independent bilingual recovery screen handles missing caches. A replacement waits for every Kaizora tab/window to close. Updates never clear personal storage. See [the release and recovery procedure](RELEASE.md). The live Stage 1 deployment does not gain these features until Stage 2 is separately published.

For Stage 2 phone checks after separately approved publication: open the repository URL online, wait for caching, close all Kaizora tabs/windows and reopen to verify readiness; install through the supported browser flow; close everything, enable airplane mode and cold-launch/reload; test all seven views, both languages, themes, rotation/enlarged text and back/forward. Reconnect and verify repair/check behaviour. After an approved update, keep two windows open, verify the old version continues without forced reload, then close all and reopen to apply it. Confirm phone/browser versions and results. Stage 1 phone acceptance is already confirmed; these new Stage 2 checks remain pending. Low-priority Stage 1 wrapped-card-arrow and missing-English-fallback-notice-key edge observations remain deferred, along with linguistic/browser limits.

## Project documents

- [Roadmap and development history](PLAN.md)
- [Release checksums, updates, recovery and CSP limits](RELEASE.md)
- [Scientific research register](RESEARCH.md)
- [Assessment planning](ASSESSMENTS.md)
- [Proposed behavioural engine specification](BEHAVIOURAL_ENGINE.md)
- [Proposed intervention engine specification](INTERVENTION_ENGINE.md)
- [Proposed progress and adaptation specification](PROGRESS_ENGINE.md)
- [Feature requirements and scope](FEATURES.md)
- [Development agent rules](AGENTS.md)
- [GitHub repository](https://github.com/basharkp/Kaizora)

Read AGENTS.md and PLAN.md before each task. Present an implementation plan and wait for approval before making changes.
