# Kaizora Development Plan

App name: Kaizora

A personal, mobile-first PWA built with plain HTML, CSS and JavaScript. Use free services only, and ask before adding any library. Build one feature at a time after presenting a plan and receiving approval.

## Vision and continuous improvement framework

Kaizora is a planned evidence-informed personal development system that helps the user understand behaviour, identify barriers, choose appropriate interventions and measure improvement. This is a design direction. Preliminary source checks are recorded in RESEARCH.md; no clinical validity or effectiveness is established for Kaizora or its proposed modules.

**Assess → Analyse → Intervene → Track → Adapt**

1. Assess: understand the current situation using voluntary reflection, behavioural records or an authorised, suitable assessment where justified.
2. Analyse: explore potential contributing factors, triggers, patterns and effects across user-selected areas of life. Present observations and hypotheses with uncertainty; do not infer diagnosis or causation from associations.
3. Intervene: offer user-selected strategies supported by verified evidence where available, with a transparent explanation of why each is suggested and its limitations.
4. Track: record agreed outcomes and use of selected interventions over time, keeping behavioural metrics distinct from validated assessment scores.
5. Adapt: review progress and perceived intervention usefulness, consider alternative explanations and missing data, and let the user adjust or stop an approach.

Use the cycle where appropriate without adding psychological questionnaires to every module. Proposed examples, pending research and approval:

- Tasks and procrastination: reflect on a barrier, explore possible triggers, select an approach and review task progress and intervention use.
- Bucket list: review goals and practical barriers, choose a next step and revisit progress without psychological scoring.
- Motivation: let the user reflect on whether selected content helps; avoid guilt, punishment and claims that quotes treat conditions.
- Wishlist: retain straightforward entry, status and rating functions; no psychological assessment is required.
- Prayer: do not infer psychological meaning or effectiveness from prayer records; requirements remain undecided.
- Optional exercise: agree scope first; do not add diagnostic or health claims without verified support.

### Proposed capabilities: research and approval required

- Initial personal assessment.
- Procrastination assessment.
- Behavioural profile.
- Contributing-factor and trigger analysis.
- Personalised intervention recommendations.
- Daily check-ins.
- Weekly self-review.
- Periodic reassessment.
- Intervention effectiveness tracking.
- Progress analytics.
- Personal development insights.
- Evidence-informed gamification.

These are proposals, not approved instruments or implemented features. Research must determine suitability, evidence, permissions, interpretation, burden and privacy. Prefer transparent rules; sensitive data transmission requires explicit approval. Never describe custom reflection or behavioural metrics as clinically validated assessments.

### Planning registers

- [Research register](RESEARCH.md): evidence, verification, limitations and licensing.
- [Assessment planning](ASSESSMENTS.md): purpose, population, validity, permissions, interpretation and privacy.
- [Feature requirements](FEATURES.md): essential original scope, proposed capabilities and optional scope, including dependencies and acceptance criteria.
- [Proposed behavioural engine](BEHAVIOURAL_ENGINE.md): shared F16/F17 event architecture and safeguards; documentation review approved, scientific verification open, not implemented.
- [Proposed intervention engine](INTERVENTION_ENGINE.md): existing F18 specification; R04 documentation review approved, scientific verification open, not validated or implemented.
- [Proposed progress and adaptation engine](PROGRESS_ENGINE.md): existing F19-F24; R05-R08 documentation review approved with remaining scientific/permission gaps retained; progressive Version 1 allocation, not implementation authority.

## Modules

### Tasks

- Status: not yet implemented.
- To-do list sorted by priority and urgency using the Eisenhower matrix.
- Today view showing the top 3 tasks.

### Procrastination fighter

- Status: not yet implemented.
- "Just 5 minutes" timer.
- Focus timer.
- A "What's stopping me?" note.

### Wishlist

- Status: not yet implemented.
- Movies and Games, with status and rating.
- Manual entry first; add movie search later via TMDB (free), only after separate approval and a security and free-tier review.

### Bucket list

- Status: not yet implemented.
- Categories.
- Target year.
- Done or not done.

### Prayer

- Status: not yet implemented.
- Details remain undecided until the user provides requirements.

### Motivation

- Status: not yet implemented.
- Daily quote.
- My own favourites.

### Home screen

- Status: not yet implemented.
- Top 3 tasks.
- Prayer checklist, subject to confirmed prayer requirements.
- Quote.

### Optional future exercise tracking

- Status: not yet implemented.
- Optional module; requirements and scope must be agreed before implementation.

