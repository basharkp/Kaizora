# Kaizora Feature Requirements Register

Status (2026-12-26): Stage 1 shell/publication and user-confirmed phone acceptance complete; unconfirmed Malayalam linguistic review and browser-specific limits retained. F02 has user-confirmed 9/9 Stage 2 phone tests, with real live-to-live updates and other unverified checks retained in PLAN.md. F03 database/preferences/export/validation local results accepted; approved atomic restoration/audit corrections locally implemented as unpublished 2.0.6 for review, with device/phone acceptance pending. Functional/scientific modules remain unimplemented; Stage 3 incomplete. Original scope, scientific/permission and implementation gates remain intact.

## Scope and status

- Essential: original approved roadmap requirements; implementation plans and approval still apply.
- Proposed: new scientific capabilities, pending research, requirements and user approval.
- Optional: exercise tracking; implement only if requested and scoped.
- Development status, scope and evidence status are separate. F01 shell/publication/phone acceptance is confirmed, with remaining linguistic/browser limits explicit; F02 has 9/9 user-confirmed phone tests but outstanding verification; F03 has locally implemented settings/export/validation/preview/atomic preferences restoration, with review/phone/privacy gates open; other entries remain not started. Stage 1 accessibility checks do not complete F13's later release review.
- Firebase remains a future roadmap item requiring separate approval, described as optional future sync in README.md. It is not required for local use. TMDB also retains its separate approval and security/free-tier gate.

## Approved assessment requirements (2026-12-23)

- Population: adults aged 18+, initially working professionals while compatible with other adults.
- Languages: English and Malayalam; interface language support is separate from questionnaire translation rights and validation.
- Modular structure; adaptive and voluntary ongoing assessment.
- Transparent local JavaScript rules; no paid services or external AI APIs.
- Areas: procrastination; time management; focus and concentration; motivation; self-discipline; goal setting; habits and routines; stress and emotional regulation; digital distractions; sleep and energy; work-life balance; confidence and self-efficacy.
- Validated instruments, custom reflection and behavioural measurements stay separate. IPS-9 is the preferred procrastination shortlist; PPS alternative; GSE candidate only. No questionnaire implementation, translation, thresholds or clinical classes approved.
- Adaptation routes users to independent voluntary modules; it does not authorise altering validated wording, item coverage, reference periods or scoring.
- Procrastination planning covers level, possible reasons, triggers, effects and potential solutions, with each layer labelled by its measurement/evidence type.
- Recommendations remain explainable, voluntary and non-diagnostic. Daily/weekly check-ins are proposed usability cadences, not validated reassessment intervals.
- Standard PWA observations must not be presented as phone-wide external app monitoring or objective attention measurement. See RESEARCH.md T01 and ASSESSMENTS.md.

Evidence findings and unresolved rights are recorded separately in [RESEARCH.md](RESEARCH.md); approved requirements do not establish instrument validity. The optional Personal Discovery Centre (F27) remains proposed.

Approved delivery requirement: one plain HTML/CSS/JavaScript codebase and one deployment serving a responsive website and installable PWA in supporting browsers. Mobile-first with useful tablet/desktop layouts; installation and assessment are not prerequisites to website use. Preserve English/Malayalam support and the completely free, local-first architecture. No cross-device data-sync promise before separately approved Stage 12 Firebase. Browser/standalone storage continuity needs platform testing, not assumption. Existing stage numbers and original requirements/publication gates are retained; the exit review clarifies Stage 1 foundation scope and progressive allocation.
## Approved feature-to-stage allocation

Planning allocation approved through the essential-research exit review. F01 shell/publication/phone acceptance is confirmed, retaining language/browser gaps. F02 phone acceptance is user-confirmed 9/9; pending live-to-live and other verification remain explicit. F03's settings/export/validation slices have accepted local results; approved atomic restoration/audit corrections are locally implemented as unpublished 2.0.6 for review. Phone/privacy/live gates remain open; no later feature is authorised. Other application features remain Not started / not yet implemented; allocation is not permission to build. Lightweight Version 1 portions do not mark a whole scientific feature complete. Existing stage numbers and all original requirements remain; follow dependencies rather than requiring unrelated integrations to finish in numerical order.

