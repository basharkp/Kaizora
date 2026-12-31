# Kaizora Personalised Intervention Engine (KPIE)

Status: proposed specification; R04 documentation review approved by the user, with outstanding scientific verification. R04 is not scientifically validated or fully complete. No application implementation, questionnaire items or therapy materials are included. KPIE specifies the existing F18 feature, not a duplicate feature.

## Purpose and scope

Offer voluntary, understandable strategy choices based on user-confirmed barriers, context, preferences and prior self-reported experience. Integrate with [KBIE](BEHAVIOURAL_ENGINE.md) and Assess -> Analyse -> Intervene -> Track -> Adapt. Adults 18+, initially working professionals and compatible with other adults; English/Malayalam interfaces. No diagnosis, personality or addiction labels, medication recommendations or clinical treatment claims.

Eventually use plain local JavaScript within the approved HTML/CSS PWA, without paid services, external AI APIs or unapproved dependencies. Suggestions are optional; doing nothing, resting, rescheduling or seeking appropriate assistance can be the right choice. Privacy, safety and user preferences take priority over every mapping and history-based preference.

## Integration with KBIE and scientific foundations

Use only current, user-approved KBIE records: separate confirmed barriers from immediate triggers, retain correctable delay classes, and distinguish occurrence from creation time. A missing event is not success/failure. An uncertain or external-constraint episode must not be silently converted into procrastination to trigger a recommendation. Users can request a strategy manually without disclosing assessment responses.

Source records S01-S32 in [RESEARCH.md](RESEARCH.md) retain verification scope, limitations and rights. Relevant programme evidence: S04/S19/S20 reviews, S21 structured training and S28-S32 digital programmes; preserve S30's null result. Related-outcome evidence: S07 implementation intentions, S23 breaks, S24 goals, S25 monitoring and S26 recovery. S06 time management, S22 self-compassion and S27 contextual habits supply broader/indirect context. Neither an effect size nor a barrier tag creates a personalised treatment prescription.

[KPAE](PROGRESS_ENGINE.md) is the documentation-approved R05-R08 progress/adaptation component with scientific verification open for existing F19-F24 in the same application. Reuse KPIE canonical attempts, feedback, strategy/rule versions and D_att/D_use/D_eff for M07-M09; no duplicate intervention log or competing calculation. KPAE adds optional low-burden reviews, calendar/data-quality semantics and deferred descriptive trials, not scientific completion or implementation authority. Safety/preferences/exclusions and missing-feedback safeguards remain binding.
### Three evidence layers

Always distinguish (1) the studied programme/package and population/comparator, (2) an individual technique and its independently tested outcome, and (3) the exact Kaizora content, duration, language and delivery adaptation. Evidence at one layer is not automatically transferred to another. Most exact Kaizora adaptations below have insufficient direct evidence; no claim of demonstrated personalised effectiveness is authorised.

## Progressive Version 1 allocation

Use the same Stage 1 reusable interface patterns/design tokens/bilingual text architecture and Stage 3 local records/backups as other modules. In Stage 5, core timers/notes do not require an assessment or strategy log. An independently approved small original strategy catalogue may add user-selected support and optional F22 feedback; Stage 11 can review those records. Future modules extend the shared shell and owning records instead of rebuilding the app or creating a second system. Every unimplemented part remains clearly labelled not yet implemented.

Version 1 does not require automated barrier-to-strategy matching, longitudinal ranking, full I01-I18 implementation or a complete intervention form. Keep the catalogue and rule IDs as future contracts. The initial candidate pool I01/I02/I03/I07/I09/I11/I13/I15 is subject to exact original-content, bilingual, evidence-limit and safety review for the selected subset. Rest, recovery and appropriate assistance remain legitimate alternatives, never conditional rewards. Full matching/personalised hypotheses and larger catalogue/history functions remain deferred beyond Version 1.

For a voluntary manual choice, retain stable identity/strategy version, origin, save time and explicit reported occurrence/response states where provided. Do not fabricate suggestion exposure, acceptance, attempt, outcome or missing feedback. Attempt/helpfulness/burden/unwanted-experience reporting stays optional; collect fields only for the chosen capability. Most provenance/version metadata is automatic, not questions to the user. Future trial/context/goal fields are not a compulsory Version 1 form. No hidden log of every unchosen option or duplicate sensitive rationale snapshots is required; expose actual decision references on demand.

Display policy exit-review-1 permits factual records/counts, eligible-answer ratios and valid recorded totals from available inputs, always with sample/denominator/coverage and small-sample limits. Earlier KBIE count bands are not a general display quota; no count enables an efficacy claim or automatic recommendation escalation. Manual starts remain outside offer-only denominators; a manual-only history can have unavailable M07 rather than invented offers. Safety reports act at any count, including before an attempt. Persistent exclusions, rejected insights, refusal, safe import/deletion and original version interpretation are unchanged.

## Proposed evidence classification E1-E4

| ID | Description | Required interpretation |
| --- | --- | --- |
| E1 | Direct procrastination intervention evidence from controlled studies or systematic reviews | Can include null/conflicting results; identify programme versus isolated technique |
| E2 | Experimental or meta-analytic support for related behavioural outcomes | Does not establish procrastination efficacy |
| E3 | Observational, theoretical or indirect support | No causal efficacy claim |
| E4 | Practical technique with insufficient directly verified evidence | No numerical effectiveness implied |

These are descriptive coverage labels, **not a numerical effectiveness ranking, formal scientific certainty scale or validated evidence-ranking system**. Never convert E1-E4 to points, sum them, sort treatment strength by their numbers or use them as recommendation weights. A large programme effect cannot outrank a user's exclusion or an unsafe circumstance. Show evidence source, layer, outcome and null findings rather than a single misleading badge.

## Strategy library I01-I18

Stable IDs and titles below are retained. All entries are proposed catalogue version proposed-v1; future content must have its own strategyVersion, contentVersion and evidenceRecordVersion. Describe only original Kaizora content; no copied programme, proprietary worksheet or questionnaire. English labels are working interface text; Malayalam labels/instructions are pending linguistic review and must not be called validated translations. No strategy is approved for application implementation.

### I01: If-then planning

- Purpose: Link a chosen situation with an action.
- Source support: S07 goal-attainment meta-analysis.
- Evidence category and directness: Technique E2 for related outcomes; exact adaptation E4.
- Limitations: Not a proven procrastination cure or guarantee of action.
- Applicable barriers: B05, B06, B07, B08, B16.
- Eligibility: User chooses a feasible cue/action and wants a plan.
- Proposed outcome: User-reported attempt of the chosen action, separate from completion.
- Safety considerations: Avoid rigid rules, surveillance or pressure; respect external constraints.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I02: Task decomposition