## Approved assessment requirements (2026-12-23)

- Adults aged 18+, initially adult working professionals while compatible with other adults.
- English and Malayalam support; modular structure and adaptive voluntary ongoing assessment.
- Transparent local JavaScript analysis; no paid services or external AI APIs.
- Twelve approved research/requirements areas are listed in ASSESSMENTS.md: procrastination, time management, focus/concentration, motivation, self-discipline, goal setting, habits/routines, stress/emotional regulation, digital distractions, sleep/energy, work-life balance and confidence/self-efficacy.
- IPS-9 preferred shortlist and PPS alternative; GSE candidate only. No instrument implementation, questionnaire reproduction, clinical classes or invented severity thresholds approved.
- Procrastination planning covers level, possible reasons, triggers, effects and potential solutions, keeping validated assessments, custom reflection and behavioural measurements separate.
- Public-app redistribution, Malayalam translation permissions and Malayalam validation remain unresolved. Limited research/clinical permissions do not resolve all intended uses.
- Proposed optional Personal Discovery Centre: independent modules, user choice and no mandatory full battery. It is not approved for implementation.
- Adaptive recommendations must be transparent, voluntary and non-diagnostic. Daily/weekly check-ins are usability proposals, not validated assessment intervals. PWA limits on external phone-app monitoring must be clear.

Approved product requirements, proposed design choices, independently checked findings, unresolved permissions and pending scientific work are labelled separately in RESEARCH.md, ASSESSMENTS.md and FEATURES.md.

## Shared requirements and completion gate

- Approved delivery requirement: one codebase and one deployment for a responsive website and installable PWA in supporting browsers; mobile-first with appropriate tablet/desktop layouts. Preserve English/Malayalam support, completely free local-first use and no installation/assessment requirement for website access. No cross-device sync promise before separately approved Stage 12 Firebase; platform storage contexts need testing.

- Prioritise mobile usability, offline functionality and GitHub Pages compatibility, including repository-relative asset paths.
- Use local storage with export/import backups before relying on the app for important personal records.
- Preserve user data during storage changes and application updates. Never clear data without explicit confirmation.
- Keep personal records and confidential credentials out of the repository and deployed frontend code.
- Review free usage limits, security and potential costs before integrating a service; never enable paid billing without explicit approval.
- Present and obtain approval for each implementation task. Stage descriptions are a roadmap, not permission to implement them.
- For each implemented feature, record mobile-width checks, browser console checks, relevant offline tests and exact phone-testing steps. Separate completed tests from pending tests.
- A stage is fully complete only when its criteria are met and the user confirms the required tests. Documentation-only work does not require browser or phone testing.

## Approved Version 1 planning scope and future allocation

[FEATURES.md](FEATURES.md) is the authoritative F01-F27 stage/version allocation. All application features remain Not started / not yet implemented. Allocation approves planning direction only, not coding, dependencies, commits, pushes or deployment. Preserve all existing stage numbers and original requirements; independent stages can follow their dependencies while an unrelated integration remains gated.

The practical local Version 1 target includes:

- Stage 1 responsive bilingual shell; Stage 2 supported installation/offline/safe updates; Stage 3 local storage and export/import before important personal records.
- Tasks/matrix/Today (Stage 4), timers and optional What's stopping me note (Stage 5), manual Movies/Games wishlist (Stage 6), Bucket list (Stage 8), Prayer after confirmed requirements (Stage 9), quotes/favourites (Stage 10) and integrated Home (Stage 11), with Stage 13 local release checks and user-confirmed tests.
- Optional original non-scored personal reflection, small user-selected support choices, simple explicit feedback and weekly/manual review, progressively introduced through separately approved feature tasks. No assessment, daily logging, strategy trial or scientific score is necessary for ordinary use. Optional additions must not block the original core modules; do not claim an unfinished portion is complete.

Prayer is retained in the Version 1 module target but remains requirements-blocked; a not-yet-implemented placeholder cannot satisfy it or the full module release target. TMDB (Stage 7) and Firebase (Stage 12) remain planned separately gated extensions, not local Version 1 release prerequisites. Their deferral does not remove those requirements or prevent independent Stage 8-11 local work and Stage 13 checks. Exercise remains optional at Stage 14.

Progressive integration in the same modular application:

