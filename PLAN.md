# Kaizora Development Plan

App name: Kaizora

A personal, mobile-first PWA built with plain HTML, CSS and JavaScript. Use free services only, and ask before adding any library. Build one feature at a time after presenting a plan and receiving approval.

## Vision and continuous improvement framework

Kaizora is a planned evidence-informed personal development system that helps the user understand behaviour, identify barriers, choose appropriate interventions and measure improvement. This is a design direction; no scientific evidence or instruments have yet been verified for the app.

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

## Shared requirements and completion gate

- Prioritise mobile usability, offline functionality and GitHub Pages compatibility, including repository-relative asset paths.
- Use local storage with export/import backups before relying on the app for important personal records.
- Preserve user data during storage changes and application updates. Never clear data without explicit confirmation.
- Keep personal records and confidential credentials out of the repository and deployed frontend code.
- Review free usage limits, security and potential costs before integrating a service; never enable paid billing without explicit approval.
- Present and obtain approval for each implementation task. Stage descriptions are a roadmap, not permission to implement them.
- For each implemented feature, record mobile-width checks, browser console checks, relevant offline tests and exact phone-testing steps. Separate completed tests from pending tests.
- A stage is fully complete only when its criteria are met and the user confirms the required tests. Documentation-only work does not require browser or phone testing.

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

- Status: pending. Planning registers are established; scientific research is not complete.
- Preserve Stage 0 as complete and retain all Stage 1-14 numbering and existing requirements.
- Agree the intended population, goals, scope and burden of proposed capabilities.
- Research peer-reviewed literature, systematic reviews and established frameworks; verify sources directly and record evidence quality, relevance and limitations in RESEARCH.md.
- Review candidate assessments for validity in the intended population, authorised wording/scoring, reproduction and translation rights, and free-use compatibility. Leave unverified instruments and thresholds pending.
- Define user-approved reflection, behavioural metrics, transparent recommendation rules, privacy boundaries and non-punitive gamification requirements. Do not implement questionnaires without a separately approved implementation task.
- Record assessment decisions in ASSESSMENTS.md and approved scope/dependencies in FEATURES.md. Allocate approved capabilities to later tasks without replacing original modules.
- Completion criteria: agreed research questions reviewed; selected claims, frameworks and instruments have verified sources, limitations and permissions; unsupported items explicitly deferred; intended population, interpretation, privacy and implementation scope reviewed and approved by the user. Pending scientific work must not be labelled complete.
- Next task: present a focused research plan for initial personal and procrastination assessment requirements and obtain approval before research execution.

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

- Stage 0 remains complete. Public GitHub publication and the connection were verified during Stage 0 finalisation; visibility was confirmed by the user.
- Repository: https://github.com/basharkp/Kaizora, branch main. Historical verification matched local and remote main at 43aa41aee1f1a2b77fa1f57067016a5de9334efc; this is not a fresh remote comparison for this task.
- The working tree was clean on main, tracking origin/main, before this framework documentation task.
- The scientific research and requirements phase is pending and precedes Stage 1. Register creation does not complete research; no scientific sources, instruments, scoring methods or questionnaire permissions have been verified in this task.
- No app has been built. Stages 1-14 remain unstarted. Original modules and stage requirements are retained; new scientific capabilities require research and user approval. Exercise remains optional and prayer requirements undecided.
- Initial Pages deployment remains at the end of Stage 1 with separate publication approval. PWA installation, offline caching and update handling remain in Stage 2. No Pages or external service configuration is changed by this task.
- Known limitations: intended assessment population, instruments, evidence strength, permissions, scoring, interpretation, intervention mappings and reassessment schedules remain pending. No clinical validation or effectiveness is claimed.
- Next recommended task: propose a focused research and requirements plan for initial personal and procrastination assessments, including intended population and evidence/permission checks, and wait for approval. Stage 1 follows the research phase and user-approved scope.

## Validation

- Historical repository preparation and Stage 0 finalisation: documentation/configuration diffs, whitespace, LF/encoding, sample ignore rules and local links passed their recorded checks. The user approved the original documents/configuration; read-only Git commands verified the connection and matching commits at that time.
- Current task: read AGENTS.md, PLAN.md and README.md completely; confirmed a clean Git starting state. The user approved the scientific framework documentation plan.
- Current documentation verification passed: reviewed the six documents; confirmed original agent rules, modules, shared requirements, completed Stage 0 history, numbered stage requirements and prior progress entries are preserved. All 10 research topics are pending; all 26 feature entries contain the required fields and are not started; all 11 assessment planning sections are present. Local Markdown links, LF/final-newline/no-BOM encoding, whitespace and the six-file Git change scope passed checks. Browser/phone/offline checks remain not applicable.
- Scientific verification: not performed. Topics, references, evidence quality, questionnaire permissions and assessment details remain pending. No references were populated from memory and no questionnaires or scores were implemented.
- Browser console, phone-width and offline tests: not applicable to this documentation-only task; no app exists. Deployed phone testing remains required in Stage 1.
- Privacy: public documents contain planning only, never assessment responses or personal records. Ignore patterns do not detect all sensitive content or remove tracked files; review content before future commits.

## Progress log

- 2026-12-22: Created AGENTS.md and PLAN.md with project rules, planned modules, and build stages. No app code added. Phone-width testing is not applicable to this documentation-only task.
- 2026-12-22: With the implementation plan approved, expanded project rules, named the app Kaizora, reorganised the roadmap into stages 0-14 with completion criteria, and prepared LF line endings and minimal ignore rules. No app files, packages, service integrations, commits or publishing added. Diff/whitespace, LF/encoding and sample ignore-rule checks passed; only the four intended files changed. User review remains pending; Stage 0 is not fully complete.
- 2026-12-22: Following user approval of the project documents and confirmation of public GitHub publication, verified the clean local main branch, origin URL and matching local/remote commit using read-only Git commands. Marked Stage 0 complete, moved initial Pages deployment to the end of Stage 1 for phone testing, retained PWA work in Stage 2, added README.md and set Stage 1 as next. Documentation review, whitespace, encoding, local-link and final Git status checks passed. No application features, dependencies, commits, pushes or Pages configuration changes made.
- 2026-12-22: With the plan approved, established the proposed Assess -> Analyse -> Intervene -> Track -> Adapt framework, added scientific integrity rules, inserted a pending research and requirements phase before Stage 1, created RESEARCH.md, ASSESSMENTS.md and FEATURES.md, and updated README.md. Stage 0 completion, original modules, stage numbering and prior log entries retained. Scientific details remain unverified; documentation preservation, register-field, link, LF/encoding, whitespace and six-file scope checks passed. No app code, questionnaires, dependencies, paid services, commits or pushes added.
