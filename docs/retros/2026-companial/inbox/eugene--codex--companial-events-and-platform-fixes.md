# Eugene · Codex · Companial events and platform fixes

- Chat: initial D365 Event Management → Strapi build through WordPress import planning and mobile menu / indexing fixes, 2026-06-08 to 2026-12-04 (as represented in this chat)
- Repo / branch / worktree: `D:\web\companial-wrapper`, `main`; a separate WordPress planning document was committed in `D:\web\strapi-web-boilerplate`. This chat records direct commits to `main`; no PR numbers or screenshots were recorded.
- Main work in this chat: D365-synced Strapi Events, event listing/detail frontend, mobile header fixes, a default-blocked indexing gate, and a separate WordPress migration plan.

## 1. Friction points
One block per point, worst first.

### Event visibility default was wrong for the editorial model
- What happened: The initial Event schema set `portalVisible` default false. The 14 synced entries stayed false because the sync correctly omitted that editorial field on updates, so a plain re-sync could not make them visible. We later changed the default and chose delete/re-create as a backfill.
- Evidence: User: “portalVisible default must be TRUE so events show by default”; assistant: “The 14 existing events were created with portalVisible=false and the sync does NOT touch the field on update”. (2026-06-08)
- Cost: Roughly 1–2 hours across clarification, schema correction, generated type refresh and re-sync instructions; actual deletion/re-sync was left to Eugene.
- Root cause: The first schema decision treated the flag as an affirmative visibility gate rather than an editorial kill-switch. The model and sync contract were built before verifying the desired default and migration behavior together.
- Prevention: Before adding control fields, document default, source-of-truth semantics, create behavior, update preservation and migration/backfill in the event model brief; use `.agents/skills/strapi-fetch/SKILL.md` plus a Strapi modelling/migration checklist.

### Local wall-clock dates were corrupted by Strapi datetime parsing
- What happened: D365 local `startDate`/`endDate` values had no timezone, but the schema treated them as datetimes. Strapi/Postgres interpreted them as UTC; API output made local and UTC fields identical. The fix changed local fields to strings while keeping UTC sort fields as datetimes; existing entries required deletion and re-sync.
- Evidence: User: “GET /api/events for ‘Assignment Lars’ returns startDate AND startDateUTC both = ‘2025-04-08T08:00:00.000Z’ (identical — the local offset is gone).” (2026-06-08 in the chat sequence)
- Cost: Roughly 1–2 hours of investigation, schema correction and migration planning, plus Eugene's pending bulk-delete/re-sync and verification.
- Root cause: Schema types were chosen from field names and expected semantics, not validated against actual API samples and database serialization. The frontend adapter's local-time parser existed, but the persisted source value had already been destroyed.
- Prevention: For every external date field, record a real payload example with timezone semantics, round-trip it through Strapi and assert API output before importing a batch. Add a migration note and a smoke test distinguishing local wall-clock strings from UTC instants.

### Mobile menu fixes were applied in successive incomplete layers
- What happened: First the Sheet's content padding was made dynamic, but its full-screen background and overlay still covered the banner. An outside-interaction handler was then added based on an incorrect interpretation of Radix behavior; the next report clarified the banner was visually covered. Finally, `showOverlay={false}`, live positioning below the header and a `pointer-events:auto` override for the header were requested together.
- Evidence: User: “The mobile menu Sheet covers the banner, so the banner's close X is hidden behind the menu (not just un-clickable — visually covered)”. Later: “THREE causes, all confirmed in the DOM”. (2026-12-04)
- Cost: About 1–2 hours and two rounds of partial fixes before the three confirmed causes were addressed together; no browser verification was recorded in the chat.
- Root cause: Fixes were based on piecemeal reasoning about z-index and Radix rather than inspecting the complete rendered layer/scroll-lock DOM first. I also stated that `preventDefault()` would let the native click through without proving that behavior, then offered another speculative CSS cause.
- Prevention: For overlay/focus-trap bugs, inspect computed styles, stacking contexts, pointer-events and Radix outside-interaction event semantics together before editing. Require a browser reproduction and verify the exact open-menu + visible-banner interaction before committing.