| Feature ID | Existing stage / future version | Scope and dependency gate |
| --- | --- | --- |
| F01 | Stage 1; Version 1 foundation | Responsive bilingual shell, reusable interface patterns/design tokens/text architecture, truthful placeholders; separate implementation-plan approval, then separate end-stage Pages approval |
| F02 | Stage 2; Version 1 | One website/PWA codebase, supported installation/offline/safe updates after Stage 1; no separate application |
| F03 | Stage 3; Version 1 | Active-module local schemas, safe migration/export/import and deletion before important records; extend schemas when later modules activate |
| F04 | Stage 4; Version 1 | Tasks/matrix/Today after F03; no task-opportunity or start-time logging required for ordinary use |
| F05 | Stage 5; Version 1 | Timers and optional What's stopping me note after storage; not dependent on an assessment or daily log |
| F06 | Stage 6; Version 1 | Manual movie/game wishlist after storage |
| F07 | Stage 7; future integration, Version 2+ candidate | TMDB retained; separate security/free-tier/credential approval, not a local Version 1 release prerequisite |
| F08 | Stage 8; Version 1 | Bucket-list categories/year/completion after storage; no new psychological scoring |
| F09 | Stage 9; Version 1 module target | Prayer requirements must be confirmed before implementation; a placeholder cannot satisfy this feature |
| F10 | Stage 10; Version 1 | Daily quote/favourites after approved free/local content and storage |
| F11 | Stage 11; Version 1 | Home top 3/prayer checklist/quote after constituent modules; optional progress additions must not block core Home |
| F12 | Stage 12; later separately approved sync | Spark-only Firebase/authentication/restrictive rules/conflicts after local backup architecture; not needed for local Version 1 |
| F13 | Stage 13; Version 1 release checks and ongoing basics | Accessibility begins in Stage 1; review implemented local scope even if independent Stages 7/12 remain pending; later additions retain their own tests |
| F14 | Future Version 2+ after Stage 3; optional later integration | Validated initial-assessment instruments independently blocked by rights/suitability/language/scoring gates; Version 1 original reflection is delivered separately, not a substitute instrument |
| F15 | Future Version 2+ Stage 5 extension | Questionnaire portion blocked pending exact IPS/PPS rights/validation/scoring; independent non-scored reflection remains in F05/F17 |
| F16 | Stages 5/11; lightweight Version 1, richer views Version 2+ | KBIE voluntary capture then factual record/count views after F03/F05; no trait or recurring-pattern model |
| F17 | Stage 5; lightweight Version 1, richer hypotheses Version 2+ | Optional user-confirmed barriers/triggers/classification, clearly separate from scores; data/copy/privacy review first |
| F18 | Stage 5; user-selected Version 1 support, richer matching Version 2+ | Small original strategy catalogue and safety/preferences/exclusions after scoped bilingual/content approval; automated personalised matching not a Version 1 prerequisite |
| F19 | Stage 11; optional Version 1 | Original non-scored check-ins after local data/copy/calendar review; no daily requirement; scheduling/coverage only if opted in |
| F20 | Stage 11; optional Version 1 | User-controlled weekly/manual review of available records; guided monthly workflow deferred to Version 2 |
| F21 | Future Version 2+ after authorised assessment observations | Reassessment independently gated by exact instrument/version/language/permission/scoring/error/responsiveness/interval evidence; not an ungated Version 1 feature |
| F22 | Stages 5/11; simple Version 1 feedback, trials Version 2+ | Reuse KPIE explicit attempts/helpfulness/unwanted experiences; advanced comparisons/trials require additional approval |
| F23 | Stage 11; basic Version 1, advanced Version 2+ | Available approved records/counts/recorded-time totals/coverage; M01-M04 deferred, M11 instrument-gated; no predictive or composite score |
| F24 | Stage 11; basic Version 1, richer adaptation Version 2+ | Supportive explainable factual observations, correction/rejection/disable; safety and exclusions override feedback |
| F25 | Optional future Version 2+ only if wanted | Gamification unnecessary for Version 1; R09 evidence/harm/design review and opt-out required; no punitive mechanics |
| F26 | Stage 14; optional future scope | Exercise only if requested with separately agreed requirements; not required for Version 1 |
| F27 | Optional future Version 2+ Stage 11 extension | Discovery Centre only after separate navigation/scope approval and relevant modules; each validated instrument keeps its own gate, no mandatory onboarding battery |

All original modules remain in the local Version 1 target. Prayer stays undecided until confirmed; do not call Version 1's full module target complete while prayer is only a placeholder. TMDB/Firebase are retained future extensions, not removed requirements. Independent local modules and Stage 13 local release checks may proceed while those integrations remain gated. No stage is marked complete by this table.

Version 1 allows optional original, non-scored personal reflection, user-selected support, simple feedback and weekly/manual review. Validated questionnaires/reassessment, task-opportunity rates, detailed delay analytics, advanced experiments/comparisons, predictive analytics, unnecessary gamification and Discovery Centre remain deferred or independently blocked. Unsupported scoring/diagnostic/causal claims remain prohibited, not promised for a later release.

## Shared acceptance criteria

Every unfinished module or unfinished portion must visibly state not yet implemented, in both interface languages; a shell placeholder or allocation is never a completed feature. Future modules reuse the shared shell, semantic interface patterns, design tokens and bilingual text keys, with small boundaries for rendering, record ownership and storage migrations, avoiding a framework or rebuilding the whole application. All features must preserve privacy, existing data and scope; use approved free technology; pass relevant mobile-width, console and offline checks; and receive user confirmation before stage completion. Data features require safe export/import and migration checks. Existing stage criteria in [PLAN.md](PLAN.md) also apply.