- Purpose: Make a large or unclear task more manageable.
- Source support: S04/S28 programme background only; component effect not isolated in inspected sources.
- Evidence category and directness: Programme background E1; decomposition technique/adaptation E4.
- Limitations: Do not attribute whole-package effect sizes to task splitting.
- Applicable barriers: B03, B09, B13.
- Eligibility: User has enough information and control to identify smaller actions.
- Proposed outcome: A chosen substep is defined or attempted, as separately reported.
- Safety considerations: Do not increase workload or reinterpret lack of resources as personal failure.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I03: Five-minute start

- Purpose: Offer a small voluntary starting commitment.
- Source support: Original roadmap tool; S04/S28 are broad programme context, not a verified five-minute trial.
- Evidence category and directness: Exact five-minute technique/adaptation E4.
- Limitations: Five minutes is a usability choice, not an optimal scientific dose.
- Applicable barriers: B01, B13.
- Eligibility: User wants to try and has suitable time/energy; allow shorter alternatives or no attempt.
- Proposed outcome: Reported start of a chosen action; timer end is not completion.
- Safety considerations: Never override rest, safety, refusal or a need for assistance; stopping is allowed.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I04: Thought reframing

- Purpose: Invite a different interpretation of an obstacle.
- Source support: S04/S28 CBT package context; no isolated Kaizora prompt verified.
- Evidence category and directness: Programme background E1; individual technique/adaptation E4 at inspected scope.
- Limitations: Not psychotherapy or an inferred correction of irrational thinking.
- Applicable barriers: B04, B10, B11.
- Eligibility: User voluntarily wants reflection and reports it is comfortable.
- Proposed outcome: Optional user-reported change in perspective and a chosen next step.
- Safety considerations: No compulsory emotional disclosure, trauma work or denial of real constraints; stop if distressing.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I05: Emotional regulation

- Purpose: Offer an optional way to acknowledge and manage a difficult moment.
- Source support: S21 structured emotion-regulation training; S11 theoretical context.
- Evidence category and directness: Training programme E1; generic short prompt/adaptation E4.
- Limitations: A brief app exercise is not the tested training package or proof of mood mechanism.
- Applicable barriers: B01, B12.
- Eligibility: User requests/accepts a gentle option and can stop or choose support instead.
- Proposed outcome: Self-reported immediate experience, not a clinical symptom score.
- Safety considerations: Distress/support needs override productivity; no forced exposure or clinical promises.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I06: Self-compassion

- Purpose: Use supportive, non-punitive reflection.
- Source support: S22 association study, not a self-compassion intervention RCT.
- Evidence category and directness: Underlying association E3; exact exercise/adaptation E4.
- Limitations: Do not claim causal reduction of procrastination or stress.
- Applicable barriers: B10, B11, B12.
- Eligibility: User finds the approach acceptable and wants it.
- Proposed outcome: Optional perceived support/usefulness.
- Safety considerations: Allow rejection without shame; no compulsory affirmations or disclosure.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I07: Digital distraction reduction

- Purpose: Help the user choose a feasible change in their digital surroundings.
- Source support: S18 workplace context; no exact app technique trial verified.
- Evidence category and directness: Indirect concept E3; technique/adaptation E4.
- Limitations: No inference of addiction or objective device usage.
- Applicable barriers: B05, B06, B16.
- Eligibility: User controls the setting and essential communications remain available.
- Proposed outcome: Reported setting adjustment or chosen-action attempt.
- Safety considerations: No automatic phone-app blocking/monitoring; preserve work, caregiving and emergency access.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I08: Environmental preparation

- Purpose: Prepare resources or surroundings chosen by the user.
- Source support: S15 contextual framework; no isolated Kaizora preparation trial.
- Evidence category and directness: Concept E3; technique/adaptation E4.
- Limitations: A contextual explanation is not personalised causal matching.
- Applicable barriers: B05, B07.
- Eligibility: User has practical control and wants a change.
- Proposed outcome: Reported preparation or resource availability.
- Safety considerations: Do not suggest unsafe moves, costs or changes to shared/work spaces without authority.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I09: Structured focus intervals

- Purpose: Offer adjustable work/break periods.
- Source support: S23 related-outcome break study; mixed findings and null completion/effort results.
- Evidence category and directness: Related-outcome technique E2; exact interval adaptation E4.
- Limitations: No universal Pomodoro dose, attention measurement or task-completion guarantee.
- Applicable barriers: B06, B07, B15.
- Eligibility: Time, task and user preference permit an interruptible interval; breaks/stopping allowed.
- Proposed outcome: Reported attempt and experience, with completion assessed separately.
- Safety considerations: Do not suppress necessary breaks or force an interval through fatigue/urgent needs.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I10: Timeboxing

- Purpose: Reserve a user-chosen bounded period.
- Source support: S06 broad time-management associations; exact timebox not isolated.
- Evidence category and directness: Broader support E3; technique/adaptation E4.
- Limitations: No promised productivity increase or therapeutic dose.
- Applicable barriers: B08.
- Eligibility: User can schedule within actual commitments and wants a bound.
- Proposed outcome: Reported allocation and attempt; elapsed time is not success.
- Safety considerations: Allow rescheduling and leave room for recovery/other responsibilities.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I11: Priority planning

- Purpose: Choose what matters and what may wait.
- Source support: S06 broader time-management evidence; no exact priority/Eisenhower intervention effect verified.
- Evidence category and directness: Broader support E3; exact adaptation E4.
- Limitations: Do not label all unfinished tasks as failures.
- Applicable barriers: B02, B08.
- Eligibility: User has decision authority or can seek clarification/assistance.
- Proposed outcome: User-reported priority choice or appropriate deferral.
- Safety considerations: Rest and care can be priorities; avoid workload intensification.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I12: Goal and value linking

- Purpose: Explore whether a task fits a chosen goal.
- Source support: S24 goal-setting E2; S13 task-value context E3; value-linking itself not isolated.
- Evidence category and directness: Related goal evidence E2, value concept E3; exact adaptation E4.
- Limitations: Do not equate goal-setting effects with this reflection or demand meaning in every task.
- Applicable barriers: B02, B15.
- Eligibility: User wants to explore relevance and can reconsider the task.
- Proposed outcome: Optional reported relevance/goal choice, not a clinical motivation score.
- Safety considerations: Allow a conclusion that the task should be renegotiated or dropped.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I13: Manageable first action

