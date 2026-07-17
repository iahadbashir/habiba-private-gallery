# Architecture

Sprint 1 establishes the static product interface on top of the repository foundation. The components below describe what exists now and what remains planned for later sprints.

## Present Foundation

- Next.js App Router.
- TypeScript with strict mode enabled.
- Tailwind CSS.
- ESLint.
- pnpm.
- `src` directory.
- `@/*` import alias.
- Static route structure for admin login, admin gallery dashboard, gallery creation, gallery editing, and private gallery viewing.
- Typed mock gallery data in `src/data/mock-galleries.ts`.
- Small reusable UI primitives instead of a component library.
- Query-parameter access-state previews for the private gallery route.

## Planned Later-Sprint Components

- Supabase Auth for one administrator.
- Supabase Postgres for gallery records and access state.
- Supabase private Storage for image files.
- Zod for boundary validation.
- Vercel deployment.
- Server-side access validation for private gallery links.
- Short-lived image access instead of public image URLs.
- No ORM in the initial MVP.
- Configured Habiba Salon WhatsApp support number.

## Application Shape

The application should keep the client-facing gallery, administrator workflows, and server-side validation clearly separated. Server components should be the default. Client components should be introduced only where browser state, events, or browser APIs are required.

## Sprint 1 Route Structure

- `/admin/login`: static authorized-administration login preview.
- `/admin`: static gallery dashboard.
- `/admin/galleries/new`: static create-gallery form.
- `/admin/galleries/[galleryId]`: static gallery editor using mock identifiers.
- `/g/[token]`: static private gallery viewer with access-state previews.

The admin workspace uses a route group so the shared admin shell does not wrap the login page. Admin and private gallery routes set `noindex` metadata.

## Reusable UI Decisions

The static interface uses a small set of local primitives: action buttons/links, status badges, form fields, section cards, empty states, access-state panels, and placeholder gallery images. This keeps the interface consistent without introducing a component library, icon package, animation package, or drag-and-drop dependency.

## Data and Access Direction

Later sprints should store only a hash of private gallery tokens, validate gallery access on the server, and keep images in private storage. Client names must not be used in storage paths or secret URLs.

## Initial MVP Database Approach

The initial MVP should use direct Supabase access patterns without an ORM. This keeps the early data model simple and avoids adding abstractions before the product surface is proven.
