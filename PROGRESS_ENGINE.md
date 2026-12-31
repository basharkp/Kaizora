# Kaizora Progress and Adaptation Engine (KPAE)

Status: R05-R08 documentation review approved by the user; remaining scientific verification and permission gaps retained. Essential-research exit review and stage allocation recorded; implementation has not started. No application code, validated instrument, personal data or completed scientific validation. Existing F19-F24 are specified here; no duplicate features or separate software system. R04 documentation review is approved; its scientific verification remains open.

## Purpose, scope and essential principles

Support Assess -> Analyse -> Intervene -> Track -> Adapt with the minimum voluntary collection that serves the user's goal. Adults 18+, initially working professionals and compatible with other adults; English and Malayalam support. Avoid unnecessary assessments and daily logging burden. Adaptive feedback must remain supportive, explainable and non-judgemental. Ordinary task use, rest and access to help never depend on tracking, answering questions or receiving feedback.

KPAE is a logical component of the same plain HTML/CSS/local JavaScript application as [KBIE](BEHAVIOURAL_ENGINE.md) and [KPIE](INTERVENTION_ENGINE.md). Reuse their current canonical records, IDs, response states, versions, denominators and safety/preferences. Calculate each shared metric once; link records rather than copying notes, outcomes or strategy histories. Specifications and schedules are proposed engineering rules, not validated psychological assessments.

Keep the architecture completely free and local-first: no paid services, new libraries, external AI APIs, telemetry or sensitive external processing. Optional future Firebase sync remains separately gated. No unsupported Life Score, Discipline Score, universal Productivity Score, psychological type, diagnosis, clinical classification or causal claim.

## Approved exit-review scope and progressive integration

Preliminary planning is sufficient to prepare the Stage 1 implementation plan; scientific verification is incomplete and feature-specific. Unresolved instrument rights continue to block instruments, not the basic shell or optional original non-scored personal reflection. No new broad research phase is required before shell development, which still needs separate approval.

KPAE uses the reusable semantic interface patterns, design tokens and bilingual text keys planned for Stage 1, and the active-module data/backup architecture of Stage 3. Stage 5 may collect simple voluntary KPIE feedback; Stage 11 may introduce optional F19/F20 check-ins/weekly-manual review and basic F23/F24 factual views. Components remain logical parts of one modular application, not separate applications. New modules reuse these boundaries and extend schemas safely; do not build every future record type or analytics system upfront. Unfinished modules/portions explicitly state not yet implemented.

Version 1 reflection is original, optional and non-scored: an optional note/experience/energy description and a task link if useful, not a mandatory battery or disguised instrument. Detailed context stays expandable/skippable; automatic IDs/timestamps/version metadata do not become extra questions. Existing tasks, notes and sessions are reused. Reminders stay off until opted in; no daily logging or catch-up quota is necessary. Manual weekly review works without daily entries. Do not infer progress/failure from missing data.

M01-M03 task-opportunity collection/rates and M04 detailed starting-delay analytics are deferred beyond Version 1; ordinary task checkboxes/edits are not silently converted into opportunities or failure observations. M11 remains independently instrument-gated. Version 1 may show M05 valid recorded duration, M06 explicit barrier counts, M07-M09 where their genuine source records exist, M10 only under an opted-in schedule and M12 only where an approved personal outcome definition exists. Basic task/bucket-list status need not be renamed an advanced metric or acquire extra logging. No display is invented when the required source capability is absent.

Use one user-confirmed tracking timezone for activated scheduled reviews, preserve offsets/local dates and retrospective distinctions, and derive eligible days from schedule intervals/exceptions when needed rather than storing an empty daily form for every missing day. No schedule means unavailable M10, not zero or 100% coverage. Complex travel/transition interfaces, guided monthly workflows, advanced comparisons and personal trials are deferred; preserve historical assignments and label/exclude ambiguous transitions rather than fabricating observations. Review any changed timezone semantics before the affected capability is implemented; this is not a Stage 1 prerequisite.

Prefer on-demand derived views and minimal version/input references over duplicate private payloads, hidden audit histories or unnecessary cached summaries. Canonical identity/revision, record ownership, safe backups/import/migrations, deletion, persistent exclusions, rejected insights, safety and provenance remain mandatory when relevant. Any schema additions come with the owning feature, not a rebuild of the whole application.

## Scientific foundations and their limits

[RESEARCH.md](RESEARCH.md) records S33-S42 verification scopes, rights and limitations. S33-S35 inform contextual observation, burden and self-report cautions; S36 informs intermittent tracking; S37/S38 inform instrument/change gates; S39 informs regression-to-the-mean caution; S40/S41 distinguish formal designs from ordinary descriptive comparisons; S42 informs explicit adaptive choices and burden. Reuse S05, S13, S25, S27 and S30 at their existing scopes.

Evidence for a general methodology does not validate Kaizora's exact prompts, metric semantics, schedule, language adaptation, trials or feedback. Source access is not full-text critical appraisal. No optimal daily/weekly/monthly schedule, minimum reliable sample, seven-day dose, instrument cutoff or app efficacy follows from these sources. Article rights do not clear questionnaires, checklists or third-party materials; none reproduced here.

## Optional check-ins and personal reviews

Proposed daily check-ins, weekly reviews and monthly reflections are usability schedules, not scientifically validated assessment intervals. All are opt-in and user-adjustable; daily tracking is unnecessary if a less frequent review meets the user's goal. Default proposal: no automatic reminders until enabled, at most one in-app daily invitation when enabled, no repeat after dismissal that day. No background/push notification service is authorised. Exact wording and invitation setting require user review before implementation.

Original custom reflection prompt proposals, not an instrument or score:

- Current energy: "How would you describe your energy right now?" Optional user description; no clinical numerical scale.
- Perceived experience: "What felt helpful or difficult today, if anything?" Do not infer a cause from the answer.
- Relevant task progress: "Is there a task update you want to record?" Link an existing task opportunity; do not duplicate or infer completion from a note.
- Optional note: "Anything else you want to remember?" No required disclosure, sentiment analysis or diagnosis.

Answer any one, all or none; an explicit "No update to record" is a response, not proof of success or no problems. No mandatory full form, routine questionnaire or daily battery. Offer skip, pause, resume and disable without guilt, lost progress, streak penalties or repeated catch-up prompts. A review may use existing records without new daily entries. Do not make skipped tracking trigger extra assessments or stronger intervention.

Weekly review: user selects a calendar week/start day or a custom labelled date range; show actual dates, coverage, outcomes and context. Offer optional reflection on what mattered, what helped or burdened them, and whether to continue/change/stop/rest. Monthly reflection uses calendar months or explicitly chosen ranges and broader user priorities; it is not an average of weekly percentages. A note or decision is optional; a missed review is not failed progress. Monthly guided workflow can be deferred; ordinary manual review need not wait.

## Calendar-day, timezone and retrospective policy

Use one explicit trackingTimezone (IANA zone where supported) chosen/confirmed by the user. Initial device-zone suggestion requires confirmation; do not auto-change it during travel. Preserve occurredAt/observedAt separately from createdAt and updatedAt, plus reported zone/offset, date precision, retrospective flag and record revision. Never substitute saving time for occurrence/observation time. Instants are normalised only when known; date-only records can support day attribution but not exact-duration or time-of-day claims. Unknown dates remain unplaced; no guessed timezone.

A scheduled day has an opaque dayId, localDate, trackingTimezone, scheduleVersion, invitation setting, eligibility status/reason and response/record references. Treat its time interval as local midnight inclusive to the next local midnight exclusive, not a fixed 24 hours. Daylight-saving days may have 23/25 hours. Disambiguate repeated hours by offset; invalid local times or unknown offsets remain excluded from affected instant calculations.

