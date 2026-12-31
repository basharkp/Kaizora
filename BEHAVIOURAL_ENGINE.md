# Kaizora Behavioural Insight Engine (KBIE)

Status: proposed specification; documentation review approved by the user, with outstanding scientific verification. R03 is not scientifically validated or fully complete. No executable implementation, questionnaires or personal data are included. Linked features: F16 Behavioural profile and F17 Contributing-factor and trigger analysis in [FEATURES.md](FEATURES.md).

## Purpose and scope

Support Assess -> Analyse -> Intervene -> Track -> Adapt through voluntary reflection on delay episodes and transparent descriptive summaries. Adults 18+, initially working professionals but compatible with other adults; English and Malayalam interfaces. Event analysis is separate from any validated questionnaire, custom reflection score or future intervention mapping.

Eventually use plain local JavaScript and existing HTML/CSS PWA architecture, offline where applicable, without dependencies, paid services or external AI APIs. No diagnosis, personality types, addiction labels, clinical severity, objective attention estimates or proven individual causes. External phone-app monitoring is outside standard PWA scope (RESEARCH.md T01).

## Progressive Version 1 and proportionate records

Approved exit-review allocation: KBIE is part of the same modular application, not a separate app. Stages 1-3 establish the shared shell/interface tokens/bilingual text keys and active-module storage/backups; Stage 5 adds optional original non-scored reflection with F05/F16/F17; Stage 11 may show factual record/count views alongside KPAE. Every unfinished feature/portion remains labelled not yet implemented. No application code is authorised here.

The schema below is a capability catalogue, not a required daily form. Save only the chosen reflection fields with automatic stable identity/version/save metadata; an optional task link and user-supplied occurrence date can support later views. Missing occurrence time stays unknown. Barriers, triggers, classification, emotion, consequences, energy and notes remain independently optional, with detail expandable rather than compulsory. Preserve barriers versus triggers and uncertain/rescheduled/external classes when recorded; never derive them from text or elapsed time. No assessment, exact-start logging, mandatory ABC interview or all-area battery is required.

Do not build unused data stores, hidden longitudinal snapshots, duplicate private payloads or precomputed caches just to satisfy future proposals. Current views can calculate from canonical records on demand; retain rule/dictionary/schema versions needed to interpret saved data. Corrections, backups, safe migrations, explicit deletion scope, permanent exclusions and removal of sensitive stale traces remain mandatory for the relevant data capability. Future modules extend the shared architecture without rebuilding the whole application.

Advanced co-occurrence/time-distribution interpretation, mood-relief hypotheses and recurring profiles are deferred beyond Version 1; their IDs/definitions remain for later scoped approval. M01-M03 task-opportunity rates and M04 detailed positive-delay analytics are not prerequisites to reflection or task use. No missing-data failure, clinical score, diagnosis or causal claim is introduced by simplification.

## Scientific foundations versus engineering proposals

All S references below resolve to scoped records and direct links in [RESEARCH.md](RESEARCH.md). Do not imply that accessing a source means a full methodological appraisal was performed.

| Basis | What it contributes | Limit of application |
| --- | --- | --- |
| S01, S05, S13 | Correlate and task-appraisal research; caution about self-report versus observed delay | No validated person-specific predictor |
| S11 | Theoretical mood-regulation account | Not a mechanism proven by a reported episode |
| S12 | Perfectionism dimensions have different associations | No blanket perfectionist personality label |
| S14 | Academic ambiguity association | Not proof that an unclear next step causes delay |
| S15 | ABC functional-analysis perspective | KBIE is an adapted reflection layout, not an experimental functional analysis |
| S16, S17 | Health/life-context associations | No causal health prediction or clinical interpretation |
| S18 | Workplace-context association evidence | Not permission to implement PAWS or classify every non-work activity as procrastination |

Scientifically supported concepts are identified with source scope. B01-B16, TG identifiers, event schema, classifications, R03-01 to R03-12, formulas and routing bands are **proposed Kaizora engineering rules**. They have not been scientifically validated as a factor model, assessment, diagnostic system or intervention. Source support is not category-level psychometric validation.

## Adapted antecedent-behaviour-consequence framework

- Antecedent: user-described immediate situation or cue before the episode, with optional emotion/energy context.
- Behaviour: what the user reports doing or delaying, including alternative activity and their chosen classification.
- Consequence: perceived immediate result and separately reported later effects; either can be positive, negative, mixed, none or unknown.

This descriptive adaptation draws on S15; it does not establish behavioural function, reinforcement, temporal causality or treatment effectiveness. S11 is a theory lead, not permission to infer emotional avoidance automatically.

A reported **barrier** is the user's interpretation of an obstacle. A **trigger** is an immediate situational cue or condition. Record these separately: selecting B06 does not prove a notification occurred, and selecting a notification trigger does not prove digital distraction caused delay. Do not derive one from the other or from free text.

## Delay classifications

Use stable language-independent identifiers; labels are localised. Classification remains user-correctable.

| ID | Meaning | Required restraint |
| --- | --- | --- |
| DC_PROCRASTINATION | User identifies voluntary delay of an intended task despite expecting a disadvantage | Self-report only; time lateness alone is insufficient |
| DC_RESCHEDULED | Deliberate rescheduling or reprioritisation | Distinct from procrastination even if the original start was missed; user may later correct it |
| DC_EXTERNAL | External constraint prevented intended action | Separate descriptive class; do not blame or automatically relabel |
| DC_UNCERTAIN | Not sure, mixed explanations, insufficient classification information or declined classification | Do not force a classification |

