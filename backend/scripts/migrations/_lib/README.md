# Content migrations

One folder per feature. Every migration fills the CMS with the design's content, is safe to re-run, and is a dry run unless you pass `--apply`.

```
backend/scripts/migrations/
  _lib/strapi-migration.mjs    shared helpers (this folder): migrateSingleType, migrateCollection
  <feature>/migrate.mjs        thin script: content + what to compare
  <feature>/assets/            images it uploads
```

## Running

```bash
cd backend
node scripts/migrations/<feature>/migrate.mjs --url=<cms url>           # dry run: prints before + plan
node scripts/migrations/<feature>/migrate.mjs --url=<cms url> --apply   # writes, reads back, prints counts
```

- **CMS URL:** `--url=…`, else `STRAPI_URL`, else `NEXT_PUBLIC_STRAPI_URL` in the main checkout's `frontend/.env.local`.
- **Token:** `STRAPI_TOKEN`, else `STRAPI_MIGRATION_TOKEN` in the main checkout's `frontend/.env.local`. It needs full access (upload + write). It's never printed.
- The script prints which URL it writes to and where the URL and token came from. Run it on local first, then remote.

## Run order for the homepage

The homepage migration links brands and projects that other scripts create, so on a new CMS run:

```bash
cd backend
node scripts/migrations/review-score/migrate.mjs --apply   # Global review score (hero, accordion)
node scripts/migrations/brand/migrate.mjs --apply          # 4 brands
node scripts/migrations/project/migrate.mjs --apply        # 3 projects
node scripts/migrations/home/migrate.mjs --apply           # Page "home": hero + 8 blocks, published
```

Do a dry run of each first (leave out `--apply`). `home` stops with a message if a brand or project is missing.

## What `migrateSingleType` does

1. Reads the entry and looks up each media file by its Media Library name.
2. Prints the plan: create / update / unchanged, and upload / reuse per file.
3. With `--apply`: uploads only missing media (found again by name, so never twice), then `PUT`s the single type.
4. Reads back, compares with `expected` and prints counts before and after. Exits 1 on a mismatch.

## Writing a new one

```js
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrateSingleType, run } from "../_lib/strapi-migration.mjs";

run(() =>
    migrateSingleType({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/<single-type>",
        populate: "populate=<fields the compare needs>",
        media: { logo: { file: "logo.svg", name: "<feature>-logo.svg", alt: "" } },
        data: (media) => ({ title: "…", logo: media.logo.id }),   // PUT body, gets the media files
        summarize: (e) => e && { title: e.title, logo: e.logo?.name ?? null },
        expected: { title: "…", logo: "<feature>-logo.svg" },
    }),
);
```

- Give every media file a unique, feature-prefixed `name`: that name is how a re-run finds it.
- Components and repeatable components go in `data` as plain objects or arrays. `PUT` replaces them as a whole, so re-runs don't add items. Leave out `id`s and summarize them without ids.
- The site is Dutch only: no locale parameter.
- Log each remote run in the feature's `docs/content-model/<feature>.md`.

## What `migrateCollection` does

For a collection type (brands, projects). Each item is found again by a unique field (`key`, e.g. `name` or `slug`), so re-runs never add duplicates. Entries in the CMS that aren't in the script are left alone.

1. Per item: finds the entry by `key`, prints create / update / unchanged, and upload / reuse per file.
2. With `--apply`: uploads only missing media, then `POST`s new entries and `PUT`s changed ones. `publish: true` writes them published (draft & publish types).
3. Reads every item back, compares with its `expected` and prints entry and media counts before and after. Exits 1 on a mismatch.

```js
run(() =>
    migrateCollection({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/brands",
        key: "name",
        populate: "populate[0]=photo",
        items: [{
            match: "Weheat",                                                  // value of `key`
            media: { photo: { file: "weheat.jpg", name: "brand-weheat.jpg" } },
            data: (media) => ({ name: "Weheat", photo: media.photo.id }),     // POST/PUT body
            expected: { name: "Weheat", photo: "brand-weheat.jpg" },
        }],
        summarize: (e) => e && { name: e.name, photo: e.photo?.name ?? null },
    }),
);
```

## Editor hints

Field hints in the admin aren't migrated: they're set on boot from `src/api/<feature>/editor-hints.ts` via `src/utils/editor-hints.ts` (content types and components). See that file.