Only closed local calendar days in the opted-in effective schedule enter M10's denominator. Current open day and future days are separate, never missed days. Tracking-disabled, paused and explicitly not-applicable days are excluded with reasons/counts; lack of an entry cannot mark a day paused/not applicable. A skipped eligible day stays in the eligibility denominator with response status skipped, without a behavioural judgement. Pause/resume applies prospectively by default, without silent backfill. Explicit retrospective eligibility correction is versioned and disclosed because it changes coverage.

Count each eligible day once, not each submission or answered field. Multiple legitimate within-day observations retain separate observedAt values; the daily summary references them and requires user resolution for contradictory values rather than choosing a hidden favourable answer. An empty saved form does not count as a response. Deleting a check-in removes its response contribution and private content, not the historical eligibility of that day; deleting schedule/history metadata or clearing data requires a separately explained explicit scope. One explicit substantive reflection or "No update to record" counts as a responded day; individual fields still show their own missingness. Weekly/monthly reviews and task edits alone do not fabricate daily responses. Retrospective entries can answer their known original day, labelled retrospective; expose timely/retrospective counts. No pressure to reconstruct gaps.

Timezone changes are explicit, prospective schedule changes, effective on a selected future local-date boundary. Retain historic day assignments and label mixed-zone periods; do not silently regroup history. A new eligible day must have a local-date label not already assigned in that period; repeated travel dates cannot add a second denominator day. Exclude partial/ambiguous transition days and skipped transition dates with a timezone-transition reason until a non-overlapping full new-zone day can be assigned; do not count them as missing responses. A timezone/date correction differs from travel and requires an explicit reviewed recalculation. Exact boundary-setting UI remains pending; no double-counted or overlapping scheduled days are permitted.

For all period metrics, show inclusive start/exclusive end instants or inclusive calendar-date ranges, zone, asOf cutoff and outcome horizon. Period boundaries clip durations. Late-created records are attributed by the relevant known observation/opportunity time, not createdAt. Keep logging dates separately as a capture proxy, not real-life behaviour coverage. Date-only/approximate observations that span boundaries remain unassigned for that metric rather than guessed.

## Shared records and optional future extensions

One local data architecture, not three databases. Reuse taskId, KBIE eventId and KPIE recordId/strategyVersion; keep each fact in its owning record. Shared canonical revision/import/deletion handling applies across all views. All personal content fields remain voluntary; metadata needed to save a chosen record is explained. No personal sample records in the repository.

| Record/extension | Minimum semantics for an activated capability, not a mandatory Version 1 form or collection permission |
| --- | --- |
| Schedule/day | dayId, localDate/zone, scheduleVersion, effective intervals, eligibility/reason, linked responses; no assumed entry |
| Check-in/review | opaque identity/revision, reviewType and dates, observedAt/precision/zone, createdAt/updatedAt, response states, optional energy/experience/note and existing record links; custom reflection only |
| Task opportunity | opportunityId, taskId/recurring-instance identity, agreed windowStart/windowEnd, originalPlannedStart if relevant, planVersion, eligibility/reason, explicit completion/start outcomes at defined horizons with observation times, actualStart if supplied, source record references and revision |
| Focus session | sessionId/revision, reported or timer origin, valid active start/end segments and pauses, zone/precision, stop/ongoing state; intervals are recorded time, not attention |
| Assessment observation | authorised instrument/version, language, scoringVersion, recall period, observation date, authorised score/units, completeness/validity status and permission/evidence references; no items here |
| Goal/trial | stable goal/trial identity/version, user criteria/question, planned window, outcome and strategy references, optional context/deviations/stop conditions; reuse KPIE attempts |

M01-M03 require separately approved task-opportunity collection/design before implementation. KBIE's delay events alone cannot supply a task success or initiation denominator. Do not turn every task edit, Today top-three slot, checkbox or note into an opportunity or known negative outcome. No new top-level feature is created by describing this required data contract.

An opportunity represents one agreed task instance and observation window, not a submission or each schedule edit. Recurring instances are distinct IDs; repeated reflections/revisions on one opportunity count once. Fix the intended window and original plan before observing its outcome; flag retrospective definitions and deviations. Completion/started outcomes refer explicitly to the horizon, not the task's present state at an arbitrary later time. A later completion cannot silently convert an earlier incomplete window into a success. Eligibility/exclusion refers to circumstances within the agreed window; later cancellation or rescheduling cannot retroactively remove a known negative outcome. A genuine error about earlier circumstances can be explicitly corrected with provenance. Task-action horizons include a reported action at the exact deadline; cohort reporting periods remain start-inclusive/end-exclusive.

Only opportunities whose relevant horizon has passed at asOf are matured. Future/open horizons are excluded and counted separately. Explicit cancellation, deliberate rescheduling, external prevention or not-applicability can exclude an opportunity with the user's classification, reason and version; never relabel them procrastination. Always disclose such exclusion counts and changes, and allow correction; no hidden denominator removal. Preserve the original plan and separately recorded rescheduling history. An unanswered/unchecked task remains unknown, not an exclusion or incomplete/non-start. Already-started/completed tasks before the agreed opportunity window are inapplicable to new-start/completion opportunities; report them separately. No automatic new opportunity from a reschedule without agreed collection rules.

An explicit valid actualStart can establish a start by a horizon. An explicit retrospective report of not starting by that horizon can establish non-start; passing time alone cannot. Completion needs an explicit report consistent with its window, even if timing is date-only but unambiguous. Contradictions, duplicated identities, impossible/future times or unresolved same-version conflicts are withheld for optional correction and counted as quality exclusions. Shared safety and unknown-data rules still apply.

## Instrument-specific reassessment gates

F21 remains gated, not part of ungated Version 1. Before any validated reassessment, verify intended purpose/population, exact authorised version and language, redistribution/translation rights, scoring/missing-item handling, recall period, reliability/measurement error, responsiveness, reference evidence and suitable reassessment interval/burden. Relevant evidence must fit individual repeated use, not merely internal consistency or group associations. Respect refusal and avoid unnecessary retesting; no tag or sparse data mandates an assessment.

Comparable pairs require compatible construct, authorised instrument/item version, scoring format/units/direction, language measurement equivalence, reference period and relevant administration context. Merely switching the interface language is not equivalent to switching an instrument's language. If equivalence is unverified, show separate observations without subtracting, normalising, merging or connecting them as one series. No questionnaire shortening, automatic item adaptation, translated items or guessed missing scores.

Distinguish four interpretations:

- Observed change: a descriptive difference between comparable valid scores/observations; may reflect error, context or recall.
- Personally meaningful change: the user's judgement against their own chosen priorities/criteria, kept separate from scientific/clinical thresholds.
- Statistically reliable change: requires appropriate instrument-specific error/reliability/reference evidence and approved method; no RCI implementation or threshold is authorised.
- Causal improvement: requires an appropriate design and alternative-explanation review; ordinary before/after data cannot establish it.

Clinical significance, diagnoses and recovery classifications are outside scope. S38 is a cautionary foundation, not a licence to invent clinical cutoffs. R01/R02 permissions, Malayalam validity and instrument-specific timing remain unresolved.

## Optional personal strategy trials (deferred Version 2)

A lightweight descriptive comparison of ordinary user-selected productivity strategies, not a clinical N-of-1 trial or experiment establishing causation. Reuse KPIE records/outcomes instead of a second intervention log. Users may continue normal use without trials. Formal randomisation, crossover/withdrawal methodology, significance tests, effect-size inference, clinical trials and algorithmic optimisation are deferred, not silently implemented by a trial name.

Before collection, voluntarily define: question; primary outcome/units/horizon; any secondary outcomes; strategyId and exact content/version; baseline/comparison periods and time basis; task type/difficulty, workload/resources and other relevant context; intended collection frequency and method; comparison eligibility; and stop conditions. A seven-day period may be offered as an adjustable product default, not a validated duration. Do not require filling every context field; unknown context limits interpretation. If defined retrospectively, label it exploratory and do not claim preplanning. Define new goal/outcome versions prospectively rather than changing the primary outcome after viewing results.