Scientific features additionally require verified evidence/limitations in [RESEARCH.md](RESEARCH.md), approved assessment purpose/population/permissions/interpretation where relevant in [ASSESSMENTS.md](ASSESSMENTS.md), and user approval. No diagnosis, unsupported causal claims, fabricated thresholds, guilt or punitive mechanics. Distinguish validated assessments, custom reflection and behavioural metrics. Use transparent local JavaScript rules; no paid services or external AI APIs; sensitive external data transmission is not approved.

Required data below describes the relevant activated capability, not a universal mandatory form or permission to collect it. Reuse existing records and automatic identity/version metadata; collect only chosen fields needed for the current feature, keep detailed context optional and defer unused schemas/analytics. Stage 1 needs no personal record collection. Never place personal records in this register. Each entry includes all required fields; shared criteria supplement its specific acceptance criteria.

## Essential original scope

### F01: Basic structure, navigation and initial deployment

- Feature name: Basic structure, navigation and initial deployment.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Make the app usable on a phone.
- User problem addressed: No interface exists.
- Proposed functionality: Responsive plain HTML/CSS/JS shell/navigation plus reusable semantic interface patterns, shared design tokens and English/Malayalam text dictionaries. Modular view boundaries let future modules extend the same shell. All unfinished modules explicitly not yet implemented. Initial Pages deployment stays at end of Stage 1 after separate approval; see PLAN.md for exact foundation scope.
- Scientific basis, where applicable: Engineering scope; no psychological measurement.
- Required data: In-memory view/language state and static module/text/status definitions only; no personal records, assessment or persistent user-data architecture in Stage 1. Concrete layout/token values and file plan belong to its separately approved implementation plan.
- Dependencies: Stage 0 complete; essential-research exit/allocation documented; separate Stage 1 implementation-plan approval and separate end-stage Pages publication approval. Instrument permissions are not a shell dependency.
- Acceptance criteria: PLAN.md Stage 1 foundation/navigation/language/component/token/placeholder checks pass; no horizontal overflow; keyboard/focus and browser history/reload work; repository-relative assets load on deployment; user confirms deployed phone tests and reviews Malayalam shell copy. Shared criteria also apply.
- Development status: delivered Stage 1 shell/publication/user-confirmed deployed phone acceptance complete (2026-12-24). Malayalam linguistic approval and untested-browser/assistive-technology limits remain open, not silently declared passed. Low non-blocking wrapped-arrow and missing-English-fallback-notice edge cases retained in PLAN.md. No functional module implemented.

### F02: PWA installation, offline use and safe updates

- Feature name: PWA installation, offline use and safe updates.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Enable resilient access.
- User problem addressed: Offline access and updates must preserve usability and data.
- Proposed functionality: Manifest, supported installation, caching and safe updates for the same responsive website codebase/deployment; no duplicate app or cross-device sync promise.
- Scientific basis, where applicable: Engineering scope; no psychological measurement.
- Required data: Cache metadata; never expose private records as public assets.
- Dependencies: Stage 2; basic deployment and agreed update approach.
- Acceptance criteria: Supported installation works; cached app opens offline; updates preserve records; browser limitations documented. Shared criteria also apply.
- Development status: Stage 2 code implemented under separate approval; user confirms all nine phone tests passed (2026-12-25). Real live-to-live updates, undocumented independent live-byte/MIME checks and all other unverified items remain open in PLAN.md; not fully complete. No new deployment or browser coverage is inferred from this documentation. No personal-data storage or functional module.

### F03: Local storage and export/import backups

- Feature name: Local storage and export/import backups.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Preserve and recover records.
- User problem addressed: Local records need persistence and recovery.
- Proposed functionality: Approved small IndexedDB architecture in STORAGE.md, starting with meta/preferences only, independent versioning, reviewed migrations, consistent export, bounded validation/read-only preview and explicitly confirmed transactional restoration. No silent overwrite of newer records and no success before commit; preserve PWA update/cache-repair safeguards.
- Scientific basis, where applicable: Engineering scope; no psychological measurement.
- Required data: Stage 3 shell language/appearance preferences and minimal schema metadata; isolated synthetic fixtures only. Future owning modules add approved schemas later; actual private backups/personal records never enter the repository.
- Dependencies: Stage 3 approved architecture and separate coding-slice approvals. Existing GitHub Pages retained, no provider/paid-service change; dedicated hosting/privacy decision is mandatory before sensitive record collection. Backups/recovery required before important-record reliance.
- Acceptance criteria: Reload/offline persistence; backup round-trip; invalid imports preserve data; safe migrations; destructive replacement requires confirmation. Shared criteria also apply.
- Development status: Architecture and database/preferences/export/validation local results accepted. Approved atomic restoration with independent-audit corrections locally implemented as unpublished 2.0.6 (2026-12-26): exact review, preserve-by-default choice, explicit replacement acknowledgements, immutable single-use proposal, checked atomic writes and guarded refresh/recovery. Actual reviews/tests in PLAN.md; user review and required phone/device/privacy checks pending. No personal records or production migrations beyond initial schema creation. Stage 3 incomplete; no Stage 4 authority.

