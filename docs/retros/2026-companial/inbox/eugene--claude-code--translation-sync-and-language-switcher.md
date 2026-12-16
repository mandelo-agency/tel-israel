# Eugene · Claude (Claude Code harness in the Claude app) · Translation UI review → translation sync engine → demo prep → language switcher

- Chat: "Companial translation UI review", first request: "Review the translation and review screens, then create design artifacts for us to look at." Ran about 4 to 11 Nov 2026, with this retro on 4 Dec.
- Repo / branch / worktree:
  - mandelo-agency/companial-wrapper; cloud clone at /home/claude/companial-wrapper with node_modules symlinked from /home/claude/repo; worktrees under /home/claude/wt/*.
  - Branches: feat/translations-made-simple, fix/voice-all-languages, fix/translate-every-line, fix/cardtag-and-activity-guard, docs/localisation-demo-handover, fix/language-switcher-panel.
- Main work in this chat:
  - Redesigned the translation and review UX.
  - Built the Pages "follow English" AI translation engine, with the Languages panel, Activity screen, queue and revalidation.
  - Prepared the 9 Nov client localisation demo and wrote the Codex handover.
  - Redesigned the language switcher (desktop panel and mobile sheet).

Honesty note: this chat did NOT do the collection split (Community, Services and so on, 13 to 15 Nov). Other chats did. But this chat worked on top of the "everything is a Page" model for a week, saw it and never flagged it. That part is covered in point 1.

## 1. Friction points

### I saw the "everything under Page" model and didn't raise it (the CMS structure)
- What happened:
  - On 9 Nov I documented, as plain fact, that Offers were "Pages with pageType `service`/`sub-service`" (25 of them) and that success stories were Pages with `pageType 'success-story'`.
  - I built the translation engine around only two types, `SYNC_TYPES = { page, resource }`.
  - I never asked the permissions question: can someone own Services without owning every Page? Four days later that question cost a full day per family to undo.
- Evidence:
  - My own handover, `docs/reviews/2026-11-09-localisation-demo-handover.md`: "**Offers**: Pages with pageType `service`/`sub-service`, URL `/de/services/<slug>`; 0/8 translated." (9 Nov)
  - The post-mortem `docs/postmortems/2026-11-13-flat-page-model.md`: "Between 5 and 11 November 2026 the separate Strapi collection types for Services, … were folded into the single `Page` collection … From that point nobody could be given Services … without being given every Page."
- Cost:
  - The fold and the split back were done outside this chat: a full day on 13 Nov for Community and Services, then the rest through 15 Nov.
  - The translation engine had to be generalised afterwards. `SYNC_TYPES` now comes from a `TRANSLATION_TYPES` registry in `backend/src/translation/types.ts`, and there is a translation grid (PR #447). That is roughly another day spread over later chats.
- Root cause:
  - There was no written Strapi structure rule, so an agent followed whatever pattern it found.
  - I treated the content model as somebody else's decision and context, not as something to check.
  - Translation scope was set per content type without first listing every type and asking who owns it.
- Prevention: `AGENTS.md` and the `strapi-structure` skill get the post-mortem rules: one collection type per family; the permissions test decides; `pageType` is only for layout variants; any create, merge or split of a type needs a written yes. Plus a rule for every agent: "If you notice a family modelled as a `pageType`, stop and flag it, even if it isn't your task."

### Migrated and script-imported content broke translation state
- What happened:
  - Content imported by scripts ran with no user attached (`actor == null`), so `syncMode()` sent it to check-first and left it at "awaiting-check". All 25 Offers and most success stories showed 0 of 8 languages, while the panel claimed "8 of 8 translated".
  - The deploy backfill marked English copies left over from the WordPress migration as "already translated", so Polish stayed half English.
  - The old Nordic languages (Danish, Norwegian, Swedish) were still set up from the migration.
- Evidence:
  - "Deleting a language in Strapi also deletes all content stored in that language. That's the old Nordic articles and pages from the migration… If there's nothing added that's real content… remove them. I want things clean." (5 Nov)
  - PR #167 body: "The deploy backfill marked migrated English copies as already translated, so unchanged fields kept English text."
  - From the 9 Nov demo prep: the Offers and success stories had 0 of 8 languages translated, with `lastResult: awaiting-check`.
- Cost: about 3 hours finding and fixing the Polish and backfill problem (#167, #169, #170). The wrong "8 of 8" panel was still open on demo day (task #13). Untranslated Offers were a gap I had to tell you to admit to in the meeting.
- Root cause: migration scripts wrote straight to the database, outside the normal editorial path and without a named system user. The new translation state was inferred from existing content instead of being written explicitly. Nobody owned "what state is migrated content in?"
- Prevention:
  - Boilerplate migration rules:
    - Every import writes through the Document Service as a named system actor.
    - It writes an explicit translation and review state; it never marks anything "synced" or "translated".
    - It is idempotent and dry-run by default, and its report is kept in `docs/migration/reports/`.
    - Unused locales are removed before import, not after.
  - Add a `migration` skill with these rules.

### I designed around a separate Translations screen that you didn't want
- What happened:
  - I reviewed the existing Translations and Worklist screens and polished them into two full canvas options (A: guided steps, B: one inbox), plus an icons board.
  - You rejected the premise: regional people should translate on the item itself.
  - In-place AI translation was for Resources only. Pages follow English automatically.
- Evidence:
  - "Bro, it doesn't make sense… why is there a separate translation? Why is it not on the actual page?… I'm a French bro. I need to be able to add a new resource in that place." (4 Nov)
  - "I can't believe he did a separate build for this." (4 Nov)
- Cost: about half a day on two canvases (Option A, Option B) and the review around them before the third canvas, "Translations, made simple", landed.
- Root cause:
  - The brief said "review these screens", and I improved what existed instead of asking whether it should exist.
  - The earlier decisions (Adnan, 13 Oct: Pages sync from English, regions proofread) were in docs, but I didn't weigh them before designing.
- Prevention: `ui-review` skill: before polishing a screen, write the user journey for each role in 5 lines and check it against the client decisions in `docs/reviews/` and `docs/meetings/`. If the journey questions the screen, raise that first.

### I reported things without reloading or opening what you needed to see
- What happened:
  - I reported results from stale tabs.
  - I opened Vercel in the wrong Chrome profile.
  - I opened only some language versions, so you couldn't see the whole picture.
- Evidence:
  - "Bro, you never refreshed. For fuck's sakes, man." (6 Nov)
  - "You did not listen… open it up in a different browser…" (6 Nov)
  - "The only thing that really annoys me is the fact that you did not open Danish, Norwegian, and Swedish… that, to me, gives me the full fucking picture." (5 Nov)
- Cost: about 1.5 hours of back and forth, plus trust.
- Root cause:
  - The browser-profile map lived only in chat and memory, not in the repo.
  - I had no "reload before you report" habit.
  - When showing a page, I didn't open every language version of it by default.
- Prevention:
  - `AGENTS.md` gets a browser map: which profile is for what (CMS and site, Vercel and DigitalOcean, which admin login).
  - `COMMS.md` rule: reload every tab you report on. To show a localised change, open all languages and both the CMS and the site.

### Replies too long, too technical, wrong words
- What happened:
  - Dense multi-section replies came while you were clicking.
  - I used developer words like "Sync again asked", "check-first", "actor" and "robot".
  - I gave role explanations in the abstract instead of as a walk-through story.
- Evidence:
  - "Give me IF rules… Give me how it would look for a French manager and for a reviewer. I'm still not getting the fucking picture." (4 Nov)
  - "Every response you have is a lot… keep responses very short and easy for me to understand." (9 Nov)
  - "Please, rather call it an AI agent. Don't call it a robot." (9 Nov)
- Cost: about 2 hours of re-explaining spread over the chat.
- Root cause: I wrote for a developer reading at leisure, not for someone clicking through a demo. Explaining roles in prose instead of as "Marie, French manager, clicks X".
- Prevention: `COMMS.md`, already Eugene's style; make it binding for agents:
  - One step per message while he clicks.
  - Explain roles as a named-person journey.
  - A glossary of UI words: "AI agent", "Shows English", "Not translated yet".

### PRs and merging were a constant tax
- What happened:
  - This chat produced about 20 PRs in a week (#164, #167, #169, #170 to #174, #178, #190, #269 and more). My tools couldn't merge, so every one needed you to click.
  - Early on I asked you to "Connect GitHub" without explaining it.
- Evidence:
  - "Connect GitHub. What the fuck do you mean with this?" / "Which fucking one? Bro, the reason I'm annoyed is I've never had an agent asking me for this." (4 Nov)
  - "This is becoming a pain: I need to do these pull requests all the time." (6 Nov)
- Cost: about 1 to 2 hours of your clicking and waiting, and some deploys were split that could have been one.
- Root cause:
  - There was no merge policy for agents.
  - I fixed things one PR at a time instead of batching.
  - The GitHub connection wasn't set up at session start.
- Prevention:
  - The boilerplate gets a `PR_WORKFLOW.md` default:
    - Agents may merge their own green PRs (or a named merger agent does it).
    - One PR per batch of related fixes.
  - Session-start checklist: GitHub connected, merge rights confirmed, browser map read.

### Translation bugs only showed up live
- What happened:
  - Polish left headings in English: the AI treated "Translation workflow" as a name (#169, #170).
  - Big pages were refused instead of batched (#172).
  - The Activity screen returned a 500 error because another agent added the localized field `cardTag` without classifying it for translation (#190).
- Evidence: "I see it did not work…" (6 Nov). On demo morning (9 Nov) the Activity screen was down with a 500 error.
- Cost: about 4 hours over the week, the worst of it on demo morning.
- Root cause:
  - Tests used a mock provider.
  - There was no guard stopping new schema fields from bypassing the translation classifier.
  - Another agent and I touched the same schema in parallel.
- Prevention:
  - Built: `backend/scripts/test-translation-fields.cjs` in CI. It walks every schema and fails on any unclassified localized text field.
  - Boilerplate rule: a new localized field without a translation classification fails CI. A live smoke test (one real page, one language) runs after every translation deploy.

### Menu, footer and tags found untranslatable on demo morning
- What happened: on 9 Nov you tested a page in the navigation and the menu stayed English. The menu and footer live in the Global type, and taxonomies weren't in the sync either. We discovered it hours before the client meeting.
- Evidence:
  - "Everything needs to be translatable, basically… I don't want to sit and say, 'Oh, but this is an issue,' or 'This is done, not thought out properly.'" (9 Nov)
- Cost: a scramble before the demo, a handover to Codex (task #15) and a gap you had to admit in the meeting.
- Root cause: I never made a coverage list of every localized type and the words visitors actually see. The scope was "Pages and Resources" because that's what the brief named.
- Prevention: when translation is set up in a new project, generate a coverage table automatically: every localized type and field → translated by / owned by / fallback. Anything with no answer blocks "done".

### Progress and status UX was misleading
- What happened:
  - The panel said "8 of 8 translated" and "Publishing updates 8 languages" when nothing existed.
  - "Translate now" showed a "Sync again asked" pop-up with no progress, then the row jumped straight to Recent activity.
  - Two loaders showed at once.
- Evidence:
  - "It says it's skewed, and then I don't see any progress bar like we have on the other page… It should immediately load in its space." (9 Nov)
  - "Anything that's a little bit weird is the fact that you have two loaders… Be honest." (6 Nov)
- Cost: 3 rework notes (tasks #13 and #14, plus the double loader) and some trust during the demo walkthrough.
- Root cause: counts and labels came from config ("ticked") instead of real state ("a live translation exists"). Each screen built its own feedback.
- Prevention: `cms-ux` skill rules:
  - Every count comes from real database state.
  - Every background action shows progress where it was started (same component everywhere), then a tick, then the log.
  - No internal state names in the UI.

### Slow CMS, and the "14 editors" question came late
- What happened:
  - A page's translations ran one after another, so publishing English with 8 languages took minutes.
  - You asked what happens with 14 people, and the answer was that Strapi froze.
  - Simple requests took about 1.6 s; Activity took 8 to 13 s.
- Evidence: "What if 14 people are working on the site?… Strapi completely froze." (6 Nov)
- Cost: about half a day to build the queue, watchdog and recovery (#174, #178).
- Root cause: the engine was designed for one demo user, with no load target. The droplet size wasn't questioned.
- Prevention: the boilerplate ships the job queue (bounded parallelism, retries, restart recovery, stuck detection) from day one. Every background feature states its expected concurrency.

### Smaller ones
- **Double refresh after publish:** "I don't want to always tell the client to refresh twice" (6 Nov). Fixed in #173: revalidate one page by document tag and warm its path. Make this the boilerplate default.
- **Language switcher not checked with real CMS:** my last test ran locally without CMS content, because the browser tab group was gone and you'd said not to create a new one. PR #269 went over with a "still to check on the preview" note. Prevention: keep one named, persistent browser group per project, recorded in `AGENTS.md`.

## 2. Unnecessary work
- **Option A and B canvases for the separate Translations screen** (about 4 Nov), plus the icons board for Translations and Worklist. Superseded by "Translations, made simple" once the separate screen was rejected. About half a day.
- **Polishing `Translations.tsx` for English-only users** landing on Pages: mostly made moot once in-place translation was decided.
- **The double progress UI** (#174 era): removed after your "two loaders" note.
- **Nordic languages:** they existed in Strapi from the migration and were deleted on 5 Nov. Any setup that touched them was wasted.
- **Page auto-sync for launch:** the full Pages "follow English" engine (#164 to #178) was built for the 9 Nov demo. On 15 Nov you decided no translated languages go live for now, so most of it is parked for the next phase. Not wasted (keep it, see 3), but built earlier than it was needed.
- **Codex brief #15 ("menu labels from the Page")** assumed the flat Page model (`navLabel` on Page). The model split days later, so that part of the plan was obsolete before it was built.
- **The "everything is a Page" fold itself**, done outside this chat (#162, #187, #210, #218, #267): the biggest piece of undone work on the project. This chat built on it without challenging it.
- **Language switcher artboards:** options B and C and the mobile drill-down screen were cheap explorations and were dropped. Fine as exploration, listed for completeness.

## 3. Keep for the boilerplate

Paths are on `origin/main` of companial-wrapper as of 2 Dec 2026. Items marked *seen, not built here* were built in other chats; I only checked that they exist.

### Localisation and AI translation (built in this chat, generalised later)
- **What:**
  - English is the source. When a Global publisher publishes English, every ticked language is translated by the AI agent and published.
  - Each language can be unticked ("Shows English", with a reason), ticked again ("Translate again from English" or "Bring back the old <language>"), or edited directly, which unsyncs it.
  - Regions proofread and suggest fixes back to Global.
- **Files:**
  - `backend/src/translation/`:
    - `types.ts`: `TRANSLATION_TYPES` registry, which now drives `SYNC_TYPES`.
    - `sync.ts`: the English-publish middleware and job queue.
    - `provider.ts`: the AI call, with a retry for lines returned unchanged.
    - `content.ts`: `textClassification()` decides copy, keep or skip per field.
    - `permissions.ts`, `settings.ts`, `grid.ts`, `from-english.ts`, `proofread.ts`, `proofread-email.ts`, `publish-progress.ts`, `guard-allowance.ts`, `locales.ts`.
  - Content types: `translation-config`, `translation-default`, `translation-draft`, `translation-link`, `translation-profile`, `translation-suggestion`.
  - Admin UI in `backend/src/admin/`: `LanguagesPanel.tsx`, `PublishProgress.tsx`, `ConfirmButton.tsx` (click again within 5 s), `TranslateFromEnglishPanel.tsx`, `GlobalTranslationPanel.tsx`, `NotInLanguageYet.tsx`, `translation-grid.ts`, `translation-access.ts`, `unsync-header.ts`, `settings/` (Settings → Translation: Activity, Language voice, defaults).
- **PRs:**
  - #164: the main build.
  - #167: English copies and the "All languages" voice.
  - #169 and #170: translate every line.
  - #172: batching at 60 fields or 8000 characters.
  - #174: queue with 2 languages in parallel, retries, restart recovery, watchdog, Activity screen and progress.
  - #178: fast Activity; "stuck" only with evidence.
  - #190: `cardTag` classification and the fields CI check.
  - #447 (later chat): every type locked in the translation grid until ticked.
- **Tests:** `backend/scripts/test-translations.cjs`, `test-translation-sync.cjs`, `test-translation-settings.cjs`, `test-translation-fields.cjs` (registered in `scripts/ci-checks.mjs`).
- **Gotchas:**
  - Classify every new localized field, or Activity returns a 500 error.
  - Never infer "translated" from existing content.
  - Imports with no user attached land in check-first.
  - Default voice is one "All languages" voice with a never-translate list (Companial, Microsoft Dynamics 365, Business Central, Copilot).
  - Default every type to locked in the grid. Turning translation on is a Super Admin decision per type and language.
- **Docs:** `docs/TRANSLATION_SYNC_BUILD_PLAN.md`, `docs/reviews/2026-11-05-translations-live-test.md`, `docs/reviews/2026-11-09-localisation-demo-handover.md`.
- **Designs:**
  - Canvas "Translations, made simple": https://claude.ai/artifact/S2hmpC6QqqYPr8GFqMxNJp
  - Superseded options, kept for reference: Option A https://claude.ai/artifact/MgqRDuvEczD4trod8ymoLU and Option B https://claude.ai/artifact/WMpzGcuQAA5hTzPLE5dCVu

### Caching and revalidation (built in this chat)
- **What:**
  - The Strapi webhook reaches `frontend/src/app/api/revalidate/route.ts` about 1 s after a save.
  - Saves of drafts only are skipped.
  - It invalidates the index tag `strapi:<type>` plus `strapi:<type>:doc:<documentId>`, then warms the changed path with `after()` using the preview cookie, so the first visitor gets fresh HTML without a double refresh.
- **PR:** #173. Rules live in `.agents/skills/strapi-fetch/SKILL.md`: no global timer, singularName contract, byte-exact webhook secret.
- **Tests:** `frontend/scripts/test-revalidate.mjs` (11 checks).
- **Gotcha:** translation publishes must trigger the same webhook for every language.

### Reviews list (built in this chat)
- **What:**
  - One Reviews list (renamed from Worklist) with To check, Sent back and Done.
  - Plain status words with icons: Draft, Waiting for review, Approved not live, Live, Needs changes.
  - A "This page isn't for your role" screen instead of "Page not found" or "Whoops".
  - One "Emails are off" notice instead of Retry email on every card.
  - Proofread items ("Page updated from English": Looks good or Suggest a fix) and "Fix suggested" items for Global.
- **Files:** `backend/src/admin/Worklist.tsx`, `review-words.tsx`, `NoAccess.tsx`, `backend/src/translation/proofread.ts`, `proofread-email.ts`. Review assignments and emails: `backend/src/api/review-*` (*seen, not built here*).
- **PR:** #164, which includes commit f133361c.

### Language switcher (built in this chat)
- **What:**
  - Desktop (1024 px and up): a mega panel matching the nav menus. Intro, fallback note and "You're viewing" on the left; a Global-first two-column card grid on `data-navigation-gradient`; selected language gets an ink outline and a tick.
  - Below 1024 px: the header menu's "Language" row and the footer pill open one drag-to-close bottom sheet (vaul).
  - The switching logic is unchanged: translated page alternates and English fallback.
- **Files:** `frontend/src/components/LocaleSwitcher.tsx`, `frontend/src/components/ui/drawer.tsx`, `frontend/src/components/Navbar.tsx`, plus the notes in `docs/DESIGN_FOUNDATION.md` and `.agents/skills/design-system/SKILL.md`.
- **PR:** #269.
- **Design:** https://claude.ai/artifact/WAuEn7iaWTGEqKRxPigLCL
- **Gotcha:** the subtitle must not be truncated; use `text-xs` in the desktop grid.

### Collection structure (*seen, not built here*; the rules matter more than the code)
- `docs/postmortems/2026-11-13-flat-page-model.md`: the 10 Strapi structure rules. Make them binding in the boilerplate `AGENTS.md` from day one.
- Current families each have their own API folder under `backend/src/api/`: `community`, `service`, `service-subpage`, `success-story`, `isv-solution`, `company-page`, `article` (Blog and News), `resource-item`, `event`, plus `page` for generic pages only.
- Boilerplate default: start with one collection per family, shared block components and shared frontend templates. Never `pageType` for families.

### Sidebar groups and dropdowns (*seen, not built here*)
- `backend/src/admin/content-sidebar.ts`, `ContentSidebar.tsx`, `ContentSidebarNavigation.tsx`, `admin-menu.ts`, `admin-menu-adapter.ts`, `content-manager-navigation.ts`.
- Decisions: `docs/reviews/2026-11-11-cms-sidebar-groups.md`, `2026-11-11-cms-service-sidebar.md`, `2026-11-11-community-sidebar-label.md`.
- Gotcha: a sidebar group is presentation only, never permission separation.

### Block thumbnails and pictures (*seen, not built here*)
- `backend/src/admin/ComponentThumbnail.tsx`, `component-thumbnail-adapter.ts`, `backend/public/component-previews/` (with `sources.json`), `backend/scripts/preview-component-thumbnails.cjs`, `test-component-thumbnails.cjs`.
- Coverage notes: `docs/reviews/2026-11-11-block-preview-coverage.md`.
- PRs: #279, #282.

### Roles and permissions (*seen, not built here*, partly decided in this chat)
- Translation permission actions registered in `backend/src/translation/permissions.ts`; they appear in Settings → Roles → role → Settings tab → Translation.
- Who has what: `docs/CLIENT_ACCESS_DECISIONS.md`, `docs/reviews/2026-11-12-global-content-publisher-role.md`.
- Gotcha: roles can only be clean if collections are per family (see the post-mortem).

### Preview (*seen, not built here*)
- `frontend/src/app/[locale]/page-preview/`, `review-preview/`, `translation-preview/`, `migration-preview/[slug]/`; `backend/src/admin/page-preview-cache.ts`.
- Notes: `docs/reviews/2026-11-11-saved-preview-gate-audit.md`.
- PRs: #270, #271.

### Redirects (*seen, not built here*)
- `backend/src/api/redirect/`, `backend/src/admin/RedirectCsvAction.tsx`, `redirect-words.ts`.
- Follow-up: `docs/reviews/2026-11-10-ivar-redirect-follow-up.md`.
- PRs: #229, #230, #231.

### D365 forms (*seen, not built here*)
- Environment switch: `docs/CRM_ENVIRONMENT_SWITCH.md`.
- Brief: `docs/WEBSITE_FORMS_BRIEF.md`.
- Gotcha: switching sandbox to production must be configuration only, never a code edit.

### Screenshots
- The screenshots from this chat are attachments in the Claude chat, not files in the repo. Copy them in if wanted. The names, all under `/mnt/user-data/uploads/` in the chat container, are:
  - **Activity "Translate now" without progress:** `ed4f5c94-image.png`, `6d56c1f2-image.png`
  - **Unticking, the reason box and Turn back on:**
    - `7f5c6b0b-image.png`: "Show English" reason box
    - `e43b2b01-image.png`: "Will show English" preview after Untick all
    - `a0d53e0c-image.png`, `17ded5ee-image.png`: "Turn Dutch back on"
    - `868b7978-image.png`: live in 28 s
  - **English menu and footer on /nl:** `ace56e34-image.png`, `2c69bfa3-image.png`
  - **Old language dropdown:** `68425c9a-image.png`, `427bd120-image.png`
  - **Mobile sheet review:** `ed161e33-image.png`

## 4. Proposed rules or skills
- `One collection type per content family; pageType is only for layout variants` → boilerplate `AGENTS.md` and a `strapi-structure` skill
- `Creating, merging or splitting a collection type needs a written decision naming the permissions impact and an explicit yes; silence is not approval` → `AGENTS.md`
- `Any agent that sees a family modelled as a pageType stops and flags it, even off-task` → `AGENTS.md`
- `Migrations write through the Document Service as a named system actor, dry-run by default, never mark anything translated or synced, and keep a report in docs/migration/reports/` → `migration` skill
- `Remove unused locales before importing content` → `migration` skill
- `Every localized text field must be classified for translation; CI fails otherwise` → `scripts/ci-checks.mjs` and the translation skill
- `Setting up translation starts with a coverage table of every localized type and visible string (menu, footer, taxonomies, site chrome)` → translation skill
- `Counts and status labels come from real database state, never from config or ticks` → `cms-ux` skill
- `Every background action shows progress where it started, then a tick, then the log; one shared progress component` → `cms-ux` skill
- `No internal state names in the CMS UI ("check-first", "actor", "Sync again asked"); say "AI agent", never "robot"` → `cms-ux` skill and `COMMS.md`
- `Before polishing a screen, write each role's journey in 5 lines against the client decisions in docs/; question the screen first` → `ui-review` skill
- `Reload every tab before reporting; to show a localised change open every language plus the CMS` → `COMMS.md`
- `Browser profile map (which Chrome for CMS and site, which for Vercel and DigitalOcean) lives in AGENTS.md, not chat` → `AGENTS.md`
- `One step per message while Eugene clicks; explain roles as a named-person journey` → `COMMS.md`
- `Agents merge their own green PRs; batch related fixes into one PR` → `PR_WORKFLOW.md`
- `Session start: GitHub connected, merge rights checked, browser map read, one persistent browser group per project` → `AGENTS.md`
- `Background jobs ship with bounded parallelism, retries, restart recovery and stuck detection, and state the expected concurrency` → boilerplate backend default
- `Revalidate by document tag and warm the changed path; skip draft-only saves` → `strapi-fetch` skill (already there; keep as default)
- `After a translation deploy, run one live smoke test (one real page, one language) before reporting` → translation skill

## 5. What worked well
- **Canvases before code.** Three translation canvases and the language-dropdown canvas let you decide by clicking, and the final builds matched what you approved.
- **Fan-out with an integrator.** Four to six sub-agents worked in parallel worktrees, I merged and integrated, and an independent read-only reviewer checked before deploy (#164).
- **Offline test suites for each translation piece.** 19 backend suites, plus the schema-walking fields check that would have caught the demo-morning 500.
- **The click-again confirm** (about 5 s, same spot) for risky toggles. You liked it, and it beats modal dialogs.
- **Undo built in from the start.** Untick with a reason, "Bring back the old <language>", "Translate again from English". It made the live demo safe to run.
- **Guided click-along on demo morning.** You clicked, I explained one screen at a time and wrote notes into one batch (tasks #11 to #16) instead of fixing mid-tour.
- **A Codex handover file in the repo** (`docs/reviews/2026-11-09-localisation-demo-handover.md`) instead of a chat paste, so the next agent had full context.
- **Revalidation by document tag with warming:** one refresh, done.
- **Honest scoping in the moment.** For example: "Menu and footer are next, same AI agent, same panel" rather than hiding the gap from the client.