During collection record only chosen observations, deviations, missing outcomes and optional context changes. No missing-data zeros or forced catch-up. Stop/pause at any time for burden, distress, safety, preference, recovery needs or external circumstances; no need to prove the strategy caused harm. No medication changes, withdrawal of necessary support, reduced rest, unsafe behaviour or deliberate exposure to distress. Current KPIE exclusions remain binding, including during a trial.

Review each period's eligible/known/unknown counts, outcomes, logging frequency and context. Consider task difficulty, workload, regression to the mean, time trends, carryover/learning, simultaneous changes, measurement/prompt changes, unequal period lengths and selective reporting. One strategy used on easier tasks is not proven better. If outcome definitions/versions/context are incompatible, show separately and withhold a direct comparison. A difference in known-outcome percentages is descriptive, not efficacy, statistical reliability or causal improvement. No best-strategy ranking or automated escalation. User decides whether to continue, change, stop, exclude or seek support.

## Versioned metrics M01-M12

All definitions below are proposed engineering semantics, version proposed-v1, not validated scores. A metric version includes population, horizon, numerator/denominator, response-state handling, units and time basis. Show these, asOf, sample size and field coverage next to results, with traceable canonical input IDs/versions, exclusions and rule versions. No moving a denominator silently after an edit or reschedule.

Use current canonical nondeleted/nonconflicted records only. Shared missing states: answered (including valid numeric zero), explicit none/notApplicable where meaningful, unknown, declined, notAsked, missing, skipped where relevant and invalid/conflicted. An explicit incomplete/not-started/not-met answer is known data, not missing. An unmarked checkbox or absence of records is unknown. Never impute missing values as zero, interpolate chart gaps, infer success from silence or interpret missing data as failure/lack of progress. Expose all state counts and time-unplaced observations; notApplicable exclusions differ from missing eligible responses. A zero numerator with positive denominator is 0% for that known sample; a zero denominator is unavailable, never 0%.

Display policy version exit-review-1 replaces the former general 0 / 1-4 / 5-9 / 10+ display gates. From one valid observation, factual record lists, counts, eligible-answer ratios and valid recorded-time totals may be shown with their sample, denominator, coverage and small-sample limits. No generic minimum session count is required to sum recorded time; no record count establishes statistical reliability, a recurring pattern or efficacy. Earlier bands were unvalidated usability proposals, retained as history rather than collection quotas. Withhold calculations with missing/invalid required inputs, not valid facts merely because the log is small. M01-M04 and advanced pattern/comparison functions remain deferred; M11 is independently gated. Safety reports remain visible/actionable at any count, and data conflicts never delay respecting distress, refusal or assistance needs.

### M01: Task completion rate

- Numerator: Eligible opportunities explicitly completed within their agreed window.
- Denominator: D_complete = eligible opportunities with known completed/incomplete-at-window-end outcomes. Also show D_complete / all eligible opportunities as coverage.
- Eligible population: Canonical task-instance completion opportunities with closed agreed windows at asOf, not already completed before the window; collection design must be separately approved.
- Time basis: Cohort by opportunity windowEnd in the selected period; outcome judged at that fixed horizon, regardless of later creation/completion.
- Units: 100 x numerator / D_complete percent, with raw counts.
- Data source: F04 task opportunity and explicit linked outcome; not KBIE event-only logs or notes.
- Missing states: Shared states; unknown/declined/notAsked/missing outcomes stay in eligible count but outside D_complete.
- Exclusions: Open/future windows, explicitly inapplicable/cancelled/rescheduled/externally prevented opportunities and quality conflicts; disclose separately, not silently drop known incomplete outcomes.
- Version: proposed-v1; opportunity/plan/metric revisions retained.
- Interpretation limits: Completion among known outcomes, not all real-life tasks, effort, worth or causal progress. Example 5 completed + 3 incomplete + 2 unknown: 5/8 = 62.5%, coverage 8/10 = 80%.

### M02: Task initiation rate

- Numerator: Eligible opportunities explicitly started by windowEnd (a valid actualStart or explicit report consistent with the horizon).
- Denominator: D_start = known started-by-horizon plus explicitly not-started-by-horizon opportunities; coverage D_start / all eligible start opportunities.
- Eligible population: Canonical task-instance start opportunities with closed agreed windows at asOf; not already started before the opportunity window.
- Time basis: Cohort by windowEnd in period; later start does not rewrite an earlier non-start outcome.
- Units: Percent and counts.
- Data source: Same approved task-opportunity contract, with explicit start outcome; no inference from a timer launch without the user's task-start report.
- Missing states: Shared states; missing actualStart alone does not prove non-start; unambiguous explicit started report may count without an exact timestamp here.
- Exclusions: Future/open/inapplicable opportunities, explicit cancellations/rescheduling/external prevention, invalid/conflicted outcomes; reasons visible.
- Version: proposed-v1; retain horizon and source revisions.
- Interpretation limits: Known starts, not sustained work, completion, concentration or diagnosis.

### M03: On-time start rate

- Numerator: Eligible opportunities with a confirmed actualStart at/before originalPlannedStart.
- Denominator: D_ontime = confirmed on-time starts + confirmed late starts + explicitly unstarted eligible opportunities observed after originalPlannedStart. Coverage D_ontime / all eligible matured timed opportunities.
- Eligible population: Canonical planned-start opportunities with precise/comparable originalPlannedStart strictly before asOf, whose planned instant falls in the period; not already started before the opportunity was agreed.
- Time basis: Original intended planned-start cohort; observation valid asOf. Keep later scheduling intent separately; never substitute it silently.
- Units: Percent and three known-status counts, plus coverage.
- Data source: Approved opportunity's original plan, actualStart or explicit after-plan non-start report, observation time and revisions.
- Missing states: Shared states; unobserved start status is unknown. Imprecise start that cannot resolve on-time/late is timing-unknown, even if M02's start report is known.
- Exclusions: Future planned starts, missing/ambiguous original plans, explicit cancellation/rescheduling/external prevention/inapplicability and conflicts; show counts. A known unstarted eligible opportunity after its planned time stays in D_ontime.
- Version: proposed-v1; preserve original plan and correction provenance.
- Interpretation limits: Timing relative to an intention, not procrastination or personal failure. Future starts are not failures; later status changes may update current asOf categories but not rewrite a retained earlier snapshot's meaning.

### M04: Median valid positive starting delay

- Numerator: Not a proportion; median of strictly positive valid (actualStart - originalPlannedStart) durations in minutes.
- Denominator: Not a ratio; disclose n_positive, n_valid_pairs, all scoped P episodes and timing coverage n_valid_pairs / P.
- Eligible population: KBIE P (explicit DC_PROCRASTINATION), exact comparable original/actual-start pairs with positive difference; current canonical episodes.
- Time basis: KBIE occurredAt period/recorded timezone; retain original intended baseline, normalise known instants for subtraction.
- Units: Median minutes; midpoint of middle two for even n_positive.
- Data source: Existing KBIE calculation, not a second delay formula or task-opportunity substitute.
- Missing states: Shared states; not-yet-started/unknown actual is not zero; disclose excluded timing states.
- Exclusions: Rescheduled/external/uncertain classes, approximate/date-only/missing/invalid pairs; valid zero/early pairs counted separately, outside positive median.
- Version: proposed-v1 reference to KBIE metric/rule version; no baseline reset on schedule edit.
- Interpretation limits: Positive delays among logged P events only; detailed M04 timing analytics deferred beyond Version 1. If later approved, show eligible sample/coverage and limits without a count-based validity claim. No duration severity threshold or real-life incidence.

### M05: Recorded focus time