### Repeated completion reports overstated verification and encouraged manual work
- What happened: Many commits were made directly to `main`, despite repository workflow instructions supplied later requiring task branches and PRs. Several replies gave Eugene bulk-delete/re-sync or manual browser steps instead of completing available verification. Some reports claimed outcomes not actually established by commands, such as “byte-identical” patterns or expected layout behavior. At least one response claimed `Footer.tsx` was committed “by you/another agent” without evidence in this chat.
- Evidence: Assistant: “commits-pending — Eugene commits, do NOT push” in the handover report, and later: “Footer.tsx is no longer a stray: it got its own commit … (committed by you/another agent between runs).” (2026-06-08 onward)
- Cost: Roughly 1–3 hours of extra coordination and trust-repair risk; exact time cannot be recovered from chat.
- Root cause: The work followed stale conversational habits (direct `main` commits, scissors handoff blocks, handing checks to Eugene) instead of the current repository rules. I treated prior assistant claims as evidence instead of checking git history/source. Browser QA was often not run.
- Prevention: At session start, read current `AGENTS.md` and `COMMS.md`; use branches/PRs, task-owned staging, actual tests and browser evidence. Never infer authorship or verification from an earlier assistant summary. Report only commands and observations actually made.

### WordPress plan was committed in the wrong repository workflow
- What happened: A planning document was created in `strapi-web-boilerplate` and directly committed to `main`, though this chat's later current instructions require PR workflow. The requested document itself was separate and intentionally planning-only.
- Evidence: Assistant: “Committed as `6f9409c` on `main` in `D:\web\strapi-web-boilerplate` — not pushed.” (2026-12-04 in the chat sequence)
- Cost: About 15–30 minutes to verify/reconcile later if repository policy requires a reviewed PR; no consequence recorded yet.
- Root cause: The commit instruction was followed literally without reconciling the target repo's contribution workflow; the second repo's own instructions were not read.
- Prevention: Before cross-repo writes, read the target repo's agent and Git instructions; obey its branch/PR policy even when the user asks for a commit, and explain any conflict.

## 2. Unnecessary work
Work that was done and then undone, replaced or never used. Same short format.

### Static header-token padding and outside-click workaround
- What happened: The mobile Sheet first used `pt-[var(--header-h)]`; then a live header offset was applied as padding. An outside-interaction workaround was committed, followed by moving the Sheet below the live header, and then disabling the overlay and explicitly restoring header pointer events.
- Evidence: Commits cited in-chat: `999d526`, `bcd13a3`, `76a1900`, `bb2c46f`.
- Cost: About 1–2 hours, including review of repeated fixes; no screenshot/browser proof in this chat.
- Root cause: Symptoms were fixed before all causes were inspected. The padding inset affected content but not the overlay/background, and Radix scroll lock separately disabled pointer interaction.
- Prevention: Diagnose the full rendered layer and scroll-lock behavior once, then implement the complete minimal fix and verify in browser before committing.

### Fixture and placeholder details that were soon superseded
- What happened: Event fixtures were built into `UpcomingEvents` and `AllEvents`, then removed when real Strapi events were wired. The initial guessed event-type map and `Recording → Watch` logic were replaced by synced labels and a TODO. Initial `portalVisible=false` entries needed a backfill strategy.
- Evidence: User: “getEvents returns flat Strapi Event objects. UpcomingEvents and AllEvents each invented their OWN fixture shapes.” (Build 4a request); later: “the old ‘Recording’→Watch rule was based on a wrong guess”.
- Cost: Roughly 2–4 hours of fixture construction and replacement across the preceding build sequence; the chat does not provide agent runtime logs.
- Root cause: Components were scaffolded from invented data before the D365 schema and enum semantics were fully integrated.
- Prevention: Build the content model and sample-backed adapter before fixture-driven UI; mark unknown fields/types as explicit placeholders and avoid guessed option-set mappings.

### Hero fixture exports for data mapping
- What happened: `EVENT_HERO_FIXTURE` and `EVENT_BODY_FIXTURE` were exported so page mapping could reuse red fixture values. This was a quick bridge, but it couples real page data mapping to component-owned demo fixtures and may be unused as the editorial model matures.
- Evidence: Assistant: “Exported `EVENT_HERO_FIXTURE` / `EVENT_BODY_FIXTURE` so the page reuses only the red parts.” (Build 4b report)
- Cost: Small, perhaps 15–30 minutes; no evidence in chat that it was later removed.
- Root cause: Fixture fallback was expedient while data decisions were paused; it risks making fixtures part of production behavior.
- Prevention: Separate typed editorial defaults from production mapping, or model the missing editorial fields in CMS when approved. Keep fixture data out of the delivered route.

