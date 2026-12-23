# Kaizora

Kaizora is a planned evidence-informed personal development system. It aims to help the user understand behaviour, identify barriers, choose appropriate strategies and review improvement over time, alongside practical tools for daily priorities, focus and personal goals.

The guiding cycle is **Assess → Analyse → Intervene → Track → Adapt**. It applies where useful, without forcing psychological assessments into every feature. Preliminary source verification is recorded in RESEARCH.md; no clinical validity or effectiveness is established for Kaizora, and questionnaire redistribution/translation permissions remain unresolved.

## Original planned features

- Tasks organised by priority and urgency using the Eisenhower matrix, with a Today view showing the top 3.
- Procrastination tools: a "Just 5 minutes" timer, focus timer and "What's stopping me?" note.
- Movie and game wishlist with status and ratings; manual entry first, TMDB movie search later with separate approval.
- Bucket list with categories, target year and completion status.
- Prayer module, with requirements still to be confirmed.
- Daily motivational quote and personal favourites.
- Home screen with the top 3 tasks, an agreed prayer checklist and a quote.
- Local storage with export/import backups; optional future Firebase sync using the free Spark plan only, subject to separate approval and security review.
- Optional future exercise tracking, with scope still to be agreed.

## Proposed scientific capabilities

Subject to research, permissions and user approval:

- Initial personal and procrastination assessments.
- Behavioural profile and contributing-factor/trigger analysis.
- Personalised intervention recommendations.
- Daily check-ins and weekly self-review.
- Periodic reassessment and intervention effectiveness tracking.
- Progress analytics and personal development insights.
- Evidence-informed gamification without guilt or punitive mechanics.

Validated assessments, custom self-reflection and behavioural metrics must remain clearly distinguished. Kaizora must never diagnose mental health conditions or present correlations as causes. Instrument wording, scoring, permissions and scientific claims require verification before implementation. Prefer transparent rules before considering external AI services.

## Technology and privacy

- Plain HTML, CSS and JavaScript; one codebase and deployment for a responsive website and installable PWA in supporting browsers. Mobile-first, with appropriate tablet/desktop layouts and planned offline use. English and Malayalam support; translations require review.
- Planned GitHub Pages hosting with repository-relative asset paths. Local-first, completely free within approved free-service limits; no cross-device sync promise before the separately approved Firebase stage.
- Free services within their free usage limits; libraries, frameworks, build tools and external dependencies require explicit approval.
- All assessment results, tasks, notes, prayer records and other personal data are private and must stay out of this public repository.
- Sensitive information must not be transmitted externally without explicit approval. Future sync and service integrations retain separate approval and security requirements.

## Current development status

Stage 0 (documentation, Git setup and repository preparation) remains complete. The repository is published on GitHub on main. No application features, questionnaires or scientific scoring have been implemented.

The essential-research exit review and feature-to-stage allocation are documented; preliminary planning is sufficient to prepare the basic Stage 1 implementation plan. Approved requirements and preliminary findings are recorded: R01/R02 are partially researched; R03/R04 documentation reviews are approved with scientific verification open; R05-R08 documentation review is approved with remaining scientific verification and permission gaps retained; R09/R10 are deferred to relevant stages. Scientific details and instrument permissions remain unresolved; closing preliminary planning does not establish scientific completion or app validity. Affected instruments remain blocked independently of the basic shell.

After separate implementation-plan approval, Stage 1 covers the basic structure, responsive mobile/tablet/desktop layout, reusable interface patterns/design tokens, shared bilingual text architecture and navigation with every unfinished module labelled not yet implemented, followed by initial GitHub Pages deployment for phone testing after separate publication approval. PWA installation, offline caching and update handling remain in Stage 2. No Pages configuration changes are included in this documentation task.

## Local Version 1 and progressive integration

The Version 1 target retains every original module: Tasks, procrastination tools, manual Wishlist, Bucket list, Prayer after requirements confirmation, Motivation and Home. Include local backup, supported PWA installation/offline use, English/Malayalam and release checks. Prayer cannot be called complete while its requirements are undecided; a placeholder is not an implemented module. All application modules are currently not yet implemented.

Optional original non-scored reflection, user-selected support choices, simple strategy feedback and weekly/manual reviews can be added progressively through existing stages; no compulsory daily logging, assessment or scientific score. KBIE, KPIE and KPAE share one modular application and local records. Future modules should extend the shared shell, interface patterns and text keys without rebuilding the whole application.

TMDB (Stage 7) and Firebase (Stage 12) remain planned, separately gated extensions; they need not block independent local modules or Stage 13 release checks. Validated assessments/reassessment, task-opportunity metrics, detailed delay analytics, advanced experiments, predictive analytics, unnecessary gamification and the optional Discovery Centre remain deferred or independently blocked. Exercise remains optional. No original requirement is removed.

Next: a concrete Stage 1 implementation plan for separate approval. No application development, dependency installation, commit, push or deployment has started in this documentation task.

## Project documents

- [Roadmap and development history](PLAN.md)
- [Scientific research register](RESEARCH.md)
- [Assessment planning](ASSESSMENTS.md)
- [Proposed behavioural engine specification](BEHAVIOURAL_ENGINE.md)
- [Proposed intervention engine specification](INTERVENTION_ENGINE.md)
- [Proposed progress and adaptation specification](PROGRESS_ENGINE.md)
- [Feature requirements and scope](FEATURES.md)
- [Development agent rules](AGENTS.md)
- [GitHub repository](https://github.com/basharkp/Kaizora)

Read AGENTS.md and PLAN.md before each task. Present an implementation plan and wait for approval before making changes.
