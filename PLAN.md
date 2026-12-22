# Kaizora Development Plan

App name: Kaizora

A personal, mobile-first PWA built with plain HTML, CSS and JavaScript. Use free services only, and ask before adding any library. Build one feature at a time after presenting a plan and receiving approval.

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

- Maintain the existing local repository and project rules.
- Prepare GitHub integration with consistent LF text line endings and minimal ignore rules for local/private files.
- Completion criteria: documentation reviewed; configuration and Git diff checked; any remaining GitHub connection work recorded; user confirms the required review. Commits, pushes, remote changes and publication require separate approval.

### Stage 1: Basic application structure, responsive layout and navigation

- Create the approved plain HTML, CSS and JavaScript structure and navigation.
- Completion criteria: navigation works at phone widths; layout is usable without horizontal overflow; console checks pass; user confirms phone tests.

### Stage 2: GitHub Pages deployment, PWA manifest, installation, offline caching and update handling

- Prepare and deploy to GitHub Pages only with publication approval.
- Add repository-relative asset paths, PWA metadata, installation support, offline caching and safe update handling.
- Completion criteria: deployed assets and navigation load under the repository path; supported installation works; cached app opens offline; an update preserves user data; console checks pass; user confirms phone tests. Document browser installation limitations.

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

- Existing local Git repository on main; no app has been built.
- Stage 0 documentation and configuration changes implemented and verified; user review is pending. Stage 0 is not marked fully complete.
- No GitHub connection, deployment, Firebase integration or TMDB integration has been configured in this task. Remote configuration has not been inspected.
- All application stages remain unstarted. Exercise tracking is optional.
- Known limitations: prayer and exercise requirements are undecided; external service terms and security approaches must be reviewed before their respective integrations.
- Next recommended task: review the Stage 0 changes and confirm the documentation checks, then propose a focused GitHub connection task for approval before changing remotes, committing or publishing.

## Validation

- Before editing: read AGENTS.md and PLAN.md completely; confirmed a clean Git working tree on main; reviewed the existing .gitattributes.
- Performed: reviewed the final documentation/configuration diff; git diff --check passed; verified all four changed files use LF with a final newline and UTF-8 without a BOM.
- Performed: checked ignore rules against sample environment, credential, private export, temporary and editor paths. These paths are ignored; sanitised .env.example and standard HTML/CSS/JavaScript/PWA source paths remain allowed. No sample files were created.
- Performed: final Git status contains only the intended changes to AGENTS.md, PLAN.md and .gitattributes, plus the new .gitignore. No files were staged or committed.
- Check limitation resolved: the sandbox blocked the initial PowerShell byte inspection; the approved read-only retry verified the file encodings and line endings.
- Ignore-rule limitation: patterns do not detect arbitrary sensitive content or remove files already tracked by Git. Review file contents before any future commit; example environment files must contain placeholders only.
- Browser console, phone-width and offline tests: not applicable to this documentation/configuration task; no app exists yet.
- User review: pending. Review the changed documents, stage criteria and ignore patterns before confirming Stage 0.

## Progress log

- 2026-12-22: Created AGENTS.md and PLAN.md with project rules, planned modules, and build stages. No app code added. Phone-width testing is not applicable to this documentation-only task.
- 2026-12-22: With the implementation plan approved, expanded project rules, named the app Kaizora, reorganised the roadmap into stages 0-14 with completion criteria, and prepared LF line endings and minimal ignore rules. No app files, packages, service integrations, commits or publishing added. Diff/whitespace, LF/encoding and sample ignore-rule checks passed; only the four intended files changed. User review remains pending; Stage 0 is not fully complete.
