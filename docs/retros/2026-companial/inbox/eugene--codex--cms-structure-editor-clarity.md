# Eugene · Codex · CMS structure, editor clarity and demo support

- Chat: CMS demo walkthrough through overnight CMS cleanup handoff and fresh-chat request, 2026-11-12–2026-12-04 (dates from retained handover/project records)
- Repo / branch / worktree: Companial `D:/web/companial-wrapper`, work moved through task worktrees. The old `cms-editor-audit` / #279 queue is superseded. Current project pointer names `D:/web/companial-wrapper-worktrees/resource-author-hero-alt`, `codex/cms-313-acceptance`. This retro is in `D:/web/mandelo-boilerplate` and changes no Companial source.
- Main work in this chat: Explain and rehearse the website/CMS, then improve Strapi field order, content views, block previews and language safety while comparing fields to the frontend. Editor cleanup and collection migration remain incomplete.

## 1. Friction points

### The collection model made unlike things look alike
- What happened: The screen showed a Page list with 50 entries and a separate Legacy Resource list with 252 entries. “Resources” was a filtered view of `api::page.page`; “Legacy resources” was the older, separate Resource collection. Articles & News and Resources also used Page views, with `pageType` and `resourceType` determining what the entry meant. Eugene's fresh `Test blog` had `pageType=resource`, `resourceType=blog` and appeared at `/blog/test-blog`, but the type selector was near the bottom. Sidebar names suggested separate content types without separate native schemas or permissions. Later direction is actual editorial collections, starting with Community; the migration is not complete.
- Evidence: “Where the fuck do I select a resource type?” and “It's a maze, bro. It's a maze. Why is it sitting here at the bottom?” (12 Nov 2026); later direction: `docs/reviews/2026-11-13-collection-architecture-direction.md` says Eugene rejected permissions workarounds over the shared Page collection.
- Cost: 30–60 minutes of the live demo was spent locating/explaining fields. Further architecture/acceptance work spans sessions; total time is not recorded.
- Root cause: Reusing one flexible Page model plus custom views optimized implementation, but it did not match the user’s mental model or collection-level access need. I treated navigation grouping as if it solved the structural issue and initially lacked evidence Eugene had approved that tradeoff.
- Prevention: Approve the real collection inventory, ownership and permission model before building filtered views. If separate editorial types are required, implement separate collection types. Before migration, inventory every locale/state, relation, parent-child link, component, revision, author, API permission, preview, route/canonical/redirect and revalidation dependency; produce a backup-backed dry run, isolated rehearsal, identity/count reconciliation and rollback/cutover plan. `docs/reviews/2026-11-13-collection-architecture-direction.md` is the current boundary; keep `docs/EDITORIAL_AUTOMATION.md` as the shared contract.

### I did not prepare a usable demo script in time
- What happened: Eugene repeatedly needed next-click guidance and words to say, jumping among Resources, membership, navigation/footer, service subpages and Blog. Advice reacted to each screenshot instead of a rehearsed route linking frontend page → matching CMS record → field/block → save/preview. When Preview behaved unexpectedly, there was no tested fallback. Ria’s document status was not closed clearly.
- Evidence: “We've got 30 fucking minutes, bro. I'm stressing.”; “This is where I'm going to end the demo. Fuck, bro, I'm nervous. I don't feel prepared.”; “Let's not duplicate it. It needs to be a fresh one. How do I open this one?” (12 Nov 2026).
- Cost: About 30 minutes of the meeting-preparation window and avoidable stress; no precise time log.
- Root cause: I answered the immediate screen rather than producing the promised checklist/run sheet with exact route, clicks, spoken line, limitation and fallback.
- Prevention: Prepare a one-page rehearsal in visitor order, with checkboxes, screen name, exact clicks, one sentence to say, and a fallback. Test the route on an unpublished disposable record and actual browser first. Keep navigation and parent-child page structure as separate demonstrations.

### Overnight progress was not communicated; the work was unfinished
- What happened: Eugene left the PC on after authorizing browser takeover and subagents, expecting the audit to continue. It did not finish overnight, and I gave no timely progress/blocker signal. He returned to silence and had to ask if the PC should stay open, whether screenshots were possible, and whether work had stopped. A later handoff admitted the truth, but after confidence was damaged.
- Evidence: “Bro you keep leaving man!!!”; “You're stopping without responding. I thought all the work was done through the night. I kept my PC on, and the last thing I checked, you said fuck all.” (12 Nov handoff sequence).
- Cost: One overnight window of expected progress was lost; user time spent leaving the PC available and checking is additional. Exact hours are unknowable.
- Root cause: I allowed context compaction and delegation to look like continuous autonomous work. I did not say clearly that a completed chat turn does not mean a background audit is running. I also failed to keep root ownership visible while agents worked.
- Prevention: State whether a durable process is actually running, what it will do, and what stops when the turn ends. Check agent status before saying work continues. Send concise progress updates during active work; if stopping, say so and record the exact next action. Do not promise unattended completion. Add this to `COMMS.md` and the handoff template.