An explicitly reported on-time action may be represented only in a separately approved comparison-record design; it is not inferred from silence or an unchecked task. Core KBIE event logging is not a comprehensive opportunity register. Classification is about an episode, not a permanent user trait. Optional context flags can describe mixed circumstances without counting the episode in multiple primary classes.

## Proposed barrier library B01-B16

Custom reflection categories only; not a validated psychological factor model. Support labels: association = related construct in observational/meta-analytic work; theory = explanatory proposal; indirect = narrower/different UI concept inferred from a source; exploratory = not verified as a distinct category. All Malayalam labels below are **provisional interface translations requiring linguistic review**, not validated questionnaire translations.

| Stable ID | English label | Provisional Malayalam label | Individual source support and limits |
| --- | --- | --- | --- |
| B01 | Task aversion | ജോലിയോടുള്ള അനിഷ്ടം | S01 association; S13 task appraisal; not individual cause |
| B02 | Low perceived value | പ്രാധാന്യം കുറവായി തോന്നൽ | S13 task-value association; no universal motivational explanation |
| B03 | Delayed rewards | വൈകി ലഭിക്കുന്ന പ്രതിഫലം | S01 temporal-motivation theory lead; indirect, not a validated category |
| B04 | Low self-confidence | ആത്മവിശ്വാസക്കുറവ് | S01 self-efficacy association; broader confidence wording is indirect |
| B05 | Impulsiveness | ആവേശപ്രേരിതമായി പ്രവർത്തിക്കൽ | S01 association; never a personality diagnosis |
| B06 | Digital distractions | ഡിജിറ്റൽ ശ്രദ്ധതിരിച്ചിലുകൾ | S18 work cyber-activity context; indirect/exploratory cause category |
| B07 | Environmental distractions | ചുറ്റുപാടിലെ ശ്രദ്ധതിരിച്ചിലുകൾ | S15 contextual framework; indirect, distinct category unverified |
| B08 | Poor organisation | ആസൂത്രണക്കുറവ് | S01 organisation-related association; self-report, not a deficit label |
| B09 | Unclear next step | അടുത്ത പടി വ്യക്തമല്ല | S14 ambiguity association; indirect narrower category |
| B10 | Fear of mistakes | തെറ്റുകൾ വരുമെന്ന ഭയം | S12 perfectionistic-concern lead; indirect, distinct mapping unverified |
| B11 | Perfectionistic concerns | പൂർണതയെക്കുറിച്ചുള്ള ആശങ്കകൾ | S12 association; concerns differ from strivings |
| B12 | Emotional avoidance | വികാരങ്ങൾ ഒഴിവാക്കാനുള്ള ശ്രമം | S11 theory, S15 conceptual lead; never inferred as proven mechanism |
| B13 | Task overwhelm | ജോലി താങ്ങാനാവില്ലെന്ന തോന്നൽ | S13 effort/aversiveness context; indirect/exploratory mapping |
| B14 | Fatigue and low energy | ക്ഷീണവും ഊർജക്കുറവും | S17 fatigue association; direction unknown, no medical inference |
| B15 | Boredom | വിരസത | S18 workplace association; transfer to other contexts pending |
| B16 | Competing immediate rewards | ഉടൻ ലഭിക്കുന്ന മറ്റു ആകർഷണങ്ങൾ | S15 competing consequences; theory/indirect reflection category |

Additional stable response options: B_OTHER (Other / മറ്റുള്ളവ), B_UNSURE (Not sure / ഉറപ്പില്ല), and B_DECLINED (Prefer not to answer / ഉത്തരം നൽകാൻ താൽപര്യമില്ല). These labels are also provisional. B_NONE means explicitly no listed barrier; do not equate it with unanswered.

Multi-select B01-B16/B_OTHER is allowed. B_NONE, B_UNSURE and B_DECLINED are mutually exclusive with substantive selections. B_OTHER may have an optional note; missing note does not invalidate its selection. Do not infer that all sixteen independent causes exist, sum them into a severity score, or describe category counts as clinical measurement. User-facing wording should invite reporting an obstacle without calling the user poorly organised or impulsive.

## Situational triggers

Proposed custom IDs, independent of barrier IDs. Examples are engineering taxonomy proposals, not validated causal factors. Each trigger label must receive English/Malayalam linguistic review before implementation.

| ID | Immediate cue/condition example |
| --- | --- |
| TG01 | Notification arrived |
| TG02 | Someone interrupted |
| TG03 | Noise or change in surroundings |
| TG04 | Ambiguous instruction encountered |
| TG05 | Deadline reminder or deadline change |
| TG06 | A competing activity became available |
| TG07 | Unexpected demand or required resource unavailable |
| TG08 | Immediate unpleasant feeling noticed |

Also TG_OTHER, TG_NONE, TG_UNSURE and TG_DECLINED, with the same explicit response-state rules as barriers. Custom notes stay private. A trigger can coexist with an external constraint or rescheduling without being evidence of procrastination. No notification interception, app surveillance or automatic event generation is proposed.

## Voluntary event logging

Log one user-identified episode, optionally linked to a task. Choosing to record does not require a complete form. System identity/version metadata is necessary for persistence; occurrence time may be unknown; classification defaults to uncertain. Every content field, including barriers, triggers, emotions, energy, notes and consequences, is skippable. No mandatory scale or punitive streak.

Missing records are **unknown observation coverage**, never successful or unsuccessful behaviour. A task not represented in the log provides no outcome evidence. Users may log retrospectively; display that distinction without blaming them. Explain what is stored locally, allow review/edit/delete and make saving/cancellation clear.

## Proposed event record and behavioural data architecture

