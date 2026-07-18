# Habiba Private Gallery

Private client-gallery application for Habiba Salon.

## Local Development Requirements

- Node.js 22.
- pnpm version defined by the `packageManager` field in `package.json`.
- Run `nvm use` before installing or starting the application.

## Supabase Requirement

The current implementation connects real single-administrator authentication,
Supabase-backed gallery records, and hashed private-link access. Photo uploads,
real photo display, signed image URLs, device locking, and access logs remain
planned for later sprints.

Create a Supabase project before running authenticated admin routes locally.

## Environment Setup

Copy the example environment file:

```bash
cp .env.example .env.local
```

Set these values in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAIL=
```

The service-role key is required for server-only gallery CRUD and private-link
lookup because application-table RLS does not expose browser policies. Do not
expose it through any `NEXT_PUBLIC_` variable. `ADMIN_EMAIL` is optional but
recommended; when set, only that Supabase Auth email is allowed to access admin
routes.

## Administrator Setup

Create exactly one administrator manually in Supabase Auth using email/password. There is no public signup, social login, password recovery, magic-link flow, client account flow, or multiple-admin role system in this application.

## Database Setup

Run the SQL migration in `supabase/migrations/20260718000100_initial_private_gallery_schema.sql` through the Supabase SQL editor or the Supabase CLI.

The migration creates the planned MVP tables, enables Row Level Security, and creates the private `gallery-images` storage bucket if it does not already exist.

## Start The App

```bash
nvm use
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

- `/admin/login` renders the admin sign-in form.
- `/admin` redirects to `/admin/login` when signed out.
- Publishing or rotating a gallery shows the raw private link once.
- `/g/[token]` hashes and validates private links server-side.
- Signing out from the admin shell returns to `/admin/login`.

## Still Unimplemented

- Photo uploads.
- Real photo display.
- Signed image URLs.
- Photo ordering persistence.
- Device registration and locking.
- Browser-signal comparison.
- Access logs.