### F04: Tasks and Today top 3

- Feature name: Tasks and Today top 3.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Prioritise daily action.
- User problem addressed: Many tasks can obscure the next action.
- Proposed functionality: Priority/urgency sorting, Eisenhower matrix and Today showing up to 3.
- Scientific basis, where applicable: Original organisational framework; effectiveness not established here. Added behavioural claims need research.
- Required data: Task details, priority, urgency and completion; schema pending.
- Dependencies: Stage 4; storage/backups.
- Acceptance criteria: Matrix follows priority/urgency; Today follows agreed ordering; task changes persist and survive backup/restore. Shared criteria also apply.
- Development status: Not started.

### F05: Procrastination fighter and focus tools

- Feature name: Procrastination fighter and focus tools.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Support starting and focusing.
- User problem addressed: The user may struggle to start or describe a barrier.
- Proposed functionality: Just 5 minutes timer, focus timer and What is stopping me note.
- Scientific basis, where applicable: Original tools retained; optional non-scored reflection requires no validated instrument; R02 is partial and R04 documentation review approved with scientific verification open; R05-R08 documentation review approved with remaining scientific verification retained. No effectiveness claim for these app tools is established.
- Required data: Timer settings/state and voluntary barrier note.
- Dependencies: Stage 5; storage/backups; research for scientific claims.
- Acceptance criteria: Timer controls work; background/reload limits documented; private notes persist and round-trip through backups. Shared criteria also apply.
- Development status: Not started.

### F06: Manual movie and game wishlist

- Feature name: Manual movie and game wishlist.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Organise leisure interests.
- User problem addressed: Desired movies/games need a record.
- Proposed functionality: Manual entries with status and rating.
- Scientific basis, where applicable: No psychological assessment needed.
- Required data: Entry details, status and rating.
- Dependencies: Stage 6; storage/backups.
- Acceptance criteria: Entries can be managed, retained offline and restored from backup. Shared criteria also apply.
- Development status: Not started.

### F07: TMDB movie search

- Feature name: TMDB movie search.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Reduce manual entry.
- User problem addressed: Finding movie details takes effort.
- Proposed functionality: Movie search after separate approval.
- Scientific basis, where applicable: No psychological assessment; security/free-tier review pending.
- Required data: Search query and selected public metadata; no private record transmission approved.
- Dependencies: Stage 7; wishlist; security/free-tier review and approved credential handling.
- Acceptance criteria: No confidential frontend credentials; search/failure states work; offline manual entry retained; free-use constraints met. Shared criteria also apply.
- Development status: Not started.

### F08: Bucket list

- Feature name: Bucket list.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Organise long-term goals.
- User problem addressed: Goals need categorisation and progress records.
- Proposed functionality: Categories, target year and done/not-done status.
- Scientific basis, where applicable: Core recordkeeping needs no psychological instrument; extensions pending R10.
- Required data: Goal, category, target year and completion.
- Dependencies: Stage 8; storage/backups.
- Acceptance criteria: Fields and entries can be managed and persist offline and through backups. Shared criteria also apply.
- Development status: Not started.

### F09: Prayer

- Feature name: Prayer.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Support user-defined prayer practice.
- User problem addressed: Requirements have not been supplied.
- Proposed functionality: Details undecided; retain agreed home prayer checklist requirement.
- Scientific basis, where applicable: Do not infer psychological meaning or effectiveness from prayer records.
- Required data: Pending user requirements; records private.
- Dependencies: Stage 9; user requirements and implementation approval.
- Acceptance criteria: Requirements approved before implementation; agreed behaviour/privacy and applicable backup/offline checks pass. Shared criteria also apply.
- Development status: Not started.

### F10: Motivation

- Feature name: Motivation.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Provide selected encouraging content.
- User problem addressed: The user wants a daily quote and favourites.
- Proposed functionality: Daily quote and personal favourites from local content or an approved free source.
- Scientific basis, where applicable: No treatment/effectiveness claim; scientific extensions pending R10.
- Required data: Content metadata and private favourites.
- Dependencies: Stage 10; content/source approval and storage/backups.
- Acceptance criteria: Agreed daily behaviour; persistent favourites; documented offline content availability. Shared criteria also apply.
- Development status: Not started.

### F11: Home screen

- Feature name: Home screen.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Bring daily priorities together.
- User problem addressed: Daily items are scattered.
- Proposed functionality: Top 3 tasks, agreed prayer checklist and quote.
- Scientific basis, where applicable: Practical aggregation; no composite psychological score.
- Required data: Approved task/prayer/quote views; minimise duplication.
- Dependencies: Stage 11; constituent modules and prayer requirements.
- Acceptance criteria: Reflects module changes; useful empty/offline states; user confirms phone tests. Shared criteria also apply.
- Development status: Not started.

