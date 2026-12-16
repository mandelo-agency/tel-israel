# Project

Status: backend **built** (schema + seed script, verified on local). Remote: **planned** (after merge). Frontend: **planned** (phase 2). Projecten page and project detail: **open** (fields get added then).

Collection type `project` (API `/api/projects`), Dutch only, draft & publish on (it gets a detail page later). Picked in the **Projecten-slider** block (`sections.project-slider`). Hints from `backend/src/api/project/editor-hints.ts`. Kept minimal on purpose: only what the card shows.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | string, required | Card title. |
| `slug` | uid from title, required | For `/projecten/<slug>` later. The migration finds projects by it. |
| `year` | integer, required | Label on the photo. |
| `image` | image, required | Square photo. |

## Migration ledger

`backend/scripts/migrations/project/migrate.mjs` (on `_lib` `migrateCollection`, `publish: true`): the 3 projects from the homepage design, all 2026, 3 images.

| Date | Where | Result |
| --- | --- | --- |
| 2026-12-16 | local (fresh sqlite, port 1358) | dry run: 3 create; apply: entries 0 → 3 (published), media 0 → 3, read-back OK; re-run: 3 unchanged, 3 → 3, 3 → 3. |