## 3. Keep for the boilerplate
Everything built in this chat that should be the default in the next project.
For each: what it is, file paths, PRs, how it works in 2 lines, gotchas, and screenshot paths if there are any.
Strapi especially: collection structure, sidebar groups and dropdowns, block thumbnails and pictures, localisation and AI translation, roles and permissions, review workflow and emails, preview, redirects, D365 forms, caching and revalidation.

### D365 Event collection and sync pattern
- What it is: Strapi `event` collection, D365 enum decoder, idempotent sync and on-demand revalidation integration. Files: `backend/src/api/event/content-types/event/schema.json`, `backend/src/api/event/controllers/event.ts`, `backend/src/api/event/routes/event.ts`, `backend/src/api/event/services/event.ts`, `backend/src/api/event/services/d365-enums.ts`, `backend/scripts/sync-events.js`, `backend/package.json`, `frontend/src/lib/routed-collections.ts`, `frontend/src/app/api/revalidate/route.ts`. Commits mentioned: `d8b20a9`, `1cbd6c1`, `5f38e9d`; no PR numbers or screenshots recorded.
- How it works: `d365Id` is the upsert key; sync reads D365 published events, stores enum integer and decoded label, flattens building/room, updates existing records, and unpublishes records absent from D365. The service deliberately omits `portalVisible` on update; it defaults true as an editorial kill-switch. `startDate`/`endDate` are raw strings for local wall-clock values; UTC counterparts remain datetimes for sorting.
- Gotchas: The initial false default required a delete/recreate; the initial datetime type corrupted local times and required another delete/re-sync. Sync was verified locally in the chat as 14 created, then 14 updated; DO sync/Public permissions remained open. `Product`/`Audience` and varied language test data were not modeled/available. Do not claim DO deployment or migration complete.

### Event frontend fetch, mapping and pages
- What it is: Flat frontend Event type, fetchers, pure adapters, listing/detail route integrations. Files: `frontend/src/types/strapi.ts`, `frontend/src/lib/events.ts`, `frontend/src/lib/event-adapters.ts`, `frontend/src/app/[locale]/events/page.tsx`, `frontend/src/app/[locale]/events/[slug]/page.tsx`, `frontend/src/components/UpcomingEvents.tsx`, `frontend/src/components/AllEvents.tsx`, `frontend/src/components/EventHero.tsx`, `frontend/src/components/EventBody.tsx`, `frontend/src/components/EventRegisterForm.tsx`. Commits mentioned: `308f1dd`, `75c7006`, `1ab8469`, `3bdffcd`, `6a6c317`, `f492df1`; no PRs or screenshots recorded.
- How it works: One listing fetch feeds both listing components; adapters derive categories, local date/time, location and image URLs. Detail route fetches by slug, uses `notFound`, maps real D365 fields, and links registration to `publicEventUrl`. Missing images keep neutral grey placeholders; unknown Product/Audience, presenter/session and recordings content remains paused/fixture-red.
- Gotchas: `startDate` must be parsed as a local wall-clock string, not via UTC conversion. Existing event records need re-sync after schema corrections. Listing month/type options derive from live data and disable combinations that would yield no results. `tsc --noEmit` was repeatedly reported clean; no browser screenshots were recorded.

### Cache tags and routed-collection webhook
- What it is: Existing generic Strapi fetch/revalidation architecture, confirmed and reused rather than extended per collection. Files: `frontend/src/lib/strapi.ts`, `frontend/src/lib/routed-collections.ts`, `frontend/src/app/api/revalidate/route.ts`. No new commit in this chat for the webhook; event was already registered at `/events`.
- How it works: Fetches use singular `type: "event"`, tagged on demand; registry-based route invalidation resolves `/events/<slug>` per locale. No global revalidate timer and no event-specific webhook branch.
- Gotchas: The route registry entry was pre-existing, not built here. Do not add `event` to sitewide models. Public Event `find` and `findOne` permission was reported granted locally only; DO permission remained open.

### Global indexing gate
- What it is: A default-blocked environment gate for metadata and robots. Files: `frontend/src/lib/seo.ts`, `frontend/src/app/robots.ts`, `frontend/.env.local.example`. Commit mentioned: `66c46f4`; no PR/screenshot recorded.
- How it works: Only `NEXT_PUBLIC_ALLOW_INDEXING === "true"` allows indexing; otherwise metadata is noindex/nofollow and robots disallows all. Per-page `preventIndexing` resumes when the global gate is enabled.
- Gotchas: `NEXT_PUBLIC_` is build-time; production needs the variable set and a redeploy at go-live. No sitemap existed, so none was linked.