### F12: Future Firebase sync

- Feature name: Future Firebase sync.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Offer approved cross-device continuity.
- User problem addressed: Local-only use may not meet future needs.
- Proposed functionality: Future Spark-only sync with authentication and restrictive rules.
- Scientific basis, where applicable: Engineering scope; external assessment analysis not approved.
- Required data: Only explicitly approved sync records, account identity and sync metadata.
- Dependencies: Stage 12; separate approval, limits/security review, backups and conflict policy.
- Acceptance criteria: Users access only their records; rules verified; conflicts/offline recovery preserve data; no paid billing; sensitive sync scope approved. Shared criteria also apply.
- Development status: Not started.

### F13: Accessibility, performance and polish

- Feature name: Accessibility, performance and polish.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Make the app usable and reliable.
- User problem addressed: Usability issues could prevent use.
- Proposed functionality: Accessibility, keyboard, performance, visual, offline/update and backup review.
- Scientific basis, where applicable: No psychological claim.
- Required data: Non-sensitive test fixtures; no telemetry authorised.
- Dependencies: Stage 13; implemented feature set.
- Acceptance criteria: Checks recorded; material issues resolved or accepted; user confirms final phone tests. Shared criteria also apply.
- Development status: Not started.

## Proposed scientific capabilities

### F14: Initial personal assessment

- Feature name: Initial personal assessment.
- Scope: Proposed; research and user approval required.
- Purpose: Understand the starting situation.
- User problem addressed: Goals, context and barriers are not organised.
- Proposed functionality: Independent voluntary assessment modules for approved areas; optional discovery-centre entry point proposed. Suitable authorised instruments only if justified.
- Scientific basis, where applicable: R01 partially researched; official GSE resources reviewed, GSE remains a candidate only. Full applicability and permissions pending.
- Required data: Minimum voluntary responses/context; fields pending.
- Dependencies: Research phase; assessment approval; storage/backups before real records.
- Acceptance criteria: Approved adult/context/language constraints honoured; permissions and language suitability resolved before instrument use; type/limits clear; optional participation; no diagnosis or all-area clinical score. Shared criteria also apply.
- Development status: Not started; remaining feature-specific scientific/permission/requirements gates retained; allocation is in the approved table above; scientific/permission gates remain independent.

### F15: Procrastination assessment

- Feature name: Procrastination assessment.
- Scope: Proposed; research and user approval required.
- Purpose: Explore reported procrastination.
- User problem addressed: Barriers may need structured exploration.
- Proposed functionality: IPS-9 preferred shortlist, PPS alternative; separately labelled reflection about possible reasons, triggers and effects, plus research-reviewed potential solutions. Items/design not implemented.
- Scientific basis, where applicable: R02 partially researched; S02/S03/S05 provide preliminary measurement evidence and S08 limited permissions. Public redistribution, Malayalam translation/validation and detailed scoring interpretation unresolved.
- Required data: Approved responses and instrument/version metadata if selected.
- Dependencies: R02; exact instrument/version and intended-use permissions; English/Malayalam applicability review; ASSESSMENTS.md; storage/backups.
- Acceptance criteria: No items reproduced until authorised; preserve approved wording/scoring; no severity thresholds or clinical labels; separate level, reflection, observations and solutions; never call custom reflection validated. Shared criteria also apply.
- Development status: Not started; remaining feature-specific scientific/permission/requirements gates retained; allocation is in the approved table above; scientific/permission gates remain independent.

### F16: Behavioural profile

- Feature name: Behavioural profile.
- Scope: Proposed; research and user approval required.
- Purpose: Summarise patterns.
- User problem addressed: Records may be difficult to interpret together.
- Proposed functionality: Shared proposed [KBIE specification](BEHAVIOURAL_ENGINE.md): user-correctable descriptive summaries from voluntary events, with input provenance, sample sizes, denominators and missing coverage.
- Scientific basis, where applicable: R03 documentation review approved with scientific verification open; S11-S18 add scoped sources. KBIE rules/categories are not validated; no personality, diagnostic or causal profile model.
- Required data: Approved voluntary event/context records with distinct occurredAt/createdAt, current version and local provenance; original/later plans retained.
- Dependencies: R03 review; BEHAVIOURAL_ENGINE.md; approved local data/rules, bilingual review, privacy and F03 backups.
- Acceptance criteria: Every insight traces to current records/calculation; shows eligible sample, denominator and missing coverage; edits/deletions recompute; no logging-reduction improvement claim, personality or diagnosis; provisional language/routing labels disclosed. Shared criteria also apply.
- Development status: Not started; remaining feature-specific scientific/permission/requirements gates retained; allocation is in the approved table above; scientific/permission gates remain independent.

