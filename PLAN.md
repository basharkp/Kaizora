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
- [Proposed intervention engine](INTERVENTION_ENGINE.md): existing F18 strategy/mapping/rule/outcome specification; R04 drafted pending review/verification, not validated or implemented.

## Modules

### Tasks

- To-do list sorted by priority and urgency using the Eisenhower matrix.
- Today view showing the top 3 tasks.

### Procrastination fighter

- "Just 5 minutes" timer.
- Focus timer.
- A "What's stopping me?" note.

### Wishlist

- Movies and Games, with status and rating.
- Manual entry first; add movie search later via TMDB (free), only after separate approval and a security and free-tier review.

### Bucket list

- Categories.
- Target year.
- Done or not done.

### Prayer

- Details remain undecided until the user provides requirements.

### Motivation

- Daily quote.
- My own favourites.

### Home screen

- Top 3 tasks.
- Prayer checklist, subject to confirmed prayer requirements.
- Quote.

### Optional future exercise tracking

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

- Prioritise mobile usability, offline functionality and GitHub Pages compatibility, including repository-relative asset paths.
- Use local storage with export/import backups before relying on the app for important personal records.
- Preserve user data during storage changes and application updates. Never clear data without explicit confirmation.
- Keep personal records and confidential credentials out of the repository and deployed frontend code.
- Review free usage limits, security and potential costs before integrating a service; never enable paid billing without explicit approval.
- Present and obtain approval for each implementation task. Stage descriptions are a roadmap, not permission to implement them.
- For each implemented feature, record mobile-width checks, browser console checks, relevant offline tests and exact phone-testing steps. Separate completed tests from pending tests.
- A stage is fully complete only when its criteria are met and the user confirms the required tests. Documentation-only work does not require browser or phone testing.

## Proposed intervention implementation priorities

KPIE Version 1: I01, I02, I03, I07, I09, I11, I13 and I15, suggested alongside Stage 5 subject to separate approval. Version 2 covers remaining strategies/context after relevant evidence/content/privacy/bilingual approvals. Version 3 covers adaptive history and descriptive analytics after R05-R08 review. These are proposals only, do not authorise application development and do not change numbered stage scope or completion criteria; see INTERVENTION_ENGINE.md.

## Build stages

### Stage 0: Project documentation, Git setup and repository preparation

- Status: complete.
- Maintain the existing local repository and project rules.
- Prepare GitHub integration with consistent LF text line endings and minimal ignore rules for local/private files.
- Completion criteria satisfied: the user reviewed and approved AGENTS.md, PLAN.md, .gitignore and .gitattributes; configuration and Git diff checks passed during repository preparation; GitHub publication is confirmed by the user and the remote connection is verified. No GitHub connection work remains for this stage.
- Repository: https://github.com/basharkp/Kaizora (public, as confirmed by the user), branch main.
- Read-only verification: origin points to the expected repository; local main tracks origin/main; GitHub HEAD points to main; local HEAD and remote main both resolve to 43aa41aee1f1a2b77fa1f57067016a5de9334efc. The working tree was clean before this documentation update.
- Browser and phone tests are not applicable to Stage 0 because no app exists. Future commits, pushes, remote changes and publication require separate approval.

### Scientific research and requirements phase (before Stage 1)

