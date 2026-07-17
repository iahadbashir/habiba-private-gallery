# Architecture

Sprint 0 establishes the repository and application foundation only. The components below describe the planned lean architecture for later sprints unless explicitly marked as already present.

## Present Foundation

- Next.js App Router.
- TypeScript with strict mode enabled.
- Tailwind CSS.
- ESLint.
- pnpm.
- `src` directory.
- `@/*` import alias.

## Planned Later-Sprint Components

- Supabase Auth for one administrator.
- Supabase Postgres for gallery records and access state.
- Supabase private Storage for image files.
- Zod for boundary validation.
- Vercel deployment.
- Server-side access validation for private gallery links.
- Short-lived image access instead of public image URLs.
- No ORM in the initial MVP.

## Application Shape

The application should keep the client-facing gallery, administrator workflows, and server-side validation clearly separated. Server components should be the default. Client components should be introduced only where browser state, events, or browser APIs are required.

## Data and Access Direction

Later sprints should store only a hash of private gallery tokens, validate gallery access on the server, and keep images in private storage. Client names must not be used in storage paths or secret URLs.

## Initial MVP Database Approach

The initial MVP should use direct Supabase access patterns without an ORM. This keeps the early data model simple and avoids adding abstractions before the product surface is proven.