### F17: Contributing-factor and trigger analysis

- Feature name: Contributing-factor and trigger analysis.
- Scope: Proposed; research and user approval required.
- Purpose: Explore possible barriers.
- User problem addressed: Recurring situations may be unclear.
- Proposed functionality: KBIE barrier/trigger/ABC reflection, four correctable delay classes and transparent rules R03-01 to R03-12; perceived effects stay self-reported. Rescheduling/external constraints remain distinct from procrastination.
- Scientific basis, where applicable: R03 documentation review approved with scientific verification open; S11-S18 scoped evidence. Barrier categories are custom and rules are proposed engineering semantics, not established causes.
- Required data: Voluntary event records with separate barrier/trigger responses, timing precision, emotion/energy/consequence states and versions; no personal records in repository.
- Dependencies: R03 and BEHAVIOURAL_ENGINE.md review; minimum data agreement, bilingual linguistic review, local storage/backups and privacy.
- Acceptance criteria: User can correct/reject classifications/insights; denominators exclude missing/unknown responses; distinguish observation from cause and engineering from science; no event-only probability, diagnosis or objective attention; deletion removes stale outputs. Shared criteria also apply.
- Development status: Not started; remaining feature-specific scientific/permission/requirements gates retained; allocation is in the approved table above; scientific/permission gates remain independent.

### F18: Personalised intervention recommendations

- Feature name: Personalised intervention recommendations.
- Scope: Proposed; research and user approval required.
- Purpose: Suggest relevant strategies with transparent explanations and user control.
- User problem addressed: Choosing an appropriate approach requires context, safety and preference awareness.
- Proposed functionality: [KPIE specification](INTERVENTION_ENGINE.md), integrated with KBIE; I01-I18 candidate strategies, proposed B01-B16 mappings and R04-01 to R04-12; local JavaScript, no paid services, external AI APIs or unapproved dependencies. No duplicate feature.
- Scientific basis, where applicable: R04 documentation review approved with outstanding scientific verification; R05-R08/KPAE documentation review approved with remaining scientific verification retained; S04/S06/S07 reused and S19-S32 scoped. Programme, technique and exact adaptation evidence separate. E1-E4 are not numerical ranks/certainty grades. Null/conflicting findings and unresolved rights remain visible.
- Required data: Voluntary confirmed context, preferences/exclusions and versioned intervention records; suggestion/acceptance/attempt/rejection/stop/review states, explicit outcomes/usefulness/burden/unwanted effects and missingness. Minimum fields and final retention details pending; no personal records in repository.
- Dependencies: R04 review; original bilingual content, permissions/privacy, KBIE and F03 backups; R05-R08 approval before advanced history/analytics; R07 for personal experiment methodology.
- Acceptance criteria: Safety/preferences/rest/assistance override mappings; reject/stop/disable/permanent exclusion and manual restore work across versions; no automatic productivity response to fatigue/constraints. Trace input/strategy/rule versions; missing feedback is not efficacy; timers do not imply completion. Correct/delete/recalculate without resurrecting deleted data or restoring excluded strategies. Show denominators/coverage and context limits; no causal/clinical claims. Shared criteria apply.
- Development status: Not started; R04 documentation review approved with outstanding scientific verification. Version 1 alongside Stage 5 remains a proposal, not implementation authority; stage numbering unchanged.

### F19: Daily check-ins

- Feature name: Daily check-ins.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Offer brief voluntary reflection without unnecessary daily logging.
- User problem addressed: Useful experiences may be forgotten, while compulsory collection can burden the user.
- Proposed functionality: [KPAE](PROGRESS_ENGINE.md) Version 1 original optional energy/experience/task-update/note prompts, skip/pause/resume/disable and one local-day response count; no daily battery or questionnaire.
- Scientific basis, where applicable: R05/S33-S36/S42 scoped methodological/contextual evidence; exact prompts/cadence unvalidated. Daily/weekly/monthly schedules are usability proposals.
- Required data: Minimum voluntary reflection and observation/creation times, local date/zone, schedule/record versions, eligibility/reason and response states; no personal records in repository.
- Dependencies: R05/KPAE review, original bilingual content, local calendar/eligibility design, burden/privacy and F03 backups.
- Acceptance criteria: Ordinary use without tracking; no guilt/catch-up; one eligible closed day once; paused/notApplicable days excluded; skipped/missing not behavioural failure; retrospective entries labelled; M10 coverage not all-life observation. Shared criteria apply.
- Development status: Not started; R05-R08 documentation review approved with remaining verification; Version 1 planning allocation, stage allocation is recorded above; separate implementation approval required.

### F20: Weekly self-review

