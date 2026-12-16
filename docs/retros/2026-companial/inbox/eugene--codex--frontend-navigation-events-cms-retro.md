# Eugene · Codex · frontend navigation, events and CMS architecture

- Chat: Companial frontend navigation, events, Partner Stories and CMS architecture, 2026-06-03 to 2026-12-04
- Repo / branch / worktree: `D:\web\companial-wrapper`, branch/worktree not recorded in this chat; changes were left uncommitted
- Main work in this chat: rebuilt site chrome and mega menus, added locale/search behavior and a fixture-driven Partner Stories/events foundation, while CMS migration work remained largely specified rather than delivered

## 1. Friction points
One block per point, worst first.

### CMS scope was requested but not actually closed
- What happened: The conversation repeatedly called for dynamic CMS pages, registry-driven revalidation, events routing, Strapi-safe fallbacks, and later a much broader CMS migration review. The visible work then stayed mostly in frontend fixtures and UI; no Strapi admin migration, collection redesign, sidebar configuration, block thumbnails, translation workflow, review workflow, preview, redirects or D365 form implementation was completed in this chat.
- Evidence: "The CMS structure and the migrations were the worst friction for me, so dig into that properly." (2026-12-04)
- Cost: Roughly 2-4 hours of planning/rework risk, plus an unresolved handoff gap; the actual CMS effort is unknown because it was not executed here.
- Root cause: Scope crossed frontend, Strapi admin and operational workflow boundaries without a single accepted CMS brief, migration inventory, owner, schema checkpoint or verified hosted-CMS loop. The agent also allowed frontend progress to create the impression that the CMS track was complete.
- Prevention: Before implementation, create one CMS migration brief with source collection, target collection, field map, locale policy, ownership, permissions, migration script, rollback, preview, webhook and verification checklist. Put the contract in `docs/EDITORIAL_AUTOMATION.md` and the page assignment in `docs/DELIVERY_BOARD.md`; require hosted API verification before calling a CMS item done.

### Repeated architecture corrections on the header
- What happened: The banner/nav relationship was implemented, then corrected from two coordinated fixed elements to one fixed `SiteHeader` container. Panel height was first capped with `calc(100dvh - var(--header-h))`, then reverted and redesigned because the banner-dependent token made the cap inconsistent.
- Evidence: "The current two-element approach is buggy and wrong." (2026-06-03) and "A cap of calc(100dvh - var(--header-h)) is WRONG because --header-h changes with banner state." (2026-06-03)
- Cost: Roughly 1-2 hours and multiple implementation passes.
- Root cause: The first implementation optimized for local CSS behavior before writing down the invariant: one fixed container, banner child collapse, nav always below it, and panel viewport math based on the actual panel top.
- Prevention: Add a chrome state contract before coding: DOM ownership, fixed offsets, banner states, nav states, spacer ownership and dropdown viewport math. Keep it beside `SiteHeader`, `site-header.css` and the motion skill.

### Mobile navigation and language/search overlays were discovered late
- What happened: Mobile mega menus initially flattened all tabs and columns; they were later rebuilt as a drill-down. Search closed the mobile Sheet and the language portal rendered behind it, requiring z-index and interaction corrections.
- Evidence: "Rebuild the MOBILE mega-menu as a DRILL-DOWN navigation" (2026-06-03) and "opening search closes the mobile nav menu (it should stay open behind the palette)" (2026-06-03).
- Cost: Roughly 1-2 hours of rework and additional manual verification.
- Root cause: Desktop-first adaptation of shadcnblocks behavior did not start from a mobile state model and portal stacking map.
- Prevention: For every Sheet-based header, specify mobile level state, reset behavior, portal z-index order and touch path before adapting desktop content. Add a small mobile interaction checklist to the navbar skill.

### Filter layout was corrected through symptoms before the interaction was specified
- What happened: A `self-start` fix removed stretched filter panels but made the panel appear to float relative to the design. The correct requirement was later clarified as collapsed-by-default mobile filters that expand in normal flow and push cards down.
- Evidence: "Wrong fix: it needs to be fully collapsed on mobile." (2026-07-23)
- Cost: Roughly 30-60 minutes and two edits.
- Root cause: The screenshot was read as a height problem before the responsive interaction contract was confirmed.
- Prevention: For responsive screenshots, define the open/closed state and flow behavior first. Treat `absolute`, intrinsic height and grid stretch as implementation consequences, not the initial fix.