- Status: in progress, incomplete. R01/R02 partial; R03 documentation review approved with scientific verification open; R04 literature/specification drafted pending user review and remaining verification. R05-R08 proposed next essential measurement group, subject to approval; R09/R10 deferred to relevant stages with gates intact.
- Preserve Stage 0 as complete and retain all Stage 1-14 numbering and existing requirements.
- Population, initial context, languages, modularity and local analysis constraints are approved as recorded above. Specific goals, burden, instrument suitability and implementation details still require review.
- Research peer-reviewed literature, systematic reviews and established frameworks; verify sources directly and record evidence quality, relevance and limitations in RESEARCH.md.
- Review candidate assessments for validity in the intended population, authorised wording/scoring, reproduction and translation rights, and free-use compatibility. Leave unverified instruments and thresholds pending.
- Define user-approved reflection, behavioural metrics, transparent recommendation rules, privacy boundaries and non-punitive gamification requirements. Do not implement questionnaires without a separately approved implementation task.
- Record assessment decisions in ASSESSMENTS.md and approved scope/dependencies in FEATURES.md. Allocate approved capabilities to later tasks without replacing original modules.
- Completion criteria: agreed research questions reviewed; selected claims, frameworks and instruments have verified sources, limitations and permissions; unsupported items explicitly deferred; intended population, interpretation, privacy and implementation scope reviewed and approved by the user. Pending scientific work must not be labelled complete.
- Sequencing approved by user: essential-first research; remaining module-specific research may be deferred until its implementation stage. Scientific evidence, permissions, privacy and implementation approval gates remain mandatory; deferral is not scientific completion.
- Next essential research group proposed: R05-R08 (check-ins/review, reassessment, intervention effectiveness methodology and progress analytics), subject to user approval after review of the R04 draft/open points. R01/R02 instrument and Malayalam rights/validity gaps remain open; no scientific or implementation gate is waived.

### Stage 1: Basic application structure, responsive layout, navigation and initial GitHub Pages deployment

- Status: not started; first application development stage after the scientific research and requirements phase and user approval.
- Create the approved plain HTML, CSS and JavaScript structure and navigation, using repository-relative asset paths.
- At the end of this stage, deploy the basic structure to GitHub Pages to enable phone testing, only after separate publication approval.
- Completion criteria: navigation works at phone widths; layout is usable without horizontal overflow; deployed assets and navigation load under the repository path; console checks pass; exact phone-testing steps are provided and the user confirms the deployed phone tests.

### Stage 2: PWA manifest, installation, offline caching and update handling

- Extend the Stage 1 deployment with PWA metadata, installation support, offline caching and safe update handling, retaining repository-relative asset paths.
- Completion criteria: supported installation works; cached app opens offline; an update preserves user data; deployed assets and navigation continue to load under the repository path; console checks pass; user confirms phone tests. Document browser installation limitations.

### Stage 3: Local data storage architecture and export/import backups

- Define local storage structures, safe migrations and backup export/import.
- Completion criteria: data survives reloads and offline use; valid backups round-trip; invalid imports leave existing data intact; migrations preserve records; destructive replacement requires confirmation; user confirms phone tests with non-sensitive sample data.

### Stage 4: Tasks and Eisenhower matrix, including the Today view

- Implement task management ordered by priority and urgency, the Eisenhower matrix and Today top 3.
- Completion criteria: task changes persist; matrix placement follows priority and urgency; Today shows up to 3 tasks in the agreed order; relevant mobile, console, offline and backup tests pass and are confirmed by the user.

### Stage 5: Procrastination fighter and focus tools

- Add the "Just 5 minutes" timer, focus timer and "What's stopping me?" note.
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
- Completion criteria: home content reflects module changes, works at phone widths and has useful empty/offline states; console checks pass; user confirms phone tests.

### Stage 12: Firebase synchronisation using the free Spark plan only

- Obtain separate approval after reviewing current Spark limits, privacy, authentication and restrictive database security rules.
- Define sync conflicts and preserve local/offline data and backups.
- Completion criteria: authenticated users can access only their own records; rules are verified; sync and conflict handling preserve data; offline recovery works; no paid billing is enabled; user confirms required tests. Pause if requirements cannot be met within approved free limits.

### Stage 13: Final testing, accessibility, performance and visual polish

- Review completed features across agreed phone widths and supported browsers.
- Completion criteria: keyboard and accessibility checks, console checks, performance review, offline/update tests and backup/restore tests are recorded; material issues are resolved or explicitly accepted; user confirms final phone tests.

### Stage 14: Optional exercise tracking

- Proceed only if requested, with separately agreed requirements and approval.
- Completion criteria: agreed tracking works at phone widths, preserves privacy and data, works offline as required and participates in backups; user confirms required tests.

## Current status