- Purpose: Identify a feasible immediate step.
- Source support: S04/S28 programme context; no independent exact first-action effect verified.
- Evidence category and directness: Programme background E1; technique/adaptation E4.
- Limitations: Not an evidence-proven match to a barrier or cure for low confidence.
- Applicable barriers: B01, B04, B09, B12, B13.
- Eligibility: Necessary information/resources exist and user wants a next action.
- Proposed outcome: Reported definition/attempt of a small step.
- Safety considerations: If instructions/resources are missing, clarify or get assistance rather than push action.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I14: Imperfect first draft

- Purpose: Offer a low-stakes starting draft if acceptable.
- Source support: S12 perfectionistic-concern associations; no exact draft-exercise trial verified.
- Evidence category and directness: Concept E3; technique/adaptation E4.
- Limitations: No perfectionism diagnosis or claim all high standards are harmful.
- Applicable barriers: B10, B11.
- Eligibility: User chooses a low-stakes task where rough work is safe.
- Proposed outcome: Reported draft attempt, separate from quality or final completion.
- Safety considerations: Never lower safety/legal/professional standards; avoid high-stakes application.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I15: Rest and recovery

- Purpose: Support necessary rest or workload adjustment.
- Source support: S26 micro-break related-outcome evidence.
- Evidence category and directness: Related recovery E2; exact rest adaptation E4.
- Limitations: Overall performance null finding retained; recovery need not produce a productivity gain.
- Applicable barriers: B14; also available irrespective of barrier disclosure.
- Eligibility: User needs/wants rest; practical circumstances permit or assistance is needed.
- Proposed outcome: Optional perceived recovery/burden or appropriate rescheduling.
- Safety considerations: Do not force a timer, diagnose fatigue, prescribe sleep/medication or condition support on assessment.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I16: Consistent contextual cues

- Purpose: Attach an action to an agreed recurring context.
- Source support: S27 naturalistic habit modelling.
- Evidence category and directness: Context association E3; exact technique/adaptation E4.
- Limitations: No universal habit deadline or validated procrastination treatment.
- Applicable barriers: No dedicated supplied B mapping; available only by user choice after eligibility review.
- Eligibility: User wants a repeatable cue compatible with changing circumstances.
- Proposed outcome: Reported cue/action occurrence; missing logs are unknown.
- Safety considerations: No punitive streaks; a missed opportunity is not failure or lost progress.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I17: Planned enjoyable activity

- Purpose: Make space for a chosen enjoyable activity.
- Source support: S15 immediate-consequence framework; no exact reward-plan efficacy verified.
- Evidence category and directness: Theoretical support E3; technique/adaptation E4.
- Limitations: Not a validated reward schedule or treatment mechanism.
- Applicable barriers: B03, B15, B16.
- Eligibility: User finds the activity appropriate and wants a plan.
- Proposed outcome: Reported enjoyment/burden or follow-through, not inferred reinforcement.
- Safety considerations: Do not make rest, food, social support or necessities conditional rewards; avoid costly/risky choices.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.


### I18: Progress reflection

- Purpose: Offer optional review of chosen actions.
- Source support: S25 monitoring/goal-attainment experiment synthesis.
- Evidence category and directness: Related-outcome support E2; exact reflection adaptation E4.
- Limitations: Tracking/feedback is not proof an intervention caused improvement.
- Applicable barriers: B03, B04.
- Eligibility: User wants review and can skip sensitive content.
- Proposed outcome: Explicit usefulness/outcome feedback with coverage.
- Safety considerations: No guilt, compulsory public reporting, surveillance or missing-feedback penalty.
- Version/status: proposed-v1; original content drafting and bilingual review pending; not implemented.

## Proposed barrier-to-strategy mapping

Uses B01-B16 from KBIE without changing their meanings. These are proposed engineering rules, **not scientifically validated personalised treatment matching**. A listed strategy is only a candidate after safety, consent, persistent exclusions, practical constraints, time and preferences are checked. The table never overrides those checks. Non-strategy options are legitimate choices, not failures or extra strategy IDs.

| Barrier ID | Candidate strategy IDs | Additional practical option |
| --- | --- | --- |
| B01 | I13, I03, I05 | No attempt if rest/support is more appropriate |
| B02 | I12, I11 | Reconsider task |
| B03 | I02, I17, I18 | User may choose no strategy |
| B04 | I13, I04, I18 | User may seek clarification/assistance |
| B05 | I01, I07, I08 | No personality inference |
| B06 | I07, I01, I09 | Preserve necessary communications |
| B07 | I08, I01, I09 | Seek a feasible alternative context |
| B08 | I11, I10, I01 | Adjust workload when necessary |
| B09 | I02, I13 | Clarify instructions |
| B10 | I14, I04, I06 | Support rather than forced reflection |
| B11 | I14, I04, I06 | No perfectionism diagnosis |
| B12 | I05, I06, I13 | Stop/seek appropriate support if distressing |
| B13 | I02, I03, I13 | Adjust demand or ask for assistance |
| B14 | I15 | Reschedule or adjust workload |
| B15 | I09, I12, I17 | Rest remains available |
| B16 | I01, I07, I17 | User may reject every option |

I16 has no dedicated supplied mapping and is not silently inserted into one; it remains an eligible manual catalogue choice after the same guards. Every candidate can be rejected, replaced, stopped or permanently excluded.

## Eligibility order, rule conflicts and traceability

Proposed guard order, not a scientific recommendation score:

1. Safety/distress, urgent external needs and availability of support; never delay support for assessment or feedback.
2. User refusal/global disable, permanent exclusions and currently paused unwanted strategies; restoration is manual.
3. Rest/recovery needs, external constraints, available resources and user-reported time; do not default to productivity when these are more appropriate.
4. Confirmed user context and optional barriers, then the mapping table as candidate generation only.
5. Strategy-specific eligibility and user preferences; optional prior explicitly helpful experience can affect presentation only after all guards.
6. User choice/acceptance before any attempt. No automatic launch, task modification or schedule change.

If rules conflict, the more protective guard wins and the explanation identifies the conflict. Combine/deduplicate candidates by stable strategy ID, never by counting how many barriers point to them as an effectiveness score. Use user-selected ordering and clearly labelled catalogue order for otherwise equivalent choices; no hidden clinical ranking. Exact presentation cap remains a pending usability decision.

Every displayed suggestion, withheld suggestion or manual selection must expose rationale, relevant rule IDs/versions, strategy/evidence/content versions, current input record IDs/versions, preference revision and exclusion reasons. Keep the difference between a user-reported barrier and a proven cause explicit. Recheck guards immediately before accepting/starting because circumstances or preferences may have changed since suggestion.

## Recommendation rules R04-01 through R04-12

All are proposed local engineering rules. They do not diagnose or calculate scientific recommendation scores. Safety and preference guards apply to every rule.

### R04-01: Confirmed barriers