- Numerator: Duration of the union of valid active session segments clipped to the selected period, after excluding explicit pauses; overlapping segments counted once.
- Denominator: Not a rate. Show eligible session/segment counts, retained candidate counts and invalid/unknown/unplaced counts; no invented real-life time denominator.
- Eligible population: Current canonical sessions with known comparable start/end instants with nonnegative duration and valid pause segments; user-reported/timer origin labelled. An explicitly answered zero-duration session is valid zero, adds no interval and remains a known observation; no valid duration observations means unavailable, not zero recorded time.
- Time basis: Segment occurrence instants in [periodStart, periodEnd), displayed in selected analysis zone. Clip cross-midnight sessions; a day is not assumed 24 hours.
- Units: Recorded minutes (seconds / 60), round after union/sum; individual segment duration remains inspectable. No double rounding.
- Data source: F05 recorded sessions; de-duplicate same sessionId/revision before union across sessions/tabs/devices represented in approved imports.
- Missing states: Unknown ends/pauses or unresolved conflicts mean uncertain duration, not zero; open sessions shown separately, no invented background time.
- Exclusions: Invalid, imprecise, unbounded or conflicting intervals; unanchored manual minute totals reported separately, never added to the union because overlap cannot be checked. Apply input validity and display policy exit-review-1; one valid recorded duration can be shown, no ten-session quota.
- Version: proposed-v1; retain interval/record revisions and calculation version.
- Interpretation limits: Recorded duration, not objective focus, active work or productivity; page visibility/timer end proves none of these. No PWA-wide monitoring or reliable background-running promise.

### M06: Barrier frequency

- Numerator: Distinct scoped P events explicitly selecting Bx, at most once per event.
- Denominator: KBIE D_B = P with valid substantive barrier response including Other or explicit B_NONE; percentage numerator / D_B and coverage D_B / P.
- Eligible population: Existing KBIE period/class filter; event counts, not task opportunities or check-in counts.
- Time basis: occurredAt period, never createdAt; unplaced events separately disclosed.
- Units: Event count and eligible-answer percent; multi-select percentages may exceed 100% in sum.
- Data source: KBIE canonical barrier records and existing single shared calculation.
- Missing states: Unknown/declined/notAsked/missing/invalid barriers excluded from D_B, visible separately; explicit none is answered.
- Exclusions: Non-P, unresolved imports, duplicates and deleted revisions; apply input eligibility and factual-display limits, not generic count quotas.
- Version: proposed-v1 reference to KBIE barrier/dictionary/rule versions.
- Interpretation limits: Reported obstacle frequency in selected logs, not causes, trait severity or all-life prevalence. Fewer logs do not demonstrate improvement.

### M07: Strategy attempt rate

- Numerator: KPIE accepted suggestions with an explicit reported attempted state by the stated asOf cutoff.
- Denominator: KPIE D_att = accepted suggestions with explicit attempted or unattempted state; coverage D_att / all accepted suggestions in the offer cohort.
- Eligible population: Canonical accepted presented offers; initial acceptance retained after stopping; manual starts shown separately.
- Time basis: Offer cohort by suggestedAt period, current known attempt state asOf with follow-up duration disclosed. Do not mix with an attemptedAt cohort's rates.
- Units: Percent and counts.
- Data source: Existing KPIE offerDecision/attemptState, versions and provenance; no duplicated strategy record.
- Missing states: Unknown attempts excluded from D_att but visible in coverage; acceptance is not an attempt.
- Exclusions: Manual choices and unaccepted offers from this denominator; conflicted/deleted/duplicate records; apply eligible-input and small-sample interpretation safeguards.
- Version: proposed-v1 referencing KPIE D_att/rule versions.
- Interpretation limits: Attempt among answered accepted offers, not helpfulness, completion or efficacy. Unequal follow-up and changed invitation frequency limit comparison.

### M08: Reported strategy helpfulness

- Numerator: Attempted KPIE records explicitly reported helpful.
- Denominator: KPIE D_use = attempted records answered helpful/neutral/unhelpful; show all three counts and D_use / eligible attempted records.
- Eligible population: Current canonical attempted records including manual attempts, with origin shown/separated when comparing.
- Time basis: attemptedAt period; feedback observation/review times and follow-up window disclosed, not silently grouped by save time.
- Units: Eligible-answer percent and counts; no composite effectiveness score.
- Data source: Existing KPIE perceivedUsefulness response, not inferred task outcomes or notes.
- Missing states: Unknown/declined/notAsked/missing excluded from D_use; missing is not neutral or unhelpful.
- Exclusions: Pre-attempt opinions, unattempted records, conflicts/duplicates/deleted revisions; apply valid-input/small-sample interpretation safeguards.
- Version: proposed-v1 reference to KPIE D_use and feedback-format version.
- Interpretation limits: User perception/preference, not causal efficacy. Unmet goals may coexist with helpful feedback; context and logging changes matter.

### M09: Reported unwanted effects

- Numerator: Attempted KPIE records explicitly reporting present unwanted effects.
- Denominator: KPIE D_eff = attempted records explicitly answering present/absent; coverage D_eff / eligible attempted records. Count one record once, not each reported effect.
- Eligible population: Current canonical attempted records; expose a separate list/count of reports at any lifecycle state for safety, including before attempting.
- Time basis: attemptedAt cohort for the rate; effect observation/occurrence times for the safety list, unknown timing labelled unplaced.
- Units: Counts and eligible-answer percent; no severity score or treatment harm probability.
- Data source: Shared KPIE unwantedEffects state and optional user report.
- Missing states: No complaint is not absence; unknown/declined/notAsked/missing outside D_eff, coverage visible.
- Exclusions: Duplicates/conflicts/deleted records from rates; pre-attempt reports outside attempt-rate denominator but never hidden by that exclusion or a small-sample gate.
- Version: proposed-v1 reference to KPIE D_eff; retain content/strategy/rule versions.
- Interpretation limits: Reported experience, not proven causality or incidence; respond supportively at any count, respect stop/exclusion and do not require proof of harm.

### M10: Check-in coverage

- Numerator: Distinct eligible closed scheduled days with at least one explicit substantive reflection or "No update to record" response.
- Denominator: D_day = distinct closed scheduled eligible days; coverage numerator / D_day. Each eligible day counts once, never per form/field.
- Eligible population: Opted-in schedule/day register, excluding paused/notApplicable/disabled and timezone-transition days; weekly/monthly reviews are not fabricated daily observations.
- Time basis: Original attributed localDate/trackingTimezone/scheduleVersion; timely versus retrospective answers disclosed separately. Open current day/future days excluded.
- Units: Day counts and percent; no streak or personal score.
- Data source: Shared schedule/day and linked check-in records, current canonical revisions.
- Missing states: Eligible skipped/missing/declined/empty submissions do not count as answered; no behavioural conclusion. Within-day field coverage remains separate.
- Exclusions: Noneligible days with explicit reason, duplicate submissions, conflicts/deleted answers; publish all counts and apply valid-input and small-sample interpretation safeguards.
- Version: proposed-v1; calendar, schedule and response-policy versions retained.
- Interpretation limits: Response coverage within a chosen schedule, not real-life behaviour coverage, effort or progress. Pausing can change the denominator without changing behaviour.

### M11: Observed assessment change

- Numerator: Not a rate: later authorised score minus earlier score, only for one comparable valid pair.
- Denominator: Not a ratio; show two observation dates/scores, completeness and units, pair eligibility and available/excluded observation counts. No percent of theoretical maximum.
- Eligible population: Individually authorised assessment pairs passing instrument/version/language/scoring/recall/context gates; not custom check-ins.
- Time basis: Assessment observedAt dates and authorised recall periods; elapsed interval stated, never replaced by createdAt or generic daily/monthly defaults.
- Units: Original compatible instrument units with direction explained from verified guidance; no invented improvement band.
- Data source: Authorised assessment observations and instrument/permission/evidence version references.
- Missing states: Missing/invalid scores or required item data block subtraction unless authorised scoring explicitly permits handling; no guessed zeros or imputation.
- Exclusions: Incompatible versions/formats/languages, unverified equivalence/rights/scoring or unsuitable contexts; show separate observations and explain withholding.
- Version: proposed-v1 gated definition only; no questionnaire/reliable-change implementation authorised.
- Interpretation limits: Observed difference only, not statistically reliable, clinically significant, personally meaningful by default, or caused by a strategy. Interface language support does not validate instrument translations.