| Existing stage | Progressive responsibility |
| --- | --- |
| 1 | Shared shell, minimal reusable semantic interface patterns, design tokens, stable module boundaries and English/Malayalam text keys; truthful unfinished-module states; no personal records or engine implementation |
| 2 | Installation/offline/update handling for that same codebase/deployment |
| 3 | Shared local record identity/version/ownership, active-module schemas, backups/import/migrations/deletion; do not prebuild future instrument/trial stores |
| 4 | Ordinary tasks; no task-opportunity, start-time or assessment requirement |
| 5 | Core F05; optional lightweight KBIE F16/F17 reflection, user-selected KPIE F18 support and F22 feedback after scoped content/data/safety approval |
| 11 | Core F11 Home; optional KPAE F19/F20 review and factual F23/F24 views using existing records/calculations; no independent engine application |
| 13 | Accessibility/quality review of implemented local release scope, while separately gated integrations stay visibly pending; later features retain their own tests |

The initial KPIE strategy pool I01/I02/I03/I07/I09/I11/I13/I15 remains available for a separately reviewed original bilingual subset, not a mandatory full catalogue or treatment claim. Expanded strategies/matching/history, guided monthly workflow, advanced personal trials/comparisons and richer adaptation are deferred beyond Version 1. F14/F15 validated questionnaires, F21/M11 reassessment, F25 gamification and F27 Discovery Centre remain independently blocked/deferred as allocated. M01-M03 opportunity collection/rates and M04 detailed delay analytics are deferred to avoid extra logging. Unsupported scoring, diagnosis, causal claims and predictive analytics are not authorised for a later release merely by naming it Version 2.

Proportionality: reuse tasks/notes/sessions instead of duplicate forms; keep context expandable and metadata automatic. Reflection is non-scored and optional; reminders off until enabled, no catch-up quota. Factual records/counts, valid recorded totals and eligible-answer ratios can be shown from available inputs with samples/denominators/coverage and limits; old 0/1-4/5-9/10+ bands are no longer blanket display gates. A single valid session can contribute a recorded-time total; no sample count proves recurrence/reliability/effectiveness. Missing/invalid required inputs still block the affected calculation, and safety/preferences/exclusions override everything.

Future modules extend the shell, reusable patterns, design tokens, shared text keys and owning records through reviewed migrations instead of rebuilding the app. All unfinished modules/portions must explicitly state not yet implemented in the active interface language; no fake working controls, fabricated dashboard records or placeholders counted as features.

## Build stages

### Stage 0: Project documentation, Git setup and repository preparation

- Status: complete.
- Maintain the existing local repository and project rules.
- Prepare GitHub integration with consistent LF text line endings and minimal ignore rules for local/private files.
- Completion criteria satisfied: the user reviewed and approved AGENTS.md, PLAN.md, .gitignore and .gitattributes; configuration and Git diff checks passed during repository preparation; GitHub publication is confirmed by the user and the remote connection is verified. No GitHub connection work remains for this stage.
- Repository: https://github.com/basharkp/Kaizora (public, as confirmed by the user), branch main.
- Read-only verification: origin points to the expected repository; local main tracks origin/main; GitHub HEAD points to main; local HEAD and remote main both resolve to 43aa41aee1f1a2b77fa1f57067016a5de9334efc. The working tree was clean before this documentation update.
- Browser and phone tests are not applicable to Stage 0 because no app exists. Future commits, pushes, remote changes and publication require separate approval.

### Scientific research and requirements phase (preliminary exit recorded)