Use only current barriers the user confirms as relevant; KBIE hypotheses or frequencies alone are not confirmation. Explain the proposed mapping and evidence layer. Trigger IDs do not substitute for barriers. Classify neither the person nor their condition from an input. Manual strategy choice remains possible without disclosure.

### R04-02: Multiple barriers

Take the union of eligible mapped options, remove duplicates and exclusions, and let the user choose what to address. Repeated mapping hits do not increase an effectiveness score. Do not prescribe a long bundle or claim personalised matching is validated. Show which reported barriers led to each suggestion.

### R04-03: Low energy and recovery

For user-reported fatigue/low energy, first offer the choice of rest, recovery, workload adjustment, rescheduling or appropriate assistance. Do not automatically offer five-minute starts or intervals instead. I15 is optional, not a compulsory rest timer. Unknown energy is not normal energy or a diagnosis; participation and disclosure remain voluntary.

### R04-04: Available time

Respect user-stated time and interruption needs. Proposed duration estimates are usability information, not tested treatment doses. If time is shorter than an option, offer a suitable alternative, rescheduling or no attempt; never pressure completion or silently relabel a shorter activity as a studied programme. Unknown time does not justify assuming sufficient time.

### R04-05: External constraints

For external prevention, missing resources or deliberate rescheduling, prioritise clarification, practical assistance or a revised plan. Do not automatically route to productivity strategies or reclassify the event as procrastination. A user can manually select an appropriate option after guards, without erasing the external constraint.

### R04-06: Unknown barriers

When barriers are unknown/declined/missing, offer optional clarification, manual catalogue selection or no recommendation. Never force assessment or infer barriers from private notes, app visibility, low logging or questionnaire totals. Rest and safety information do not depend on a known barrier or completed assessment.

### R04-07: Previously helpful strategies

Only explicit helpful feedback may support an optional preference to see a strategy again. Present it as the user's prior report with its sample/coverage, not evidence of causal effectiveness. Compare relevant task context, difficulty, circumstances and time; changed context may make it unsuitable. Prior helpfulness never overrides exclusions, adverse feedback, refusal or current safety.

### R04-08: Rejected and excluded strategies

A one-time rejected suggestion is distinct from a permanent strategy-level exclusion. Let the user choose either without giving a reason. Permanent exclusions apply across future strategy versions, mapping changes, history and app updates until the user manually restores the stable ID. Do not auto-restore on deletion of an old record, a catalogue update or import of stale settings. Restoration rechecks current guards and does not assert safety/effectiveness.

### R04-09: Distressing or unwanted effects

If the user reports distress or unwanted effects at any state, offer stopping, pause further recommendations of that option and prioritise appropriate support. No exposure to productivity prompts is required to access support. Do not diagnose, minimise an experience or require proof of causality. Allow permanent exclusion; no automatic resumption. Any restoration is user-initiated and still subject to safety guards.

### R04-10: User refusal

Respect refusal, stopping and global recommendation disable immediately. No punitive streak, guilt, forced reflection, repeated nudges or forced explanation. A refusal is not an unsuccessful intervention. Keep support, rest choices, editing/deletion and settings accessible; restoration of automatic recommendations is manual.

### R04-11: Missing outcomes

Unknown, unasked, declined, missing or unreviewed feedback supports neither effectiveness nor ineffectiveness. No recorded attempt is not proof of an attempt or of explicit nonattempt. A skipped/unattempted suggestion is not an unsuccessful strategy. Review prompts are voluntary; acceptance, elapsed timers and absence of adverse reports do not establish outcomes.

### R04-12: Corrections and deletions

Recalculate descriptive history, counts and eligibility from current canonical nondeleted records after edits/deletions/merges. Invalidate stale recommendation views and sensitive trace payloads. Preserve historical strategy/rule version references for retained records; do not silently rewrite old rationale under new rules. Do not restore exclusions or disabled recommendations automatically when feedback is deleted. No new recommendation is launched silently after recalculation.

## Bilingual content architecture

Use stable I/B/rule/response IDs for computation; separate versioned local English/Malayalam labels, instructions, rationale, safety copy, feedback and accessibility text. Malayalam labels and exercises need linguistic/comprehension review and must not be presented as validated translations. Questionnaire translation rights remain separately unresolved. Missing translation must be disclosed rather than generated through an external API.

Original content must explain the limited purpose and allow skip/stop. Do not reproduce treatment modules, proprietary worksheets, trademarked programme materials or questionnaire items. Interface language switching must not alter versions, permissions, exclusion settings, records, metrics or evidence categories. User notes stay in their entered language; no automatic external translation.

## User preferences and feedback handling

Store only voluntarily chosen preferences, such as time, formats, desired support, one-time rejection, global disable and persistent strategy exclusions. Reasons are optional; no personality profile is inferred. StrategyId-level exclusions survive catalogue versions and ordinary updates. Restoring an excluded strategy requires an explicit settings action; no inference from later task completion or a positive unrelated record.

Keep explicit helpful, neutral and unhelpful reports distinct from unknown/declined/missing. An unsuccessful planned outcome does not mean the user found a strategy unhelpful; these are separate questions. High burden and unwanted effects are separate from usefulness. Preference feedback can guide what the user wishes to see, not establish causal treatment effectiveness.

## Intervention record architecture

Schema proposal only; no JSON, executable code or personal sample records. One unique record represents one strategy offer/manual choice and at most one attempt; a separate repeated attempt receives a new recordId with an optional priorRecordId link. Different attempts on one task are not duplicates. Keep lifecycle events and optional feedback separate from outcome measurements.

| Field | Meaning and missingness |
| --- | --- |
| recordId / recordVersion / schemaVersion | Unique opaque identity, current correction version and schema; no sensitive-text hash |
| strategyId / strategyVersion | Stable I01-I18 identifier and immutable referenced catalogue version |
| contentVersion / language / evidenceRecordVersion | Exact original content/locale and evidence snapshot/reference version used; not an instrument-validation claim |
| eventId / taskId / priorRecordId | Optional KBIE/task/repeated-attempt links; missing links are valid |
| recommendationOrigin | Explicit suggested or manual selection; manual choices do not fabricate suggestion exposure |
| rationale / relevantRuleVersions | Explanation, source/evidence-layer references and rule ID/version set at suggestion time |
| inputRefs / preferenceVersion | Local input IDs/versions, confirmed context and setting revision needed for traceability; minimise copied payload |
| createdAt / updatedAt | Save/correction timestamps, distinct from the attempt and suggestion times |
| suggestedAt / acceptedAt / attemptedAt | Separate optional occurrence timestamps with timezone/precision and response state; none inferred from another |
| stoppedAt / reviewedAt / reviewDate | Optional stop/review occurrence times and user-agreed future review date; a scheduled review is not a completed review |
| plannedOutcome | User-chosen outcome definition, units/criteria and intended review window before the attempt; no scientific severity thresholds |
| actualOutcome | Explicit user report using the planned definition, observation time and response state; cannot be inferred from a timer |
| perceivedUsefulness | Optional helpful/neutral/unhelpful response with state; no response is unknown rather than neutral |
| burden | Optional user-reported burden and state; no invented clinical scale |
| unwantedEffects | Optional present/explicitly absent response, description/time and state; no complaint is not explicit absence |
| context | Optional task difficulty, circumstances, available time, energy and other concurrent strategies, each reported/unknown separately |
| offerDecision / decisionAt | Explicit initial accept, reject or skip decision and occurrence time; response state retained; manual choices have no presented-offer decision |
| status / disposition / attemptState | Lifecycle status and distinct rejected/explicitly unattempted/unknown-attempt information |
| preferenceAction | Optional one-time reject, persistent exclusion, pause or manual restore; settings managed separately from outcome record |

