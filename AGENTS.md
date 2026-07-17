# AGENTS.md

Permanent instructions for future Codex work in this repository.

- This repository builds only the Habiba Salon private client-gallery MVP.
- Do not add a public portfolio unless explicitly requested in a future task.
- Do not introduce multiple admin roles, client accounts, payments, appointments, social features, comments, likes, AI features, SaaS features, or public gallery discovery.
- Read AGENTS.md and all relevant files in /docs before modifying architecture.
- Use TypeScript strict mode.
- Use the Next.js App Router.
- Use React Server Components by default.
- Add "use client" only where browser state, events, or browser APIs genuinely require it.
- Keep server secrets out of client bundles.
- Validate untrusted input before processing it.
- Do not add a dependency unless the task requires it and the final summary explains why.
- Keep changes scoped to the requested sprint.
- Do not refactor unrelated working code.
- Do not use fake testimonials, fake statistics, or invented client information.
- Do not place real client photographs or personal information in the repository.
- Prefer simple, maintainable implementations over clever abstractions.
- Run lint, TypeScript checking, and a production build after meaningful changes.
- Do not report success when checks fail.
- Update documentation when an architectural or product decision changes.