### M12: Personal goal attainment status

- Numerator: Individual explicit met/partly met/not met report against that goal's pre-agreed criteria; if a comparable aggregate is separately offered, numerator explicitly met only.
- Denominator: Individual view not a ratio. Any permitted aggregate D_goal = eligible goals with explicit met/partly/not-met at their closed horizon; coverage D_goal / all eligible goals, with all status counts.
- Eligible population: User-defined goal instances with criteria/version and closed agreed review horizon; compare only compatible criteria, not different life areas as a score.
- Time basis: Cohort by goal review horizon, with actual observation date/retrospective flag; later criteria do not rewrite earlier outcomes.
- Units: Categorical personal status; optional comparable descriptive counts/percent with sample/coverage and limits, never a global goal/Life Score.
- Data source: Existing goal/task/KPIE plannedOutcome and explicit linked outcome where available; no duplicate contradictory attainment field.
- Missing states: Unknown/unreviewed/declined/missing remains unknown, not unmet; partly met distinct from met/not met.
- Exclusions: Open/future/withdrawn/inapplicable goals, incompatible criteria, conflicts/duplicate revisions; reasons/counts visible.
- Version: proposed-v1 with goal/criteria and source outcome versions.
- Interpretation limits: Personal criteria may describe meaningful experience, not clinical significance or proof of causal improvement; no automated failure label.

## Data quality, displays and calculation provenance

Reuse current canonical identities/revisions and the shared duplicate/conflict policy. Identical ID/version imports are idempotent; unresolved same-version conflicts are withheld, not selected by latest save time. Repeated sessions/opportunities/attempts with distinct legitimate identities remain distinct; suspected duplicates require user review. Calculation traces include numerator and denominator contributors, excluded/missing-state IDs/reasons, source versions, metric/rule versions, period/zone/cutoff and generatedAt. Derived summaries are not independent observations or evidence of themselves.

Rates are conditional on known eligible outcomes; show coverage alongside them. Do not average daily/weekly percentages for a monthly rate: recompute pooled numerator and denominator from current comparable observations. Keep incompatible units, goal criteria, instruments/languages, task contexts and strategy versions separate. Preserve gaps in charts and disclose retrospective batching, varying prompt frequency and logging dates. No interpolation, smoothing that conceals missing observations, invented normative benchmark, league table, causal trend line or unsupported psychological score.

Editing/deleting a record, changing an explicit eligibility response or resolving an import recalculates all affected metrics and sensitive traces. Show why numerator, denominator or period changed; do not rewrite earlier feedback as if generated from new data/rules. Retained historical references need original metric/strategy/rule definitions; deleted private payloads must not survive in snapshots/caches. Never resurrect deleted data or clear persistent exclusions through an old backup or recalculation. Exports may retain old private data; explain this limitation.

## Supportive adaptive rules R05-R08

All are proposed transparent local engineering rules, not psychological findings or a validated JITAI. Conflict order: safety/necessary support, refusal/disable/persistent exclusions, rest/recovery and practical constraints, user preferences, data eligibility/comparability/sufficiency, then optional reflections. The more protective guard wins. No automatic task edits, assessments, trial launches, schedule changes or intervention escalation. Unknown input does not justify guessing readiness or a problem.

### R05-01: Optional check-in invitation

Invite only if opted in, unpaused, relevant and within the user's chosen schedule; show optional purpose and allow dismissal. Reuse existing task/strategy facts without requiring re-entry. No invitation is necessary to use the application, and no extra questionnaires are required.

### R05-02: Respect skipped or paused tracking

Respect skip/pause/disable immediately. Resume only through user action and offer a fresh start without reconstructing missing days. Preserve eligibility and missing-state distinctions; do not interpret a gap as failure, lack of progress or success. No repeated prompts after dismissal, guilt or streak loss.

### R05-03: User-controlled weekly review

Offer a user-requested or opted-in review of explicitly dated records and their coverage. Let the user select range, omit questions, correct interpretation, choose rest or decline next steps. Monthly/manual reviews follow the same controls; neither implies a validated assessment cadence.

### R06-01: Comparable observed assessment change

Only after the instrument-specific gates, show valid compatible earlier/later scores, dates, direction, units and descriptive difference. Explain measurement/context uncertainty and keep personal meaningfulness separate. No repeated assessment just to obtain more records for a display band.

### R06-02: Separate incompatible measures

Separate incompatible versions, scoring, languages, recall periods or constructs. If equivalence is not verified, withhold subtraction, pooling and connecting-series graphics; retain individual valid observations with reasons. Interface translation is not measurement equivalence.

### R06-03: Withhold unsupported reliable-change claims

Without appropriate instrument-specific evidence and separately approved methodology, do not calculate RCI, clinical significance, reliable-change bands or diagnostic conclusions. Even a large observed difference is not necessarily reliable or caused by Kaizora. No universal threshold is introduced.

### R07-01: Define personal trial before collection

For an explicitly approved Version 2 trial, define question, outcomes, periods, strategy/version, collection, context and stop conditions beforehand. Mark retrospective exploration honestly; preserve changes/deviations. Seven days is adjustable usability guidance only; no clinical N-of-1 implementation.

### R07-02: Pause or stop burdensome/distressing strategies

Offer stopping, recovery or appropriate assistance when reported burden/distress or safety/preferences require it. Do not wait for sample sizes or statistical proof; maintain KPIE permanent exclusions and manual-only restoration. No trial justifies medication changes, reduced rest or withdrawing necessary support.

### R07-03: Descriptive trial review

Show periods, observations/denominators, missingness, task difficulty/workload, logging changes, time trends, carryover, concurrent changes and regression-to-the-mean caution. Incompatible contexts/outcomes block direct comparison. No causal or significance conclusion from baseline versus strategy; the user chooses next steps.

### R08-01: Calculate versioned metrics

Apply M01-M12 only when their definitions and approved data exist. Reuse KBIE/KPIE calculations and input identities, expose units/population/horizon/zone/cutoff, and preserve metric/rule/source versions. Do not introduce a global productivity or discipline score.

### R08-02: Handle missing or insufficient data

Expose field counts, eligible denominators and coverage; withhold unsupported calculations under valid-input/comparability rules. Factual counts, valid totals and eligible-answer ratios are not hidden behind generic count quotas; do not enable recurring-pattern claims from a count threshold alone. Zero denominators are unavailable and chart gaps remain gaps. Do not demand extra logging to fill them or treat missing data as no progress.

### R08-03: Offer descriptive, user-reviewable reflections

Offer an optional observation with traceable inputs, calculation, limitations and proposed-rule label: for example, "These are the task outcomes you recorded; some outcomes are unknown." Avoid judging commitment/discipline or stating that a strategy caused a change. Users can view the source records, correct, reject or dismiss; no inference from private note wording.

### R08-04: Respect helpful-strategy feedback subject to KPIE eligibility

An explicit helpful report may support a preference, not causal efficacy. Recheck safety, current context, practical constraints, refusal, pauses and permanent exclusions through KPIE before suggesting anything. No resurfacing a barred strategy because a metric improved or feedback was deleted.

### R08-05: Respect rejected insights

Withdraw an insight the user marks as not fitting; no reason or record edit is required. Keep optional feedback separate from source observations; do not silently reissue equivalent wording after a refresh/import. User-requested restoration/review requires explicit choice, with privacy and safety guards retained. Exact suppression scope across wording/rule updates needs user review; default proposal is no silent restoration.

### R08-06: Recalculate following correction, deletion or import