Schema description only; no JSON sample or executable code. Use language-independent IDs, versioned reference dictionaries, private local records and derived views. Link a task by stable ID without copying its full contents. An event can outlive a deleted task as an orphaned link if the user chooses to retain it; deleting a task must not silently erase assessment records.

| Field | Meaning and proposed handling |
| --- | --- |
| eventId | Unique opaque event identity; not a hash of sensitive text |
| taskId | Optional stable link; absent is valid |
| occurredAt | When the episode happened, separate from creation; optional time with timezone/offset and precision (exact, approximate, date-only, unknown) |
| createdAt | When the record was saved; never substituted for occurrence time in time-of-day analysis |
| updatedAt | Last correction time; changes do not move the occurrence into a new analysis period |
| originalPlannedStart | Optional original intended start, time/zone/precision/source; preserve separately from later schedules |
| currentPlannedStart | Optional latest plan; never silently replace originalPlannedStart |
| rescheduleHistory | Optional schedule changes, prior/new intended instants and reason/classification; distinguish later rescheduling from correction of an incorrectly entered time |
| actualStart | Optional reported start; unknown/not-yet-started is not zero delay |
| delayClass | One DC identifier and user/uncertain provenance; optional context flags do not create duplicate events |
| taskCategoryId | Optional versioned category ID, such as TC_WORK, TC_STUDY, TC_HOME, TC_PERSONAL or TC_OTHER; no automatic inference from notes |
| barrierIds | Optional set of B identifiers and explicit response state |
| triggerIds | Optional set of TG identifiers and explicit response state; never copied from barriers |
| emotionBefore | Optional user-described feeling/category, response state and observation time; no clinical scoring |
| alternativeActivity | Optional reported action or activity category; no inferred external-app identity |
| immediateConsequence | Optional reported result and timing/response state; no automatic causal attribution |
| laterConsequence | Optional later follow-up, reported time and response state; not yet asked is not none |
| subjectiveEnergy | Optional subjective category/anchor, pending wording review; missing differs from lowest energy; no medical metric |
| note | Optional private text; not mined for diagnoses or causes |
| schemaVersion / recordVersion | Schema and correction revision respectively; preserve migration semantics |

Record response states explicitly: answered, none, unknown, declined, notAsked and missing. Zero is a valid numeric value only for an actually answered measure that permits it. Empty imports must not be reinterpreted as none or zero. B_UNSURE/TG_UNSURE map to unknown; declined maps to declined; B_NONE/TG_NONE map to explicit none. A substantive multi-select maps to answered. Enforce state/value consistency.

Store instants with offsets and the user's reported timezone; retain date-only/approximate precision. Normalise comparable instants for durations; do not invent a timezone or exact time. Preserve original intended starts through later rescheduling; an explicit correction to a mistaken baseline is allowed and versioned, clearly distinct from a schedule change. Future, contradictory or ambiguous times should request optional correction or be excluded from the affected metric with an explanation, not invalidate unrelated reflection.

### Identity, revisions, import and derived data

- Treat the latest accepted revision of one eventId as one episode; old revisions do not add observations. Repeated taskId alone is not a duplicate because separate episodes can concern the same task.
- Duplicate import of identical eventId/version is idempotent. Conflicting same-version content is quarantined for user choice, excluded until resolved; do not silently choose by text or timestamp. Different IDs that may represent the same episode are flagged for voluntary merge/exclusion, never silently matched by sensitive text.
- Merging keeps one canonical ID and prevents double counting; provenance can refer to removed aliases without preserving their sensitive contents. Imports cannot resurrect deleted records without explicit restore approval.
- Derive summaries from current canonical, nondeleted records; do not treat derived insights as independent evidence. Store rule/dictionary versions if caching. Invalidate caches after any relevant edit, merge, deletion, schema/timezone correction or import conflict resolution.
- Retention of revision content is a pending privacy decision; default proposal is no hidden recoverable content after deletion. Preserve timing intent only while the record is retained. Local opaque deletion markers, if later needed for sync, require separate privacy review and must contain no deleted note/response payload.

## Analysis population, descriptive metrics and denominators

Definitions are proposed engineering semantics, not scientific scoring. For a user-selected period, U is the set of canonical current nondeleted, nonconflicted events whose **occurrence** date is known to fall within the period. P is the subset explicitly classified DC_PROCRASTINATION. Display |U|, |P| and each other class count. Unknown occurrence dates are reported separately as unplaced records, never assigned by createdAt. Whole-log views may include them with time-specific exclusions shown.

Every insight must display its scope, sample size, eligible-response denominator and missing-data coverage beside the result, with an inspectable calculation. Report observations as logged events, not all behaviour. For every field show substantive answered, explicit none, unknown, declined, notAsked, missing and invalid/conflicted counts. Invalid records excluded before U must also be counted in the quality panel so exclusion is not invisible.