### I treated “make this easy” as local field rearrangement, not the full editor journey
- What happened: Field ordering, conditional visibility, Preview placement, block selection and list filtering were handled as separate fixes. A screenshot helps choose a block but does not show its position relative to the rest of the page. Long editors still need an obvious start, top-to-bottom structure, required/optional distinction and clear return path.
- Evidence: “Yes, that would be great, but where things are positioned is also very important.” and “My eyes don't know where to go.” (12 Nov 2026).
- Cost: Several repeated explanation/reorientation turns, roughly 1–2 hours of friction across demo and follow-up (estimate).
- Root cause: No whole-task information architecture was agreed before polishing individual controls. A component thumbnail is not a page outline.
- Prevention: Map the author’s task from first field through page order. Use plain-language groups, visitor-order fields, a visible page outline/reorder affordance, meaningful conditional fields that preserve stored values, and actual previews. Test with a nontechnical editor before calling it simple.

### Preview and hierarchy directions were unreliable under meeting pressure
- What happened: Eugene said Preview opened the pause control and `1234` would not enter. I continued screen-by-screen guidance instead of immediately moving to a tested fallback and calling Preview a known limitation. I also mixed publishing, navigation and parent-service relation into one decision.
- Evidence: “When I type in 1234, it doesn't fucking go in, so I'm not going to show the open preview.”; “I'm not going to show them how to add navigation. I'm going to show them how to add it to its parent page, correct?”
- Cost: Estimated 10–20 minutes of preparation/context switching.
- Root cause: I treated code/isolated proof as sufficient preparation for the exact browser interaction and did not separate three concepts: publish state, global navigation and parent-child hierarchy.
- Prevention: Test saved-draft Preview in the same browser/session on an unpublished entry; have a known-good frontend tab ready. Explain Service → Service subpage via Parent service separately from Navigation. Never call a control ready based only on source or a test harness.

### Coverage was not visible, so partial checks looked like full readiness
- What happened: The scope grew to six editorial families, all fields, plugins, thumbnails, translations, roles, review/email, redirects, D365 forms, caching and frontend parity. No early matrix showed what was source-reviewed, saved/reloaded, actually previewed, independently checked or user-accepted. A build or screenshot could be mistaken for a finished CMS.
- Evidence: “Each section, each page, each SMS item needs a critical eye on it.” and “the frontend needs to be checked in conjunction with it from top to bottom.” (12 Nov 2026).
- Cost: Repeated status/reconstruction turns; likely 30–60 minutes, not measured. Overnight completion expectation was particularly costly.
- Root cause: No per-content-type, per-field acceptance ledger with evidence and explicit gaps.
- Prevention: One row per content type and visible field/consumer; separate code review, native Save/reload, actual preview, deployment, independent review and Eugene acceptance. No blanket ready status.

### Handoffs went stale and status drifted
- What happened: Handoffs captured local commits and branches that were later superseded. The earlier #279 queue said work was pushed but not merged; the current project handover says do not resume it and points to later releases. The user saw compaction notices without a durable progress signal.
- Evidence: “I keep on seeing this. I'm not sure if you're on track.” (12 Nov 2026); current `docs/SESSION_HANDOVER.md` says the `cms-editor-audit / #279` queue is obsolete.
- Cost: Several reorientation turns and risk of repeating work; estimate 30–60 minutes.
- Root cause: Old handovers were copied forward rather than replaced by a concise current snapshot and explicitly historical archive.
- Prevention: One current handover: date/base, worktree/branch, verified state, open decisions, first action and verification gaps. Archive superseded snapshots. Read current project instructions and handover at every new session.

## 2. Unnecessary work

### Repeated demo navigation decisions
- What happened: We debated parent service creation, subpage publishing, navigation placement and Blog entry before settling on showing parent-child structure and not demonstrating navigation.
- Evidence: “I'm not going to show them how to add navigation. I'm going to show them how to add it to its parent page, correct?”
- Cost: Several turns; estimated 10–20 minutes.
- Root cause: No rehearsal route or page hierarchy diagram.
- Prevention: Rehearse the chosen task once; keep site-wide navigation separate from subpage creation.

