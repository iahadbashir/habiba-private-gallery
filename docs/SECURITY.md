# Security

## Principles

- Private links use high-entropy random tokens.
- Only a hash of the private token will be stored.
- Gallery access is checked server-side.
- Images remain in private storage.
- Client names must not appear in storage paths or secret URLs.
- Admin routes require authentication.
- Secrets must never be exposed through public environment variables.
- Gallery pages must use `noindex`.
- Device locking is deterrence/access control, not perfect hardware identification.
- An administrator reset mechanism is required.
- Screenshot prevention cannot be guaranteed.
- Avoid unnecessary collection of personal information.
- No real client data should be used during development.

## Token Handling

Private gallery tokens should be generated with sufficient randomness and shown only when needed for client sharing. The database should store a hash of the token, not the raw token.

## Image Access

Gallery images should stay in private storage. Public buckets and permanent public image URLs should not be used for private client photographs.

## Privacy

Development and testing must avoid real client photographs, real client names, and personal information. Storage keys, URLs, logs, fixtures, and screenshots should be reviewed with this boundary in mind.

## Single Administrator

Sprint 2 supports one administrator through Supabase Auth. The admin user is created manually in Supabase; there is no public registration route. When `ADMIN_EMAIL` is configured, the authenticated user email is compared server-side and non-matching users are signed out and denied admin access.

## Environment Variable Boundaries

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may be used by browser and server Supabase clients.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only and must never be exposed with a `NEXT_PUBLIC_` prefix.
- Environment variables must not be logged.
- Missing Supabase public configuration should produce a clear development-time configuration message.

## Session Cookies

Supabase SSR middleware refreshes authentication sessions and writes updated cookies through the response. Sign-out uses a POST-based server action, clears the Supabase session, and redirects to `/admin/login`.

## RLS Posture

The initial migration enables Row Level Security on all application tables. It does not create permissive public policies and does not allow anonymous reads of gallery metadata. Server-side CRUD policies for gallery management will be completed when persistent gallery management is implemented.

## Private Storage

The planned `gallery-images` bucket is private. Object paths must not include client names, and client-facing image delivery will use short-lived signed URLs after server-side access validation.

## Public Gallery Access

The `/g/[token]` interface remains a public static mock route in Sprint 2. Real private-token validation, device checks, and image access are intentionally unimplemented until later sprints.