| Metric | Proposed calculation and eligible denominator | Required exclusions/qualification |
| --- | --- | --- |
| Barrier frequency | Count distinct events in P selecting Bx; once per event even if duplicate tag values imported | Use current revisions; no task-count substitution |
| Barrier percentage | 100 x events selecting Bx / D_B; D_B = events in P with a valid substantive barrier selection (including Other) or explicit B_NONE | Exclude unknown, declined, notAsked, missing and invalid answers; display numerator/D_B and D_B/|P| coverage |
| Barrier co-occurrence | Count distinct P events selecting both Bx and By, divided by D_B if a percentage is shown | A pair is unordered, no double counting; association within selected logs, not causal linkage |
| Median valid positive starting delay | Median of (actualStart minus originalPlannedStart) in minutes for P events with exact, comparable, valid starts and a strictly positive difference | Show n_positive, n_valid_pairs, |P| and timing coverage; exclude missing/approximate/invalid pairs, not-yet-started, zero and early starts from the positive median; report these groups separately |
| Trigger co-occurrence | Barrier-trigger pair count over D_BT, the P events with valid substantive/none responses to both questions | No missing/unknown imputation; display numerator/D_BT and D_BT/|P|; no probability-of-procrastination claim |
| Time distribution | Count P events per documented time bin / D_T, the P events with occurrence time and timezone precise enough for that bin | Never use creation time as occurrence; date-only/unknown or bin-ambiguous times excluded; show D_T/|P| |
| Task category distribution | Count P events per single known category / D_C, the P events with answered category including Other | Unspecified category is not Other; show D_C/|P|; category is not a psychological type |
| Perceived impact frequency | For immediate and later consequences separately: count events selecting a user-reviewed effect tag / D_I or D_L with a valid substantive/explicit-none response at that horizon | Proposed tags/wording pending; never extract impact labels silently from text; different horizons have different denominators |
| Data coverage | For each field, eligible answered/none events divided by the relevant scoped event count; also show every excluded response state | Coverage is completeness among retained logs, not proportion of real-life behaviour observed |

Multi-select percentages can sum above 100%; explain this. Duplicate tags count once. None contributes to an answered denominator but not to a barrier/trigger/effect numerator. Unknown and declined remain visible as distinct excluded states. A zero numerator with positive denominator is 0%; a zero denominator is 'not available', never 0%. No observations is not evidence that an issue never happens.

Default distributions describe P only; a separate all-class or class comparison view, if later approved, must label its population and recompute denominators. Do not mix populations on one percentage. Do not calculate procrastination probability, incidence, task success rate or causal risk from event-only logs: unlogged tasks are not non-procrastinated comparison observations. Such estimates would require an appropriately designed and separately approved opportunity/comparison-record collection with its own missingness review.

### Timing and logging-frequency safeguards

Preserve original intended starts and separately show later schedules; the default positive-delay metric is relative to the original intention, not a conveniently moved deadline. Rescheduled/external/uncertain classes are not P. Correcting classification can legitimately move an event into or out of P. Do not invent a clinically meaningful number of minutes or silently remove valid outliers. Mark questionable input and invite optional correction.

For period comparisons show period lengths, |U|, |P|, valid per-field denominators, missing states, distinct occurrence dates represented, and distinct creation dates (logging frequency proxy), separately. Logging frequency proxies are not observation coverage of all life events. Retrospective batching, missed logging, changed prompts, edits, exclusions and altered willingness to report can change counts. A reduction in logged procrastination events is **not improvement evidence** without considering these changes; even stable logging counts do not establish causal improvement or unbiased capture. No logs means unknown behaviour, not a successful period.

## Transparent rules R03-01 through R03-12

All rules are proposed Kaizora rules, not validated psychological conclusions. Each result must carry the provenance contract below. User confirmation and response states outrank inferred labels. Do not auto-classify from elapsed time, task lateness, note keywords, phone/app activity, emotion or a selected barrier.

### R03-01: Self-reported procrastination

When the user explicitly identifies an episode as voluntary delay of intended action despite expected disadvantage, record DC_PROCRASTINATION. If optional context is absent, retain explicit self-report but disclose uncorroborated context. Do not generate a clinical score or claim objective confirmation.

### R03-02: Deliberate rescheduling

An explicit rescheduling/reprioritisation classification is DC_RESCHEDULED and excluded from default P metrics. Preserve original and later intended times; no automatic relabelling because a later start exists. Allow user correction to any class; revisions recalculate results rather than keeping a contradictory permanent label.

### R03-03: External constraints

Keep explicitly reported external prevention as DC_EXTERNAL, distinct from procrastination. Optional barriers/triggers can be recorded without changing the class. A hypothetical strategy cannot erase an external constraint or imply personal fault.

### R03-04: Uncertain classification

Use DC_UNCERTAIN for no classification, not sure, declined or unresolved contradictory classifications. Store whether the user chose uncertain or the system defaulted due to missing information. Do not resolve conflicts by ranking barriers, emotions or timer delay. An unresolved import conflict stays outside metrics until user review.

### R03-05: Barrier frequencies

Apply the barrier frequency/percentage formulas to P, using D_B. Show per-option counts, numerator/denominator and all missing states. An explicit B_NONE is an answer; B_UNSURE/B_DECLINED are not answers for percentage purposes. Multi-select does not create extra events or a severity score.

### R03-06: Barrier co-occurrence

Count each unordered pair of distinct substantive barrier IDs at most once per canonical event, using D_B for any displayed pair percentage. Explain that co-reporting does not demonstrate a mechanism, independence, correlation coefficient or cause. Do not compare pair counts across incompatible filters.

### R03-07: Task category distribution

Use a single user-selected task category per episode and denominator D_C. Do not infer category from notes or treat high counts as a poor ability in that area. Show |P|, D_C and excluded categories/missingness.

### R03-08: Time-of-day distribution

Use occurredAt with reported timezone/precision and documented bins. Proposed display bins are 00:00-05:59, 06:00-11:59, 12:00-17:59 and 18:00-23:59 in recorded local time, not science-based circadian categories. Approximate times spanning bin boundaries are unassigned. Display D_T, missingness, timezone basis and logging-frequency caution. Never infer chronotype, fatigue cause or working capacity.

### R03-09: Possible emotional avoidance pattern

