# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Read [AGENTS.md](AGENTS.md) first: it is the canonical instruction set and names the skills in `.agents/skills/` that must be read before backend schema work, UI/motion work, and before reporting anything as done.

## Commands

There is no root-level build or test runner; the root `package.json` only provides `npm run setup`. Backend and frontend each have their own `node_modules`.

```bash
# Fresh clone: install both apps, then generate backend/.env and frontend/.env.local (idempotent)
cd backend && npm install && cd ../frontend && npm install && cd ..
npm run setup
```

**Backend (Strapi 5, `backend/`)**
```bash
npm run develop        # Strapi admin + API at http://localhost:1337/admin (autoReload)
npm run start          # same, without autoReload
npm run build          # build the admin panel
npx tsc                # type-check the backend
node scripts/test-redirect-csv.cjs   # redirect CSV importer check; needs a temporary local DB
```

**Frontend (Next 16, `frontend/`)**
```bash
npm run dev            # wrapper around `next dev --turbopack`; port is read from NEXT_PUBLIC_SITE_URL (default 3333)
npm run build          # next build
npm run start          # production server on port 4444
npm run lint           # eslint (flat config in eslint.config.mjs)
```

**Cross-app check (run from repo root)**
```bash
node frontend/scripts/test-cms-redirects.mjs   # routing and access checks for CMS redirects
```

There is no unit-test framework and no single-test runner. The only tests are the two scripts above, run them directly. Note that `npm run dev` and `npm start` are wrappers in `frontend/scripts/` that set the port; use them rather than calling `next` directly.

## Architecture

Monorepo with two apps that talk only over Strapi's REST API. Strapi 5 backend (`backend/`) owns all content; Next.js 16 App Router frontend (`frontend/`) renders it. Locales are `nl` (default) and `en` with `localePrefix: "as-needed"` (`frontend/src/i18n/routing.ts`).

**Data flow and caching (the part that spans files)**
- All CMS reads go through `strapiFetch` in `frontend/src/lib/strapi.ts`. The `type` option must be the content type's Strapi `singularName`; it becomes the cache tag `strapi:<type>`, and the same string is what the Strapi webhook sends as `model`. Reads are cached indefinitely and refreshed only by on-demand revalidation, not by timers.
- `frontend/src/app/api/revalidate/route.ts` receives the Strapi webhook and decides what to refresh: `page` maps to a root-level path; types in `ROUTED_COLLECTIONS` (`frontend/src/lib/routed-collections.ts`) map to `${prefix}/<slug>` per locale; sitewide chrome types regenerate the layout; everything else is tag-only. Adding a routed collection means editing the registry, a route file and a type, not the webhook.
- Keep the zero-CMS-calls-per-page-view goal in mind when adding fetches: populate only the fields used, and tag each fetch with its own type.

**Backend structure**
- Each content family is an `api/<name>/` folder (`content-types/*/schema.json`, `controllers`, `services`, `routes`). Reusable blocks live in `src/components/` (`sections/hero`, `sections/rich-text`, `shared/seo`). `types/generated/` is written by Strapi; do not hand-edit it.
- `src/redirects/` plus `src/api/redirect/` implement the CSV import/export of the Redirect collection. `register.ts` adds admin routes restricted to Super Admins; `src/admin/` customises the admin UI (`RedirectCsvAction.tsx`). `config/database.ts` switches between SQLite (`DATABASE_CLIENT=sqlite`) and Postgres (live).
- `api/submission` stores contact-form entries; the frontend writes them through a server action with a create-only write token.

**Redirects end to end**
- Editors publish Redirect rules in Strapi. The frontend's `src/proxy.ts` runs `cmsRedirectResponse` (`src/lib/cms-redirect-response.ts`) before the next-intl middleware, so CMS redirects apply to every locale. This requires `STRAPI_REDIRECTS_ENABLED=true` and a read-only token with `redirect.find`. The site reads only published rules; the webhook's publish/unpublish events refresh them.

**Frontend structure**
- `src/app/[locale]/` holds the public site: `[slug]` renders CMS pages, `contact` and `styleguide` are fixed routes, `(tour)/` is a component showcase, and `setup/` is an in-app deploy guide.
- The setup guide and tour are data-driven: phase order, labels and completion come from `src/lib/setup-phases.ts` and `src/lib/tour-steps.ts`; progress is stored in the browser (`src/lib/setup-storage.ts`).
- `src/components/ui/` contains shadcn primitives; `components/providers/` mounts the Lenis, GSAP scroll and pointer providers used across the layout.

## Gaps in the referenced docs

`AGENTS.md` and `.agents/skills/` refer to files and skills that are not in this repository: `backend/BACKEND-GUIDE.md`, `docs/CONTENT_MODEL.md`, `docs/LOCALISATION_MATRIX.md`, `docs/MIGRATION_LEDGER.md`, `docs/SESSION_HANDOVER.md`, and a `strapi-fetch` skill. Do not assume they exist; check with `ls` first and say so when they are missing.
