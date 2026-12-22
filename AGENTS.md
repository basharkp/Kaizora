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