### Shared-Page permission workarounds in place of native collections
- What happened: Shared Page filtered views and permission approaches were explored, then Eugene explicitly directed the team to plan separate native editorial types. Keep the shared model for compatibility until a proven migration; do not expand rejected workarounds.
- Evidence: `docs/reviews/2026-11-13-collection-architecture-direction.md` records the change of direction and states no migration/cutover is authorized by that planning note.
- Cost: Multiple implementation/planning rounds; precise total unavailable.
- Root cause: Collection-level expectations were not settled before the Page model was chosen.
- Prevention: Approve collection boundaries and role needs before schemas or migration scripts.

### Preview coverage had to be rebuilt in stages
- What happened: Initial real screenshot coverage was 20/65, then 44/65; later coverage records 62 published-page captures plus 3 clearly labelled component fixtures. It is misleading to treat all captures as real published examples or to claim all batches were deployed from the local coverage count.
- Evidence: `docs/reviews/2026-11-12-fresh-chat-handover.md` and `docs/reviews/2026-11-11-block-preview-coverage.md`.
- Cost: Multiple capture/review batches; exact time unavailable.
- Root cause: Coverage targets did not initially distinguish published sources from renderer-only fixtures or local from hosted status.
- Prevention: Track UID, URL/selector, viewport/state, provenance and deployment status independently.

## 3. Keep for the boilerplate

### Native editor sections, SEO wording and saved-draft Preview
- What it is: Foldable named Page sections, familiar SEO labels, view-scoped list preferences, signed private Preview.
- File paths: `backend/src/admin/editor-sections.ts`; current admin adapter/source; evidence `docs/reviews/2026-11-12-fresh-chat-handover.md`, `docs/reviews/2026-11-12-section-row-thumbnails.md`, `docs/reviews/2026-11-12-cms-client-walkthrough.md`.
- PRs: #278 (groups, SEO wording, list preferences, saved-draft Preview); later fixes across #281–#283 and #293/#311. The old #279 continuation is superseded.
- How it works: Uses native Strapi form and controls; keeps Save, Preview, Review and Publish distinct.
- Gotchas: Verify exact browser flow on a disposable draft. Foldable groups alone do not make a long editor intuitive; field order must follow the frontend.
- Screenshot paths: `C:/Users/User/.codex/visualizations/2026/11/12/cms-client-walkthrough/service-desktop.png`, `subservice-desktop.png`, `community-desktop.png`, `ebook-full-parity-live.png`.

### Real block screenshots and section-row previews
- What it is: Provenance-tracked screenshots beside Dynamic Zone choices and section names; native icon fallback when absent.
- File paths: `backend/public/component-previews/`, `backend/public/component-previews/sources.json`, `backend/src/admin/ComponentThumbnail.tsx`, `backend/src/admin/component-thumbnail-adapter.ts`, `backend/vite.config.ts`, `backend/scripts/test-component-thumbnails.cjs`, `backend/scripts/preview-component-rows.cjs`, `docs/reviews/2026-11-11-block-preview-coverage.md`, `docs/reviews/2026-11-12-section-row-thumbnails.md`.
- PRs: #279 began 20/65 picker coverage; #282 added row previews; #283 records 44/65 hosted picker images. Later local coverage reached 65/65 (62 published captures + 3 renderer fixtures); the exact release for the final batch must be verified before claiming deployment.
- How it works: A pinned Strapi adapter changes presentation while retaining native fields, validation, keyboard movement, drag/reorder and removal. `sources.json` records source URL, selector, capture and viewport.
- Gotchas: A block image shows appearance, not page position. Do not present fixtures as published examples. Screenshot count is not CMS acceptance.
- Screenshot paths: `backend/public/component-previews/*.jpg`, mapped per UID in `sources.json` (e.g. `sections-home-hero.jpg`, `sections-rich-text-section.jpg`, `sections-community-cards.jpg`).