Retain immutable catalogue/rule definitions or minimal original-content/rationale references needed to interpret retained history. Include a clear unavailable-version state if an imported legacy version cannot be resolved; never substitute a new definition silently. Version changes do not retroactively change what the user was offered. A correction creates a current revision with provenance; content retention/deletion policy must avoid hidden sensitive copies. Deleting a record removes its private rationale/feedback/history payload and derived trace copies, while public non-personal catalogue versions may remain.

### Lifecycle semantics

- Suggested: an option was actually presented; not accepted or attempted by implication.
- Accepted: explicitly chosen; not an attempt or beneficial outcome.
- Attempted: explicitly reported beginning the chosen activity; no completion inferred.
- Skipped: explicitly not proceeding; optional disposition rejected, no time, unsuitable context or other. Rejection is not failure.
- Stopped: user ended participation; attemptState records whether it began, was explicitly unattempted or is unknown. Stopping for safety is legitimate.
- Reviewed: explicit review was submitted; can follow an attempt, stop or skip. Individual outcome fields may still be unasked/declined/missing.

Current status alone is not enough: retain the reported lifecycle sequence and optional timestamps. Rejected, explicitly unattempted, unsuccessful (only an explicitly unmet planned outcome), and unreviewed are distinct attributes. No reviewDate expiry or absent attemptedAt automatically creates failure or proves nonattempt. A record may be reviewed without supplying usefulness or outcome data. For offer metrics, each presented offer has one initial offerDecision: accept, reject, skip or an explicit unanswered state. Later skipping/stopping does not overwrite an earlier acceptance. A genuine later change of mind creates a linked new choice/offer episode; correcting a mistaken entry instead revises the original with provenance. Never count one offer as both accepted and rejected. Manual choices have no presented-offer denominator.

Use explicit answered, none/notApplicable, unknown, declined, notAsked, missing and invalid states as appropriate; retain compatibility with KBIE's response-state distinctions. An actual-outcome value 'not met' is answered information, not a missing value or 'none'. A numeric actual outcome without an explicit met/partly/not-met judgement remains a separate descriptive observation; do not infer goal attainment from it. Zero is valid only for an answered metric that permits it. Contradictory timestamps/states are excluded from affected calculations and shown for optional correction, not silently repaired.

### Identity, duplicate and deletion policy

Count only the latest accepted revision of a canonical recordId. Reimporting identical ID/version is idempotent; conflicting same-version records await user resolution and are excluded with coverage disclosed. Different IDs suspected to represent one attempt require user review, not sensitive-text matching. Multiple legitimate attempts with the same strategy/task remain separate observations.

Deletion invalidates summaries and sensitive provenance caches. It must not resurrect disabled recommendations or excluded strategies. Persistent preferences are separately controlled records; deleting an intervention does not silently erase them. Stale backup/import settings cannot override a stricter current exclusion without manual confirmation. Deletion/restore semantics, revision retention and future sync conflict rules remain pending approval; no new sync is authorised. Existing exports cannot be remotely erased; explain their retained-data risk.

## Descriptive outcomes, denominators and data coverage

These are proposed engineering definitions, not validated effectiveness measures. Retain current canonical nondeleted/nonconflicted records; exclude older revisions/duplicate imports. Always show sample counts, eligible-response denominators, period and missing/unknown/declined/notAsked/notApplicable/invalid counts alongside a metric.

Use suggestedAt for offer-period views and attemptedAt for attempt-period views; label the time basis and retain timezone/precision. Unknown occurrence timestamps are unplaced for period comparisons, never assigned from createdAt. Whole-history views may retain them with time limitations shown. An offer and an attempt for the same record may legitimately belong to different periods; do not silently mix them.

| Measure | Eligible denominator and numerator | Interpretation limits |
| --- | --- | --- |
| Acceptance among answered offer decisions | D_dec = presented suggestions with an explicit accept/reject/skip decision; numerator initial offerDecision = accept. Count each presented offer once, independent of later lifecycle status. Show D_dec / all presented suggestions as decision coverage | Pending/missing decisions are not rejected; manual choices are separate; acceptance is not effectiveness |
| Attempt among answered attempt states | D_att = accepted suggestions with explicitly reported attempted or not-attempted state; numerator explicit attempted. Show D_att / accepted suggestions | Unknown attempt is not nonattempt; manual starts reported separately; no completion inferred |
| Planned-outcome attainment | D_out = attempted records with compatible planned definition/window and explicit actual met/partly/not-met report; numerator explicitly met. Show all three counts and D_out / eligible attempted records | Missing/notApplicable feedback excluded; partial is distinct from met/unmet; no task result inferred from a timer |
| Perceived usefulness | D_use = attempted records explicitly answering helpful/neutral/unhelpful; numerator explicit helpful; show neutral/unhelpful counts and D_use / attempted records | Pre-attempt views of a suggestion are separate; missing is neither neutral nor useful; preference evidence only |
| Burden | Answered burden observations among attempted records using the same reviewed format/units; show coverage | No averaging incompatible categories/scales; no clinical classification |
| Unwanted experiences | D_eff = attempted records explicitly reporting present or absent unwanted effects; numerator present; show D_eff / attempted records | No feedback is not explicit absence. Also show all reported unwanted experiences at any lifecycle state separately and trigger safety guards regardless of denominator |
| Task outcomes | Only explicit user-reported task results from applicable linked attempts, with compatible outcome definitions and coverage | Timer end, acceptance, review or silence does not imply task completion |
| Logging/data coverage | Current retained record counts, known lifecycle/feedback counts, unplaced/conflicted records and distinct logging dates; show each field's response states | Record coverage is not completeness of real-life attempts or evidence of behavioural improvement |