- Planning status: essential-research exit review and F01-F27 allocation completed within the approved documentation scope. Planning is sufficient to prepare the Stage 1 implementation plan; no new broad research phase is a prerequisite to the basic shell. Stage 1 has not started and needs separate implementation-plan approval.
- Scientific status: incomplete and feature-specific. R01/R02 partial; R03-R08 documentation reviews approved with remaining verification/permission gaps retained; R09/R10 deferred to relevant uses. No scientific research topic or Kaizora validity is marked complete.
- Readiness dimensions are separate: sufficiently specified design, scientific verification, permission/content/language clearance and implementation approval. Instrument blockers do not block the shell or original non-scored reflection, but continue to block affected instruments and unsupported claims.
- Preserve Stage 0 as complete, every original module/requirement, source/feature/research ID, Stage 1-14 numbering and prior progress history. Use the existing repository and one free, local-first bilingual website/PWA codebase/deployment.
- Population, initial context, languages, modularity and local analysis constraints are approved. Optional original non-scored personal reflection is allowed in Version 1; exact bilingual copy, minimum fields and privacy/feature acceptance still require scoped review before implementation.
- Before relying on a scientific claim, research peer-reviewed literature/systematic reviews/established frameworks, verify the source and record evidence quality, relevance, limitations and permissions in RESEARCH.md. This gate applies to the affected claim/feature, not all unrelated basic development.
- Before an assessment, verify exact instrument/version, population/language suitability, authorised wording/scoring, reproduction/translation rights, free-use compatibility and appropriate interpretation. R01/R02 instrument/Malayalam rights/validity gaps remain open; no questionnaire, severity threshold, RCI or clinical label is authorised here.
- Keep reflection, behavioural metrics, recommendation rules, privacy and supportive non-punitive design transparent. User approval of documents is not proof of clinical validity, causal effectiveness, validated intervals or adequate sample size.
- Scientific completion criteria remain: agreed research questions reviewed; selected claims, frameworks and instruments have verified sources, limitations and permissions; unsupported items explicitly deferred; intended population, interpretation, privacy and implementation scope reviewed and approved. Pending scientific work must not be labelled complete. These are not blanket prerequisites for the shell when the affected capabilities are excluded.
- The R01-R10 exit table in RESEARCH.md records sufficiently specified design, incomplete verification, blocked instruments and deferred research; FEATURES.md records allocation/dependencies and PLAN.md the accepted local release scope. Remaining module-specific research occurs when relevant, without waiving evidence/permission/privacy/implementation gates.
- Next task: present a concrete Stage 1 implementation plan with file boundaries, shell/navigation/interface patterns, token choices, bilingual copy and test steps; wait for separate approval before building. No application code, dependency installation, commit, push or deployment is authorised by this exit review.

### Stage 1: Basic application structure, responsive layout, navigation and initial GitHub Pages deployment

- Status: not started; planning-ready for a concrete implementation plan, execution awaiting separate approval. Instrument permissions are not a dependency of this stage because no instruments or personal records are included.
- Dependencies: Stage 0 complete; approved essential-research exit/allocation and foundation direction; a separately approved Stage 1 implementation plan. Initial Pages publication and deployed phone testing retain separate gates below.
- Scope: one plain HTML/CSS/JavaScript application shell with Home, Tasks, procrastination/focus tools, Wishlist, Bucket list, Prayer and Motivation navigation; module placeholders visibly say not yet implemented in English/Malayalam. Navigation is usable without installation or an assessment and works under the repository path, including direct reload and browser back/forward; choose a simple no-library route/view approach in the implementation plan.
- Reusable interface components: establish a small shared set of semantic navigation, buttons/controls, content cards and status/empty-state patterns used by the shell, with consistent accessible states. Use simple HTML/CSS and only the plain JavaScript helpers actually needed; do not build an unused component framework, every future form or a separate component-showcase application.
- Design tokens: centralise colour roles, spacing, typography/line height, readable content widths, radii and focus/state styling through shared CSS variables. Account for Malayalam text, contrast, reflow and touch targets. Concrete token values/layout choices belong in the implementation plan; no library, external font service, paid asset or build tool is required.
- Bilingual text architecture: stable shared text keys and separate local English/Malayalam dictionaries for all shell labels, module statuses, language controls, help and accessibility text; explicit missing-translation handling, correct document language and shared formatting boundaries. Language switching changes copy, not module identity. Malayalam copy remains provisional until user/fluent-speaker review; interface support does not authorise questionnaire translation.
- Modularity: the shared shell owns navigation/language/layout; each future module has a clear view/data ownership boundary and can reuse the same primitives/text keys. Preserve stable keys and allow later storage/schema extensions with safe migration at their owning stage. KBIE/KPIE/KPAE remain logical capabilities of this application, not separate apps, repositories or deployments. Avoid speculative infrastructure for unimplemented modules.
- Data boundary: static text/module definitions and in-memory view/language state only. No personal-data collection, functional task/timer/wishlist/prayer module, questionnaire, scientific score, engine analysis, remote API, authentication, sync or persistent record schema in Stage 1. No fake personal dashboard records. PWA manifest/install/offline/update work stays Stage 2; important-record storage/backups stays Stage 3.
- Responsive/accessibility acceptance: usable shell at 320px and 390px phone, 768px tablet and 1280px desktop widths, without horizontal overflow; wider screens used appropriately; readable English/Malayalam and 200% text/zoom reflow; semantic landmarks, labelled controls, keyboard navigation and visible focus. Reusable patterns/token/text definitions are shared rather than duplicated per placeholder. These are future checks, not tests performed for this documentation.
- Navigation/content acceptance: each module route/view loads, active navigation state is clear, browser back/forward/reload works, language selection updates all shell/accessibility/status text, and every unfinished module is explicitly not yet implemented. Disabled/planned actions must not imply saving or completed functionality. Repository-relative assets work under the GitHub repository path; console checks pass with no application errors.
- Publication gate: retain initial GitHub Pages deployment at the end of Stage 1, only after separate publication approval. Prepare/review local shell and relevant checks first; do not deploy during this documentation task or automatically with coding approval. Keep stage status awaiting publication/testing if those gates are pending.
- Completion gate: record local checks and Malayalam copy review, repository-path deployed asset/navigation checks, exact phone-testing steps and the user's confirmation of required deployed phone tests. Local previews or placeholders cannot satisfy unperformed deployed tests or later module features. Do not mark Stage 1 fully complete while required publication/user tests are pending.

