# Brand (Merk)

Status: backend **built** (schema + seed script, verified on local). Remote: **planned** (after merge). Frontend: **planned** (phase 2). Merken & Certificering page: **open**.

Collection type `brand` (API `/api/brands`), Dutch only, no draft/publish. Filled once by the editor, then picked in the **Merken-slider** block (`sections.brand-slider`) and later on the Merken & Certificering page. Hints in the admin from `backend/src/api/brand/editor-hints.ts`.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | string, required, unique | On the card when there's no logo. The migration finds brands by it. |
| `logo` | image, optional | White logo on the photo (only Weheat has one in the design). |
| `photo` | image, required | Card background, also on top of the popup. |
| `title` | string, required | Popup heading (same as the name in the design). |
| `text` | text, required | Popup body. |

Not in the CMS: the per-brand photo focus point from the design (`object-position`); the frontend centres the photo. Add a field only if an editor needs it.

## Migration ledger

`backend/scripts/migrations/brand/migrate.mjs` (on `_lib` `migrateCollection`): 4 brands (Mark AIRSTREAM, Weheat, M-TEC, Mitsubishi Electric), 5 images from the homepage design.

| Date | Where | Result |
| --- | --- | --- |
| 2026-12-16 | local (fresh sqlite, port 1358) | dry run: 4 create; apply: entries 0 → 4, media 0 → 5, read-back OK; re-run: 4 unchanged, 4 → 4, 5 → 5; a changed title was updated back. |
