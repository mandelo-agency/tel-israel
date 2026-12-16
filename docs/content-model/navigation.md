# Navigation: content model

Status: **built** (backend, content on remote). Frontend: **planned**.

## Model

Single type `navigation` (API `/api/navigation`), not localized (the site is Dutch only), no draft/publish. Edited by the site editor.

Every field has a short Dutch hint in the admin. Strapi keeps these in the content-manager configuration in the database, so the hint map in `backend/src/api/navigation/editor-hints.ts` is written on every boot by the shared `src/utils/editor-hints.ts` (`setEditorHints` in `src/index.ts`).

| Field | Type | Notes |
| --- | --- | --- |
| `logo` | image, required | Logo at the left of the bar. |
| `items` | dynamic zone: `shared.link`, `navigation.dropdown` | Menu items, in order. |
| `secondaryButton` | `shared.link` | Outline button ("Werken bij"). |
| `primaryButton` | `shared.link` | Green button ("Offerte aanvragen"). |

Components:

- **Link** (`shared.link`, reusable, also for other features): `label`, `url` (path like `/projecten` or full URL), both required; `openInNewTab` (default off, only for external sites).
- **Dropdown with cards** (`navigation.dropdown`): `label`, `cardStyle` (`Product`: cut-out image on a grey card, used by Installaties; `Photo`: full photo with a tag, used by Voor wie), `cards` (repeatable Dropdown card).
- **Dropdown card** (`navigation.dropdown-card`): `title` (multi-line; a new line is kept), `url`, `image` (required), `tag` (Photo cards only).

Not in the CMS: the "Menu" label of the compact bar (frontend translation). Open: a vacancy count badge on "Werken bij" (left out until there's a vacancies collection).

## Localisation

Not localized: Dutch only, one entry.

## Migration ledger

| Script | What | Status |
| --- | --- | --- |
| `backend/scripts/migrations/navigation/migrate.mjs` (on the shared `_lib/strapi-migration.mjs`) | Uploads 9 images from the design, writes the single Dutch entry (5 items: 2 dropdowns of 4 cards, 3 links; 2 buttons). Dry run by default, `--apply` to write (`--url=<cms url>`), reads back and checks. Re-running updates, no duplicates. | Local: run twice, 9 files, 1 entry, read-back OK. Remote (Railway, 2026-12-16): run 1 created the entry, media 0 → 9, read-back OK; run 2 unchanged, entries 1 → 1, media 9 → 9. API checked with the token: 5 items, 8 cards with CDN images, 2 buttons. Editor hints on remote: not checked (admin needs a sign-in). |

The design links most cards to `#`. The migration uses these paths as a starting point, for the editor to change: `/installaties/{aquathermie,warmtepompen,boilers,airconditioning}`, `/voor-wie/{projectontwikkelaars,woningcorporaties,aannemers,particulieren}`, `/projecten`, `/blog`, `/over-ons`, `/werken-bij`, `/contact`.
