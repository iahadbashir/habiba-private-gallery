# Architecture

Sprint 2 establishes Supabase authentication and the initial database/storage foundation on top of the static product interface. The components below describe what exists now and what remains planned for later sprints.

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
- Supabase SSR browser, server, and middleware clients.
- Real Supabase email/password authentication for the single administrator.
- Middleware session refresh and admin route protection.
- Initial SQL migration for planned gallery, photo, device, and access-log tables.
- Private Supabase Storage bucket design for `gallery-images`.

## Planned Later-Sprint Components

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

## Sprint 2 Route Protection

- `/admin/login` is public but redirects authenticated administrators to `/admin`.
- `/admin`, `/admin/galleries/new`, and `/admin/galleries/[galleryId]` require a valid Supabase session.
- If `ADMIN_EMAIL` is configured, the authenticated user email must match it server-side.
- `/`, `/g/[token]`, and private-gallery access-state previews remain public.

Middleware refreshes the Supabase session, protects admin routes, and avoids static assets. It does not implement gallery access business logic.

## Supabase Client Structure

- `src/lib/supabase/client.ts` creates the browser client using only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- `src/lib/supabase/server.ts` creates the server client and integrates with Next.js cookies.
- `src/lib/supabase/middleware.ts` refreshes sessions, redirects unauthenticated admin access, and redirects authenticated administrators away from the login route.

`SUPABASE_SERVICE_ROLE_KEY` is present only as a server-only setup variable for future tasks and is not used by browser code.

## Real Authentication, Mocked Galleries

Admin authentication is real in Sprint 2. Gallery records shown in the admin dashboard and editor are still typed mock data from `src/data/mock-galleries.ts`; gallery CRUD and uploads are not connected to Supabase yet.

## Reusable UI Decisions

The static interface uses a small set of local primitives: action buttons/links, status badges, form fields, section cards, empty states, access-state panels, and placeholder gallery images. This keeps the interface consistent without introducing a component library, icon package, animation package, or drag-and-drop dependency.

## Data and Access Direction

Later sprints should store only a hash of private gallery tokens, validate gallery access on the server, and keep images in private storage. Client names must not be used in storage paths or secret URLs.

## Planned Storage Use

The private Supabase Storage bucket is `gallery-images`. It must not be public. Planned object paths use UUIDs:

```text
galleries/<gallery-uuid>/<photo-uuid>.webp
```

Client-facing images will later be served with short-lived signed URLs after server-side access validation.

## Initial MVP Database Approach

The initial MVP should use direct Supabase access patterns without an ORM. This keeps the early data model simple and avoids adding abstractions before the product surface is proven.
