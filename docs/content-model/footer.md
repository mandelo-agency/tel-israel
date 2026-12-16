# Footer: content model

Status: **built** (backend). Frontend: **planned**.

## Model

Single type `footer` (API `/api/footer`), not localized (the site is Dutch only), no draft/publish. Edited by the site editor.

Every field has a short Dutch hint in the admin. Strapi keeps these in the content-manager configuration in the database, so the hint map in `backend/src/api/footer/editor-hints.ts` is written on every boot by the shared `src/utils/editor-hints.ts` (`setEditorHints` in `src/index.ts`).

| Field | Type | Notes |
| --- | --- | --- |
| `logo` | image | Logo mark at the top left. |
| `address` | text | Visiting address; a new line is kept. |
| `phone` | string | As shown, e.g. `<leeg>`. The frontend builds the `tel:` link. |
| `email` | email | Shown under the phone number, `mailto:` link. |
| `socialLinks` | repeatable Social link | Round icons under the contact details. |
| `linkColumns` | repeatable Link column, max 2 | "Ontdek" and "Installaties". |
| `vacancyCard` | Vacancy card | White card on the right. |
| `certificationLogos` | images (multiple) | Techniek Nederland, InstallQ. Alt text from the Media Library. |
| `copyrightName` | string | "Samen Duurzaam BV". The frontend renders `© {current year} {copyrightName}`. |
| `legalLinks` | repeatable `shared.link` | Bottom right: terms, privacy, cookies. |

Components:

- **Link** (`shared.link`, reused from navigation): `label`, `url`, `openInNewTab`. All footer links are on-site, so `openInNewTab` is off.
- **Link column** (`footer.link-column`): `heading`, `links` (repeatable `shared.link`).
- **Social link** (`footer.social-link`): `platform` (facebook, linkedin, instagram, youtube, x; picks the icon), `url`. Socials always open in a new tab (frontend).
- **Vacancy card** (`footer.vacancy-card`): `image` (required), `title` (multi-line), `link` (`shared.link`).

Not in the CMS: the "Naar boven" button (frontend translation).

## Localisation

Not localized: Dutch only, one entry.

## Migration ledger

| Script | What | Status |
| --- | --- | --- |
| `backend/scripts/migrations/footer/migrate.mjs` (on the shared `_lib/strapi-migration.mjs`) | Uploads 4 images from the design (logo, 2 certification logos, vacancy photo), writes the single Dutch entry (2 columns with 5 + 6 links, 2 socials, vacancy card, 3 legal links). Dry run by default, `--apply` to write (`--url=<cms url>`), reads back and checks. Re-running updates, no duplicates. | Local: run twice, 4 files, 1 entry, read-back OK. Remote (Railway, 2026-12-16): applied, entries 0 → 1, media 0 → 4, read-back OK; second run unchanged (1 → 1, 4 → 4). Editor hints on remote: written on boot, not checked in the remote admin yet. |

The design links most items to `#`. The migration uses these paths as a starting point, for the editor to change: `/projecten`, `/blog`, `/over-ons`, `/werken-bij`, `/contact`, `/aquathermie`, `/warmtepomp`, `/boilers`, `/airconditioning`, `/wtw-installaties`, `/merken-en-certificering`, `/algemene-voorwaarden`, `/privacy-statement`, `/cookiesbeleid`. Social URLs are `#` until the editor fills in the real profiles.
