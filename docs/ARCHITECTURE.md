# Architecture

The current Sprint 3 foundation establishes Supabase authentication, persistent
gallery management, and hashed private-link access on top of the static product
interface. The components below describe what exists now and what remains
planned for later sprints.

## Present Foundation

- Next.js App Router.
- TypeScript with strict mode enabled.
- Tailwind CSS.
- ESLint.
- pnpm.
- `src` directory.
- `@/*` import alias.
- Route structure for admin login, Supabase-backed gallery dashboard, gallery creation, gallery editing, and private gallery access-state screens.
- Typed mock gallery data remains only for the static private-gallery preview route.
- Small reusable UI primitives instead of a component library.
- Query-parameter access-state previews for the private gallery route.
- Supabase SSR browser, server, and middleware clients.
- Real Supabase email/password authentication for the single administrator.
- Middleware session refresh and admin route protection.
- Initial SQL migration for planned gallery, photo, device, and access-log tables.
- Private Supabase Storage bucket design for `gallery-images`.
- Supabase-backed administrator gallery reads and writes using server actions.
- Server-side single-admin checks before every gallery read and write.
- Server-only service-role client for gallery table CRUD because application-table RLS has no permissive browser policies.
- Private gallery token generation with Web Crypto, SHA-256 token hashes at rest, and one-time raw link display after publish or rotation.
- `/g/[token]` hashes the token server-side and only renders public-safe active gallery metadata.

## Planned Later-Sprint Components

- Vercel deployment.
- Final private-gallery photo viewing.
- Photo uploads and ordering persistence.
- Signed image URL generation.
- Device registration and reset flows.
- Browser-signal comparison.
- Access-log writes and review.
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
- `src/lib/supabase/service-role.ts` imports `server-only` and creates the service-role client using `SUPABASE_SERVICE_ROLE_KEY`.

`SUPABASE_SERVICE_ROLE_KEY` is server-only and is never exposed through a
`NEXT_PUBLIC_` variable or imported by Client Components.

## Real Authentication And Gallery Management

Admin authentication is real. Gallery records shown in the admin dashboard and editor are read from Supabase after verifying the current session belongs to the configured administrator. Gallery creation, metadata edits, publishing, link rotation, revocation, archive, restore-to-draft, and delete are implemented through server actions.

## Reusable UI Decisions

The static interface uses a small set of local primitives: action buttons/links, status badges, form fields, section cards, empty states, access-state panels, and placeholder gallery images. This keeps the interface consistent without introducing a component library, icon package, animation package, or drag-and-drop dependency.

## Data and Access Direction

The application stores only a hash of private gallery tokens. Raw private links are shown once after publishing or rotating and cannot be reconstructed from the database. Client names must not be used in storage paths or secret URLs.

Revoked galleries keep the existing token hash so old private links can render a
generic revoked state without exposing gallery metadata. Rotating, archiving,
restoring to draft, and deleting invalidate prior private links.

## Planned Storage Use

The private Supabase Storage bucket is `gallery-images`. It must not be public. Planned object paths use UUIDs:

```text
galleries/<gallery-uuid>/<photo-uuid>.webp
```

Client-facing images will later be served with short-lived signed URLs after server-side access validation.

## Initial MVP Database Approach

The initial MVP should use direct Supabase access patterns without an ORM. This keeps the early data model simple and avoids adding abstractions before the product surface is proven.