Recompute affected populations, values, coverage and local traces using canonical current revisions after corrections, deletions, merges, eligibility/timezone corrections or import resolution. Invalidate stale caches and handle duplicate/conflicted IDs consistently. Do not resurrect deleted private data or rejected insights, restore excluded strategies or clear current exclusions; original public rule/metric definitions may remain for retained history.

## Bilingual architecture, privacy and website/PWA use

Stable M/R/F/strategy/response IDs and versioned local dictionaries separate computation from English/Malayalam labels, prompts, help, safety explanations and accessibility text. English custom prompt drafts above are not a questionnaire. All Malayalam interface text is provisional pending linguistic/comprehension review; missing translations need an explicit fallback/availability message, not external automatic translation. Switching interface language preserves identities, timing, exclusions, missing states and arithmetic. Questionnaire translation permissions and cross-language validity remain separate gates.

Collect only voluntary minimum data needed for the user's chosen purpose. Keep assessment, task, note, prayer, check-in and strategy records private and out of the repository. No telemetry, secret frontend keys, personal fixtures, paid services or external AI APIs. Preserve export/import backups and safe migration/update handling before reliance on records. Explain browser/device storage limits and sensitive backup files. Editing/deleting data removes stale calculations and sensitive provenance/revisions; clearing data requires explicit confirmation. Do not promise remote erasure of old exports. Retention, shared-device protection, version archives, import/restore conflict UI and any future sync scope still need review before implementation.

Approved user requirement: Kaizora must work both as a responsive website and, in supporting browsers, an installable PWA using one plain HTML/CSS/JavaScript codebase and one deployment. Mobile-first remains the approach; tablet/desktop layouts should use wider screens appropriately. Website use must not require installation or an assessment. Planned offline/install/update capabilities remain Stage 2, following initial Stage 1 deployment after separate publication approval. No deployment or installation is performed here.

Local-first does not mean cross-device sync. Different devices, browsers or storage contexts may hold separate records; do not promise shared storage between all website/standalone contexts or automatic continuity. Future testing must check supported browser/PWA contexts and concurrent-tab/import conflicts. Firebase sync remains Stage 12, free Spark only, separately approved with authentication/restrictive rules. No service integration or stage renumbering is authorised.

## Essential Version 1 and deferred capabilities

The exit-review stage/version allocation is approved for planning in FEATURES.md and PLAN.md. No application implementation is authorised; each task retains its separate scope/approval gate.

| Scope | Proposed capability and gates |
| --- | --- |
| Essential KPAE Version 1 | Optional low-burden check-ins; pause/resume/disable; user-controlled weekly/manual review; basic descriptive views with coverage and gaps; existing strategy feedback; traceable rules and correction/deletion handling. Reuse available approved records only. No mandatory daily logging or assessment. |
| Version 1 prerequisites | Approved storage/backups/privacy and original bilingual content; reviewed record/metric definitions and future mobile/tablet/desktop, console, offline, import/update tests. M01-M04 are deferred beyond Version 1, with opportunity/timing design gates intact; do not replace absent data with event logs. M05-M10 only when owning modules provide valid approved records; M12 only for approved goal criteria. |
| Gated independently | M11 validated reassessment only after instrument-specific permissions, language/comparability, scoring, reliability/responsiveness, interval and implementation approval. Version numbering does not waive these gates. |
| Deferred Version 2 | Guided monthly workflow, advanced personal strategy trials and richer context comparisons/analytics, only after requirements, remaining scientific review, outcome/collection and implementation approval. Existing manual reflection remains possible without a new workflow. |
| Outside essential scope | Formal randomisation/crossover, significance testing, RCI/clinical thresholds, clinical N-of-1 trials, predictive/AI optimisation, external sensing/phone monitoring or cross-device sync. No additional research topics opened beyond R05-R08; R09/R10 remain deferred to relevant stages. |

F19-F24 retain their IDs. Stage 0 remains complete; Stage 1-14 numbering, original modules and history remain unchanged. Prayer requirements undecided; exercise optional. Exit review/allocation is recorded with unresolved rights/evidence/privacy and explicit deferrals. Next task: a concrete Stage 1 implementation plan for separate approval; do not automatically begin development.

## Acceptance criteria for future implementation

1. Check-ins/reviews are opt-in, skippable and pausable without penalty; no assessment or daily logging requirement for ordinary use.
2. Calendar eligibility is explicit; one closed eligible day counts once; paused/notApplicable/open/future/transition days and retrospective entries are handled transparently.
3. M01-M03 use approved task opportunities and known outcomes/coverage; M03 retains known non-starts, original plans and future-start exclusions.
4. M04 reuses KBIE safeguards; M05 unions valid clipped active intervals after deduplication, rather than treating duration as attention.
5. M06-M09 reuse KBIE/KPIE ownership, versions and denominators; no missing-feedback efficacy/harm inference, hidden pre-attempt adverse report or safety gate based on sample size.
6. M10 is response coverage, M11 only comparable authorised observed change and M12 personal status; no composite score, RCI, diagnosis or unsupported causal claim.
7. All rules remain explainable and user-reviewable; safety, rest/support, refusal, preferences, rejected insights and persistent exclusions take priority.
8. Corrections/deletions/imports recalculate without duplicate counts, stale sensitive traces, hidden historical rewriting or resurrection of deleted data or automatic restoration of excluded strategies.
9. English/Malayalam interfaces share stable IDs/calculations; provisional translations, instrument-language gates and missing translations are explicit.
10. One responsive website/installable PWA codebase/deployment; local privacy/backups/update safeguards and future approved runtime checks, without a pre-Firebase sync promise.

## Synthetic specification cases

Documentation review only: these define expected future behaviour, not executed app tests or personal records. Small-number arithmetic below supports factual displays under policy exit-review-1, with sample/coverage and no recurrence/reliability claim; deferred metrics remain deferred regardless of sample count. No scientific efficacy or statistical reliability is tested.

