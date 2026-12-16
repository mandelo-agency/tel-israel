---
name: strapi-backend
description: >-
  Rules for structuring and changing the Strapi 5 backend in Mandelo and Dova projects. Use before
  creating or changing a content type, collection, single type, component or block, field, role,
  locale or translation setting, admin sidebar group, block thumbnail, brand setting, seed script or
  data migration. Read it before importing content, before any schema change on a hosted CMS, and
  before adding anything that editors will see in the admin. It defines one collection per content
  family, additive-first schema changes, dry-run migrations, the localisation matrix, block
  thumbnails and plain names, brand settings in the CMS, and the boilerplate backlog rule.
---

# Strapi backend

The backend is the part nobody looks at until it hurts. Build it as if an editor and the next agent will both have to understand it without help.

## 1. Structure: decided before anything is built

- One collection type per content family: pages, services, articles and news, resources, success stories, events, people, and so on. Never one `page` collection with a page type, and never one bucket collection with a `type` relation for unlike things.
- A new content family is a new collection type. It never goes under Pages, even "for now".
- Site-wide content is split into single types: site settings, navigation, footer. Not one big `global`.
- Taxonomy (topics, industries, categories) are their own collection types, linked by relation.
- Before building, write the model in `docs/CONTENT_MODEL.md`: each type, its fields, its relations, who edits it. Get it approved. Label every item **built**, **planned** or **open**. Never present the current schema as the agreed design.

## 2. Localisation: matrix first, import later

- `docs/LOCALISATION_MATRIX.md` is signed off before any content is imported. One row per content type: localised or not, English (default language) fallback, shown in listings on every locale, hreflang rule, migrate existing translations.
- Locales are set once from the matrix. Changing them after import costs a migration.
- Migration and bookkeeping fields (`source*`, hashes, warnings) are never localised.
- Every new localised field is classified for translation (copy, keep or skip). An unclassified field breaks the translation sync.
- Menu, footer, tags and labels are translatable from day one.

## 3. Changing the schema

- Additive first: add the new field or type, migrate data, deploy the consumer, and only then remove the old one. Never ship a breaking schema change before its replacement is live.
- Every data migration is a script with a dry run, a read-back check and a count before and after. It runs on local or staging first, never as hand-written requests against production.
- Keep one migration ledger (`docs/MIGRATION_LEDGER.md`): what was moved, counts, status, open items. Status comes from the ledger, not from chat.
- "Migrated" means checked on the public site and in the CMS fields, not just that the import returned success.

## 4. Editors come first

- Every block has a plain name that says what it looks like ("Left image, right text") and a thumbnail. The thumbnail is picked or uploaded in the CMS, not hardcoded.
- Sidebar groups, order and icons live in one config.
- Brand colours and logo for the admin live in one settings screen or one config file. Changing the brand takes one place.
- Only add fields the design or the ticket needs. No speculative options.
- Defaults (SEO, images, labels) are editable fallbacks, not locked copies of other fields.
- Roles are designed from the client's real publishing scope (who creates, proofreads, reviews, publishes, per language) before they are built.

## 5. Performance

- A normal page view makes zero CMS calls: global, navigation, footer and listings come from the frontend cache with on-demand revalidation (see `strapi-fetch`).
- Populate only the fields the frontend uses. No deep `populate=*` chains on site-wide content.
- Set a CPU and request-rate alert on the CMS host at go-live.

## 6. Boilerplate backlog

When something generic is built for a client project, build it in the boilerplate at the same time, or log it in the boilerplate's `docs/BOILERPLATE_BACKLOG.md` the same day with paths and PRs.

## Where the how-to lives

The step by step guide (add a content type, field, block, thumbnail, sidebar group, language, role, brand colour, form provider) is `backend/BACKEND-GUIDE.md` in the boilerplate. Read it before building, and update it when you add a new pattern.