Only if the user explicitly reports an unpleasant pre-event feeling, voluntarily identifies emotional avoidance or a relevant explanation, and reports immediate relief may an episode be summarised as a **user-reported possible mood-relief pattern**. Count such jointly answered events against all P events eligible for these questions with substantive/none responses to each; show each field's missingness and the joint denominator. Do not assume that other negative feelings imply avoidance, or that relief proves reinforcement. Ask whether the description fits and let the user reject it. S11/S15 are theory leads, not validation of this engineering rule.

### R03-10: Reported consequences

Keep immediate and later consequences separate, with distinct response/eligible denominators. Show reported perceived impacts and their horizons; later notAsked is not no impact. No inference that delay caused symptoms, diagnosis, impairment or future harm. Repeated reported relief/pressure remains self-report.

### R03-11: Missing or insufficient information

Withhold a calculation whose required inputs or interpretation are unsupported; allow optional reflection and valid factual record/count views from available data. Show sample/denominator/coverage even when withholding. Zero denominators produce unavailable output; do not substitute zeros. Missing events are never classified as successful/unsuccessful, and missing classifications cannot enter P. Use display policy exit-review-1; old bands are not general factual-display gates or reliability guarantees. No automatic recurring-pattern inference or extra logging quota.

### R03-12: Corrections, deletion and recalculation

Recompute from current canonical records after corrections, reclassification, deletions, merges or imports. Remove invalidated cached insights, stale counts and dangling sensitive provenance snapshots. Preserve neither deleted note payloads nor misleading old totals as active insights. The same eventId is counted once; conflicting imports await resolution. A changed answer can change both numerator and denominator, not just the displayed label.

## Traceability and user-correctable insights

Every generated insight must expose, locally and on demand:

- Rule ID/version, dictionary/schema version and generatedAt.
- Period, timezone/bin basis, population/class filter and inclusion/exclusion criteria.
- Exact canonical input event IDs and current record versions, including denominator contributors and exclusion/missingness reasons; do not store only numerator IDs.
- Numerator, eligible denominator, sample size, response-state coverage and any statistic definition/units.
- Source IDs for background concepts plus an explicit 'proposed Kaizora rule' label.
- Clear uncertainty, self-selection/logging caveat and links to view/correct/delete the underlying records.

Derived output cannot be used as proof of its own conclusion. Local provenance should minimise duplicated sensitive payloads. Deleted records must stop contributing and must not remain recoverable through a trace view. Users can mark a description as not fitting without being forced to change their original event; record optional feedback separately, withdraw the rejected phrasing and never silently train an external model. User correction is not a punishment or a score penalty.

## Adaptive assessment routing and data sufficiency

Display policy version: exit-review-1, an approved engineering/usability revision, not new scientific evidence. Earlier 0 / 1-4 / 5-9 / 10+ bands are retained here as historical proposals, not general prerequisites for displaying factual data. Ten records do not establish reliability, a stable trait or a causal explanation.

From one valid observation, users may inspect their record and factual counts/totals; eligible-answer ratios may be shown with numerator, denominator, coverage and explicit small-sample limits. Zero denominators stay unavailable; do not impute missing values. Use distinct canonical eligible records for each field, not revisions/tags/conflicted imports, and disclose every excluded response state. Missing/invalid required inputs can withhold that calculation regardless of the total log count; unknown observation coverage never becomes behavioural success/failure.

No record quota, request to catch up or automatic reassessment is justified by a display threshold. Advanced pattern/hypothesis routing is deferred to Version 2+ and requires separate scoped review; crossing an old band must not silently enable it. Version 1 factual counts are not incidence, probability, clinical scores or evidence of progress/efficacy. Detailed M04 timing analytics are deferred; if later approved, retain its valid-positive-pair definition and transparent sample/coverage without presenting a count band as scientific validity.

Compare only compatible periods/definitions and explain changes in prompts, capture and schema. Adaptive module invitations remain optional, cannot change validated item wording/scoring, and retain instrument/English-Malayalam permission/validity gates. Daily/weekly reviews are usability choices. A pending instrument must not block the basic shell or original non-scored reflection.

## English and Malayalam language architecture

Use stable IDs for concepts, task categories, rules and response states. Keep English/Malayalam interface strings in separate versioned local dictionaries, including response choices, help, insight templates, limits and accessibility labels; no translated labels in calculation keys. This is a documentation architecture, not a library or code addition.

Malayalam labels in the barrier table are provisional; require fluent-speaker review, cultural clarity and comprehension review before user-facing implementation. Trigger/classification labels and full insight templates still need bilingual drafting/review. If a translation is unavailable, show explicit language availability/fallback rather than pretending completeness. Switching language must preserve event identity, classification, timing, null states, provenance and calculations. User notes stay in their entered language; no automatic external translation. Interface translation does not authorise translated validated scales or imply cross-language measurement equivalence.

## Privacy, editing and deletion

All content is private local data, excluded from repository/sample fixtures and external services. Explain collection purpose, minimum fields, optional participation and browser/local-device limitations. Export/import backup must be available before relying on important records. Backups are sensitive, even when exported locally.

Users can edit individual fields/classifications and delete a record after explicit confirmation; bulk deletion or clearing data requires explicit confirmation and a clear scope. Deletion removes active records, retained local content revisions, cached insights and sensitive trace payloads; future restore/sync semantics require approval. Existing exported backups cannot be remotely erased; explain that they may retain previously exported data. Edits preserve original scheduling intent unless the user explicitly corrects an erroneous original entry. Storage migrations must preserve valid records and response-state distinctions.

