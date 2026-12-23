# Kaizora Feature Requirements Register

Status: planning only; no application feature is implemented. Original scope is retained. Adult, bilingual, modular and local-analysis requirements are approved; proposed features remain unimplemented and require evidence/permission review and implementation approval.

## Scope and status

- Essential: original approved roadmap requirements; implementation plans and approval still apply.
- Proposed: new scientific capabilities, pending research, requirements and user approval.
- Optional: exercise tracking; implement only if requested and scoped.
- Development status, scope and evidence status are separate. All entries below are not started.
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

Approved delivery requirement: one plain HTML/CSS/JavaScript codebase and one deployment serving a responsive website and installable PWA in supporting browsers. Mobile-first with useful tablet/desktop layouts; installation and assessment are not prerequisites to website use. Preserve English/Malayalam support and the completely free, local-first architecture. No cross-device data-sync promise before separately approved Stage 12 Firebase. Browser/standalone storage continuity needs platform testing, not assumption. Existing numbered stage scopes and gates remain unchanged.
## Shared acceptance criteria

All features must preserve privacy, existing data and scope; use approved free technology; pass relevant mobile-width, console and offline checks; and receive user confirmation before stage completion. Data features require safe export/import and migration checks. Existing stage criteria in [PLAN.md](PLAN.md) also apply.

Scientific features additionally require verified evidence/limitations in [RESEARCH.md](RESEARCH.md), approved assessment purpose/population/permissions/interpretation where relevant in [ASSESSMENTS.md](ASSESSMENTS.md), and user approval. No diagnosis, unsupported causal claims, fabricated thresholds, guilt or punitive mechanics. Distinguish validated assessments, custom reflection and behavioural metrics. Use transparent local JavaScript rules; no paid services or external AI APIs; sensitive external data transmission is not approved.

Required data below is a proposed minimum, not permission to collect it. Never place personal records in this register. Each entry includes all required fields; shared criteria supplement its specific acceptance criteria.

## Essential original scope

### F01: Basic structure, navigation and initial deployment

- Feature name: Basic structure, navigation and initial deployment.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Make the app usable on a phone.
- User problem addressed: No interface exists.
- Proposed functionality: Responsive plain HTML/CSS/JS structure and navigation; initial Pages deployment at end of Stage 1.
- Scientific basis, where applicable: Engineering scope; no psychological measurement.
- Required data: Navigation state; final design pending.
- Dependencies: Stage 1 plan approval; separate Pages publication approval.
- Acceptance criteria: No horizontal overflow; usable navigation; repository-relative assets load on deployment; user confirms deployed phone tests. Shared criteria also apply.
- Development status: Not started.

### F02: PWA installation, offline use and safe updates

- Feature name: PWA installation, offline use and safe updates.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Enable resilient access.
- User problem addressed: Offline access and updates must preserve usability and data.
- Proposed functionality: Manifest, installation support, caching and update handling.
- Scientific basis, where applicable: Engineering scope; no psychological measurement.
- Required data: Cache metadata; never expose private records as public assets.
- Dependencies: Stage 2; basic deployment and agreed update approach.
- Acceptance criteria: Supported installation works; cached app opens offline; updates preserve records; browser limitations documented. Shared criteria also apply.
- Development status: Not started.

### F03: Local storage and export/import backups

- Feature name: Local storage and export/import backups.
- Scope: Essential original roadmap; separate integration gates retained.
- Purpose: Preserve and recover records.
- User problem addressed: Local records need persistence and recovery.
- Proposed functionality: Storage architecture, versioning, migrations, export and validated import.
- Scientific basis, where applicable: Engineering scope; no psychological measurement.
- Required data: Approved module records and schema metadata; private backup files.
- Dependencies: Stage 3; approved data model.
- Acceptance criteria: Reload/offline persistence; backup round-trip; invalid imports preserve data; safe migrations; destructive replacement requires confirmation. Shared criteria also apply.
- Development status: Not started.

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
- Scientific basis, where applicable: Original tools retained; R02 is partial and R04 documentation review approved with scientific verification open; R05-R08 specification drafted pending review/verification. No effectiveness claim for these app tools is established.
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
- Development status: Not started; pending scientific research and requirements approval; no implementation stage allocated.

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
- Development status: Not started; pending scientific research and requirements approval; no implementation stage allocated.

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
- Development status: Not started; pending scientific research and requirements approval; no implementation stage allocated.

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
- Development status: Not started; pending scientific research and requirements approval; no implementation stage allocated.

### F18: Personalised intervention recommendations

- Feature name: Personalised intervention recommendations.
- Scope: Proposed; research and user approval required.
- Purpose: Suggest relevant strategies with transparent explanations and user control.
- User problem addressed: Choosing an appropriate approach requires context, safety and preference awareness.
- Proposed functionality: [KPIE specification](INTERVENTION_ENGINE.md), integrated with KBIE; I01-I18 candidate strategies, proposed B01-B16 mappings and R04-01 to R04-12; local JavaScript, no paid services, external AI APIs or unapproved dependencies. No duplicate feature.
- Scientific basis, where applicable: R04 documentation review approved with outstanding scientific verification; R05-R08/KPAE drafted pending user review and remaining verification; S04/S06/S07 reused and S19-S32 scoped. Programme, technique and exact adaptation evidence separate. E1-E4 are not numerical ranks/certainty grades. Null/conflicting findings and unresolved rights remain visible.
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
- Development status: Not started; R05-R08 research/specification drafted pending user review and remaining verification; Version 1 proposal, no stage allocated.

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
- Development status: Not started; R05-R08 drafted pending review/remaining verification; essential Version 1 proposal, guided monthly improvements deferred; no stage allocated.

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
- Development status: Not started; R06 drafted pending review/remaining verification; independently gated, not an ungated Version 1 feature; no stage allocated.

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
- Development status: Not started; R07 drafted pending review/remaining verification; feedback Version 1 proposed, advanced trials deferred; no stage allocated.