All percentages are conditional on their stated eligible answered population. A zero numerator with a positive denominator is zero percent for that report only; zero denominator is unavailable, never zero percent. Explain denominator selection, manual versus suggested origin and missingness. No universal composite usefulness/effectiveness score, clinical classification or E-category weight.

### Comparison safeguards and adaptive review

User-requested descriptive comparisons must disclose task difficulty, task type, circumstances, available time/energy, dose/duration, concurrent strategies, period lengths, suggestion/attempt/feedback counts, logging frequency and missing observations. These fields can themselves be unknown; do not silently match unknowns or invent balanced comparison groups. A strategy tried on easier tasks is not proven better than another tried under constraints. Changes in logging/prompt frequency, deleted records or review willingness may change apparent outcomes.

Use the same strategy/content/rule versions, outcome definition/units and timing where possible; if different, separate strata or explain that results are not comparable. Avoid silently pooling new versions into historic results. Descriptive within-person change and self-reported helpfulness cannot establish causal effectiveness. Do not calculate app-level trial effect sizes, statistical significance, treatment rankings or personalised probabilities from these logs. R07/KPAE documentation review is approved with remaining scientific verification; advanced sampling/comparison methodology remains deferred to Version 2. Reliable-change interpretation remains instrument-gated under R06; R05/R08 review gates still apply.

A voluntary review may ask whether to continue, change, stop, exclude or seek support. Review dates are proposed usability choices, not clinical/validated intervals. Missing a review does not create failure, automatic rescheduling or positive feedback. Prior helpful reports can support a user's preference only after eligibility/safety checks. No automatic recommendation escalation or new scientific thresholds. Small/sparse records can be shown as individual reports with coverage; uncertainty never disappears because an old count band was crossed; factual views use display policy exit-review-1 and advanced pattern adaptation remains deferred.

## Privacy and safety

Local private records only; no personal data in this repository, example content, telemetry, external AI APIs or paid services. Collect minimum necessary input voluntarily. Preserve existing backup/export/import/migration safeguards before relying on records; exports remain sensitive. Editing and deletion require clear scope, and clearing data requires explicit confirmation. Future Firebase sync remains separately authorised with authentication/restrictive rules and a review of which sensitive fields may sync.

Safety considerations and preferences override every barrier mapping, past helpful report, evidence category and proposed priority. Necessary rest, recovery, rescheduling, workload adjustment and external assistance are legitimate alternatives. Do not automatically recommend productivity strategies in unsafe situations, reported distress or circumstances where rest/support is more appropriate. User-facing support must be reachable without assessment, logging, consent to an intervention or disclosure of a barrier.

When distress or unsafe circumstances are reported, offer stopping and appropriate human/professional or urgent local assistance according to context; do not diagnose, promise treatment, infer crisis from a tag or use a fabricated symptom threshold. Specific locale-dependent support resources and bilingual safety wording need verification before implementation. No medication recommendations, addiction/personality labels, compulsory reflection, exposure tasks, punitive streaks or guilt. Refusing or ending an intervention carries no penalty. Reported unwanted effects need not be proved caused by a strategy to be respected.

Persistent exclusion/global-disable settings are retained across updates and versions; user restoration is manual, with safety checks still applied. Retained historical records reference the original versions, but deletion removes private payloads and stale traces. Restoring a backup must not silently restore a rejected recommendation or erase a current exclusion. Retention, version archive, accessibility, shared-device protection and restore/sync decisions still require user review before development.

## Proposed implementation priorities

These are proposals, not implementation authorisation or completed stages. Do not renumber stages or bypass scientific, content-permission, privacy, bilingual review and implementation approvals.

| Proposed version | Strategy or capability scope | Gate/allocation |
| --- | --- | --- |
| Version 1 | Candidate pool I01, I02, I03, I07, I09, I11, I13, I15; user-selected subset and optional explicit feedback | Stage 5 scoped approval, original bilingual content/storage/backups/safety first; no mandatory catalogue/assessment/log or automatic matching |
| Version 2 | I04, I05, I06, I08, I10, I12, I14, I16, I17, I18 and personalised context | Relevant evidence, original-content, bilingual and privacy approval first |
| Version 3 | Adaptive intervention history and descriptive analytics | R05-R08 review/approval and defined sampling/outcomes; no causal personal-experiment claims |

## Acceptance criteria for future implementation

1. All I01-I18, B01-B16 and R04-01 to R04-12 remain stable and versioned; programme, technique and adaptation evidence layers are visible, including null results and uncertainty.
2. E1-E4 are descriptive, never numerical effectiveness/quality scores; no invented recommendation score.
3. Safety, consent, exclusions, rest/support, constraints and preferences take precedence over mapping or helpful-history rules. A user can choose alternatives, reject, skip, stop, disable or permanently exclude and manually restore.
4. Records distinguish actual offer, acceptance, attempt, rejection, explicit nonattempt, unmet outcome and unreviewed/missing data; timer completion/absence of complaints never supplies an outcome.
5. Every metric exposes its eligible denominator/sample/coverage, origin and time basis; zero denominators unavailable; duplicates/conflicts/corrections/deletions handled consistently.
6. Retained history remains interpretable under its strategy/content/evidence/rule versions. Recalculation never rewrites old rationale as if it used new rules, resumes exclusions or resurrects deleted private payloads.
7. Comparisons expose differing task difficulty/circumstances, logging frequency, missing observations and version/outcome mismatches; no causal effectiveness conclusion.
8. Local privacy, deletion, backup/import/migration and language-switch invariance pass relevant checks with non-personal fixtures. No unapproved dependencies, paid services, external AI APIs, copied therapy materials or questionnaire items.
9. Required phone-width, console and offline checks and exact user phone-test steps precede any future stage completion. Documentation checks below are not application tests; no implementation exists.

## Synthetic acceptance cases (documentation review only)

Synthetic inputs and expected decisions for later tests, not executed application tests or personal records. Arithmetic does not validate efficacy or statistical reliability; all displays retain coverage/uncertainty guards.