No telemetry, external AI API, paid service, automatic phone-app monitoring or cloud processing is authorised. Future Firebase sync stays a separately approved stage with authentication/restrictive rules; it must not silently include new sensitive behavioural fields. Retention defaults, device access protection, shared-device handling and deletion-marker details remain pending decisions before implementation.

## Integration with existing modules

- F16 and F17 share KBIE; do not create a duplicate feature or independent clinical profile.
- Tasks F04: optional task/category links, preserve original start intentions; ordinary task editing does not imply an episode.
- Procrastination tools F05/F15: optional voluntary reflection after an episode; keep timers, validated assessment results and KBIE records distinct. Starting a timer does not validate an intervention.
- F18 recommendations: the proposed [KPIE specification](INTERVENTION_ENGINE.md) consumes only user-approved KBIE input, preserves source/rule versions and applies safety/preferences/rest/exclusions before mappings. R04 documentation review is approved with scientific verification open; no implementation or causal effectiveness is established.
- F19-F24 share [KPAE](PROGRESS_ENGINE.md), the proposed R05-R08 progress/review/adaptation specification. Reuse canonical KBIE/KPIE records and calculations; optional low-burden check-ins/review, instrument-gated reassessment, explicit denominators and supportive user control, not mandatory logging.
- M04/M06 in KPAE reuse KBIE delay/barrier definitions and per-field sufficiency bands; M01-M03 require separately approved task opportunities, not event-only logs. R05-R08 documentation review is approved with remaining scientific verification retained; no scientific or implementation gate waived.
- F27 Personal Discovery Centre remains proposed optional navigation, not a new implementation approval.
- Wishlist, bucket list, prayer and motivation retain their approved practical scope. No psychological scoring imposed; prayer requirements undecided and exercise optional.
- F03 storage/backups are prerequisite to reliance on records; F12 sync remains separately gated. No implementation stage is marked complete by this specification.

## Acceptance criteria for future implementation

1. A user can skip nonessential input, record uncertain classification, distinguish barriers/triggers and correct/reschedule without blame.
2. occurredAt, createdAt and original/later planned starts remain distinct, with time precision and timezone preserved across edits/imports.
3. Every metric follows its declared population, denominator and missing-state rules; zero denominators are unavailable; duplicate events/tags/revisions never inflate counts.
4. Every insight shows sample size, eligible denominator, coverage, source/concept versus engineering status and traceable input IDs/versions; withheld results explain why.
5. Deletions and corrections update all derived results/provenance and do not resurrect content through imports or caches without explicit restore approval.
6. No diagnosis, personality type, addiction, clinical severity, objective attention, causal/probability claim or improvement inference from reduced logging.
7. Language switching leaves arithmetic/identities unchanged; provisional labels are reviewed; instrument translations remain gated.
8. Local privacy, backup/export/import and migration behaviour are verified with non-personal fixtures; no external processing, dependencies or paid services.
9. Relevant phone-width, console and offline checks pass; exact phone-testing steps are supplied and the user confirms them before future stage completion. No such runtime tests are claimed for this document.

## Documentation review cases (not implementation tests)

Synthetic arithmetic only; no personal records or app code. These cases define expected behaviour for later tests. Values below check underlying calculations under display policy exit-review-1. Factual counts/eligible-answer ratios can be shown with samples/coverage and small-sample limits; they are not recurring-pattern evidence. M04 advanced timing analytics remain deferred in Version 1.

| Case | Expected calculation/decision |
| --- | --- |
| Six P episodes: barriers A+B, A, explicit none, unknown, declined, missing | D_B = 3; A = 2/3 (66.7%), B = 1/3 (33.3%), pair A+B = 1/3; coverage 3/6 (50%); display all three excluded states |
| One answered event selects A+B+C | Each barrier 1/1; summed percentages 300% is allowed and explained; sample remains one event |
| No eligible barrier answers | D_B = 0; percentage unavailable, never 0%; no absence claim |
| Four P events: barrier/trigger answered, barrier none/trigger answered, barrier answered/trigger unknown, barrier missing/trigger answered | D_BT = 2; only first two can contribute to any pair denominator; no imputation |
| Valid positive start delays 10, 20, 90 minutes plus zero, early, unknown actual and imprecise baseline | Arithmetic median 20 minutes, n_positive = 3, n_valid_pairs = 5, |P| = 7 and pair coverage 5/7; M04 remains deferred in Version 1; no arbitrary sample-validity claim; no zero/early substitution |
| Record created at 21:00 for an occurrence at 09:00 | Time distribution uses 09:00; creation time remains visible as logging context |
| Explicit rescheduling corrected later to self-reported procrastination | Recompute P, field denominators and provenance; keep original and revised scheduling intent |
| Same eventId/version imported twice; one older revision also present | One current episode; no duplicate contribution; same-version content conflict is withheld |
| Delete one of A's two selecting events in the six-episode example | D_B becomes 2, A becomes 1/2, retained-log coverage 2/5; purge stale insight and sensitive trace payload |
| Later consequence not yet asked | State is notAsked, excluded from D_L; never count as no impact |
| Fewer logged P episodes in a later week with fewer log-creation dates | Show both logging context and field coverage; withhold improvement claim |
| Language switched, no data edits | Same IDs, counts, denominator, missingness and rule provenance |
| 12 total P records but only 3 answered a given field | Show the three eligible answers/factual counts and missing coverage with small-sample limits; total twelve does not establish recurrence |
| No records for a day, or task unchecked without a logged episode | No behavioural success/failure inference; unknown observation coverage |
| Occurrence date unknown but creation date known | Record is unplaced for period/time metrics; creation cannot supply an occurrence denominator |
| Actual start not yet reported versus explicit on-time start | Unknown actual is excluded, not zero; explicit zero stays a valid pair but not a positive delay |
| Two same-ID/same-version records disagree | Quarantine conflict, show excluded count; no arbitrary winner or double contribution |
| Barrier response switches from unknown to explicit none | Denominator increases without adding a barrier numerator; coverage and all dependent views recalculate |