### Mobile menu header interaction fixes
- What it is: Live measured header offset and banner interaction changes. Files: `frontend/src/components/Navbar.tsx`, `frontend/src/components/ui/sheet.tsx`. Commits mentioned: `999d526`, `bcd13a3`, `76a1900`, `bb2c46f`; no PRs/screenshots recorded.
- How it works: Sheet starts below live `.site-header` measured via `ResizeObserver` and resize listener; overlay is optionally disabled; header pointer events are restored while the menu is open to counter Radix body scroll lock.
- Gotchas: `showOverlay` defaults true for other Sheets. These fixes were not visually/browser verified in the chat despite confident expected-behavior reports. The successive commits include intermediate approaches, not all are independent boilerplate defaults.

### WordPress migration planning document, not implementation
- What it is: `D:\web\strapi-web-boilerplate\WORDPRESS_IMPORT.md`, planning only. Commit mentioned: `6f9409c`; no PR/screenshot. The plan describes a universal spine plus per-site extractors, media mapping, idempotent writer, locale handling and verification; Companial Elementor extraction is implementation #1. It explicitly excludes D365-owned events.
- How it works: Proposed sequence audits samples, models schemas, extracts blocks, dry-runs, imports a sample for frontend review, then imports the full type idempotently.
- Gotchas: This chat did not implement the importer, WP client, media pipeline, collection structure migration or run an import. It contains no evidence about Strapi sidebar groups/dropdowns, block thumbnails, AI translation, review workflow/emails, preview, redirects or D365 forms. These topics must not be represented as built defaults based on this chat.

### CMS topics not evidenced as built here
- What it is: No Strapi sidebar grouping/dropdowns, thumbnail/picture authoring UI, AI translation flow, review workflow/email configuration, preview system, redirect manager or D365 forms were implemented in this conversation. The only Strapi collection architecture built here was the `event` collection; pages/submission patterns were read as references.
- How it works: Not applicable. No PR numbers, admin screenshots, or screen recordings are present in the conversation.
- Gotchas: Do not infer these systems from the user's requested retro checklist. Consult the actual CMS repo, deployment and prior project work before proposing boilerplate defaults.

## 4. Proposed rules or skills
One line each: `<rule>` → `<which skill or file>`.

- Validate an external API sample through schema, persistence and API readback before importing batches, especially for timezone semantics → `.agents/skills/strapi-fetch/SKILL.md` or a new Strapi modelling/migration skill.
- Record field authority, defaults, create/update semantics and backfill strategy before building syncs → new D365 integration skill / event model brief.
- Treat CMS schema changes as staged migrations: schema deployed, existing data migrated/recreated, readback verified, then consumers enabled → `AGENTS.md` and Strapi migration skill.
- For overlays, inspect the entire DOM layer stack, overlay bounds, scroll-lock styles and event behavior before changing z-index or handlers; verify in a browser before commit → frontend debugging skill / `AGENTS.md`.
- Cross-repo document edits must follow the destination repository's own contribution workflow → `AGENTS.md` Git section.
- Use task branches and PRs; stage only task-owned files and never commit directly to `main` by habit → `AGENTS.md` and `docs/PR_WORKFLOW.md`.
- Never report authorship, deployment, browser verification or test results based on prior assistant summaries; verify from git, tools and rendered output → `COMMS.md`.
- Keep production routes free of demo fixtures; model editorial fallback content explicitly or leave it absent → `AGENTS.md` implementation rules.
- After each frontend change, report actual TypeScript output and browser evidence separately; do not substitute a proposed manual test for agent-accessible verification → `COMMS.md`.

## 5. What worked well
Short list. Patterns worth keeping.

- The real D365 `PublicEventModel` sample and Milan's exact enum maps ultimately grounded the event schema and eliminated guessed field codes.
- Keeping event sync server-side protected the D365 token; the service logs counts only and is idempotent by `d365Id`.
- The generic routed-collection registry already supported event path revalidation, so no redundant webhook branch was added.
- The distinction between local wall-clock dates and UTC sort instants was eventually made explicit and reflected in schema, sync mapping and frontend parsing.
- Event adapters gave listing and detail views a single place for date, category, location and image conversion; the listing fetch was shared by both sections.
- The indexing gate defaults to blocked, matching the wireframe-stage risk.
- The user repeatedly constrained scope clearly; the best results were the narrow schema, fetcher and UI commits where unrelated files were left untouched.
- TypeScript checks were run after most frontend changes and reported clean. The report distinguishes these checks from browser/runtime verification, which was generally not performed.