- Stage 0 remains complete; original modules, requirements, IDs, progress history and Stage 1-14 blocks/numbering are retained. Working tree was clean on main tracking origin/main before this task. No commits, pushes, remote changes or application development.
- R03 documentation review and essential-first sequencing are approved. R03 scientific verification remains open; approval does not establish validated barriers, rules, translations or behavioural matching.
- R04 literature review and proposed INTERVENTION_ENGINE.md (KPIE, existing F18) are drafted pending user review and remaining verification, not scientifically validated or fully complete. S19-S32 supplement preserved S01-S18; S32 is distinct GetStarted, with S04/S06/S07 reused.
- KPIE contains proposed E1-E4 coverage categories, I01-I18 strategies, B01-B16 candidate mappings and R04-01 to R04-12. Programme, individual-technique and exact Kaizora adaptation evidence remain separate; E categories are not numerical effectiveness ranks or certainty grades.
- Safety/preferences/rest/assistance override mappings. Permanent exclusions persist until manual restoration; versioned records separate suggestions, acceptance, attempts, rejections, outcomes and reviews. Missing feedback does not imply effectiveness/ineffectiveness; timer completion is not task completion. Comparisons acknowledge task difficulty, context, logging frequency and missing observations.
- Null/conflicting findings retained, including Focus, task-completion findings for breaks and overall-performance findings for micro-breaks. S31 abstract stress effect/CI discrepancy unresolved; within-group effects are not between-group efficacy. S32 follow-up is not a controlled long-term comparison. Exact estimates and access scopes in RESEARCH.md.
- R01/R02 partial; adult/bilingual/modular/local-JavaScript requirements unchanged. Instrument redistribution/translation rights, Malayalam validation and linguistic review remain pending. No paid services, external AI APIs or unapproved dependencies.
- R05-R08 are proposed as the next essential progress-measurement research group, subject to approval; R09/R10 remain deferred to relevant stages with evidence/permission/privacy/implementation gates intact.
- Application stages remain unstarted. KPIE Version 1 alongside Stage 5 is a proposal only. Initial Pages deployment remains end of Stage 1; PWA installation/offline/update handling remains Stage 2. Prayer requirements undecided; exercise optional.
- Next recommended task: review R04 documentation and open findings, then approve a focused R05-R08 research plan. No application implementation is authorised.

## Validation

- Read seven project documents completely and checked clean Git status before the approved R04 documentation task; user added safeguards before changes.
- Source verification: checked S19-S32 metadata/abstracts, selected passages and available notices at documented scopes. NLM indexed abstracts used where direct pages failed; S31 accessible abstract reporting issue not silently corrected. Reused S04/S06/S07. No full-text systematic critical appraisal or exact-adaptation efficacy claimed.
- Corrections: supplied Focus author label resolved; online versus issue years distinguished; within-group/between-group and programme/component estimates separated; S31 stress effect/CI inconsistency and S32 uncontrolled follow-up limitation explicit. Unextracted estimates remain unresolved rather than invented.
- Documentation checks passed: scoped source-to-claim review; S01-S18 and R01/R02/R05-R10 preservation; all original modules, Stage 0-14 blocks, feature IDs/titles and prior logs retained. All 14 new source records have 13 fields; all 27 features retain ten fields. E1-E4, 18 strategies with nine fields, 16 exact barrier mappings, twelve rules and 36 record-field names checked. Safety/preferences/exclusions, provenance/versioning, missingness/denominators, manual-versus-suggested origin, acceptance-versus-later-stop and correction/deletion conflicts reviewed. All 31 synthetic specification cases reviewed; ten stated percentages independently recalculated correctly, including corrected/deleted-record examples. Local links, strict UTF-8/no BOM, LF/final newline, whitespace, conflict-marker and exact seven-Markdown-file scope checks passed. README has only the new link; KBIE has only three integration/status edits.
- Runtime phone, console and offline tests: not applicable to documentation only. Synthetic cases are specification reviews, not executed application tests. No questionnaires, therapy materials, personal records, packages, commits or pushes added; AGENTS.md unchanged.
- Open limitations: exact content/translation/material permissions, population applicability, full source appraisal, outcome formats, version/deletion/import policies, bilingual safety content and detailed R07 comparison methodology. Priorities remain proposals.

## Progress log