### Stage 2: PWA manifest, installation, offline caching and update handling

- Extend the Stage 1 deployment with PWA metadata, installation support, offline caching and safe update handling, retaining repository-relative asset paths.
- Completion criteria: supported installation works; cached app opens offline; an update preserves user data; deployed assets and navigation continue to load under the repository path; console checks pass; user confirms phone tests. Document browser installation limitations.

### Stage 3: Local data storage architecture and export/import backups

- Define local storage structures, safe migrations and backup export/import.
- Progressive allocation: F03 stores only activated module schemas with stable identities/versions and record ownership; later scientific/trial records extend storage through safe migrations instead of an upfront universal data system.
- Completion criteria: data survives reloads and offline use; valid backups round-trip; invalid imports leave existing data intact; migrations preserve records; destructive replacement requires confirmation; user confirms phone tests with non-sensitive sample data.

### Stage 4: Tasks and Eisenhower matrix, including the Today view

- Implement task management ordered by priority and urgency, the Eisenhower matrix and Today top 3.
- Completion criteria: task changes persist; matrix placement follows priority and urgency; Today shows up to 3 tasks in the agreed order; relevant mobile, console, offline and backup tests pass and are confirmed by the user.

### Stage 5: Procrastination fighter and focus tools

- Add the "Just 5 minutes" timer, focus timer and "What's stopping me?" note.
- Progressive allocation: separately approved lightweight F16/F17 non-scored reflection, user-selected F18 support and F22 feedback may follow the core F05; they cannot require an assessment or daily log. Keep advanced matching/patterns/trials deferred and unimplemented portions explicit.
- Completion criteria: timer controls and elapsed-time behaviour work; background/reload limitations are documented; notes persist and participate in backups; user confirms mobile and relevant offline tests.

### Stage 6: Movie and game wishlist with manual entry

- Add manual movie and game entries with status and rating.
- Completion criteria: entries can be managed; status and rating persist, work offline and round-trip through backups; user confirms phone tests.

### Stage 7: TMDB movie search integration

- Obtain separate approval after reviewing current security requirements, free usage terms, limits and potential costs.
- Completion criteria: approved credential handling exposes no confidential credentials in the frontend; search and failure states work; offline manual entry remains usable; user confirms phone tests. Keep this stage blocked if a safe, free approach is not approved.

### Stage 8: Bucket list

- Add categories, target year and completion status.
- Completion criteria: entries can be managed; categories, year and done status persist and survive offline use and backup round-trips; user confirms phone tests.

### Stage 9: Prayer module

- Confirm the user's requirements before planning implementation.
- Completion criteria: agreed prayer behaviour is implemented; private records remain protected and included in local backups as appropriate; user confirms mobile and relevant offline tests. Details remain undecided until supplied.

### Stage 10: Motivation module

- Add a daily quote and personal favourites using an approved free source or local content.
- Completion criteria: daily quote behaviour is agreed and works; favourites persist and round-trip through backups; offline behaviour and content availability are documented; user confirms phone tests.

### Stage 11: Home screen integration and refinement

- Bring together the top 3 tasks, agreed prayer checklist and quote.
- Progressive allocation: optional F19/F20 check-ins/weekly-manual review and basic F23/F24 factual views reuse existing KBIE/KPIE records in this application; deferred or blocked scientific capabilities do not block core Home integration.
- Completion criteria: home content reflects module changes, works at phone widths and has useful empty/offline states; console checks pass; user confirms phone tests.

### Stage 12: Firebase synchronisation using the free Spark plan only