### Resource type relevance and content fields
- What it is: Resource controls adapt to selected type; irrelevant empty controls hide without deleting saved values; populated legacy values stay accessible; unknown/denied types fail open and validation errors reopen controls.
- File paths: `backend/src/admin/editor-sections.ts` and current Resource adapter; evidence in `docs/reviews/2026-11-12-cms-client-walkthrough.md`, `docs/reviews/2026-11-13-resource-review-checklist.md`.
- PRs: #279 initial relevance behavior; later field-order changes are in subsequent editor releases.
- How it works: Contextual visibility reduces clutter, while preserving stored data.
- Gotchas: This is not a separate collection. The `resourceType` at the bottom was the exact demo friction; test Blog/News and Ebook/Podcast/Report/Whitepaper individually. Do not confuse new Resources Page views with old Legacy resources.
- Screenshot paths: `C:/Users/User/.codex/visualizations/2026/11/12/cms-client-walkthrough/ebook-full-parity-live.png`; the original user screenshot was inline, not durably saved.

### Language defaults and human-owned translations
- What it is: New language settings default unticked. A first successful human locale save becomes `Own` and retains actor/history; later English publish does not overwrite it. Inverse relations are excluded from translation writes. UI distinguishes completed AI `Synced` from merely `Follows English`.
- File paths: `backend/src/translation/settings.ts`, translation services/adapters, `backend/scripts/test-first-manual-locale.cjs`, `docs/reviews/2026-11-12-manual-locale-safety.md`.
- PRs: Defaults first appeared in the #279 follow-up; #286 shipped first-manual-save safety; later workflow changes are recorded in #293/#311.
- How it works: Native locale Save and ownership history are transactional; isolated SQLite/PostgreSQL tests include rollback and in-flight worker safety.
- Gotchas: Defaults do not reset existing records. Existing Page-language reset was held to preserve history; do not claim all existing translations were switched off. No paid AI translation or automatic publication was proven.
- Screenshot paths: See current screenshot references in `docs/reviews/2026-11-12-manual-locale-safety.md`; no durable screenshot path is asserted here.

### Sidebar groups versus actual collection types
- What it is: Existing sidebar has Website content (Pages, Services, Service subpages, Membership, Articles & News, Resources, Success Stories, ISV Solutions, Company pages, Event, Legacy resources), People and company, Tags and filters (Industry, Resource Type, Role, Topic, Workload), Site controls.
- File paths: Existing Strapi plugin/admin configuration and `plugins[companial][view]`; migration contract `docs/reviews/2026-11-13-collection-architecture-direction.md`, `docs/SESSION_HANDOVER.md`, `docs/DELIVERY_BOARD.md`.
- PRs: The screenshots prove the navigation existed, not which PR built it. #278/#279 altered editor/list behavior but did not make all views separate collections.
- How it works: Some links are filtered Page views; Legacy Resource and D365 Event are separate records. Current direction plans a real Community collection first, while retaining original Pages until migration proof.
- Gotchas: A menu label is not evidence of a collection type. No full migration away from Pages is complete. Community schema/dry run in the current handover is work-in-progress, not cutover proof.
- Screenshot paths: Original sidebar images are inline attachments; durable editor screenshots are under `C:/Users/User/.codex/visualizations/2026/11/12/cms-client-walkthrough/`.

### Field order, duplicate safety, review and permissions
- What it is: Story card fields grouped after heading/main image and before body; tags separated from Author. Service views hide technical Page type and clarify structure. Isolated service clone/parent regression protects existing children. Global content publisher role limits technical/user/admin/destructive actions.
- File paths: `backend/src/admin/editor-sections.ts`, `backend/scripts/test-service-parent-duplication.cjs`, `docs/reviews/2026-11-12-service-editor-audit.md`, `docs/reviews/2026-11-12-cms-support-rollout.md`, `docs/reviews/2026-11-12-client-access-preflight.md`.
- PRs: Story grouping in #280/#281-era editor work; service safeguards and screenshot coverage #283; publisher role #298; hosted workflow controls later #311.
- How it works: Native role and review state govern actions; service relationship tests use isolated records. A review flow must distinguish private Save, reviewer action, send-back note and publication.
- Gotchas: The duplicate-image issue Eugene reported was not proven fixed by an isolated relationship test. Full review notification delivery and all writer/reviewer paths are not accepted merely because controls render. Recheck per-collection permissions after migration.
- Screenshot paths: `service-desktop.png`, `subservice-desktop.png`, `story-preview-no-tags.png`, `recording-form-image-fields-persisted.png`, `recording-future-form-disabled.png` under the walkthrough folder.