### F23: Progress analytics

- Feature name: Progress analytics.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Explain recorded observations and coverage over time.
- User problem addressed: Raw data and missing observations can yield misleading trends.
- Proposed functionality: KPAE versioned M01-M12, single shared KBIE/KPIE calculations, known-outcome rates/coverage and chart gaps; basic views Version 1, advanced comparisons deferred to Version 2.
- Scientific basis, where applicable: R08/S33-S42 and reused S05/S13/S25/S27/S30; exact metrics/routing are proposed engineering definitions, not validated scores.
- Required data: Approved canonical observations, units, eligible opportunity/day cohorts, periods/zone/cutoff and calculation/provenance versions; missing states remain explicit.
- Dependencies: KPAE/R08 review; M01-M03 require approved task-opportunity design rather than event-only logs; M11 instrument-gated; owning modules, local storage/backups and privacy.
- Acceptance criteria: Stable M IDs; precise numerator/denominator/time basis; zero denominator unavailable; known non-starts retained in M03; no overlapping focus double counts, missing zeros, incompatible pooling, composite Life/Discipline/Productivity Score or causal trend claim. Shared criteria apply.
- Development status: Not started; R08 drafted pending review/remaining verification; Version 1 basics proposed, improved comparisons deferred; no stage allocated.

### F24: Personal development insights

- Feature name: Personal development insights.
- Scope: Proposed; requirements/specification review and implementation approval required.
- Purpose: Offer supportive, explainable reflections and user-chosen adaptation.
- User problem addressed: Summaries can feel judgemental or suggest unjustified conclusions.
- Proposed functionality: KPAE R05/R06/R07/R08 rules with local traceable input/metric versions; users can view, correct, reject or disable feedback, and choose no action/rest/assistance.
- Scientific basis, where applicable: R08/R04 and S42 design context; rules are unvalidated engineering proposals, not psychological or diagnostic conclusions.
- Required data: Existing approved summaries, context/preferences/exclusions and optional insight feedback; no silent note analysis or duplicate behavioural profile.
- Dependencies: KBIE/KPIE/KPAE review, approved original bilingual feedback/safety copy, privacy and data/version/restore rules.
- Acceptance criteria: Supportive/non-judgemental wording, visible rationale/uncertainty/coverage; missing data not failure/lack of progress; refusal, safety/rest, permanent exclusions and rejected insights override adaptation. Correct/delete/recalculate safely without automatic restoration. Shared criteria apply.
- Development status: Not started; R05-R08 drafted pending review/remaining verification; simple descriptive feedback Version 1 proposed, advanced adaptation deferred; no stage allocated.

### F25: Evidence-informed gamification

- Feature name: Evidence-informed gamification.
- Scope: Proposed; research and user approval required.
- Purpose: Support voluntary engagement.
- User problem addressed: Engagement tools could create pressure.
- Proposed functionality: Supportive mechanics only after evidence and harm review.
- Scientific basis, where applicable: Pending R09; no reward model or efficacy claim selected.
- Required data: Only approved engagement/progress records and preferences.
- Dependencies: R09; user-approved design and opt-out.
- Acceptance criteria: No guilt, punitive mechanics or misleading scores; opting out preserves core functionality and records. Shared criteria also apply.
- Development status: Not started; pending scientific research and requirements approval; no implementation stage allocated.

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
- Scientific basis, where applicable: R01/R02 partial; R03 documentation review approved with verification open; R04 documentation review approved with scientific verification open; R05-R08 specification drafted pending review/verification. The centre remains a product proposal, not a validated assessment framework.
- Required data: Minimum module preferences and approved local records; precise fields and retention pending. No personal records in the repository.
- Dependencies: User approval of centre scope/navigation; F14/F15 and relevant later modules; per-instrument rights, population/language review, privacy and storage/backups. General Self-Efficacy Scale remains a candidate only.
- Acceptance criteria: Centre is optional; independent modules can be skipped; English/Malayalam UI availability does not imply questionnaire validation; validated/custom/behavioural types and limitations visible; adaptive rules explained; no changes to validated item/scoring requirements; no external app monitoring, paid services or external AI APIs. Shared criteria apply.
- Development status: Not started; proposed scope and implementation require approval. No implementation stage allocated.

## Documentation status and sequencing

Essential-first research sequencing is approved. Remaining module-specific research may be scheduled at its relevant implementation stage; no evidence, permission, privacy or implementation gate is waived. F16/F17 share one proposed KBIE specification rather than duplicate features. R03 documentation review is approved, with scientific verification open; application development remains not started. R04 documentation review is approved with scientific verification open. The combined R05-R08 research phase is approved; literature/KPAE specification drafted pending user review and remaining verification. Next task is essential-research exit review and feature-to-stage allocation, not automatic Stage 1; R09/R10 remain deferred with gates intact. No feature IDs or implementation stages are added by the engine specification.
