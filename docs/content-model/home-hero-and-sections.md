# Homepage: hero and sections (part A)

Blocks for the homepage design (`Home.dc.html`). Brand/project collections and the card grid and sliders are part B. Dutch only, not localised. Every field has a Dutch hint from `backend/src/api/page/editor-hints.ts` and `backend/src/api/global/editor-hints.ts`, set on boot.

## Page

| Field | Type | Status |
|---|---|---|
| `hero` | dynamic zone, required, max 1: `heros.hero-image` | **built** |
| `blocks` | dynamic zone: adds `sections.intro`, `sections.accordion-image`, `sections.text-image-panel`, `sections.text-background` | **built** |
| `blocks` › `sections.hero` | old hero, kept until pages use `hero` | **planned** removal |

## Components

| Component | Editor name | Fields | Design | Status |
|---|---|---|---|---|
| `heros.hero-image` | Hero met afbeelding | heading (multi-line), text, buttons (max 2, `shared.link`), image, showReviewScore | "Van begroting tot besparing" | **built** |
| `sections.intro` | Introductie met USP's | eyebrow, intro, text, buttons (max 2, `shared.link`), image, usps | "Maak kennis met Samen Duurzaam" | **built** |
| `sections.accordion-image` | Uitklaplijst met afbeelding | heading, image, showReviewScore, items | "Voor ieder een eigen aanpak" | **built** |
| `shared.accordion-item` | Uitklapitem | title, text, link (`shared.link`, optional) | | **built** |
| `sections.text-image-panel` | Tekst en afbeelding in vlak | heading, content (rich text: paragraphs, bold/italic; USPs as a bulleted list), image, imagePosition (left/right), logo, buttons (max 2, `shared.link`) | "NIBE dealer in Leusden" (right), "Frisse lucht" (left) | **built** |
| `sections.text-background` | Tekst op achtergrondafbeelding | heading, text, backgroundImage, button (`shared.link`, optional) | "Gecertificeerd voor bodemwarmtepompen" | **built** |
| `shared.usp` | USP | text (the check icon is fixed in the frontend); used by `sections.intro` | | **built** |
| `shared.review-score` | Reviewscore | score (0–10), count, link (optional) | | **built** |

Only section blocks (what appears in the `blocks` zone) live in `sections.*`; sub-components live in `shared.*`. `sections.text-image` is left free for a future plain text and image block.

Buttons and links are plain `shared.link` (label, URL, new tab). Editors don't pick a style: the button look is set per block in the frontend (e.g. hero and intro: first green, second outline; text on background: underlined text link with arrow).

## Global

| Field | Type | Status |
|---|---|---|
| `reviewScore` | `shared.review-score`, one source for the hero and the accordion block | **built** |

## Migration

`backend/scripts/migrations/review-score/migrate.mjs` sets Global `reviewScore` to 9.6 / 64. It only sends `reviewScore`, other Global fields stay. The homepage content is filled by `backend/scripts/migrations/home/migrate.mjs` (see `page-blocks-cards-sliders.md` for the run order and ledger).

```bash
cd backend
node scripts/migrations/review-score/migrate.mjs --url=<cms url>           # dry run
node scripts/migrations/review-score/migrate.mjs --url=<cms url> --apply   # write + read back
```

| Date | Where | Result | Status |
|---|---|---|---|
| | local | not run yet | **open** |
| | remote (Railway) | not run yet | **open** |
