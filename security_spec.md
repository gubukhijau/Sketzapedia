# SKETZAPEDIA Security Specification

## Data Invariants
1. Public visitors can only read published documents (`isPublished == true`, `status == 'published'`, or `isVisible == true`).
2. Only verified Google-authenticated administrators (`email == 'tutorial.cs4@gmail.com'` with `email_verified == true` or registered in `/admins/{uid}`) may create, update, or delete CMS collections.
3. Contact messages (`/contact_messages/{id}`) are strictly create-only for public visitors with validated email/length bounds and readable/deletable exclusively by admins.
4. User business drafts (quotations, invoices, event budgets) stay exclusively in browser IndexedDB and are never uploaded to Firestore.
5. Article and legal page HTML is sanitized using DOMPurify before rendering.
6. Document IDs are restricted to `^[a-zA-Z0-9_-]+$` up to 128 characters.

## Verification Checklist
- Default-deny catch-all block at root of `firestore.rules`.
- No unauthenticated or blanket signed-in writes to CMS data.
- No fake AdSense Publisher IDs or hardcoded admin passwords.
- Rate limiting enabled on `/api/*` endpoints.
- Dynamic `sitemap.xml`, `robots.txt`, and `ads.txt` served safely without exposing internal routes.