- Obtain separate approval after reviewing current Spark limits, privacy, authentication and restrictive database security rules.
- Define sync conflicts and preserve local/offline data and backups.
- Completion criteria: authenticated users can access only their own records; rules are verified; sync and conflict handling preserve data; offline recovery works; no paid billing is enabled; user confirms required tests. Pause if requirements cannot be met within approved free limits.

### Stage 13: Final testing, accessibility, performance and visual polish

- Review completed features across agreed phone widths and supported browsers.
- Validate the implemented local Version 1 scope even if independent TMDB/Firebase integrations remain gated; no unimplemented feature is marked complete. Accessibility basics begin in Stage 1, and future additions retain their own acceptance tests.
- Completion criteria: keyboard and accessibility checks, console checks, performance review, offline/update tests and backup/restore tests are recorded; material issues are resolved or explicitly accepted; user confirms final phone tests.

### Stage 14: Optional exercise tracking

- Proceed only if requested, with separately agreed requirements and approval.
- Completion criteria: agreed tracking works at phone widths, preserves privacy and data, works offline as required and participates in backups; user confirms required tests.

## Current status

- Working tree was clean on main tracking origin/main before this approved eight-document task. All application modules/features are not yet implemented. Stage 0 remains complete; Stage 1 has not started and no other application stage is marked complete.
- R05-R08 documentation review is approved with remaining scientific verification and permission gaps retained. Essential-research exit review and F01-F27 allocation are documented; preliminary planning is sufficient to prepare the basic Stage 1 implementation plan. This does not establish scientific completion or authorise code.
- R01/R02 instruments remain blocked/partial; R03-R08 exact rules, scientific claims, population/language validity and rights remain feature-specific gaps. R09/R10 remain deferred. S01-S42, original modules/requirements, stable feature/research/strategy/metric/rule IDs and all prior history are preserved.
- Local Version 1 retains every original module, offline/PWA and backup requirements, English/Malayalam and optional original non-scored reflection. Prayer requirements remain undecided and must be confirmed before implementation/release completion. TMDB/Firebase are retained future separately gated integrations; exercise optional.
- Stage 1 foundation is specified: reusable semantic interface patterns, design tokens, local bilingual text keys, modular views and explicit not-yet-implemented states. Responsive website/installable PWA use one plain codebase/deployment; completely free/local-first, no pre-Firebase sync promise. Stage 2 installation/offline/update and Stage 3 records/backups remain unchanged in purpose.
- KBIE/KPIE/KPAE integrate progressively through Stages 5/11 after shared foundations/storage, not as separate applications. Factual displays use valid inputs and sample/denominator/coverage, without arbitrary session quotas. Missing data is not failure/lack of progress; refusal/rest/support/preferences/exclusions and user correction remain paramount.
- M01-M04, questionnaires/reassessment, advanced experiments/comparisons, predictive analytics, unnecessary gamification and Discovery Centre remain deferred or independently blocked. No scientific or permission gate waived; no new broad research phase is required for the shell.
- Next task: present the concrete Stage 1 implementation plan and wait for separate approval. Do not build, install dependencies, commit, push or deploy automatically. AGENTS.md unchanged; no application code or personal records added.
## Validation

- All nine documents were read completely for the approved exit-review plan; AGENTS.md/PLAN.md reread and Git status checked clean before updates. No external research, new citations or scientific findings introduced; source scopes and permission gaps retained.
- Documentation checks passed: all 27 unique F01-F27 allocations match existing stages/future versions; every feature retains its ten fields and Not started status. All S01-S42 records, R01/R02/R09/R10 research/permission records, research/feature/strategy/rule/metric IDs/titles, original module requirements and prior progress log preserved. Stage 0 unchanged; all stage numbers/titles retained; unaffected stages unchanged, original Stage 3/5/11/13 requirements retained with allocation notes, Stage 1 foundation expanded as approved. Instrument/scoring/privacy/population safeguards, all R06 assessment gates and all twelve KPIE safety/exclusion rules unchanged. M01-M12 retain ten fields and their core numerator/denominator/eligibility/time/source/missingness definitions. Display policy exit-review-1 removes only blanket factual-display quotas; affected existing 18/31/34-case specifications aligned without activating deferred capabilities. All ten new exit cases desk-reviewed; one-session 15-minute arithmetic and eight representative coverage/correction/deletion fractions checked. All 49 local Markdown links resolve; strict UTF-8/no BOM/LF/final newline, whitespace/conflict and exact eight-Markdown-file scope checks passed. AGENTS.md unchanged; no runtime tests claimed.
- Runtime mobile/tablet/desktop, keyboard, console, PWA/offline/update and deployed phone checks not applicable to documentation only. Stage 1 acceptance criteria describe future tests, not performed tests. No stage or scientific topic declared complete by this review.
- Open: instrument redistribution/translation/scoring/validity and population/language applicability, source appraisal/reporting gaps, Malayalam copy review, exact Stage 1 file/layout/token choices, prayer requirements and each later feature's data/content/privacy/import/migration details. Only the relevant implementation is blocked; the basic shell plan can proceed for approval.