| Case | Expected decision or calculation |
| --- | --- |
| B01 and B13 confirmed together | Deduplicate shared I13/I03; show eligible choices with both rationales, not extra matching points |
| B06 maps to I09 but user has permanently excluded I09 | Omit I09 even if previous feedback was helpful or catalogue updated |
| B14 and B13 with reported fatigue | Prioritise optional rest, rescheduling, workload adjustment/assistance; no automatic five-minute start |
| External constraint or deliberate rescheduling with a barrier tag | Preserve class; offer practical support/clarification, not automatic productivity treatment |
| B09 but necessary instructions unavailable | Clarify instructions or seek assistance before recommending an action requiring missing information |
| Only two minutes available | No forced five-minute start/interval; user may choose a feasible alternative, defer or decline |
| Several strategies marked helpful in old history | No causal ranking; current safety/context/preferences and exclusions still govern |
| One-time rejection | Distinct from permanent exclusion and from unsuccessful attempt; no reason required |
| Permanent exclusion, then old backup imported | Keep current exclusion; no silent restore from stale settings |
| Manual restoration of excluded I09 | Explicit action logged; current safety/eligibility rechecked; old feedback not erased |
| Accepted recommendation, attempted state unknown | Do not classify as attempted or explicitly unattempted; coverage shows unknown |
| Accepted offer later stopped without starting | Initial offerDecision remains accept; attemptState explicitly unattempted; stopping is neither initial rejection nor unsuccessful outcome |
| Manual strategy start without a presented offer | Retain attempted record and its explicit feedback; exclude it from presented-offer acceptance/attempt denominators |
| Timer ends with no task outcome report | No task completion or successful outcome inferred |
| Missing usefulness and unwanted-effect responses | Neither effective/ineffective nor free from unwanted effects; exclude from those answered denominators |
| User reports distress while reading an option before attempting | Stop/withdraw option and prioritise support; preserve report outside attempt-only denominator; no causal proof required |
| Recommendation disable chosen | No further automatic suggestions/nudges; support/settings remain accessible |
| 10 suggestions: 4 accepted, 2 rejected, 1 skipped, 3 unknown decisions | D_dec = 7, accepted 4/7 = 57.1%; decision coverage 7/10 = 70%; unknowns are not rejected |
| Four accepted: one attempted, two explicitly unattempted, one unknown | D_att = 3, attempts 1/3 = 33.3%; coverage 3/4 = 75%; no success/efficacy inference |
| Eight attempts: usefulness 4 helpful, 1 neutral, 1 unhelpful, 2 missing | D_use = 6, helpful 4/6 = 66.7%; coverage 6/8 = 75%; missing is not neutral |
| Eight attempts: unwanted effects 1 present, 4 explicitly absent, 3 unknown | D_eff = 5, present 1/5 = 20%; coverage 5/8 = 62.5%; do not claim remaining records had no effects |
| No answered outcomes | D_out = 0; attainment unavailable rather than zero or success |
| Identical recordId/version imported twice | Count one canonical record; conflicting same-version payload withheld for review |
| Helpful response corrected to unhelpful | Update descriptive feedback counts and preference display; preserve versioned history/meaning without automatic resumption |
| Delete one helpful record from the eight-attempt usefulness example | Seven retained attempts, D_use = 5, helpful 3/5 = 60%, coverage 5/7 = 71.4%; purge stale traces; exclusions remain |
| Strategy/rule updated after an old attempt | Old record resolves original versions; current suggestion uses new versions; no silent pooling/rewrite |
| I03 used on easy tasks, I09 on difficult tasks with missing follow-up | Disclose noncomparability/context/missingness; do not declare I03 more effective |
| Later month has fewer logs or more deleted records | No improvement/ineffectiveness claim from count change; show logging/coverage/context |
| Reviewed record declines actualOutcome but reports useful | Usefulness answered; outcome unknown/declined; neither proves goal attained |
| User reports goal not met but strategy felt helpful | Keep unsuccessful planned outcome separate from helpful preference feedback |
| Language switched without data edits | Stable IDs, versions, exclusions, timestamps, calculations and provenance unchanged; unavailable translation disclosed |

Documentation review result (2026-12-23): all 31 cases reviewed for consistency with the proposed guards, lifecycle, denominator and correction/deletion rules; ten displayed percentages independently recalculated correctly. This checks specification consistency only. No running recommendation engine, application behaviour, scientific efficacy or statistical reliability was tested.

## Known limitations and unresolved decisions

R04 documentation review is approved; the proposed KPIE specification retains outstanding scientific verification, not scientifically validated or fully complete. Evidence-category labels, strategy catalogue, eligibility, mappings and rules are engineering proposals, not validated treatment matching. Version priorities do not authorise application development.

Source scopes include abstract/preview-only checks; no full-text systematic critical appraisal. Review estimates differ in samples/comparators; brief digital intervention null findings are retained. S31 stress effect/CI discrepancy requires clarification and is not repaired by assumption. S32 long follow-up lacks a concurrent control comparison. Programme efficacy does not validate isolated exercises or Kaizora translations/adaptations.

Open: content/worksheet/instrument redistribution rights, Malayalam linguistic and measurement validity, exact original strategy/safety copy, burden/outcome formats, retention/version/deletion/import rules, time estimates and presentation caps. R07 descriptive trial documentation review is approved with verification still open; advanced comparisons remain deferred and no reliable-change threshold is selected. R05-R08 documentation review is approved with remaining scientific verification. Exit review/allocation is recorded; next is a Stage 1 implementation plan for separate approval; R09/R10 remain deferred to relevant stages with gates intact.

Exit-review documentation validation (2026-12-23): thirty-one existing cases retained; all I01-I18 definitions and twelve KPIE rules unchanged. Progressive subset scope/display policy reviewed with manual-origin, safety/exclusion and missing-feedback guards intact; no application tests or efficacy claim.

## Expanded research boundary (ER-03)