| Case | Expected calculation/decision |
| --- | --- |
| 01. Ten eligible closed completion opportunities: 5 completed, 3 explicitly incomplete, 2 unknown | M01 5/8 = 62.5%; coverage 8/10 = 80%; unknown is not incomplete |
| 02. No eligible known outcome | Denominator zero: unavailable; empty chart gap, not zero progress or zero percent |
| 03. Ten eligible starts: 6 started, 3 explicitly not started by horizon, 1 unknown | M02 6/9 = 66.7%; coverage 9/10 = 90% |
| 04. Ten matured timed opportunities: 4 on time, 3 late, 2 explicitly unstarted after plan, 1 unknown | M03 4/9 = 44.4%; coverage 9/10 = 90%; known non-starts remain in denominator |
| 05. Planned starts tomorrow; check-in day still open | Exclude from matured opportunity/closed-day denominators; no failure or missing-day label |
| 06. Task explicitly incomplete at horizon, then cancelled later | Later cancellation does not erase earlier eligible incomplete outcome; true prior-entry error can be corrected with provenance |
| 07. Original intended start 09:00, later schedule 11:00, actual start 10:00 | M04 uses original 60-minute delay only if P and valid; explicit rescheduling class is not P; preserve both intentions |
| 08. Positive delays 10, 20, 90 plus zero, early, unknown actual, imprecise baseline | Arithmetic median 20 minutes; n_positive 3, valid pairs 5, scoped P 7; M04 remains deferred beyond Version 1; no count-based validity or recurrence claim |
| 09. Active sessions 10:00-10:20 and 10:10-10:30, first imported twice | M05 union 30 minutes, not 40/60; count canonical records once; valid recorded 30-minute total can be shown with counts/limits, without a ten-session quota |
| 10. Session 23:50-00:10 across adjacent normal days | 20 recorded minutes, clipped as 10 per day; no day-boundary duplication |
| 11. Session missing end, or unanchored manual duration alongside timed sessions | Unknown duration not zero; unanchored manual amount stays separate from union to avoid unknown overlap |
| 12. Seven closed scheduled days: 2 paused, 1 notApplicable; 2 of remaining 4 answered with 3 total submissions | M10 2/4 = 50%; one day once, excluded reasons shown; 50% describes only scheduled-response coverage, not a behavioural pattern or progress |
| 13. Empty form saved or only weekly review completed | Neither fabricates a daily response; no behaviour conclusion |
| 14. Eligible day skipped, tracking paused next day and resumed later | Skip remains eligible/skipped; paused days excluded; no catch-up prompts, penalty or inferred regression |
| 15. Yesterday's dated reflection entered today | Count original eligible day once and label retrospective; createdAt not substituted for observedAt |
| 16. Repeated local hour: 01:30 -04:00 to 01:30 -05:00 at DST fall-back | 60 elapsed minutes; local-day scheduling still counts one day, which may be 25 hours |
| 17. Travel/timezone change repeats a calendar-date label | Do not create a second eligible day for that date; retain history, disclose transition exclusions and mixed-zone period |
| 18. Eight attempts: 4 helpful, 1 neutral, 1 unhelpful, 2 missing | M08 D_use 6; helpful 4/6 = 66.7%, coverage 6/8 = 75%; missing neither helpful nor unhelpful |
| 19. Distress reported before attempting; no subsequent feedback | Preserve safety report outside M09 attempt denominator; respect stop/support/exclusion immediately; no inferred absence of harm |
| 20. Different questionnaire version, scoring or unverified English/Malayalam equivalence | No M11 subtraction/pooling; separate observations; interface support does not imply assessment equivalence |
| 21. Reassessment score invalid/missing | No zero imputation, reliable-change claim or automatic extra assessment |
| 22. Compatible authorised score 10 then 8 | Observed difference -2 original units only; not necessarily meaningful, reliable or caused by strategy |
| 23. Trial strategy period has easier tasks, lighter workload or changing logging versus baseline | Expose context, missingness, time trends/regression/carryover; no causal/best-strategy conclusion |
| 24. Seven-day trial default, excluded strategy or request for less rest | Duration is optional; exclusions and safety/rest override trial; no launch or unsafe change |
| 25. Later month has fewer delay logs and fewer creation dates | No improvement/lack-of-progress claim; show recording frequency and field coverage |
| 26. Twelve total records but three eligible answers for one field | Show the three eligible records/factual counts and coverage with small-sample limits; no recurring-pattern claim or request to fill a quota |
| 27. One unknown M01 outcome in case 01 corrected to incomplete | Same ten eligible; known 9; 5/9 = 55.6%, coverage 9/10 = 90%; recalculate traces |
| 28. One completed opportunity deleted from case 01 | Nine retained eligible, known 7, completed 4: 4/7 = 57.1%, coverage 7/9 = 77.8%; purge stale private traces |
| 29. Same ID/version imported twice or conflicting payloads imported | Identical import idempotent; conflict withheld with quality counts and user resolution; no arbitrary winner or deleted-data restore |
| 30. Five closed compatible goals: 2 met, 1 partly, 1 not met, 1 unknown | Individual states distinct; aggregate arithmetic 2/4 = 50%, coverage 4/5 = 80%; not a Life Score |
| 31. Comparable weekly known-outcome rates 2/2 and 1/8 | Recompute monthly 3/10 = 30%, not the 56.25% unweighted average; preserve missingness/context |
| 32. Interface switched English to Malayalam without record edits | Same IDs, versions, arithmetic, timestamps, exclusions and provenance; untranslated copy disclosed |
| 33. User rejects an insight, then refreshes or imports old data | Withdraw phrasing; no automatic equivalent resurfacing or erasure of rejection; source records unchanged unless separately edited |
| 34. Disable tracking/recommendations while rest or assistance is needed | Respect refusal/disable; support and ordinary website/PWA features remain available without assessment/logging |

Documentation review result (2026-12-23): all 34 synthetic cases desk-reviewed against metric eligibility, response states, calendar/timestamp policy, rules, safety/preferences, provenance and correction/deletion semantics. Thirteen percentage fractions and the pooled-versus-unweighted contrast independently recalculated correctly; overlap union, cross-midnight clipping, positive-delay median and offset/DST arithmetic checked, including 23/25-hour calendar days. All twelve metrics retain their ten required definition fields and stable IDs; fifteen requested rule IDs verified. These are specification consistency/arithmetic checks, not executed application, efficacy or reliability tests.

## Unresolved limitations and next task

R05-R08 documentation review is approved with remaining verification retained, not scientifically complete. Exact KPAE content, schedules, categories, metrics and matching rules remain unvalidated engineering designs; approved documentation does not validate them. Source inspections include abstracts/indexed passages, not a full systematic appraisal. Adult-professional/Malayalam applicability, questionnaire rights/translation/validity, instrument-specific measurement error/responsiveness/intervals and suitable personal comparisons remain open. S38 DOI-format resolution and S42 online chronology are limited as recorded; S39's formula correction is acknowledged, not implemented.

Before implementing the affected scientific/data capability, approve original bilingual prompt/safety copy, task-opportunity boundaries/exclusions, schedule/timezone-transition UI, review settings, focus interval capture, retention/version/deletion/import/restore rules, rejected-insight suppression scope and supported device/browser tests. No assessment burden or fabricated data is justified to fill these gaps. Exit review and feature-to-stage allocation are recorded; next is a Stage 1 implementation plan for separate approval. These feature-specific gaps do not block the basic shell; evidence/privacy/permission/implementation gates remain intact for affected capabilities. R09/R10 remain deferred; Stage 1 does not start automatically.

Exit-review documentation validation (2026-12-23): thirty-four existing cases retained; affected factual-total/small-sample/deferred-M04 cases aligned with exit-review-1. M01-M12 IDs/ten fields/core arithmetic, all R06 instrument gates and shared safety/privacy semantics preserved. Ten cross-document exit cases and affected arithmetic reviewed in PLAN.md; no runtime application tests or scientific completion.

## Expanded research boundary (ER-03 and ER-07)