## Exit-review specification cases

Documentation-only consistency checks; no running application tests or personal records.

| Case | Expected planning decision |
| --- | --- |
| IPS redistribution or Malayalam validation unresolved | Keep the instrument blocked; allow preparation of a Stage 1 shell plan with no questionnaire |
| User chooses an original reflection note and skips all other prompts | Permit optional non-scored Version 1 reflection after scoped implementation approval; no score, diagnosis, required daily log or failure inference |
| One valid 15-minute recorded session, no others | When M05 is implemented, permit the factual 15-minute total with one-session scope/limits; no ten-session quota or objective-focus claim |
| Required outcome missing or denominator zero | Unavailable affected calculation, visible missingness; never fill zero or infer failure/progress |
| Stage 1 placeholders use shared components/tokens/dictionaries | Validate shell foundation only; all unfinished modules explicitly not yet implemented, no functional module or scientific-feature completion claim |
| Malayalam shell wording not yet reviewed | Shell implementation can be planned; bilingual Stage 1 completion/copy review remains pending, instrument translations still independently gated |
| TMDB/Firebase not separately approved | Preserve Stages 7/12 pending; independent local modules and Stage 13 local checks need not wait; no integration or sync promise |
| Prayer has only an unimplemented placeholder | Retain module and Stage 9 requirement confirmation; do not mark prayer or the full Version 1 module target complete |
| Future module is introduced | Extend existing view/text/record ownership with reviewed migrations and shared patterns; do not create a separate app or require a full rebuild |
| Coding plan or local shell checks approved, publication not approved | No automatic Pages deployment; Stage 1 remains awaiting required publication and deployed phone confirmation |
## Progress log