### Read-first instructions were not consistently operationalized
- What happened: The user repeatedly required full-file reads and rereads after edits. At least one verification command used a repository-relative path while already inside `frontend`, so the intended readback failed even though `tsc` passed.
- Evidence: "Read first, off disk" and "After editing, re-read the changed file(s) off disk" (repeated throughout the chat).
- Cost: Roughly 15-30 minutes of avoidable verification noise.
- Root cause: Tool commands mixed repo-root and package-root working directories without a stable path convention.
- Prevention: Every task should declare `WORKDIR` once and use paths relative to it, or use absolute paths consistently. A post-edit check should fail if any requested file was not actually read.

## 2. Unnecessary work

### Banner/nav coordination pass
- What happened: The initial two-element fixed banner/nav arrangement was replaced by the single `SiteHeader` container architecture.
- Evidence: The user explicitly requested the prior approach be restructured as "ONE fixed container".
- Cost: At least one implementation pass and associated CSS reasoning.
- Root cause: The container invariant was not established before implementation.
- Prevention: Make `SiteHeader` the only owner of banner/nav positioning from the first pass.

### Desktop mega-menu viewport cap
- What happened: The first `max-h-[calc(100dvh-var(--header-h))] overflow-y-auto data-lenis-prevent` edit was explicitly reverted because it depended on banner state.
- Evidence: "First: revert the uncommitted change ... Then fix the panel-overflow problem CORRECTLY."
- Cost: One edit, reread and verification cycle.
- Root cause: A convenient token was used instead of measuring the actual panel top.
- Prevention: Require open-state geometry validation for fixed dropdowns with variable chrome.

### Mobile filter `self-start` workaround
- What happened: `self-start` was added to stop equal-height grid stretching, then removed when the required mobile disclosure behavior was clarified.
- Evidence: "Wrong fix: it needs to be fully collapsed on mobile."
- Cost: Roughly 30-60 minutes.
- Root cause: Layout symptom treated before the intended mobile interaction was defined.
- Prevention: Add responsive state requirements to the page brief before styling filter groups.

## 3. Keep for the boilerplate

### Single fixed site chrome
- What it is: A fixed `SiteHeader` containing an optional collapsing `Banner` and always-present `Navbar`, with `NavSpacer` clearing the whole header.
- File paths: `frontend/src/components/SiteHeader.tsx`, `frontend/src/components/Banner.tsx`, `frontend/src/components/Navbar.tsx`, `frontend/src/components/NavSpacer.tsx`, `frontend/src/styles/site-header.css`.
- PRs: None recorded; changes were uncommitted in this chat.
- How it works: Banner collapse is state-driven by the Lenis body attributes and manual dismissal; nav hide/show remains desktop-only CSS. A missing banner leaves no offset.
- Gotchas: Do not reintroduce `--banner-h` as a nav offset or use banner-dependent height tokens for dropdown viewport caps.
- Screenshot paths: None stored in the repository; visual evidence was supplied as temporary chat attachments.

### Data-driven accessible mega menus
- What it is: Reused shadcnblocks desktop `NavigationMenu` structures and mobile `Sheet` behavior while replacing demo content with Solutions, Products, Partner stories, Resources and Company data.
- File paths: `frontend/src/components/Navbar.tsx`, `frontend/src/styles/site-header.css`.
- PRs: None recorded.
- How it works: Desktop panels retain grouped columns and featured slots; Solutions tabs use React state for click/tap plus pointer behavior; mobile uses a level-based drill-down and reuses `MegaCard` styling.
- Gotchas: Desktop panels need internal scrolling and Lenis prevention; mobile must never flatten every desktop tab into one long accordion or rely on hover.
- Screenshot paths: None stored in the repository.

### Locale switcher and search palette patterns
- What it is: A shared locale switcher in both nav slots and a single command palette state wired to desktop and mobile triggers.
- File paths: `frontend/src/components/LocaleSwitcher.tsx`, `frontend/src/components/SearchCommand.tsx`, `frontend/src/components/Navbar.tsx`, `frontend/src/i18n/routing.ts`.
- PRs: None recorded.
- How it works: Locales are mapped from routing data, English uses the Global/globe representation, flags use `flag-icons`, and the palette filters seeded page/event results with keyboard navigation.
- Gotchas: Dialog and DropdownMenu portals must sit above the mobile Sheet; keep switch logic and the public `no` locale separate from Strapi's `nb` alias.
- Screenshot paths: None stored in the repository.

