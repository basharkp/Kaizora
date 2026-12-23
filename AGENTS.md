# Project rules

- Personal PWA using plain HTML, CSS and JavaScript, with a mobile-first approach.
- Use free services only. Ask before adding any library.
- Read PLAN.md before every task and update it after.
- Work on one feature at a time. Show a plan first and wait for approval.
- Change only what the task needs.
- Test at phone width before saying a task is done.
- Never put secret keys in the code.

## Development workflow

- Both Codex and Antigravity must read AGENTS.md and PLAN.md before every task.
- Only one coding agent may modify the project at a time.
- Check Git status before making changes.
- Stop and report unexpected changes or conflicts.
- Present an implementation plan and wait for user approval.
- Do not implement unrequested features.
- Prefer simple, maintainable solutions over unnecessary complexity.
- Explain technical decisions in beginner-friendly language.

## Technology and cost

- Use plain HTML, CSS and JavaScript.
- Avoid frameworks, build tools and external dependencies unless explicitly approved.
- Use only free services within their free usage limits.
- Never enable paid billing or upgrade a service without explicit approval.
- Report potential costs and service limitations before integration.

## Git and GitHub

- Use the existing local Kaizora repository.
- Do not create additional repositories or nested project folders.
- Never commit credentials, personal records or sensitive information.
- Do not commit, push, force-push, reset or delete Git history without user approval.
- Recommend a meaningful commit message after each completed task.
- Ensure compatibility with GitHub Pages, including repository-relative asset paths.

## Security and privacy

- Treat all personal tasks, notes, prayer records and other user data as private.
- Never store personal records in the GitHub repository.
- Never embed confidential API credentials in frontend code.
- Do not treat .gitignore as protection for credentials exposed through deployed JavaScript.
- Firebase integration must use authentication and restrictive database security rules.
- Do not implement Firebase or TMDB integration until separately approved.

## PWA and data management

- Prioritise mobile usability and offline functionality.
- Plan for safe application updates without deleting user data.
- Preserve existing user data when changing storage structures.
- Provide export and import backup functionality before relying on the app for important personal records.
- Never clear application data without explicit confirmation.

## Testing and completion

- Test each implemented feature at mobile screen widths.
- Check for browser console errors.
- Test relevant offline behaviour.
- Provide exact steps for the user to test on their phone.
- Distinguish tests actually performed from tests still pending.
- Do not mark a stage fully complete until the user confirms the required tests.
- Update PLAN.md with changes, test results, known issues and the next task.

### Security, privacy, bug and regression reviews

- For every implementation task, review security/privacy risks, bugs, data integrity and regressions before editing, and review the final diff before reporting completion.
- Check relevant input handling, DOM rendering, credentials, external requests, storage, destructive operations and failure paths. Use only non-sensitive test data.
- Run proportionate checks for affected behaviour and existing behaviour that could break, including applicable responsive, accessibility, console and offline checks. Data changes also require preservation, backup/import and migration checks.
- Give each finding a severity (critical, high, medium or low), explain its impact and fix, and record actual test results and unresolved risks in every review. Distinguish unperformed tests from passing tests.
- Fix findings within the approved scope. Report unresolved findings and blocked checks; do not claim unperformed tests passed.
- Record review results, actual tests, pending tests and known issues in PLAN.md. Do not mark a stage complete before required user confirmation.
- CodeRabbit is not currently part of this workflow. These reviews are mandatory without it and must not introduce paid tools, dependencies, external uploads or additional coding agents without the required approval.

## Scientific integrity

- Prefer peer-reviewed research, systematic reviews and established scientific frameworks.
- Never fabricate studies, references, assessment instruments or scoring thresholds.
- Verify questionnaire licensing and reproduction permissions before implementation.
- Distinguish validated psychological assessments from custom self-reflection questionnaires and behavioural metrics.
- Preserve validated questionnaire wording and scoring methods where authorised.
- Never present a custom score as a clinically validated measurement.
- Never diagnose mental health conditions.
- Distinguish correlation from causation.
- Explain scientific limitations clearly.
- Avoid guilt-based motivation, punitive gamification and misleading psychological conclusions.
- Use transparent rule-based analysis before considering external AI services.
- Keep all assessment results and personal records private.
- Do not transmit sensitive information to external services without explicit approval.
- Apply Assess -> Analyse -> Intervene -> Track -> Adapt where appropriate; do not force psychological assessments into every feature.
- Record source verification, evidence limitations and permissions in RESEARCH.md before relying on scientific claims. Planning documents alone do not establish scientific validity.