- 2026-12-22: Created AGENTS.md and PLAN.md with project rules, planned modules, and build stages. No app code added. Phone-width testing is not applicable to this documentation-only task.
- 2026-12-22: With the implementation plan approved, expanded project rules, named the app Kaizora, reorganised the roadmap into stages 0-14 with completion criteria, and prepared LF line endings and minimal ignore rules. No app files, packages, service integrations, commits or publishing added. Diff/whitespace, LF/encoding and sample ignore-rule checks passed; only the four intended files changed. User review remains pending; Stage 0 is not fully complete.
- 2026-12-22: Following user approval of the project documents and confirmation of public GitHub publication, verified the clean local main branch, origin URL and matching local/remote commit using read-only Git commands. Marked Stage 0 complete, moved initial Pages deployment to the end of Stage 1 for phone testing, retained PWA work in Stage 2, added README.md and set Stage 1 as next. Documentation review, whitespace, encoding, local-link and final Git status checks passed. No application features, dependencies, commits, pushes or Pages configuration changes made.
- 2026-12-22: With the plan approved, established the proposed Assess -> Analyse -> Intervene -> Track -> Adapt framework, added scientific integrity rules, inserted a pending research and requirements phase before Stage 1, created RESEARCH.md, ASSESSMENTS.md and FEATURES.md, and updated README.md. Stage 0 completion, original modules, stage numbering and prior log entries retained. Scientific details remain unverified; documentation preservation, register-field, link, LF/encoding, whitespace and six-file scope checks passed. No app code, questionnaires, dependencies, paid services, commits or pushes added.
- 2026-12-23: Recorded approved adult/bilingual/modular assessment requirements and twelve areas; checked supplied research sources at documented scopes and recorded unresolved permissions and access limits. R01/R02 partially researched; R03/R04 preliminary and incomplete; R05-R10 pending. IPS-9 preferred shortlist, PPS alternative, GSE candidate only; Malayalam validity and intended redistribution/translation rights unresolved. Added proposed optional F27 Personal Discovery Centre and PWA monitoring limits. Recommended essential-first/module-specific-later research subject to approval. README status aligned; existing history, modules and stages retained. Source/claim, preservation, field, link, LF/encoding, whitespace and five-file scope checks passed; phone tests not applicable. No code, questionnaire items, dependencies, paid services, personal records, commits or pushes.
- 2026-12-23: With the R03 documentation plan and additional safeguards approved, checked S11-S18 and created proposed BEHAVIOURAL_ENGINE.md for shared F16/F17 use. Documented B01-B16, provisional Malayalam labels, separate occurrence/creation timestamps and barriers/triggers, correctable delay classes, preserved original plans, voluntary data, R03-01 to R03-12, denominators/missingness, logging-frequency limits, traceable insights, recalculation and deletion. R03 literature/specification drafted pending review and remaining verification; not validated or complete. Essential-first sequencing approved; R04 intervention mapping next major research task. Updated linked planning documents and README link; previous sources, IDs, modules, stages and history preserved. Source-scope, preservation, IDs/fields, eighteen synthetic review cases, arithmetic, links, UTF-8/LF, whitespace and six-file scope checks passed; runtime tests not applicable. No app code, executable engine, dependencies, paid services, questionnaire items, personal records, commits or pushes.
- 2026-12-23: Following approval of the R04 plan and added safeguards, recorded R03 documentation review approval with scientific verification open; added scoped S19-S32 research and explicit corrections/null findings while preserving S01-S18. Drafted proposed INTERVENTION_ENGINE.md for existing F18 with E1-E4 evidence-layer distinctions, I01-I18, B01-B16 mappings, twelve rules, versioned voluntary records, missing-data denominators, rest/support/preferences priority, persistent exclusions/manual restore and non-causal comparison limits. Added minimal KBIE integration and README link; implementation priorities remain proposals, no stage renumbering. R04 drafted pending user review and remaining verification; R05-R08 next proposed essential group subject to approval, R09/R10 deferred with gates intact. Documentation preservation, IDs/fields, source-to-claim, safety/privacy/record semantics, all 31 synthetic review cases, ten percentage calculations, links, strict UTF-8/LF, whitespace and seven-file scope checks passed; runtime tests not applicable. Accepted-then-stopped and manual-choice cases explicitly covered. No app code, copied therapy/questionnaire material, dependencies, paid services, personal records, commits or pushes.
- 2026-12-23: With the R05-R08 implementation plan and additional low-burden/supportive/local-first/bilingual safeguards approved, recorded R04 documentation review approval with scientific verification open. Added scoped S33-S42 and corrections/limits, preserving S01-S32; drafted PROGRESS_ENGINE.md for existing F19-F24 with M01-M12, fifteen rules, voluntary reviews, calendar/day/opportunity semantics, instrument gates, deferred descriptive trials, coverage, safety/preferences and versioned provenance. Recorded approved responsive website/installable PWA use from one codebase/deployment, without pre-Firebase sync promises. Version 1 and deferred priorities remain proposals; Stage 0 completion, original modules/stages/IDs/history preserved. Documentation source/claim, preservation, IDs/fields, metric/timezone/missingness/safety/privacy semantics, all 34 synthetic cases, thirteen percentage fractions plus timing/median/pooled-rate arithmetic, 46 local links, strict UTF-8/LF, whitespace and exact eight-file scope checks passed; runtime tests not applicable. Next: essential-research exit review and feature-to-stage allocation, not automatic Stage 1. No app code, dependencies, paid services, copied questionnaires/proprietary materials, personal records, commits or pushes; AGENTS.md unchanged.
- 2026-12-23: With the essential-research exit/allocation plan approved, recorded R05-R08 documentation approval while retaining all scientific/permission gaps. Classified R01-R10 readiness and allocated F01-F27 to existing stages/future versions; retained every original module and independent TMDB/Firebase/prayer/instrument gates. Defined practical local Version 1 with optional original non-scored reflection, progressive KBIE/KPIE/KPAE integration, proportionate records and factual displays without arbitrary count quotas. Specified Stage 1 reusable interface patterns, design tokens, bilingual text architecture, modularity, truthful unfinished states, dependencies and future acceptance/publication/phone gates. Preliminary planning is sufficient for a Stage 1 implementation plan, not scientific completion or coding approval. Allocation/dependency/status, independent-gate, preservation, revised display-policy, ten exit-case and affected prior-case reviews passed; one-session and eight coverage fractions checked; 49 local links, strict UTF-8/LF/whitespace and exact eight-file scope verified. No app/runtime tests, code, dependencies, commits, pushes or deployment; AGENTS.md unchanged.