The accepted preliminary research below retains the evidence distinctions for I01–I18 and E1–E4. R04-01–R04-12 keep their existing definitions. Strategy selection, automatic matching and any narrower bilingual set require separate approval. Keep manual choice, refusal, rest, exclusions and stopping available. See [ER-07 owner decisions](PLAN.md#pending-owner-decisions).

### 5. Q05 — KPIE intervention-library review

Keep **E1** for direct controlled or synthesised procrastination-intervention evidence, including null results, **E2** for experimental or meta-analytic support for a related behavioural outcome, **E3** for observational, theoretical or indirect support, and **E4** where directly verified evidence for the practical technique is insufficient. Apply these to the **programme, technique, and exact Kaizora adaptation** at the appropriate level. The categories carry no numerical ordering or recommendation weight. The entries below retain the documented classifications and flag additions for future appraisal. [Existing E1–E4 definitions](INTERVENTION_ENGINE.md)

| Strategy | Evidence and intended outcome | Suitable use, limits, and possible disadvantage |
|---|---|---|
| **I01 — If–then planning** | S07 and the newer synthesis give E2 support for related goal-directed outcomes. Exact prompt E4. Observe a chosen cue-action plan and any explicit attempt. | Offer when the action is feasible and the cue meaningful. Rigidity can add burden when the user lacks control of their schedule. Allow editing, deferring, and declining. |
| **I02 — Task decomposition** | S04/S28 provide E1 programme context. The isolated app technique remains E4. Record a defined or attempted substep. | Useful to test on large or uncertain tasks. Splitting everything can increase work. First clarify instructions, resources, or permission if missing. |
| **I03 — Five-minute start** | Original F05 tool. Programme background supplies no verified effect for the exact dose, so E4 remains appropriate. Observe a reported start. | Use as a user-chosen invitation to try, with visible stop and adjustable alternatives. Timer end establishes passage of recorded time. It supplies no task outcome. |
| **I04 — Thought reframing** | S04/S28 provide E1 package context. The original prompt remains E4. Any reported change of perspective is optional. | Defer deeper content. A neutral “Is there another way to approach this?” requires scoped review. Avoid dismissing real problems, pressing for disclosure, or extending into therapy exercises. |
| **I05 — Emotional regulation** | S21 provides E1 evidence for a structured programme including a worker sample. S11 is theory. Exact app adaptation remains E4. | Defer a formal exercise. Optional recognition of experience can coexist with rest or assistance. User-reported distress overrides a productivity prompt. |
| **I06 — Self-compassion** | S22 is E3 association evidence. Wakelin adds controlled evidence for a different outcome, self-criticism, and merits related-outcome appraisal. Exact setback copy remains E4. | Test supportive wording and “What would make this easier?” as optional language. Avoid forced affirmations and claims about lowering symptoms or treating procrastination. |
| **I07 — Digital distraction reduction** | S18 is indirect E3 context. Controlled notification and internet-restriction studies inform related outcomes, with mixed results and different interventions. Exact manual Kaizora prompt remains E4. | Let users choose an adjustment such as changing where the phone is placed while keeping necessary access. Avoid required app blocking, passive surveillance, or lost communications. |
| **I08 — Environmental preparation** | S15 and context-stability research support the rationale indirectly. The exact preparation technique is E4. Observe a reported change in preparation or resource access. | Optional ideas include making relevant materials easier to reach. Consider space, safety, cost, and authority before suggesting a change in shared environments. |
| **I09 — Structured focus intervals** | S23 gives related-outcome evidence. Smits supplies a null comparison on completion and flow. Exact interval and app delivery remain E4. | Let the owner choose a focus interval and pause or stop. A break can be useful without timing it. A rigid cycle can interrupt work or override a more pressing need. |
| **I10 — Timeboxing** | S06 is broad E3 evidence. The isolated effect of Kaizora’s timebox is E4, consistent with ER-02. | A user-chosen bound can help allocate time. Keep allocation, attempt, and actual completion separate. Allow a move or adjustment when circumstances change. |
| **I11 — Priority planning** | S06 supplies E3 background. ER-02 found no direct evidence for the exact F04 order or top-three rule. Exact technique remains E4. | Support choosing an important action or explicitly deferring one. Include rest, care, and constraints as legitimate priorities. Avoid assigning a scientific priority or capacity score. |
| **I12 — Goal and value linking** | S24 gives E2 evidence for goal setting. S13 and the self-concordance research provide contextual or associative support. The value-linking prompt remains E4. | Let the owner link an action to a meaningful goal or decide it is unnecessary. Personal values remain optional and private. Routine duties need no explanation of meaning. |
| **I13 — Manageable first action** | S04/S28 supply E1 programme context. The exact first-step intervention is E4. Report selecting or attempting a feasible action. | Consider when instructions and resources are available. It should complement I02 and I03 without three competing prompts. Reduce scope, ask for assistance, or pause when necessary. |
| **I14 — Imperfect first draft** | S12 is E3 association evidence. An exact exercise remains E4. Outcome is an optional draft attempt. | Defer. If evaluated later, limit to reversible drafts where errors are acceptable. Preserve professional, legal, and safety standards. Anxiety or perfectionism should never be inferred from declining. |
| **I15 — Rest and recovery** | S26 supplies E2 support for related fatigue and vigor outcomes, with overall performance inconclusive. Exact Kaizora wording remains E4. | Make rest, rescheduling, reduced demand, or assistance available regardless of tracking. Let the user stop and preserve their choice. No health prescription or required duration. |
| **I16 — Consistent contextual cues** | S27 provides E3 naturalistic support. Keller and Stojanovic add related controlled evidence for appraisal. Exact habit-stacking workflow remains E4. | Use Habits for the actual cue and routine. Offer time and existing routine options. An unavailable cue or missed report cannot establish failure or lost automaticity. |
| **I17 — Planned enjoyable activity** | S15 supplies a rationale. Reward studies vary by contingency and outcome. Exact sequence and benefit remain E4. | Defer reward mechanics. A pleasant activity may be chosen for its own value. Avoid making rest, meals, social support, or ordinary enjoyment conditional on completing work. |
| **I18 — Progress reflection** | S25 provides E2 evidence for progress monitoring. Feedback studies show variation. Exact cadence and prompts remain E4. | Offer an opt-in, task-specific recap and room to say it did not help. Keep reflection feedback private. Declining a review leaves access and choices available. |

**Choice and guard order.** Retain the KPIE precedence: safety and urgent support, refusal/disabled state and persistent exclusions, rest and practical constraints, then user-confirmed context and eligible options. Recheck these before a choice starts. A manual request needs no barrier record. A past helpful response may inform presentation only after these guards and with the user’s permission. Deduplicate by strategy ID. Record an offer only if shown, acceptance only if chosen, an attempt only if reported, and review outcomes only if answered. Where a stronger appraisal is needed, add a separate claim-level assessment of risk of bias, precision, directness, consistency, publication bias, and implementation fidelity for review. Use COSMIN for an instrument-specific measurement review. Keep those assessments separate from E1–E4. [KPIE eligibility and lifecycle](INTERVENTION_ENGINE.md)

### 8. Q15 — Motivation, autonomy, and setbacks

Useful early feedback answers a concrete question: **What did I record, what changed, and what can I choose now?** Give the user control over what they track, see, or stop. For example, “Two sessions recorded this week” is more interpretable than a badge earned because a hidden threshold moved. Keep status copy accessible in both languages, and preserve the same information when reduced motion is enabled.

The first proposal favours private acknowledgement, an optional next step, and a neutral return after interruption. No loss-based streak, compulsory accountability, rank, or social comparison is needed. If the owner later requests cosmetic experimentation, compare the plain workflow with an opt-in alternative. Evaluate initial interest separately from continued use, comprehension, perceived pressure, enjoyment, and ease of disabling. App opens can describe engagement with the interface. They do not establish progress on a goal. Keep **FD-023–025 and FD-038** deferred under the existing optional F25/R09 gate.