- Feature name: Weekly self-review.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Review chosen priorities and records with low burden.
- User problem addressed: Records can be hard to interpret, and daily logging may be unnecessary.
- Proposed functionality: KPAE Version 1 user-controlled weekly/manual date-range review with coverage, optional reflection/next steps and skip/pause controls; guided monthly workflow deferred to Version 2.
- Scientific basis, where applicable: R05/S33-S36/S25 context; no validated weekly/monthly assessment schedule or Kaizora review efficacy.
- Required data: References to existing approved observations, review range/zone, optional reflection and choices; avoid duplicated outcomes.
- Dependencies: KPAE/R05 review, original bilingual wording, shared calculations, approved privacy/storage/backups.
- Acceptance criteria: Review possible without daily check-ins; actual periods/coverage/missingness visible; user can correct/reject interpretations or choose rest/no action; no causal claim or punishment. Shared criteria apply.
- Development status: Not started; R05-R08 documentation review approved with remaining verification; essential Version 1 planning allocation, guided monthly improvements deferred; stage allocation is recorded above; separate implementation approval required.

### F21: Periodic reassessment

- Feature name: Periodic reassessment.
- Scope: Proposed; instrument-specific gates and implementation approval required.
- Purpose: Review comparable authorised observations when useful, without unnecessary retesting.
- User problem addressed: Apparent score changes may reflect incompatible measures or measurement error.
- Proposed functionality: KPAE gated M11 comparable observed change; voluntary reassessment only under verified instrument/version/language/scoring and interval rules. No generic daily/monthly testing schedule.
- Scientific basis, where applicable: R06/S37-S39 methodology and S05 limitations; no instrument clearance, RCI, clinical threshold or causal improvement established.
- Required data: Authorised scores/units, instrument/language/scoring/recall versions, observation dates, completeness and evidence/permission references; no items here.
- Dependencies: ASSESSMENTS.md, R01/R02 permissions/language gaps, R06 review, reliability/error/responsiveness and suitability evidence; explicit implementation approval.
- Acceptance criteria: Separate incompatible versions/formats/languages; no subtraction without comparability; distinguish observed, personally meaningful, reliable and causal change; no invented cutoffs or mandatory extra assessments. Shared criteria apply.
- Development status: Not started; R06 documentation review approved with remaining verification; independently gated, not an ungated Version 1 feature; stage allocation is recorded above; separate implementation approval required.

### F22: Intervention effectiveness tracking

- Feature name: Intervention effectiveness tracking.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Review recorded strategy attempts, experiences and outcomes descriptively.
- User problem addressed: Acceptance, attempts, helpfulness and goal outcomes may otherwise be confused.
- Proposed functionality: KPAE Version 1 reuses KPIE strategy feedback and M07-M09; advanced optional descriptive personal trials deferred to Version 2, with preplanned outcomes/periods/context/stop conditions.
- Scientific basis, where applicable: R07/S39-S41 and S13/S25/S30 context; methodology does not validate matching/causal effectiveness. Seven-day periods are optional product defaults only.
- Required data: Existing KPIE records/versioned outcome references; optional trial definition and deviations/missingness in deferred scope, not a second attempt log.
- Dependencies: KPIE/KPAE/R07 review, approved local outcome formats, privacy/backups; additional trial scope/methodology and implementation approval.
- Acceptance criteria: Keep rejected, unattempted, unmet and unreviewed distinct; show denominators/coverage/context and alternative explanations; safety/rest/support/exclusions override trials; no medication changes, reduced rest, significance or causal guarantees. Shared criteria apply.
- Development status: Not started; R07 documentation review approved with remaining verification; feedback Version 1 proposed, advanced trials deferred; stage allocation is recorded above; separate implementation approval required.

### F23: Progress analytics

- Feature name: Progress analytics.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Explain recorded observations and coverage over time.
- User problem addressed: Raw data and missing observations can yield misleading trends.
- Proposed functionality: KPAE stable M01-M12 catalogue with single shared KBIE/KPIE calculations. Version 1 uses available approved factual records/counts, valid recorded-time totals and eligible-answer feedback/coverage with chart gaps; M01-M04 and advanced comparisons are deferred, M11 instrument-gated.
- Scientific basis, where applicable: R08/S33-S42 and reused S05/S13/S25/S27/S30; exact metrics/routing are proposed engineering definitions, not validated scores.
- Required data: Approved canonical observations, units, eligible opportunity/day cohorts, periods/zone/cutoff and calculation/provenance versions; missing states remain explicit.
- Dependencies: KPAE/R08 review; M01-M03 require approved task-opportunity design rather than event-only logs; M11 instrument-gated; owning modules, local storage/backups and privacy.
- Acceptance criteria: Stable M IDs; precise numerator/denominator/time basis; zero denominator unavailable; known non-starts retained in M03; no overlapping focus double counts, missing zeros, incompatible pooling, composite Life/Discipline/Productivity Score or causal trend claim. Shared criteria apply.
- Development status: Not started; R08 documentation review approved with remaining verification; Version 1 basics proposed, improved comparisons deferred; stage allocation is recorded above; separate implementation approval required.

### F24: Personal development insights

