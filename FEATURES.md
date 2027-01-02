# Kaizora Feature Requirements Register

Stage 3 is complete for the tested preference, backup, PWA and hosting foundation on release 2.0.7. Cloudflare Pages at https://kaizora.pages.dev/ is primary. GitHub provides version control. GitHub Pages is a preferences-only fallback. Slice 4A is complete for verified publishing isolation. Slice 4B is complete for the tested disabled 2.0.8 release. Slice 4C is complete for the independently verified non-shipping synthetic IndexedDB v2 foundation. The public schema stays at v1. Personal access is disabled everywhere. Personal records require privacy verification and separate user acceptance. See [PLAN.md](PLAN.md) for evidence and open checks.

## Scope and status

- Essential: original approved roadmap requirements; implementation plans and approval still apply.
- Proposed: new scientific capabilities, pending research, requirements and user approval.
- Optional: exercise tracking; implement only if requested and scoped.
- F01 shell accepted. F02 phone acceptance 9/9 and same-origin update 7/7 confirmed. F03 accepted for preferences. Functional modules await implementation. F13 accessibility review remains open.
- Firebase remains a future roadmap item requiring separate approval, described as optional future sync in README.md. It is not required for local use. TMDB also retains its separate approval and security/free-tier gate.

The owner approved [English-first interface development](PLAN.md#owner-approved-english-first-development). Historical bilingual requirements below remain recorded. For new work, use English interface copy and retain English accessibility and Unicode data tests. Malayalam interface work, translation and native linguistic/interface acceptance are deferred. Preserve the multilingual architecture, language selector, dictionaries, existing language IDs and saved selections, multilingual records and all research. A future separately reviewed release can make the Malayalam option visible but temporarily disabled. The published releases retain their accepted language behaviour. Assessment language, translation rights and validity remain separate research and permission questions.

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

Original allocation and research exit decisions stand. Stage 3 acceptance covers the foundation only. All later implementation, scientific and rights gates apply.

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

Every unfinished module or portion must visibly state its status in the active interface language. The accepted bilingual shell remains recorded below. Future modules reuse the shared shell, semantic interface patterns, design tokens and multilingual text keys, with small boundaries for rendering, record ownership and storage migrations. All features must preserve privacy, existing data and scope, use approved free technology, pass relevant mobile-width, console and offline checks, and receive user confirmation before stage completion. Data features require safe export/import and migration checks. The [English-first policy](PLAN.md#owner-approved-english-first-development) and existing stage criteria in [PLAN.md](PLAN.md) apply.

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
- Development status: Stage 2 implemented. User confirmed 9/9 phone tests and 7/7 installed GitHub update checks. Preserve remaining platform limits in PLAN.md.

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
- Development status: F03 is accepted for public preferences and atomic preference backup recovery. Slice 4D is [complete for the accepted non-shipping synthetic scope](PLAN.md#slice-4d-conditional-closeout) of format-2 export, bounded local validation and existing-only read-only preview. Malayalam preferences and multilingual task data remain portable. Format-2 restoration, migrations and personal collection require separate acceptance.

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

## Expanded planning status

Shipped scope covers F01, F02 and public preference-only F03. F04's task and Today transaction foundation is accepted in non-shipping synthetic Slice 4C. The public Tasks workflow is pending. F13 has shell practices in place, with broader acceptance still open. Existing approved requirements still need individual implementation approval. Keep the original identifier and its owning record when an ER-07 candidate integrates with it.

## Adopted ER-07 discovery register

The **Discovery requirement** column summarises the handover intent. The [original discovery requirements](#original-discovery-requirements) retain the full handover wording and its historical labels. The minimum scope and later enhancements are ER-07 proposals. Each persistent candidate inherits F03’s local validation, canonical identity, bounded export/restore, migration, deletion and freshness rules. Every interface inherits F01/F13 bilingual copy, keyboard and touch access, focus management, accessible status, reflow and supported-device testing. Each local minimum has **no mandatory service fee**. Content, external rights and device dependencies are noted where relevant. See the [consolidated evidence and rights](RESEARCH.md#er-07-consolidated-evidence-and-rights).

**Status:** *Partial* is synthetic or shell scope only. *Approved scope* means an existing requirement awaits implementation. *Existing proposal* extends a documented feature or engine. *New* means the candidate has no current implementation allocation. An *Integrate* disposition reuses an owner or calculation. *Conditional* requires a named decision or dependency before inclusion in implementation.

**Evidence shorthand:** *Practical* means useful recordkeeping or interface functionality with no established outcome effect. *Related* means research supports a related technique or outcome. *Indirect* means observational, theoretical or transfer evidence. *Open* means evidence, permissions or feasibility for the intended use remain insufficient. The [research programme](RESEARCH.md#expanded-preliminary-research-programme) identifies the sources and limits. Complexity refers to the proposed minimum or, for deferred work, a credible future implementation.

### FD-001–FD-020

| ID and feature | Discovery requirement | Status, owner and references | Minimum scope and possible enhancement | Evidence, feasibility and dependency | Privacy, accessibility and recovery | Priority, disposition and acceptance |
|---|---|---|---|---|---|---|
| **FD-001 Annual life planner** | Yearly objectives and milestones without a forced schedule | New · Goals · Q01, FD-003, R08, M12 | Year filter and a small list of named goals. Later, annual review and optional life areas. | Related goal/monitoring research, S24/S25. Feasible, medium, after F04/F03. | Private goal text, list view, stable year and milestone references. | **P1 Include · Planning.** A goal appears once and survives review and restore. Confirm initial goal fields under C-02. |
| **FD-002 Annual reflection** | Review intended outcomes and available records with optional free text | Existing proposal · KPAE reviews · F20/F24, R05/R08, I18, M12 | Manual annual review linked to selected outcomes. Later, a comparison with the prior year. | Related structured reflection, S25. Feasible, medium, after Goals and FD-054. | Private review text, readable evidence summary, preserve horizon and missing states. | **P3 Integrate · Reviews.** A missing review remains unknown after restore. Confirm annual cadence and prompts under C-09. |
| **FD-003 Goal decomposition and milestones** | Independent goal, milestone and action states | New · Goals · Q01, F04, I02, M12 | Optional milestones and task references. Later, reorder or show a journey. | Related/indirect. Feasible, medium, after recoverable Tasks. | Private milestones, keyboard move controls, bounded IDs and explicit link-removal rules. | **P1 Include · Planning.** Editing or completing one linked task preserves independent goal and milestone state. C-02. |
| **FD-004 Today dashboard and top-three priorities** | Up to three priorities with explicit selection and expiry | Partial · Tasks/Today · F04/F11, Q03, 4C, 4I | Approved suggestions, pins, hide/undo/reset. Later, show the same result in Home. | Practical. Feasible, high, after 4D–4H and the 4C coordination contract. | Private titles, accessible order and controls, atomic link cleanup and durable expiry. | **P1 Integrate · 4I/11.** Pass 0–4 tasks, pin replacement, clock changes, contention and recovery. Separate slice approval under C-01. |
| **FD-005 Weekly calendar** | Mobile week navigation with tasks distinct from events | New · Planner · Q02, F04, FD-007 | Week agenda showing existing deadlines and dated plans. Later, a grid with equivalent list. | Practical; S06 related to time management. Feasible, medium, after Tasks. | Private schedule, labelled date navigation, derive deadlines from Tasks. | **P1 Include · Planning.** Undated, due and timed items have distinct behaviour across weeks and zones. C-02. |
| **FD-006 Task rescheduling** | Change a deadline without silent carryover | Approved scope · Tasks · F04, Q02/Q03, 4F | Explicit date edit. Later, a Planner entry point and separately justified history. | Practical. Feasible, medium, after 4D/4E. | Private dates and titles, accessible date entry, stale-write refusal. | **P1 Integrate · 4F, then Planner.** Edit the canonical deadline, preserve flags and recalculate eligibility. C-01 for 4F, C-02 for the later entry point. |
| **FD-007 Time blocking** | Flexible durations and buffers, with plan distinct from actual | New · Planner · Q02, I10, FD-005 | Manual timed block with optional task link. Later, buffers and templates. | Practical; S06 indirect for exact design. Feasible, medium, after agenda. | Private times, non-drag editing, bounded intervals with zone and original intent. | **P2 Include · Planning.** Verify overlapping blocks, civil-time ambiguity and overnight display. C-02. |
| **FD-008 Habit tracker and matrix** | Editable frequency, rest/skip/unknown and optional streaks | New · Habits · Q04, R05/R10, I16, FD-051 | One routine, schedule and manual occurrence. Later, an accessible matrix and optional neutral continuity display. | Related contextual repetition, S27, with variable timescales. Feasible, medium, after module recovery. | Private routines, descriptive cell labels and list alternative, versioned schedules. | **P2 Include · Habits.** Skipping, rest and absence remain different after a schedule change and restore. C-04. |
| **FD-009 Progress indicators** | Show timeframe, denominator and missingness without a global score | Existing proposal · KPAE · F23/F24, R08, M01–M12 | Factual counts and eligible totals from available approved inputs. Later, selected charts. | Related S25. Feasible, medium, after owner queries and metric definitions. | Opt-in sources, text equivalents, preserve inputs and recompute. | **P2 Integrate · 11.** Each result shows period, coverage and provenance. Zero denominator is unavailable. C-09. |
| **FD-010 Customisable dashboard** | Choose, order and hide sections without data loss | Partial shell · Home/preferences · F01/F11/F13, Q15 | Opt-in card visibility after core Home. Later, manual ordering. | Practical. Feasible, medium, after approved source views. | Sensitive cards off by default, movable by buttons, store settings rather than card contents. | **P3 Conditional · Home extension.** Hide/reset removes display only and works by keyboard. C-09. |
| **FD-011 Personal journal** | Optional text, dates and tags with private export and deletion | New · Journal · Q13, R05/R10 | Create, edit, find and delete a plain entry. Later, optional tags and templates. | Practical; structured writing evidence is mixed and indirect for this editor. Feasible, medium, after text recovery. | Sensitive prose, labelled editor, local-only search and bounded text. | **P2 Include · Journal.** Exact bilingual text round-trips, and deletion removes source and search result. C-06. |
| **FD-012 Reading tracker and personal library** | Reading state, optional position and notes on one book record | New · Learning · Q13, F06/F07, FD-055 | Manual title/edition, reading status and position. Later, separate recall practice and optional metadata lookup. | Practical tracking, related learning evidence for later practice. Feasible, medium. | Private reading history, explicit page/percent units, one resource owner; provider rights separate. | **P2 Include · Learning.** One edition remains canonical across status and note edits. C-07. |
| **FD-013 Sleep and energy tracker** | Manual observations, timestamps and uncertainty | New · Wellness · Q08, R10, B14 | Optional reported sleep interval or duration and separately reported energy. Later, selected rest summaries. | Related measurement design, no diagnostic claim. Feasible, medium, after wellness recovery. | Private health-adjacent text, distinguish time in bed, estimated sleep and unknown, preserve precision. | **P2 Include · Wellness.** Overnight and uncertain records display accurately after restore. C-05. |
| **FD-014 Hydration tracker** | Log drink amounts and units, optional user goals | New · Wellness · Q09, R10 | Amount and unit with manual correction. Later, an owner-chosen personal target. | Practical. Feasible, low, no universal target established. | Private history, accessible units, preserve original amount and agreed conversion. | **P2 Include · Wellness.** Unit changes and known zero versus no log are handled explicitly. C-05. |
| **FD-015 Physical activity tracker** | Type, duration or distance without inferred medical performance | Existing proposal · Exercise · F26, Q10, FD-028 | Manual session summary. Later, Wellness displays an approved subset. | Practical. Feasible, medium, after F26 choice and recovery. | Activity private, labelled units, one activity owner and provenance. | **P2 Integrate · 14.** One session appears in both views without duplication. C-05. |
| **FD-016 Meaningful interactive animations** | Feedback for actions and reduced-motion support | Partial design foundation · F01/F13 · Q15 | Immediate semantic feedback with optional small transition. Later, add motion only for a demonstrated interaction need. | Practical. Feasible, low, during ordinary accessibility work. | No private telemetry or persisted animation state. Reduced-motion path provides the same information. | **P2 Integrate · F13 across stages.** Save and error feedback remain perceivable with motion off. A-02 governs the design direction. |
| **FD-017 Income and expense tracker** | Manual entries, categories, currencies and corrected totals | New · Finance · Q12, FD-029/030 | One manual cash/bank ledger with exact minor units and correction. Later, budgets and obligations. | Practical ledger, related budgeting evidence. Feasible, high, after domain recovery. | Sensitive amounts, date and currency labels, local-only committed ledger, no bank credentials. | **P2 Include · Finance.** Reconcile transfers, refunds, month cutoffs and multiple currencies without copying entries. C-08. |
| **FD-018 Financial goals** | Savings targets linked to contributions | New · Finance · Q12, FD-017/030, M12 applicability only by opt-in | One savings target referencing posted contributions or earmarks. Later, dated milestones. | Practical. Feasible, medium, after ledger and savings semantics. | Sensitive balances, plain text progress, stable references through corrections. | **P3 Conditional · Finance extension.** Contribution, earmark and spend remain distinct. C-08. |
| **FD-019 Bills, subscriptions and debt tracker** | Due dates, balances and manual payments | New · Finance · Q12, FD-017, FD-005 | If selected, manual obligations and a verified payment link. Later, recurrence or liability views. | Practical. Feasible, high, after exact ledger. | Sensitive balances off Home by default, clear paid/due states, linked actuals and recovery. | **P3 Conditional · Finance extension.** Paying a bill updates the intended views once; schedule edits preserve actuals. C-08. |
| **FD-020 Family management** | Shared workflows with consent and roles | New · future sharing boundary · F12, Q18 | No core work. Reconsider one explicitly shared workflow with invitations and revocation. | Open. High complexity, network/account and ownership requirements; free operation unproven. | Other people’s records, explicit roles, household separation, deletion and recovery, accessible membership controls. | **P4 Defer.** Require consent/role/conflict/recovery proof and provider decision. D-03. |

### FD-021–FD-041

| ID and feature | Discovery requirement | Status, owner and references | Minimum scope and possible enhancement | Evidence, feasibility and dependency | Privacy, accessibility and recovery | Priority, disposition and acceptance |
|---|---|---|---|---|---|---|
| **FD-021 Annual activity heatmap** | Time-zone-aware annual activity with no-entry distinct from zero | Existing proposal · KPAE · F23, R08, Q15 | If selected, plot one clearly defined record type. Later, an explicitly scoped filter. | Practical descriptive view. Feasible, medium, after source coverage. | Reveals routines; opt-in display, labelled legend and table; derive from record date policy. | **P3 Conditional · Reviews.** Table and visual values match across zone boundaries. C-09. |
| **FD-022 Interactive goal journey** | Reuse milestones in a navigable progress view | New overlap · Goals · Q01, FD-003, M12 | Ordered milestone list over existing records. Later, visual journey. | Practical. Feasible, medium, after milestone owner. | Private intent, keyboard interaction, no duplicate state. | **P2 Integrate · Planning.** Milestone change updates all views and retains references. C-02. |
| **FD-023 Virtual growth environment** | Optional, low-pressure growth visual | Existing optional direction · Home/design · F25, R09, Q15 | No core work. Later, one small static original environment if desired. | Open benefit. Medium to high complexity, depending on interaction. | Opt-in, reduced motion, no record-detail display; asset and theme budget. | **P4 Defer.** Require original assets, accessible controls and evidence of owner value. D-04. |
| **FD-024 XP, levels and rewards** | Transparent cosmetic rewards without punishment | Existing optional direction · F25 · R09, Q15 | No core work. Later, freely dismissible cosmetics with transparent rules. | Open feature-specific benefit and burden. Medium complexity after R09. | Avoid exposure and compulsion; optional rules, accessible reset and correction/recovery policy. | **P4 Defer.** Rest, gaps and opt-out carry no penalty. D-04. |
| **FD-025 Environment customisation** | Change visual styles without losing accomplishments | New overlap · preferences/design · FD-023, F25 | No separate module. Later, direct style selection within an approved cosmetic feature. | Practical if selected. Medium complexity with approved assets. | Keyboard controls and accessible previews, bounded style settings. | **P4 Defer.** Switching or resetting themes preserves records and accessibility. D-04. |
| **FD-026 Wellness dashboard** | Read-only summary of chosen wellness records | New overlap · Wellness · Q08–Q10, FD-013–015 | Show relevant observations with period and missingness. Later, opt-in Exercise summary. | Practical. Feasible, medium, after approved owner queries. | Health details private, text equivalent, derive from source records. | **P2 Integrate · Wellness.** Changes and deletions recalculate locally. C-05. |
| **FD-027 Exercise planner and calendar** | Flexible schedule and explicit rest | Existing optional direction · Exercise with Planner · F26, Q02/Q10 | Manual session plan and rest option after actual logging. Later, reusable template scheduling. | Practical. Feasible, medium, after manual Exercise. | Private schedule, agenda alternative, preserve plan/actual identity. | **P2 Include · 14.** Moving or cancelling a plan preserves actual sessions. C-05. |
| **FD-028 Fitness records and workout history** | Editable session history with units and provenance | Existing optional direction · Exercise · F26, Q10/Q11, FD-034 | Manual session history with date, activity and optional sets. Later, descriptive filters. | Practical. Feasible, medium, after module backup/deletion. | Exercise records private, accessible units and history, stable identity and correction. | **P2 Include · 14.** Edit, delete and restore complete sessions with source units. C-05. |
| **FD-029 Money-flow visualisation** | Reconciled flow derived from actual entries | New overlap · Finance · Q12, FD-017 | Text and table totals per currency and period. Later, equivalent labelled chart. | Practical. Feasible, medium, after ledger. | Amount visibility scoped to Finance by default; rebuild from entries. | **P2 Integrate · Finance.** Chart, table and ledger agree for transfers, refunds and month boundaries. C-08. |
| **FD-030 Savings milestones** | Show progress from one contribution ledger | New overlap · Finance · FD-017/018, Q12 | Derive milestones from approved target rules. Later, a dated history. | Practical. Feasible, low to medium, after FD-018. | Private amounts, readable progress, recompute from contributions or earmarks. | **P3 Integrate · Finance extension.** Correction or reversal updates progress once. C-08. |
| **FD-031 GPS activity route tracking** | Opt-in location with export, retention and battery constraints | New · Exercise · F26, Q18 | No core work. If justified, a foreground-only trial with visible start/stop. | Device-dependent, high complexity. Permission, existing host policy and possible map terms/cost. | Precise location, readable route summary, point and retention limits, route recovery. | **P4 Defer.** Verify gaps, revocation, deletion and recovery before any collection. D-05. |
| **FD-032 Wearable integration** | Vendor/permission integration with manual alternative | New · Exercise/Wellness · F26, Q18 | No core work. If approved, consider one named device/data source. | Open, high complexity, native or vendor path, costs unverified. | Least-privilege health access, accessible consent, provenance, deduplication and revocation. | **P4 Defer.** Require provider terms, offline behaviour and export/delete proof. D-05. |
| **FD-033 Advanced fitness analytics** | Descriptive trends, with research before actionable guidance | Existing optional direction · Exercise · F26, Q11, FD-058 | No advanced calculations. Later, one method over comparable historical records if justified. | Open for advanced interpretation. High complexity, mature data and domain review. | Health history, text explanation, versioned method and input provenance. | **P4 Defer.** Require method scope, comparability and invalid-input tests. D-05. |
| **FD-034 Sets, repetitions and weight logger** | Per-set reps and load with kg/lb and optional load | Existing optional direction · Exercise sessions · F26, Q11, FD-028 | Bounded set entry, selected exercise, reps, original load/unit when applicable. Later, richer set types. | Practical. Feasible, medium, after approved session recovery. | Large labelled controls, private history, explicit missing/absent load and nested limits. | **P2 Include · 14.** Round-trip unit and set precision. Unknown load creates no comparable record. C-05. |
| **FD-035 Muscle-group visualisation** | Show logged exercise coverage without inferring recovery or health | New · Exercise · F26, Q11, FD-034 | No core work. Later, reviewed coverage list before considering art. | Open mapping validity. High complexity with artwork and content clearance. | Private history, text equivalent, versioned mapping and original/licensed art. | **P4 Defer.** Mapping must explain ambiguous or missing exercises. D-05. |
| **FD-036 Universal natural-language quick logging** | Local bilingual and mixed-language parsing with confirmation | New · Inbox plus destination validators · Q14/Q19/Q20, FD-041 | After manual filing, suggest fields for a few approved patterns. Later, extend vocabulary based on correction evidence. | Practical. Feasible for bounded patterns, high complexity for bilingual review and transaction recovery. | Private input, labelled editable preview, preserve original draft and reviewed revision. | **P3 Conditional · Capture extension.** Ambiguity writes nothing and lost acknowledgement reconciles locally. C-03. |
| **FD-037 Wheel of Life** | Editable subjective areas and optional ratings with skip | New · Review/Discovery surface · F20/F27, Q13/Q15 | If selected, a private per-area reflection. Later, comparable per-area snapshots. | Practical/indirect; no psychometric validation. Feasible, medium. | Sensitive opinions, accessible list, optional skip and stable area IDs; no total score. | **P3 Conditional · Reviews.** Export restores ratings and missing states without filling gaps. C-09. |
| **FD-038 Avatar and virtual companion** | Optional original cosmetic encouragement | New overlap · Home/design · Q15, F25, FD-023 | No core work. Later, one hideable static companion with original copy. | Open benefit. Medium complexity, original assets and review. | Private preferences, reduced motion and clear hide/mute controls; bounded local assets. | **P4 Defer.** No behaviour inference or dependence of core functions. D-04. |
| **FD-039 Personal values and life vision** | Voluntary values text linked to goals | New · Goals · Q01, I12, R10 | Optional short private statement or link. Later, a review prompt. | Indirect. Feasible, low, after Goals. | No required disclosure, labelled editor, bounded text and explicit reference removal. | **P3 Conditional · Planning extension.** Goals remain usable with no values entry. C-02. |
| **FD-040 Life-area goal mapping** | Shared optional category vocabulary for goals and reflection | New overlap · Goals with selected consumers · Q01/Q13, FD-037 | One optional category list with unassigned state. Later, add approved Habit links. | Practical. Feasible, medium, after Goals. | Private category names, accessible rename/move, stable IDs and archive behaviour. | **P2 Integrate · Planning.** Rename or archive preserves linked records. C-02. |
| **FD-041 Universal Inbox** | Capture ideas, tasks and notes for later triage | New · Inbox · Q14, FD-036, F04 | Save text, choose destination, review and file manually. Later, parser suggestions. | Practical. Feasible, medium, after initial destination and atomic conversion/recovery design. | Arbitrarily sensitive text, explicit discard, draft revision and filed-record reconciliation. | **P1 Include · Capture.** Cancel retains draft; repeated activation cannot file its revision twice. C-03. |

### FD-042–FD-061

| ID and feature | Discovery requirement | Status, owner and references | Minimum scope and possible enhancement | Evidence, feasibility and dependency | Privacy, accessibility and recovery | Priority, disposition and acceptance |
|---|---|---|---|---|---|---|
| **FD-042 Workload and capacity planner** | Compare availability, estimates and buffers without quotas | New overlap · Planner · Q02, I10/I11, FD-005/007 | Show a week’s known occupied and available time. Later, voluntary estimates and buffers. | Practical, S06 indirect. Feasible, medium, after timed blocks. | Private calendar, text totals, merge occupied intervals; retain unknown estimates. | **P2 Integrate · Planning.** Overlaps counted once; lack of estimate never appears as zero. C-02. |
| **FD-043 Energy-based task planning** | Optional reported energy and user-rated task demand | New overlap · Planner with Wellness · Q08, B14/I15, FD-013 | If wanted, manual selection/filter using chosen facts. Later, an explainable prompt. | Indirect, S17. Feasible, medium, after approved source access. | Health-adjacent input, visible override and rest, optional references. | **P3 Conditional · Planning/Wellness extension.** No report means no inferred demand recommendation. C-02/C-05. |
| **FD-044 Decision journal** | Preserve decision, reason, expectation and later reflection | New overlap · Journal · Q13, FD-011, R05 | Optional template with original expectation and linked follow-up. Later, review selected decisions. | Practical; hindsight research provides rationale for preserving expectations. Feasible, low. | Sensitive rationale, optional fields, original observation persists through later edits. | **P3 Conditional · Journal extension.** Follow-up does not replace the earlier expectation. C-06. |
| **FD-045 Personal behavioural experiments** | Voluntary descriptive comparison with context and stop | Existing deferred proposal · KBIE/KPIE/KPAE · F22, R07, M07–M09, S39–S42 | No core trial. Later, a predefined descriptive comparison reusing approved records. | Related methods, evidence insufficient for personal causal inference. High complexity after data coverage. | Explicit enrolment, refusal and stop, accessible uncertainty, versioned context and outcomes. | **P4 Defer.** Demonstrate handling of missingness, unequal contexts and burden. D-02. |
| **FD-046 Habit stacking** | Attach a chosen action to an existing cue | New overlap · Habits · Q04, I01/I16, S27, FD-008/051 | One optional cue or routine link. Later, change cue prospectively. | Related habit and planning research. Feasible, low, after habit owner. | Voluntary cue, accessible skip/remove, preserve prior schedule context. | **P2 Integrate · Habits.** Cue removal preserves history and ordinary habit use. C-04. |
| **FD-047 Implementation intentions** | Editable if–then plans tied to cues and actions | Existing proposal · KPIE I01 or Goals for a planning-only cue · F18, R04, S07 | User-authored if–then plan in its owning context. Later, optional linked action. | Related experimental evidence for goal outcomes. Feasible, medium, exact copy subject to review. | Private cue content, stop/edit controls, one saved plan per purpose. | **P2 Integrate · 5/Planning.** Editing or pausing a plan creates no false attempt record. C-04. |
| **FD-048 Setback recovery mode** | Supportive restart, manageable action or rest | Existing proposal · F05/KBIE/KPIE · F17/F18/F22, B13/B14, I03/I06/I13/I15 | Optional choices to pause, rest, seek support or choose a next step. Later, user-selected follow-up. | Related/indirect. Feasible, medium, with safety and wording review. | Private reflection, no forced disclosure, retain exclusions and valid reported choices. | **P2 Integrate · 5.** Rest, refusal and adverse reports override prompts. C-04. |
| **FD-049 Cross-module pattern explorer** | Explore selected co-occurrence without causal claims | Existing deferred proposal · KPAE with KBIE/domain owners · F23/F24, R03/R08, Q15 | No core explorer. Later, an explicitly opted-in descriptive comparison with visible coverage. | Indirect, insufficient for causal or predictive claims. High complexity after stable records. | Sensitive joins, visible filters and coverage; rules versioned and results rebuildable. | **P4 Defer.** Withhold incompatible comparisons and remove deleted inputs. D-02. |
| **FD-050 Digital distraction log** | Optional manually reported trigger, context and duration | Existing proposal · F05/KBIE · F17, R03, B06/I07, S18, T01 | Optional manual report with uncertain timing allowed. Later, a factual review. | Indirect work-context evidence. Feasible, low, after F05 scope and approval. | No device or application monitoring; minimal flexible text, occurrence and entry times distinct. | **P2 Integrate · 5.** Timer or visibility change alone creates no distraction log. C-04. |
| **FD-051 Personal routines builder** | Reusable flexible sequences for parts of the day | New overlap · Habits shown in Planner · Q04, FD-008, I16 | Reorder a small list of habits or steps. Later, named templates and schedule views. | Practical with related cue evidence. Feasible, medium, after Habits. | Private schedules, move buttons, versioned sequence and preserved occurrence history. | **P2 Integrate · Habits.** Editing a routine never changes past completion data. C-04. |
| **FD-052 Life experiences timeline** | Display meaningful events, trips or achievements | New overlap · Journal with F08/Goals links · Q13, FD-011 | If selected, filter dated journal memories and linked Bucket List items. Later, user-entered location labels. | Practical. Feasible, medium, after Journal and source links. | Week/month/year precision stays explicit, people and places private, no media baseline. | **P3 Conditional · Journal extension.** A year-only event is never converted to an invented day. C-06. |
| **FD-053 Personal data insights** | Factual summaries using shared calculations | Existing proposal · KPAE · F23/F24, R08, M01–M12 | Selected source count, duration or eligible-answer summary. Later, reviewable descriptive observation. | Related monitoring research, exact insight rules unvalidated. Feasible, medium. | Opt-in access, accessible explanation, version/coverage and recomputation after edits. | **P2 Integrate · 11.** Reproduce each total from canonical data and inspect exclusions. C-09. |
| **FD-054 Configurable review system** | User-controlled daily through annual cadence | Existing proposal · KPAE reviews · F19/F20, R05, I18, M10 | Weekly/manual review first. Later, other opt-in cadence and scheduling. | Indirect and related, no validated cadence. Feasible, medium. | Private text, skip and pause, use actual review/report dates and optional schedule version. | **P2 Integrate · 11.** No forced catch-up; manual review creates no fictitious daily answers. C-09. |
| **FD-055 Personal knowledge vault** | Local notes, ideas, references and lessons | New overlap · Learning · Q13, FD-012 | Original notes linked to resource, local search and export. Later, optional recall prompts. | Practical storage; related evidence for active recall and spacing only. Feasible, medium. | Private notes/queries, accessible search, bounded text and rebuildable index. | **P2 Integrate · Learning.** A corrected/deleted note disappears from search and restored counts. C-07. |
| **FD-056 Exercise catalogue and reusable workout templates** | Small editable catalogue, original labels and reusable plans | Existing optional direction · Exercise · F26, Q11, FD-028/034 | Small original exercise list first. Later, a reusable set template after recovery. | Practical; no automatic prescription. Feasible, medium, content rights required. | Accessible order and units, local catalogue IDs, templates and actuals stored separately. | **P2 Include · 14.** Template edits preserve historical sets and readable exercise identity. C-05. |
| **FD-057 Workout rest timer and live session controls** | User-selected countdown, adjustment, pause, skip and reset | Existing optional direction · Exercise reusing F05 timing primitives · Q11, FD-028/034 | Foreground countdown and honest resume after suspension. Later, optional sound or vibration where supported. | Practical, no universal rest interval. Feasible, medium with lifecycle limits. | User-selected sound, accessible controls and status, minimal recoverable timer state. | **P3 Conditional · 14 extension.** Interruption recovers or labels uncertainty without auto-logging a set. C-05. |
| **FD-058 Rep-specific personal records and exercise progression** | Best comparable recorded load for exact reps | Existing optional direction · Exercise history · F26, Q11, FD-028/034 | Show exact-rep best from comparable sets. Later, other reviewed descriptive trends. | Practical. Feasible, medium, after robust logs and reviewed unit rules. | Private history, readable method, recompute after changes, preserve original units. | **P2 Integrate · 14.** Edit, deletion and restore recompute the same PR from comparable data. C-05. |
| **FD-059 Plate-loading calculator** | Per-side arithmetic using explicit equipment and target | New · Exercise utility · Q11, FD-034 | No early work. Later, a stateless bounded calculator with attainable combinations and remainder. | Practical. Feasible, low, after unit rules. | Only equipment inputs, clear units and error messages; no inventory persistence by default. | **P4 Defer.** Test mixed units, unavailable combinations and symmetry. D-05. |
| **FD-060 Private workout progress photos** | Optional local photo record with export and deletion | New · Exercise media boundary · Q16, F26 | No collection. Reconsider only after media recovery and a concrete benefit. | Open operational risk, high complexity, device space and possible licensing requirements for imported material. | Sensitive image and metadata, labelled previews, pixel/byte budgets, full offline recovery and linked deletion. | **P4 Defer, with omission recommended if no owner need.** Require media proof before admission. D-06. |
| **FD-061 Workout-history import and portability** | Provider files with dry run, date/unit/duplicate review and recovery | New · Exercise import adapter · Q17/Q20, F03/F26 | Native recovery first. Later, one documented CSV/JSON variant if chosen. | Technically feasible for a selected source, high complexity, format terms unverified. | Private source files, accessible row errors, bounded local parse and atomic apply. | **P4 Defer.** Prove representative synthetic imports, repeats and interrupted restore. D-06. |

### Status, disposition and priority summary

| Priority | Discovery candidates | Development meaning |
|---|---:|---|
| **P0** | 0 | Blockers and foundations under F02/F03/F13, 4D–4E and release/privacy gates. |
| **P1** | 6 | FD-004 and FD-006 in existing Tasks work. FD-001, FD-003, FD-005 and FD-041 in separately approved expansion. |
| **P2** | 28 | Core domain additions and integrated views once their owners and recovery work. The register identifies the phase for each. |
| **P3** | 13 | Conditional scope or optional enhancement after the stated dependency. |
| **P4** | 14 | Deferred investigations. No implementation assumed. |

ER-07 changes **no ER-06 disposition**. The discovery handover’s broader Include labels were already narrowed by ER-06. For example, FD-004/006 reuse F04, FD-026 reuses Wellness records, FD-036 follows manual Inbox, FD-010/018/019/021/037/057 require their stated prerequisites, and FD-060 may be omitted. A-01 adopts the 61 candidate dispositions for planning: **15 Include, 21 Integrate, 11 Conditional and 14 Defer**. Include commits a candidate to scoped planning. Integrate assigns it to the existing canonical owner. Conditional and Defer retain their stated gates. None authorises implementation. The original F01–F27 register and allocation remain authoritative for their approved scope.
## Original discovery requirements

Historical handover labels are preserved for traceability. Use the ER-07 table above for adopted disposition, ownership, priority, dependencies and acceptance.

| Discovery ID | Original candidate | Handover decision or priority | Original requirement and acceptance direction |
|---|---|---|---|
| FD-001 | Annual life planner | INCLUDE | Goals/Planner; user-selected yearly objectives and milestones, no forced schedule. |
| FD-002 | Annual reflection | INCLUDE | Reviews; compare intended outcomes with records, allow free text and missing-data distinction. |
| FD-003 | Goal decomposition and milestones | INCLUDE | Goals; hierarchy of goal, milestone, action; independent completion states and links. |
| FD-004 | Today dashboard and top-three priorities | INCLUDE | Today; preserve existing Today semantics, explicit selection, clear rescheduling/expiry. |
| FD-005 | Weekly calendar | INCLUDE | Planner; mobile week navigation, date boundaries, task and event distinction. |
| FD-006 | Task rescheduling | INCLUDE | Tasks; preserve due-date semantics and audit/history as appropriate; prevent silent carryover conflicts. |
| FD-007 | Time blocking | INCLUDE | Planner; configurable durations and optional buffer, distinguish plan from actual. |
| FD-008 | Habit tracker and matrix | INCLUDE | Habits; editable/sortable routines, frequency, optional streaks, legitimate rest/skip/unknown states. |
| FD-009 | Progress indicators | INTEGRATE | KPAE; transparent denominators, labels, missing data and timeframe; no unvalidated overall wellbeing score. |
| FD-010 | Customisable dashboard | INCLUDE | Today/Discovery; choose sections, ordering and visibility without coercive badges or data loss. |
| FD-011 | Personal journal | INCLUDE | Journal; optional text, dates and tags, private export/deletion, no mandatory sensitive disclosure. |
| FD-012 | Reading tracker and personal library | INCLUDE | Learning/Wishlist; reading state, optional progress, notes; avoid duplicate book records. |
| FD-013 | Sleep and energy tracker | INCLUDE | Wellness; self-reported sleep and energy, not diagnosis; units, timestamps, uncertain values. |
| FD-014 | Hydration tracker | INCLUDE | Wellness; record amounts and units, optional user goals, no universal compulsory intake target. |
| FD-015 | Physical activity tracker | INTEGRATE | Exercise/Wellness; record activity type, duration or distance, not inferred medical performance. |
| FD-016 | Meaningful interactive animations | INTEGRATE | Design system; feedback for actions, reduced-motion support, no blocking animations. |
| FD-017 | Income and expense tracker | INCLUDE | Finance; manual entries, categories, currency, corrections, clear cash-flow totals. |
| FD-018 | Financial goals | INCLUDE | Finance/Goals; savings targets and contributions, no investment or return guarantees. |
| FD-019 | Bills, subscriptions and debt tracker | INCLUDE | Finance; due dates, balances and manual payment records; no bank connection by default. |
| FD-020 | Family management | LATER | Reassess consent, role boundaries, shared data and sync; no assumed multiuser access. |
| FD-029 | Money-flow visualisation | INTEGRATE | Finance dashboard; reconcile with actual source entries and prevent double counting. |
| FD-030 | Savings milestones | INTEGRATE | Financial goals; one contribution ledger and milestone progression. |
| FD-021 | Annual activity heatmap | INCLUDE | KPAE/Progress; date-based descriptive activity, distinct no-entry vs zero; time-zone consistency. |
| FD-022 | Interactive goal journey | INTEGRATE | Goals; reuse milestone data instead of separate progress engine. |
| FD-023 | Virtual growth environment | LATER | Original visual concept; optional, low-pressure, independent of core function. |
| FD-024 | XP, levels and rewards | LATER | Cosmetic rewards only; transparent rules, no punishment or psychological score claims. |
| FD-025 | Environment customisation | LATER | Combine with FD-023; unlock or choose visual styles without lost accomplishments. |
| FD-038 | Avatar and virtual companion | LATER | Optional cosmetic/encouragement feature; no imitation of existing characters. |
| FD-026 | Wellness dashboard | INCLUDE | Wellness; read-only summary of relevant opt-in records; not a diagnostic score. |
| FD-027 | Exercise planner and calendar | INCLUDE | Exercise/Planner; flexible schedules, user-selected rest days, no automatic pressure to train. |
| FD-028 | Fitness records and workout history | INCLUDE | Exercise; activity/session history, editable records, units, provenance. |
| FD-031 | GPS activity route tracking | LATER | Explicit opt-in; location privacy, battery, background/PWA constraints, retention and export. |
| FD-032 | Wearable integration | LATER | External APIs, permission, vendor constraints, possible cost and data duplication; manual entry remains usable. |
| FD-033 | Advanced fitness analytics | LATER | Descriptive trends after stable records; research and validation prior to actionable guidance. |
| FD-034 | Sets, repetitions and weight logger | INCLUDE | Exercise sessions; per-set reps, load, units (kg/lb), exercise and date; avoid assuming all exercises require load. |
| FD-035 | Muscle-group visualisation | LATER | Read actual logged exercise coverage using reviewed mapping; no claims of muscle health/recovery from colour alone. |
| FD-036 | Universal natural-language quick logging | INCLUDE | Cross-module input; local parser initially, user review and confirmation before writes, ambiguous input never silently saved. |
| FD-037 | Wheel of Life | INCLUDE | Reflection; editable subjective life areas and ratings, optional skip, historical comparisons, no psychometric diagnosis. |
| FD-039 | Personal values and life vision | High | Goals and reflection; user-defined guiding values, voluntary link to goals. |
| FD-040 | Life-area goal mapping | High | Shared categories across Wheel of Life, goals, tasks and habits; avoid forced categorisation. |
| FD-041 | Universal inbox | High | Quick capture of ideas/tasks/notes, triage later; link to FD-036 without confusing capture with record creation. |
| FD-042 | Workload and capacity planner | High | Planner; actual available time and optional estimates/buffers, not productivity quotas. |
| FD-043 | Energy-based task planning | High | Planner/Wellness; optional user-reported energy and task demand; no medical inference. |
| FD-044 | Decision journal | Medium | Journal template; decision, rationale, expected outcome, later reflection; do not require sharing. |
| FD-045 | Personal behavioural experiments | High | KBIE/KPIE/KPAE; hypothesis, intervention, timeframe, outcomes and confounders; descriptive personal trials only. |
| FD-046 | Habit stacking | High | Habits/KPIE; attach new action to an established cue/routine, voluntary. |
| FD-047 | Implementation intentions | High | Goals/KPIE; if–then plans linked to cues and concrete actions; editable and reversible. |
| FD-048 | Setback recovery mode | High | KBIE/KPIE; compassionate restart, obstacle reflection and realistic next action; no punishment. |
| FD-049 | Cross-module pattern explorer | High | KPAE; explore co-occurrence of records such as sleep/focus/mood, never infer causation. |
| FD-050 | Digital distraction log | High | Behaviour Lab/Focus; optional manual trigger/context/duration log; avoid invasive device monitoring. |
| FD-051 | Personal routines builder | High | Habits/Planner; reusable morning/evening/work/weekend routines, flexible sequence. |
| FD-052 | Life experiences timeline | Medium | Goals/Bucket List/Journal; meaningful events, trips or achievements; manual location only by default. |
| FD-053 | Personal data insights | High | KPAE; transparent descriptive summaries using shared metrics, not a duplicate analysis system. |
| FD-054 | Configurable review system | High | KPAE/Reflection; daily, weekly, monthly, quarterly and annual cadence chosen by user. |
| FD-055 | Personal knowledge vault | Medium | Learning/Knowledge; notes, ideas, references and lessons, exportable local storage; not a new cloud service. |
| FD-056 | Exercise catalogue and reusable workout templates | INCLUDE with Exercise, after the core foundation | Small manually editable exercise list with reusable session templates; per-exercise optional category/equipment/units; distinguish template plan from actual completed sets. Catalogue is visible in GymMane; reusable templates are a proposed extension, not verified in the clip. Original content and reviewed labels; no auto-prescribed training. |
| FD-057 | Workout rest timer and live session controls | INCLUDE with workout logger | User-chosen countdown, +/- adjustment, pause/skip/reset, current set and elapsed session; reusable existing timer architecture only if semantics fit. Correct absolute timestamps and resume after app suspension; sound/vibration/background behavior optional and tested, not guaranteed by web browsers. Never impose a universal rest interval. |
| FD-058 | Rep-specific personal records and exercise progression | INTEGRATE with FD-028/033 | Best recorded comparable load at each rep count, exercise/units and date. Basic descriptive PRs only after reliable logs; complex estimated strength trends deferred with FD-033, no prescribed load increase. Transparent method, historical edits, no competition/shaming. |
| FD-059 | Plate-loading calculator | LATER | Optional per-side arithmetic from explicitly provided bar weight, plate inventory, target and units; no suggested training load; handle unattainable targets and asymmetric/unknown equipment. Verify calculations rather than copy proprietary UI. |
| FD-060 | Private workout progress photos | LATER; low priority, optional | Sensitive media, device storage, quota, export/delete, retention and privacy design must be approved first; no automated body scoring, image upload, appearance ranking or compulsory photos. May be omitted entirely if user prefers. |
| FD-061 | Workout-history import and portability | LATER | Design around existing approved export/recovery format first. Third-party CSV/JSON import only after supported formats/licensing/schema review; dry-run mapping, units/dates, duplicates, invalid rows, preview/confirmation, reversible recovery. Do not promise support for the eight advertised products. |