The approved planning direction is optional manual review and factual, selected-source views. Canonical owners keep their calculations. Finance totals, Planner occupancy and comparable Exercise records cannot substitute for KPAE metrics. The details below preserve M01–M12 and the existing R05–R08 calculation and decision rules. Collection schedules, scientific comparisons, interpretation and implementation remain subject to [separate gates](PLAN.md#pending-owner-decisions).

### 6. Q06 — Voluntary reflection and personal comparisons

**Minimum reflection.** After a user-selected moment, offer a small original prompt such as “Anything you want to remember?” or “Did that help with what you wanted to do?” Capture one answer if the user chooses. A note, a perceived outcome, and a reason for stopping remain independently optional. Permit a manual weekly review using existing records without any prerequisite daily form. For an optional scheduled check-in, keep reminders off until the owner chooses a schedule, offer skip, pause and disable, and retain the existing KPAE definition of an answered day. There is no scientific basis here for a required daily, weekly, or monthly interval.

**Later personal comparison, FD-045.** Use a descriptive strategy trial only after its separate approval. Ask the owner to choose a reversible everyday question, one strategy and version, one primary observed outcome, comparable task types and windows, a collection plan, and a stop condition. Reuse KPIE attempts and feedback. State which observations are retrospective. Record only context the owner wants to provide, potentially including differences in workload, task difficulty, interruptions, logging frequency, or other changes. Keep a record of rule and period changes sufficient to explain the result without retaining unnecessary private text.

For example, compare whether the owner reported attempting a chosen first step in comparable work sessions. Across six eligible sessions in each period, baseline has **2 attempted, 1 explicitly not attempted, 3 unknown**. The later period has **3 attempted, 1 explicitly not attempted, 2 unknown**. Show **2 of 3 answered versus 3 of 4 answered**, alongside coverage **3 of 6 versus 4 of 6**. A difference in tasks, recording habits, workload, or an unusually difficult baseline can account for some or all of the difference. The appropriate conclusion is a description of what was reported. This toy comparison does not define an M02 collection system.

**Stop or modify at the owner’s discretion.** Distress, unwanted effects, burden, changed circumstances, or a request to stop are enough. Respect exclusions regardless of sample size or whether the strategy began. If the owner reports no benefit, offer review, a modified strategy, or ending the comparison. Retain any earlier completed observations with their meaning and the owner’s chosen retention. Formal clinical N-of-1 designs, inference tests, and effectiveness ranking remain separately gated. Necessary support and rest remain available in every condition. [R07 and trial proposal](PROGRESS_ENGINE.md) · [CENT guidance](https://www.bmj.com/content/350/bmj.h1793)

### 7. Q07 — Review of M01–M12 and descriptive analytics

**Shared interpretation.** Use current canonical records, deduplicated by identity and revision. Use the observation or occurrence time required by each metric. An unresolved conflict, missing time, or imprecise record can block that calculation while leaving other known facts visible. Explicit none, known zero, unknown, declined, not asked, and unavailable need distinct labels. Show finite denominators and coverage. With 0 known answers, the result is unavailable. A valid zero numerator with a positive denominator is zero for that stated population. Compare only compatible definitions, windows, versions, units, origin types, and periods. Where ratios can be pooled, sum compatible numerators and denominators first.

| Metric and status | Required observations, eligibility, and arithmetic | Time, missingness, comparability, and appropriate use |
|---|---|---|
| **M01 — Task completion rate. Deferred.** | Eligible, canonical task-completion opportunities with an agreed window that has closed. Count completed within the window over explicitly known completed or incomplete by the horizon. Show known over all eligible. | Cohort by window end. Exclude open/future and explicitly inapplicable or prevented opportunities with reasons. Unknown remains in coverage. Later completion cannot revise the earlier horizon. Compare like task contexts. Neither checkboxes nor Today pins create an opportunity. |
| **M02 — Task initiation rate. Deferred.** | Closed, agreed start opportunities, excluding already-started items. Count confirmed starts by the horizon over confirmed starts plus explicit non-starts. Show coverage over all eligible. | Cohort by window end. An unambiguous start report can count without an exact time. A missing start time alone gives no outcome. Compare comparable demands and observation windows. Starting supplies no evidence of sustained work. |
| **M03 — On-time start rate. Deferred.** | Matured opportunities with a precise original planned start and comparable timing. Count confirmed at/before the original planned instant over known on-time, late, and explicitly unstarted eligible opportunities observed after the original planned start. Show timing coverage. | Cohort by original planned start, with an as-of cutoff. Imprecision can block M03 while M02 remains known. Treat revised schedules separately and disclose valid exclusions. Timing relative to a plan does not identify procrastination. |
| **M04 — Median valid positive starting delay. Deferred.** | Exact valid original and actual start pairs within scoped canonical **P** episodes, meaning explicit KBIE procrastination reports. Median of strictly positive differences. Show `n_positive`, valid timing pairs including zero/early pairs, and valid pairs over all scoped P events. | Use the event occurrence period and comparable instants. Missing, conflicting and imprecise pairs give no duration. Self-selection and a changing mix of tasks limit comparison. The positive median describes the recorded positive-delay subset. |
| **M05 — Recorded focus time. Conditional on valid sessions.** | Union valid active intervals, excluding pauses and clipping to the selected period. Count overlap once. Show eligible session/segment and excluded counts. | Use occurrence instants and the displayed zone. Separate open, unplaced and invalid sessions. A confirmed zero is valid. Keep unanchored manual totals separate when overlap cannot be checked. Changes in recording and device behaviour limit comparison. Recorded time provides no attention measure. |
| **M06 — Barrier frequency. Conditional on KBIE capture.** | Distinct scoped P episodes selecting a barrier over **D_B**, eligible P events with a valid substantive response or explicit none. Show **D_B / P** coverage. Count once per barrier per event. | Use `occurredAt`. Display unknown, declined, unanswered, unplaced and invalid states. Recalculate on reclassification or deletion. Multi-select totals can exceed 100%. Compare only compatible filters and response formats. This is frequency among reported episodes. |
| **M07 — Strategy attempt rate. Conditional on presented offers.** | Explicit attempts over **D_att**, accepted presented offers with a known attempted or not-attempted state. Show **D_att / accepted offers**. Manual starts stay separate. | Cohort by offer time with as-of and follow-up disclosed. Acceptance and stopping preserve their distinct meanings. Unknown attempts remain outside the answered denominator. Invitation frequency and follow-up can drive apparent differences. A manual-only catalogue can have unavailable M07. |
| **M08 — Reported helpfulness. Conditional on valid feedback.** | Attempted records reported helpful over **D_use**, attempted records with helpful, neutral, or unhelpful answers. Show the three counts and answer coverage. Manual attempts are eligible with origin visible. | Cohort by attempt time, with feedback timing disclosed. Declined, pre-attempt opinions and missing feedback are separate. Context, selection, and response bias limit comparison. Helpfulness describes the user’s experience, including when a planned outcome was unmet. |
| **M09 — Reported unwanted effects. Conditional for the rate, immediate for safety.** | Attempted records reporting effects present over **D_eff**, attempted records explicitly answering present or absent. Count a record once, and show coverage. Maintain a separate view of reports at any lifecycle state. | Use attempted-time cohorts for the rate, occurrence/observation time for safety reports. Silence provides no evidence of absence. A pre-attempt report reaches the safety flow even without a denominator. The rate describes selected reports and cannot establish incidence or cause. |
| **M10 — Check-in coverage. Conditional on opt-in schedule.** | Distinct closed eligible scheduled days with at least one substantive response or explicit “No update to record” over all such scheduled days. Skips and blanks stay outside the numerator. | Use original tracking zone, schedule version, and local-date attribution. Count a day once, and label retrospective entries. Exclude paused, disabled, inapplicable and ambiguous transition days as specified. Changed schedules limit comparison. The measure concerns check-in coverage. |
| **M11 — Observed assessment change. Blocked.** | Later authorised score minus earlier authorised score for a single eligible pair. Show both observations, pair criteria and exclusions. No ratio. | Use actual observation dates, recall periods, and validated comparable versions and languages. A missing or incompatible score blocks subtraction. An observed difference leaves reliability, meaningful change, and causation to separate evaluation. |
| **M12 — Personal goal attainment status. Conditional on approved goals.** | Explicit met, partly met, or unmet against the criterion and version agreed for a closed horizon. Individual view is categorical. If a compatible aggregate is separately approved, use met over known eligible outcomes and show coverage over all eligible. | Cohort by goal review horizon. Label retrospective reports, unreviewed and unknown. Exclude open, withdrawn, inapplicable or incompatible cases with reasons. An edited goal cannot rewrite the meaning of a closed review. Keep results for unlike goals distinct. |

[KPAE definitions and provenance](PROGRESS_ENGINE.md) · [KPIE feedback denominators](INTERVENTION_ENGINE.md)

**Progress and review views**

- **FD-009 and FD-053:** Start with source facts such as a valid session total, a reported obstacle count with its denominator, or an explicit goal status. A single valid record can support a factual display. The historical count bands supply no validity threshold for interpreting recurrence or personal change.
- **FD-021:** If an annual heatmap is useful later, choose one named measure and time basis. Offer an accessible dated list with the same data. Distinguish confirmed zero, no entry, intentional skip, and inapplicable day. A visually dense year should reveal logging and scope changes rather than conceal them.
- **FD-049:** Keep cross-module exploration deferred. Before any comparison, define eligible paired periods, known outcomes on both axes, attribution, confounding, and what an incomplete or inconsistent comparison should show. Let the user inspect or dismiss a description. Avoid treating isolated co-occurrence as a recurring pattern or causal mechanism.
- **FD-002 and FD-054:** Use one KPAE review workflow over different periods. Optional weekly/manual review comes first in the existing allocation. Later annual or configurable cadence views can use the same measures and provenance. Changing the horizon does not require a new progress model.
