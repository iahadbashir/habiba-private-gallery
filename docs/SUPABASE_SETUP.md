# Supabase Setup

Use these steps to configure the Supabase foundation. Do not commit real
credentials.

## 1. Create Supabase Project

Create a Supabase project for the Habiba Private Gallery application.

## 2. Locate Project URL And Anon Key

In the Supabase dashboard, find:

- Project URL.
- Public anon key.
- Service-role key.

The service-role key must stay server-only and must never be exposed through a `NEXT_PUBLIC_` variable.

## 3. Create `.env.local`

Copy the example file:

```bash
cp .env.example .env.local
```

Fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAIL=
```

`ADMIN_EMAIL` is optional but recommended. When set, authenticated users whose email does not match are signed out and denied admin access.

## 4. Manually Create The Single Admin User

In Supabase Auth, manually create the administrator with email/password.

Do not enable public signup for this application. Do not create client accounts or multiple admin roles.

## 5. Configure `ADMIN_EMAIL`

Set `ADMIN_EMAIL` to the manually created administrator email. Do not use a hardcoded real email address in source code.

## 6. Run The SQL Migration

Run `supabase/migrations/20260718000100_initial_private_gallery_schema.sql` through the Supabase SQL editor or the Supabase CLI.

The migration creates:

- `galleries`
- `gallery_photos`
- `gallery_devices`
- `access_logs`
- `gallery-images` private storage bucket

## 7. Confirm Private Bucket

Confirm the `gallery-images` bucket exists and is not public.

Planned object path format:

```text
galleries/<gallery-uuid>/<photo-uuid>.webp
```

Do not place client names in object paths.

## 8. Start The App

```bash
nvm use
pnpm install
pnpm dev
```

## 9. Test Login

Visit `/admin/login` and sign in with the manually created admin credentials.

Successful login should redirect to `/admin`.

## 10. Test Unauthorized Redirect

Open `/admin` in a signed-out browser session.

The application should redirect to `/admin/login`.

## 11. Test Sign Out

Use the POST-based sign-out button in the admin shell.

The application should clear the session and redirect to `/admin/login`.

## 12. Current Sprint Boundaries

Implemented gallery management uses `SUPABASE_SERVICE_ROLE_KEY` only on the
server. The service-role key must not use a `NEXT_PUBLIC_` prefix.

These remain unimplemented:

- Photo uploads.
- Real photo display.
- Signed image URLs.
- Photo ordering persistence.
- Device registration and locking.
- Browser-signal comparison.
- Access logs.