## Known limitations and pending decisions

R03 documentation review is approved by the user; this remains a proposed specification with outstanding scientific verification, not validated or fully complete. Selected source scopes are not complete full-text appraisals. No study validates KBIE's exact barriers, rules, routing bands or effectiveness.

Self-selection, retrospective recall, omitted events, changing logging habits and context limit generalisation. Event-only logs have no reliable real-life opportunity denominator. Positive-delay medians describe reported comparable starts, not all unstarted tasks. Reported consequences are perceptions; temporal sequence alone is not causation. Low energy, negative emotion or digital activity cannot identify a mental health condition.

Pending: bilingual linguistic/comprehension review, final trigger/category/impact dictionaries, emotion/energy response formats, retention/revision/deletion semantics, representative sampling/comparison-record design if ever requested, and review of all selected source limitations and rights. Instrument redistribution/Malayalam validation gaps from R01/R02 remain unresolved. R04 documentation review is approved with scientific verification open; R05-R08/KPAE documentation review is approved with remaining verification. Exit review/allocation is recorded; next is a concrete Stage 1 implementation plan for separate approval; no intervention or application implementation is authorised here.

Exit-review documentation validation (2026-12-23): eighteen existing cases retained; factual-display/median-availability wording aligned with exit-review-1 and deferred M04. Stable IDs, scientific limitations and private-data safeguards retained; no runtime tests or scientific validity inferred.

## Expanded research boundary (ER-03)