### Registry-driven routed collections and Strapi boundary alias
- What it is: A proposed pattern for singular Strapi cache types, routed collection paths and the public `no` to Strapi `nb` locale alias.
- File paths requested in the chat: `frontend/src/lib/routed-collections.ts`, `frontend/src/lib/strapi.ts`, `frontend/src/app/api/revalidate/route.ts`, `frontend/src/app/[locale]/[slug]/page.tsx`, `frontend/src/app/[locale]/events/[slug]/page.tsx`, `frontend/src/types/strapi.ts`.
- PRs: None recorded.
- How it works: The requested design keeps `type` singular, uses on-demand tags, centralizes public-to-Strapi locale translation, and lets the webhook resolve routed paths from a registry.
- Gotchas: This chat does not contain a verified completion of the requested CMS route/webhook work, so it should be treated as an architectural target until the files and hosted API are checked.
- Screenshot paths: None.

### Atomic reusable frontend components
- What it is: Partner Stories and newsletter UI were moved toward explicit atom/molecule/organism naming with fixture-driven props.
- File paths: `frontend/src/components/organisms/Newsletter/OrganismNewsletter.tsx`, `frontend/src/components/organisms/Newsletter/propTypes.ts`, `frontend/src/components/organisms/PartnerStories/Index/OrganismPartnerStoriesIndex.tsx`, `frontend/src/components/molecules/Filter/Group/MoleculeFilterGroup.tsx`, `frontend/src/components/molecules/Filter/Checkbox/MoleculeFilterCheckbox.tsx`, `frontend/src/components/molecules/Card/PartnerStory/MoleculePartnerStoryCard.tsx`, `frontend/src/fixtures/partnerStories.ts`, `frontend/src/hooks/useFacetedCollection.ts`.
- PRs: None recorded.
- How it works: Pages provide fixture data, organisms own section layout and state, and molecules remain reusable. Partner Stories supports facet filtering, video indicators, stacked mobile filters and load-more behavior.
- Gotchas: Fixture content is not CMS completion. Any editorial page must ultimately consume approved Strapi dynamic-zone blocks under the newer project rules.
- Screenshot paths: None stored.

### Strapi and CMS items not actually kept from this chat
- What it is: No verified implementation here for collection migration away from Pages, Strapi sidebar groups/dropdowns, block thumbnails/pictures, localisation or AI translation, roles/permissions, review workflow/emails, preview, redirects, D365 forms, or hosted CMS migration scripts.
- File paths: None can honestly be listed as completed deliverables from this chat.
- PRs: None.
- How it works: These were requested or referenced as desired architecture, not implemented and verified in the visible conversation.
- Gotchas: Do not copy these into boilerplate defaults as if they were delivered. Start a separate CMS migration brief and record the actual schema/API proof.
- Screenshot paths: None.

## 4. Proposed rules or skills

- Define one fixed-header state contract before implementing banner, nav, spacer or dropdown geometry -> `layout` skill and `SiteHeader` brief.
- Require a mobile interaction state diagram for every Sheet-based navigation before desktop content adaptation -> `Navbar` skill/reference.
- Never fix responsive layout from a screenshot without first stating whether the component is hidden, stacked, intrinsic-height or overlayed -> `layout` skill.
- Treat a requested Strapi migration as incomplete until schema, data migration, permissions, hosted API and revalidation are verified together -> `strapi-fetch` skill plus `docs/EDITORIAL_AUTOMATION.md`.
- Keep collection names singular at the fetch/tag boundary and never infer REST paths by pluralizing them -> `strapi-fetch` skill.
- Require a migration matrix and rollback plan before moving content out of a generic Pages collection -> `docs/EDITORIAL_AUTOMATION.md`.
- Separate public locale URLs from Strapi locale codes at one fetch boundary only -> `frontend/src/lib/strapi.ts` and `strapi-fetch` skill.
- Mark fixture-driven UI as a scaffold in the page brief and block delivery claims until CMS wiring exists -> `DELIVERY_BOARD.md` and page briefs.
- Post-edit verification must reread the exact changed files from the declared working directory -> contributor workflow in `AGENTS.md`.

## 5. What worked well

- Figma frames were pulled for the newsletter and filter designs before the related corrections, which exposed the difference between an in-flow heading and a native legend edge.
- The existing shadcnblocks navbar was adapted instead of rebuilt, preserving NavigationMenu, Sheet, Accordion and card behavior.
- The user caught architectural regressions quickly: the single `SiteHeader`, mobile drill-down, portal stacking, actual panel-top measurement and in-flow mobile filters are all materially better contracts than the initial shortcuts.
- Shared locale and Strapi boundaries were kept explicit: frontend URLs use public locale codes, while the requested `no` to `nb` conversion belongs only at the Strapi read boundary.
- TypeScript verification was run after the focused frontend changes; dev servers were not started when the user prohibited them.
- The final filter behavior now matches the intended responsive model: collapsed by default on mobile, expanded in normal flow, and permanently visible as a desktop sidebar.
