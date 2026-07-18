# Sprints

## 1. Foundation

Objective: Create the production-oriented repository and application foundation.

Deliverable: A Next.js App Router project with TypeScript, Tailwind CSS, ESLint, pnpm, repository instructions, product documentation, security documentation, sprint roadmap, generic metadata, and a restrained project-status screen.

Explicitly excluded: Authentication, Supabase, uploads, gallery management, device locking, admin routes, gallery routes, deployment, and the final interface.

Completion checks: Lint passes, TypeScript checking passes, production build passes, strict mode is enabled, App Router is used, Tailwind renders, no secrets are committed, and no unnecessary dependencies are added.

## 2. Static Product Interface

Objective: Define the static visual structure for the future administrator and client experiences.

Deliverable: Static, non-functional screens or components that establish layout, tone, empty states, route structure, reusable interface primitives, typed mock gallery data, admin workflow previews, client gallery previews, and access-state screens without backend integration.

Explicitly excluded: Real authentication, persistent gallery records, uploads, private links, and device locking.

Completion checks: Screens are accessible, responsive, honest about non-functional state, contain no fake client data or invented claims, use no new dependencies, keep admin and gallery routes noindexed, pass lint, pass TypeScript checking, and pass production build.

Sprint 1 prototype status: implemented as static UI only. It includes `/admin/login`, `/admin`, `/admin/galleries/new`, `/admin/galleries/[galleryId]`, and `/g/[token]`, with mock access previews at `/g/demo-token?state=blocked`, `/g/demo-token?state=expired`, `/g/demo-token?state=revoked`, and `/g/demo-token?state=unavailable`. No Sprint 2 or later backend work is complete.

## 3. Supabase Foundation

Objective: Add the backend foundation for authentication, database records, private storage, and environment configuration.

Deliverable: Supabase project wiring, server-side helpers, schema migration, private storage setup guidance, protected admin routes, single-admin authentication, and secure environment documentation.

Explicitly excluded: Full gallery management, production uploads, final device locking, and deployment.

Completion checks: Secrets stay server-side, public environment variables contain no secrets, admin auth path is protected, and database/storage assumptions are documented.

Sprint 2 status: complete when lint, TypeScript checking, and production build pass. Admin authentication is real, while gallery records remain mocked. Gallery CRUD, uploads, private-link access, and device locking are not complete.

## 4. Working Gallery Management

Objective: Allow the administrator to create, view, update, revoke, and reset private gallery records.

Deliverable: Authenticated admin workflows for gallery metadata, private token creation, link rotation, revocation, archive, restore-to-draft, delete, and public token validation.

Explicitly excluded: Photo uploads, real photo display, signed image URLs, photo ordering persistence, device registration and locking, browser-signal comparison, and access logs.

Completion checks: Server-side validation is in place, untrusted input is checked, private tokens are hashed at rest, and revoked galleries cannot be accessed.

Working gallery management status: admin gallery records are Supabase-backed. The administrator can view current galleries, create drafts, edit metadata, publish and rotate one-time private links, revoke access, archive records, restore archived records to draft, and delete records. `/g/[token]` validates hashed tokens server-side and renders only active public-safe metadata. Photo uploads, real photo display, signed image URLs, photo ordering persistence, device registration and locking, browser-signal comparison, and access logs remain outside this implementation.

## 5. Photo Upload and Ordering

Objective: Add private image upload and manual ordering for galleries.

Deliverable: Admin upload flow, private storage writes, image ordering controls, and server-side image access rules.

Explicitly excluded: Public storage, client names in storage paths, bulk social-gallery features, and AI processing.

Completion checks: Images remain private, order persists correctly, uploads validate file type and size, and no real client photographs are committed.

## 6. Private-Device Access

Objective: Implement private-link access with first approved browser/device registration and blocking for other devices.

Deliverable: Server-side gallery access validation, device registration state, returning-device access, alternate-device blocking, and administrator reset support.

Explicitly excluded: Claims of perfect identity, biometric/device fingerprint certainty, and guaranteed screenshot prevention.

Completion checks: First approved access is registered, returning access works, another device is blocked, reset allows a new approval path, and all checks run server-side.

## 7. Hardening, Testing, and Deployment

Objective: Prepare the MVP for production use.

Deliverable: Focused tests, error handling, security review, deployment configuration, production build validation, and operational documentation.

Explicitly excluded: New product scope beyond the private-gallery MVP.

Completion checks: Lint, TypeScript, build, and relevant tests pass; deployment configuration is reviewed; private galleries use noindex; and unresolved risks are documented.