- Feature name: Personal development insights.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Offer supportive, explainable reflections and user-chosen adaptation.
- User problem addressed: Summaries can feel judgemental or suggest unjustified conclusions.
- Proposed functionality: KPAE rules with local traceable input/metric versions, enabled only for the allocated capability; assessment/trial/predictive rules remain gated or deferred; users can view, correct, reject or disable feedback, and choose no action/rest/assistance.
- Scientific basis, where applicable: R08/R04 and S42 design context; rules are unvalidated engineering proposals, not psychological or diagnostic conclusions.
- Required data: Existing approved summaries, context/preferences/exclusions and optional insight feedback; no silent note analysis or duplicate behavioural profile.
- Dependencies: KBIE/KPIE/KPAE review, approved original bilingual feedback/safety copy, privacy and data/version/restore rules.
- Acceptance criteria: Supportive/non-judgemental wording, visible rationale/uncertainty/coverage; missing data not failure/lack of progress; refusal, safety/rest, permanent exclusions and rejected insights override adaptation. Correct/delete/recalculate safely without automatic restoration. Shared criteria apply.
- Development status: Not started; R05-R08 documentation review approved with remaining verification; basic supportive factual feedback allocated to Version 1, advanced adaptation deferred; stage allocation is recorded above; separate implementation approval required.

### F25: Evidence-informed gamification

- Feature name: Evidence-informed gamification.
- Scope: Proposed; research and user approval required.
- Purpose: Support voluntary engagement.
- User problem addressed: Engagement tools could create pressure.
- Proposed functionality: Supportive mechanics only after evidence and harm review.
- Scientific basis, where applicable: Pending R09; unnecessary for Version 1, optional future scope only; no reward model or efficacy claim selected.
- Required data: Only approved engagement/progress records and preferences.
- Dependencies: R09; user-approved design and opt-out.
- Acceptance criteria: No guilt, punitive mechanics or misleading scores; opting out preserves core functionality and records. Shared criteria also apply.
- Development status: Not started; remaining feature-specific scientific/permission/requirements gates retained; allocation is in the approved table above; scientific/permission gates remain independent.

## Optional scope

### F26: Exercise tracking

- Feature name: Exercise tracking.
- Scope: Optional.
- Purpose: Support future user-defined exercise goals.
- User problem addressed: Need and scope are undecided.
- Proposed functionality: Scope agreed only if requested.
- Scientific basis, where applicable: Pending R10 if relevant; no health or diagnostic claims approved.
- Required data: Pending minimum fields; records private.
- Dependencies: Stage 14; explicit request, requirements and implementation approval.
- Acceptance criteria: Agreed tracking protects privacy and data, supports backups and relevant offline use; user confirms phone tests. Shared criteria also apply.
- Development status: Not started; requirements undecided.

## Proposed optional product capability

### F27: Personal Discovery Centre

- Feature name: Personal Discovery Centre.
- Scope: Proposed optional capability; user approval required before implementation.
- Purpose: Offer independent entry points to personal assessment areas.
- User problem addressed: An all-area mandatory assessment could be burdensome or irrelevant.
- Proposed functionality: Optional centre for the twelve approved areas, allowing users to choose, skip or revisit modules with transparent local suggestions; no mandatory full battery or global clinical score.
- Scientific basis, where applicable: R01/R02 partial; R03 documentation review approved with verification open; R04 documentation review approved with scientific verification open; R05-R08 documentation review approved with remaining scientific verification retained. The centre remains a product proposal, not a validated assessment framework.
- Required data: Minimum module preferences and approved local records; precise fields and retention pending. No personal records in the repository.
- Dependencies: User approval of centre scope/navigation; F14/F15 and relevant later modules; per-instrument rights, population/language review, privacy and storage/backups. General Self-Efficacy Scale remains a candidate only.
- Acceptance criteria: Centre is optional; independent modules can be skipped; English/Malayalam UI availability does not imply questionnaire validation; validated/custom/behavioural types and limitations visible; adaptive rules explained; no changes to validated item/scoring requirements; no external app monitoring, paid services or external AI APIs. Shared criteria apply.
- Development status: Not started; proposed scope and implementation require approval. Allocation is in the approved table above; separate implementation approval required.

## Documentation status and sequencing

Essential-first research sequencing is approved. Remaining module-specific research may be scheduled at its relevant implementation stage; no evidence, permission, privacy or implementation gate is waived. F16/F17 share one proposed KBIE specification rather than duplicate features. R03 documentation review is approved, with scientific verification open; application development remains not started. R04 documentation review is approved with scientific verification open. The combined R05-R08 research phase is approved; R05-R08 documentation review approved with scientific verification open. Exit review/allocation is recorded; next task is a concrete Stage 1 implementation plan for separate approval, not automatic development; R09/R10 remain deferred with gates intact. No feature IDs or stage numbers are added; allocation is recorded above and does not authorise implementation.
