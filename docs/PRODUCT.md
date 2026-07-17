# Product

## Problem

Habiba Salon needs a private way to share curated client photographs after a service or shoot without making those photographs public or creating a broad social-gallery product.

The application will help a salon administrator assemble a selected set of photographs for one client, place them in a deliberate order, and send a private link that is difficult to guess.

## Administrator Workflow

1. Sign in as the single salon administrator.
2. Create a private gallery for a client.
3. Upload selected photographs.
4. Manually order the photographs.
5. Generate or copy an unguessable private link.
6. Send the link to the client through WhatsApp.
7. Reset the registered client device when needed.
8. Revoke gallery access when needed.

Authentication, uploads, persistent gallery management, device registration, and revocation are planned for later sprints and are not implemented in Sprint 1. Sprint 1 provides static interface previews only.

## Client Workflow

1. Open the private gallery link on a browser or device.
2. If no device has been approved for that gallery, the first approved browser/device receives access.
3. Return from the same browser/device to view the gallery again.
4. If opening from another device after registration, access is blocked until the administrator resets the registered device.

The final client interface is planned as a clean, mobile-first vertical scrolling experience.

## Sprint 1 Static Prototype

Sprint 1 adds static routes for the administrator and client experiences:

- `/admin/login`
- `/admin`
- `/admin/galleries/new`
- `/admin/galleries/[galleryId]`
- `/g/[token]`

These routes use typed demonstration data only. They establish the product flow, visual direction, empty states, and access-state screens before authentication, Supabase, uploads, persistence, or device locking are connected.

## MVP Boundaries

The MVP is a private client-photo-gallery system for Habiba Salon. It is focused on one administrator, manually curated galleries, private links, private image storage, and device-based access deterrence.

## Curated Private Gallery

A curated private gallery is a selected, manually ordered group of client photographs shared through an unguessable private link. It is not a public album, social feed, portfolio, or marketing page.

## Non-Goals

- Public portfolio pages.
- Multiple admin roles.
- Client accounts.
- Payments.
- Appointments.
- Social features.
- Comments, likes, or public discovery.
- AI features.
- SaaS tenant features.
- Fake testimonials, statistics, or invented client information.

## Remaining Unimplemented Behavior

- Real authentication.
- Supabase configuration.
- Database persistence.
- Private storage.
- Real image uploads.
- Real private-link generation.
- Server-side access validation.
- Device locking.
- Revocation, archive, or delete persistence.
- Real WhatsApp number configuration.

## Screenshot Limitation

Screenshots, screen recording, external cameras, and browser-level capture tools can never be completely prevented. The product can use deterrence and access control, but it must not claim perfect screenshot prevention.