- 2026-12-22: Created AGENTS.md and PLAN.md with project rules, planned modules, and build stages. No app code added. Phone-width testing is not applicable to this documentation-only task.
- 2026-12-22: With the implementation plan approved, expanded project rules, named the app Kaizora, reorganised the roadmap into stages 0-14 with completion criteria, and prepared LF line endings and minimal ignore rules. No app files, packages, service integrations, commits or publishing added. Diff/whitespace, LF/encoding and sample ignore-rule checks passed; only the four intended files changed. User review remains pending; Stage 0 is not fully complete.
- 2026-12-22: Following user approval of the project documents and confirmation of public GitHub publication, verified the clean local main branch, origin URL and matching local/remote commit using read-only Git commands. Marked Stage 0 complete, moved initial Pages deployment to the end of Stage 1 for phone testing, retained PWA work in Stage 2, added README.md and set Stage 1 as next. Documentation review, whitespace, encoding, local-link and final Git status checks passed. No application features, dependencies, commits, pushes or Pages configuration changes made.
- 2026-12-22: With the plan approved, established the proposed Assess -> Analyse -> Intervene -> Track -> Adapt framework, added scientific integrity rules, inserted a pending research and requirements phase before Stage 1, created RESEARCH.md, ASSESSMENTS.md and FEATURES.md, and updated README.md. Stage 0 completion, original modules, stage numbering and prior log entries retained. Scientific details remain unverified; documentation preservation, register-field, link, LF/encoding, whitespace and six-file scope checks passed. No app code, questionnaires, dependencies, paid services, commits or pushes added.
- 2026-12-23: Recorded approved adult/bilingual/modular assessment requirements and twelve areas; checked supplied research sources at documented scopes and recorded unresolved permissions and access limits. R01/R02 partially researched; R03/R04 preliminary and incomplete; R05-R10 pending. IPS-9 preferred shortlist, PPS alternative, GSE candidate only; Malayalam validity and intended redistribution/translation rights unresolved. Added proposed optional F27 Personal Discovery Centre and PWA monitoring limits. Recommended essential-first/module-specific-later research subject to approval. README status aligned; existing history, modules and stages retained. Source/claim, preservation, field, link, LF/encoding, whitespace and five-file scope checks passed; phone tests not applicable. No code, questionnaire items, dependencies, paid services, personal records, commits or pushes.
- 2026-12-23: With the R03 documentation plan and additional safeguards approved, checked S11-S18 and created proposed BEHAVIOURAL_ENGINE.md for shared F16/F17 use. Documented B01-B16, provisional Malayalam labels, separate occurrence/creation timestamps and barriers/triggers, correctable delay classes, preserved original plans, voluntary data, R03-01 to R03-12, denominators/missingness, logging-frequency limits, traceable insights, recalculation and deletion. R03 literature/specification drafted pending review and remaining verification; not validated or complete. Essential-first sequencing approved; R04 intervention mapping next major research task. Updated linked planning documents and README link; previous sources, IDs, modules, stages and history preserved. Source-scope, preservation, IDs/fields, eighteen synthetic review cases, arithmetic, links, UTF-8/LF, whitespace and six-file scope checks passed; runtime tests not applicable. No app code, executable engine, dependencies, paid services, questionnaire items, personal records, commits or pushes.
- 2026-12-23: Following approval of the R04 plan and added safeguards, recorded R03 documentation review approval with scientific verification open; added scoped S19-S32 research and explicit corrections/null findings while preserving S01-S18. Drafted proposed INTERVENTION_ENGINE.md for existing F18 with E1-E4 evidence-layer distinctions, I01-I18, B01-B16 mappings, twelve rules, versioned voluntary records, missing-data denominators, rest/support/preferences priority, persistent exclusions/manual restore and non-causal comparison limits. Added minimal KBIE integration and README link; implementation priorities remain proposals, no stage renumbering. R04 drafted pending user review and remaining verification; R05-R08 next proposed essential group subject to approval, R09/R10 deferred with gates intact. Documentation preservation, IDs/fields, source-to-claim, safety/privacy/record semantics, all 31 synthetic review cases, ten percentage calculations, links, strict UTF-8/LF, whitespace and seven-file scope checks passed; runtime tests not applicable. Accepted-then-stopped and manual-choice cases explicitly covered. No app code, copied therapy/questionnaire material, dependencies, paid services, personal records, commits or pushes.