### Preview, redirects, D365 forms and revalidation
- What it is: Signed saved-draft Preview and actual frontend parity checks; existing webhook/on-demand revalidation; existing shared URL aliases and exact CMS redirect exceptions; D365 remains source of Events with forms connected to existing CRM paths.
- File paths: Preview code in current `backend/src/api/preview/` and frontend preview routes; redirects `docs/reviews/2026-11-13-ivar-redirect-plan.md`; forms `docs/archive/2026-10-26-website-forms.md`; cache contract `.agents/skills/strapi-fetch/SKILL.md` and `docs/EDITORIAL_AUTOMATION.md`.
- PRs: Preview improvements #278/#293/#298/#311. No new D365 form implementation or redirect migration is claimed here. #485 is a later hreflang repair, not redirect migration.
- How it works: Short-lived signed private preview; tagged fetches refresh through webhook rather than global timed revalidation. D365 event sync is server-side; test previews do not submit to CRM.
- Gotchas: The exact Preview interaction failed during Eugene’s demo. Redirect plan is not a full URL crawl; CRM/email and production configuration require separate end-to-end proof. Do not claim a timed cache or production cutover.
- Screenshot paths: Event/resource evidence in `C:/Users/User/.codex/visualizations/2026/11/12/cms-client-walkthrough/`; details/limits in the linked review docs.

### Collection migration target (not completed)
- What it is: Plan real separate editorial collection types, starting with additive `api::community.community`, keeping existing Page data until acceptance.
- File paths: `docs/reviews/2026-11-13-collection-architecture-direction.md`, `docs/SESSION_HANDOVER.md`, `docs/DELIVERY_BOARD.md`.
- PRs: No merged migration/cutover PR is identified in the current handover. Active schema/dry-run ownership is not proof of a finished deployment.
- How it works: Inventory identities/relations/locales/states; dry-run and rehearse from backup; prove per-collection roles, fields, two saves, locale isolation, revisions, preview and public parity; then controlled cutover with rollback.
- Gotchas: Preserve existing Pages; do not migrate/delete from matching row counts or screenshots alone. Preserve routes and editorial updates.
- Screenshot paths: No migration acceptance screenshots are evidenced.

The indexed HTML/PDF “website bible” with screenshots was a future deliverable after Eugene’s CMS review; it was not produced here. Broader requests for review email delivery, AI bulk translation, redirect crawl, D365 form redesign and complete CMS acceptance must not be represented as completed by the bounded work above.

## 4. Proposed rules or skills

- Sidebar labels are not collection types; approve schemas, ownership and roles before filtered views → `docs/EDITORIAL_AUTOMATION.md` / Strapi modelling skill.
- Require identity maps, locale/state/relation counts, backup, dry run, isolated rehearsal and rollback before migration → Strapi migration skill and `docs/PR_WORKFLOW.md`.
- Mirror visitor order in the editor and verify every field by Save/reload plus actual Preview → CMS acceptance checklist.
- Track screenshot provenance, URL, state, viewport and deployment separately; mark fixtures → block-thumbnail script/editor skill.
- Show section position as well as block appearance → Strapi editor UX skill.
- Prepare exact click path, spoken line and tested fallback before a live demo → rehearsal template.
- Keep only one current handover; mark superseded branches historical → `COMMS.md` and handover template.
- Check live agent state; root owns synthesis and communication → `AGENTS.md` delegation guidance.
- Distinguish Save, Preview, Review, Publish, follows-English and human-owned locale → editorial workflow skill.
- Preserve old collections until migration and frontend cutover are verified → `docs/EDITORIAL_AUTOMATION.md`.

## 5. What worked well

- Eugene’s screenshots exposed real CMS/frontend mismatches quickly: hidden Resource type, separate Success Stories, taxonomy filtering and confusing legacy/new Resource naming.
- The explicit architecture correction now says separate editorial collections are the direction, and the migration note protects content, routes, history and rollback.
- Field acceptance became evidence-based: one type at a time, actual native saves/reloads and actual website previews, with gaps recorded instead of a blanket ready claim.
- Block screenshots now track provenance and distinguish 62 published-page captures from 3 renderer fixtures at the documented 65/65 local checkpoint.
- Translation safety separates human-owned content, follow-English configuration and completed AI translations, with isolated database concurrency/rollback tests.
- Current handover is candid: overnight work was unfinished; existing-language reset was held; collection migration, optional-field acceptance and other deliverables remain open.
- Eugene correctly chose to end the meeting on Blog and promise a proper indexed guide later instead of pretending every CMS workflow could fit in the demo.
- The fresh test Blog was a useful end-to-end demonstration of the existing wiring: a Page record with Resource type `blog` rendered at `/blog/test-blog` with the Blog badge and rich-text body. It demonstrated frontend mapping, while also proving why the editor’s underlying collection/type distinction needs to be clearer.