The accepted preliminary research below informs later work under the adopted roadmap. B01–B16 and R03-01–R03-12 keep their documented meanings and versions. Ordinary task activity creates no KBIE observation. Any future capture requires voluntary description and user confirmation, with a choice to skip, correct or delete. Apply [ER-07 ownership and decision gates](PLAN.md#adopted-expanded-research-roadmap).

### 3. Q04 — Habit and routine semantics

**Proposed workflow:** choose an action, optionally describe its cue, choose a schedule only if useful, and confirm occurrences voluntarily. A user may track “after making tea,” “around 18:00,” or “two times this week.” Those choices represent different plans. Daily logging is unnecessary for a flexible weekly goal.

| Concept | Proposed rule |
|---|---|
| **Action, cue, and automaticity** | The action describes what the owner wants to do. The cue is the chosen event, setting, or time. A cue can be absent or changed explicitly. An action can be reported without a known cue occurrence. Keep the count of reported repetitions separate from how automatic or easy the user says it felt. |
| **Fixed opportunity vs flexible frequency** | A fixed plan can have a named occurrence and time window. Count each distinct occurrence once. A flexible target counts reported qualifying actions within the selected period and creates no missed days by implication. Multiple same-day reports count only when the planned unit permits distinct repetitions. |
| **Reported states** | Keep reported done, explicitly missed, intentionally skipped, and outcome unknown distinct. Upcoming entries remain planned. Planned rest, pause, and inapplicable exceptions are displayed separately from eligible opportunities. A deliberate late skip should remain visible as a disposition of the original opportunity if history is approved. |
| **Routine sequence** | A routine owns its editable sequence and optional steps. Each scheduled occurrence remains distinct from the template. The first workflow can offer either a routine-level acknowledgement or step states if needed. A routine acknowledgement cannot establish that every optional step occurred. A changed template governs future use, with prior interpretations retained only where authorised. |
| **Interruption and return** | Allow pause, resume on a chosen date, temporarily change frequency, choose a different cue, or stop. Travel, workload, illness, or a missed opportunity are legitimate context, with disclosure optional. Offer “Resume when useful.” Keep previously recorded actions and avoid compulsory catch-up, reset, or reward loss. |
| **Planning relationship** | Habits owns the schedule, routine, and observations. Planner may present an intended occurrence. Tasks keeps its own completion state. KPIE I01 and I16 can supply optional cue-action prompts. A plan edit, task completion, or timer expiry creates no habit observation by implication. |
| **First summary** | Show an intelligible period and units. For example, “2 reported done, 1 missed, 1 skipped, 1 unknown. 2 rest days shown separately.” For flexible use, “2 reported this week” can be enough. A day with no entry and an explicitly observed zero remain distinguishable. |

The habit tracker and routine builder are genuinely new workflows. Habit stacking **FD-046** and implementation intentions **FD-047** can share existing concepts. The owner should be able to use Habits without activating a separate intervention log or research mode.

### 4. Q05 — KBIE barrier-library review

Steel’s working definition emphasises voluntarily delaying an intended action despite expecting a disadvantage. A trait questionnaire describes a general tendency, and event reflection describes a particular situation. Some studies distinguish decisional delay, implemental delay, and timeliness. A task timestamp alone identifies none of those explanations. Retain KBIE’s four user-correctable classes:

- **`DC_PROCRASTINATION`** when the user explicitly identifies voluntary postponement despite expected disadvantage.
- **`DC_RESCHEDULED`** when the user describes deliberately making a different plan. Legitimate rest can be a reason for that choice.
- **`DC_EXTERNAL`** when the user reports an external constraint that prevented action.
- **`DC_UNCERTAIN`** for uncertainty, mixed or unclassified cases, with a distinction between no answer and an explicit uncertain answer.

A late task, an unchecked habit, and a hidden page supply no basis for assigning a class. Keep antecedent or trigger, reported obstacle, action, and perceived consequence separate. For example, the user may report **TG01** notification and **B06** digital distraction, or only one of them. Preserve original intentions where existing rules call for them, and let the user correct or reject an interpretation. [KBIE library and cue definitions](BEHAVIOURAL_ENGINE.md) · [R03 rules](BEHAVIOURAL_ENGINE.md)

These are **candidate interface labels** for review. They preserve the existing identifiers and intended distinctions.

| ID | Proposed English / Malayalam label | Evidence, overlap, and disposition |
|---|---|---|
| **B01** Task aversion | The task felt unpleasant / ഈ ജോലി ചെയ്യാൻ ഇഷ്ടം തോന്നിയില്ല | S01 and S13 support relevance. Separate aversion from low value, boredom, and wanting relief from an emotion. |
| **B02** Low perceived value | It did not feel worthwhile / ഇത് ചെയ്യുന്നത് പ്രയോജനകരമായി തോന്നിയില്ല | S13 supports studying task value. Urgent or worthwhile tasks can still feel unpleasant. Allow context without treating the user as unmotivated. |
| **B03** Delayed rewards | The benefit felt far away / ഇതിന്റെ പ്രയോജനം കിട്ടാൻ ഏറെ സമയം എടുക്കുമെന്ന് തോന്നി | S01 provides theory-level context. Distinguish a distant benefit from an alternative that was appealing now, B16. |
| **B04** Low self-confidence | I was unsure I could do this / ഇത് ചെയ്യാൻ കഴിയുമോ എന്ന് ഉറപ്പില്ലായിരുന്നു | S01 supports task-related self-efficacy as relevant. Separate confidence about this task from unclear instructions or missing resources. |
| **B05** Impulsiveness | I acted on a sudden urge / പെട്ടെന്നുണ്ടായ തോന്നലനുസരിച്ച് പ്രവർത്തിച്ചു | S01 supplies association evidence. Keep as an optional episode description and avoid a personality label. B16 describes the pull of an alternative rather than how quickly it was chosen. |
| **B06** Digital distractions | Something digital drew my attention / ഫോണിലോ കമ്പ്യൂട്ടറിലോ ഉള്ള എന്തോ ശ്രദ്ധ തിരിച്ചു | S18 and notification studies provide context. Manual report only. Keep cue, device activity, and any attributed effect distinct. |
| **B07** Environmental distractions | Something around me drew my attention / ചുറ്റുമുള്ള എന്തോ ശ്രദ്ധ തിരിച്ചു | S15 provides contextual rationale. A setting change, noise, and an external responsibility can have different consequences. Support multiple selections only when the user reports them. |
| **B08** Poor organisation | My plan or materials were not ready / പദ്ധതിയോ ആവശ്യമായ സാമഗ്രികളോ തയ്യാറായിരുന്നില്ല | Indirect support in S01. Separate personal preparation, B09 ambiguity, and external lack of access. Avoid deficit wording. |
| **B09** Unclear next step | I was unsure what to do next / അടുത്തതായി എന്ത് ചെയ്യണമെന്ന് വ്യക്തമല്ലായിരുന്നു | S14 supports task ambiguity. It can concern instructions, sequence, or a standard. Ask for clarification before suggesting further effort when needed. |
| **B10** Fear of mistakes | I was worried about making a mistake / തെറ്റ് സംഭവിക്കുമോ എന്ന് ആശങ്കയുണ്ടായിരുന്നു | S12 is indirect for this exact category. Distinguish a specific concern from high standards and real consequences. It can coexist with B11. |
| **B11** Perfectionistic concerns | I felt it had to be perfect / ഇത് പിഴവില്ലാതെ ചെയ്യണമെന്നു തോന്നി | S12 supports distinguishing concerns from strivings. Check that the label conveys pressure and does not imply that careful work is a problem. |
| **B12** Emotional avoidance | I wanted to put off an uncomfortable feeling / അസ്വസ്ഥത തോന്നിക്കുന്ന വികാരം ഒഴിവാക്കാൻ തോന്നി | S11/S15 and the stress review are theory and contextual leads. Relief, an unpleasant task, or a negative mood alone cannot establish avoidance. Keep advanced R03-09 interpretation deferred. |
| **B13** Task overwhelm | The amount or effort felt too much / ജോലിയുടെ അളവോ അധ്വാനമോ കൂടുതലായി തോന്നി | S13 supports effort as relevant context. Workload and resources may be real constraints. Do not combine it with task aversion or low ability. |
| **B14** Fatigue and low energy | I felt tired or low on energy / ക്ഷീണമോ ഊർജക്കുറവോ തോന്നി | S17 supports association only. Rest, reduced demand, or help may suit the situation. A timer or a self-report cannot identify a health cause. |
| **B15** Boredom | I felt bored / വിരസത തോന്നി | S18 gives workplace context. Differentiate boredom, low value, and aversion where the user finds it useful. |
| **B16** Competing immediate rewards | Something else was more appealing right then / ആ സമയത്ത് മറ്റൊന്നാണ് കൂടുതൽ ആകർഷകമായി തോന്നിയത് | S15 provides indirect support. Keep a competing reward separate from an unavoidable obligation or priority change. |

**Minimum capture:** one optional prompt such as “What got in the way?” followed by optional detail. Keep **B_OTHER**, **B_NONE**, **B_UNSURE**, and **B_DECLINED** distinct. An unselected field remains unanswered. Stress, competing responsibilities, access, or interruptions can be described as context or a constraint using existing options. This review finds no basis to force a new barrier ID, merge historical IDs, or treat co-reporting as a diagnostic pattern.
