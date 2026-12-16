# Page blocks: Kaarten-grid, Merken-slider, Projecten-slider

Status: backend **built** (verified on local). Frontend: **planned** (phase 2). Homepage content: **built** on local (`backend/scripts/migrations/home/migrate.mjs`), remote **planned**.

Added to the Page `blocks` dynamic zone. Hints from `backend/src/api/page/editor-hints.ts`.

| Block | Fields | Design |
| --- | --- | --- |
| **Kaarten-grid** `sections.card-grid` | `heading` (required), `cards` (repeatable `shared.card`, min 1) | "Onze installaties" |
| **Merken-slider** `sections.brand-slider` | `heading` (required), `brands` (relation to Merk, in order), `button` (`shared.link`, optional) | "Merken waarmee we werken", popup per brand |
| **Projecten-slider** `sections.project-slider` | `heading` (required), `button` (`shared.link`, optional), `projects` (relation to Project, in order) | "Onze installaties in de praktijk" |

**Kaart** `shared.card`: `image` (required), `title` (required), `text`, `url` (optional, the whole card links). `url` is a plain field like `navigation.dropdown-card`, not `shared.link`: the card has no visible link text, and `shared.link` requires a label.

Buttons use `shared.link` (label, url, openInNewTab). The outline style is fixed per block in the frontend. If a shared button component with a style field lands, switching to it is an additive change.

Verified on local: one page with all three blocks plus a second Merken-slider and a second page reusing the same brands; all relations kept, in order, populated with media.

## Homepage migration

`backend/scripts/migrations/home/migrate.mjs` finds or creates the Page with slug `home` and publishes it: title, SEO, hero (`heros.hero-image`) and the blocks in the design's order: intro, accordion-image, text-image-panel (NIBE, right), card-grid, brand-slider, text-image-panel (Frisse lucht, left), text-background, project-slider. Texts copied from `Home.dc.html`, NIBE checks as a bulleted list in rich text. Run it after review-score, brand and project (see `_lib/README.md`). `hero` and `blocks` are replaced as a whole on every apply.

The installaties images are the same files the navigation migration uploaded, so the script reuses their Media Library names. Links that point to `#` or to other design pages use the navigation paths (`/installaties/…`, `/voor-wie/…`, `/over-ons`, `/werken-bij`, `/contact`, `/projecten`) and the footer paths for `/merken-en-certificering` and `/wtw-installaties`. Open: navigation uses `/installaties/aquathermie`, the footer `/aquathermie`; the editor picks one when those pages exist.

| Date | Where | Result |
| --- | --- | --- |
| 2026-12-16 | local (fresh sqlite, after review-score, brand, project) | before seeds: stops with "run the brand and project migrations first"; dry run: create, 11 uploads; apply: entries 0 → 1 (published), media 0 → 11, read-back OK; re-apply: unchanged, 1 → 1, 11 → 11. |
| | remote (Railway) | not run (main session) |
