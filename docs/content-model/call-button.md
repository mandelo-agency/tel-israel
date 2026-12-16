# Call button

Floating "Meteen even bellen?" button, bottom right on every page. Edited by the client's editors.

Single type `call-button` (Dutch only, not localised, no draft/publish). Every field has a Dutch hint for the editor, set from `backend/src/api/call-button/editor-hints.ts` on every boot (Strapi keeps hints in the database, not in schema.json). One file per feature so the parallel nav/footer/call-button PRs don't conflict.

| Field | Type | Status |
|---|---|---|
| `enabled` | boolean, default on | **built** |
| `label` | string, max 40 | **built** |
| `phoneNumber` | string, international format `<leeg>` (used for `tel:`) | **built** |
| `avatar` | image (alt text from the media library) | **built** |

Not in the CMS: the phone icon (`phone-outline` in `AtomIcon`) and the screen-reader label for the avatar ("Toon belknop"), which live in the frontend code.

Open: the same phone number is in the footer. If the footer type gets a phone field, decide which one is the source.

## Migration

`backend/scripts/migrations/call-button/migrate.mjs` fills the single entry with the design's content and uploads `assets/avatar.png` once. Shared helpers and options: `backend/scripts/migrations/_lib/README.md`.

```bash
cd backend
node scripts/migrations/call-button/migrate.mjs --url=<cms url>           # dry run
node scripts/migrations/call-button/migrate.mjs --url=<cms url> --apply   # write + read back
```

| Date | Where | Result | Status |
|---|---|---|---|
| 2026-12-16 | local (sqlite copy, port 1357) | entries 0 → 1, avatar files 0 → 1; re-run unchanged, no duplicate upload; hints visible in admin edit view | **built** |
| 2026-12-16 | remote (Railway, main df675a6) | entries 0 → 1, avatar files 0 → 1 (on the Spaces CDN); re-run unchanged, no duplicate upload; API read-back OK. Hints in the admin not checked (needs an admin login) | **built** |
