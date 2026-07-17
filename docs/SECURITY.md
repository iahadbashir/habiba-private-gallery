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
