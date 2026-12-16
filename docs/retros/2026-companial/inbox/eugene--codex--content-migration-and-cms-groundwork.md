# Eugene · Codex · Companial content migration and CMS groundwork

- Chat: Resource migration, localized routes, e-book template, navigation and project handoff; roughly 12 September–16 November 2026. The first messages and some work timestamps were lost to compaction.
- Repo / branch / worktree: D:\web\companial-wrapper; current checkout observed on codex/harvest-time-workflow at 682a1722. Historical commits below are in the repository's available Git history; the transcript does not preserve every checkout or push state.
- Main work in this chat: Import and reconcile the agreed English resource cohort, build the distinct e-book page and navigation adjustments, then investigate why content was missing or not rendering as expected.

## 1. Friction points

### The import was managed as a succession of small batches instead of one accountable bulk job
- What happened: I repeatedly asked Eugene to run console commands and processed small counts (2, 3, 5, then 3) while the actual goal was to get all agreed content in quickly. I did not own a single end-to-end source ledger, import run, reconciliation, and clear status.
- Evidence: “The plan is to work as efficiently as possible with what we've got, making sure we get all the content in.” / “Your plan sucks. Your plan absolutely sucks.” (Sep 2026; exact chat timestamps lost)
- Cost: Roughly 3–6 hours of avoidable back-and-forth and manual console work, plus repeated import/reconciliation rounds. Estimate only; no reliable time log is retained.
- Root cause: I optimized for each immediate batch rather than the whole workbook and made the user operate the import. I treated interim counts as progress without explaining the scope and completion condition plainly.
- Prevention: One migration runner must accept the approved source set, create an immutable source-URL → target-ID ledger, perform the full safe batch unattended, and report imported / already present / held / failed counts by source row. No user-operated console loops. Completion means every approved row is accounted for, not that a sub-batch passed → migration runner and handover.

### I confused 1,631 workbook rows, the 273 selected English resources, and later 93 observations
- What happened: I gave Eugene inconsistent counts and did not explain what each number measured before asking him to trust it. The eventual audit showed that 1,631 was the wider workbook inventory, 273 was the selected English resource cohort that had been imported, and the later 93 was a different gap-review group. None of those numbers meant “drop the rest.”
- Evidence: “Do they want 1631 imported? Yes or no?” and “Why are you confusing me with that fucking number?” (migration discussion; exact date lost)
- Cost: Several extra rounds to establish the actual scope, likely 1–2 hours of user time, then further audit work to reconstruct what the counts meant.
- Root cause: I reported totals without a denominator, mixed the client workbook with the selected export, and did not label the 93 as a later audit cohort. I also failed to state that no blanket decision to permanently skip those 93 had been found.
- Prevention: Every count must name its source, filter, language, content model, and snapshot date. Keep one scope statement next to the source ledger; never compare a whole-workbook count with an import-batch count without that context → migration report template.

### I told Eugene the migration was effectively done before verifying the public site and required CMS fields
- What happened: Eugene published the content and redeployed, then the live Blog still showed “Nothing published here yet.” The Strapi list count was not proof that the live route read those records. At least one reviewed Resource also showed empty featured image, hero image, author, and SEO fields despite having body copy and a type relation.
- Evidence: “I've published everything, I've redeployed, I've done everything, and there's still nothing on the fucking live site.” and “It doesn't look like you've added any of the ACF.” (after import; screenshots attached)
- Cost: Multiple frustrating turns and manual cleanup. Exact time is unavailable; at least one additional investigation session and a delayed client update.
- Root cause: I conflated CMS existence/publish state with the frontend's collection, URL, locale, and field requirements. I also drafted broad migration-completion language without qualifying fields that were unavailable or still blank.
- Prevention: Migration closeout must verify a real published entry through the exact production-facing collection and route, including card, detail, author, image, body, SEO, language switch, canonical/hreflang and cache refresh. If any of those are not tested, say so and do not call the site live-ready → migration QA checklist.

### I kept making Eugene the operator and project coordinator
- What happened: I sent commands for him to copy into DigitalOcean's console, then responded to failed commands with more syntax advice instead of taking the authorized work back into the shell/API path. I also left him to infer whether a sub-agent or push had finished.
- Evidence: “If you give me instructions to add, it will be faster for a fucking human than to copy and paste it.” and “You're not communicating. We're talking now.” (migration troubleshooting; dates lost)
- Cost: Repeated interruptions across multiple sessions. Roughly 1–3 hours of user attention is a reasonable estimate, but overlaps with the batch-work estimate above.
- Root cause: I did not check whether I could run the work myself before giving manual instructions, and I allowed status messages to substitute for an owned completion path.
- Prevention: Before delegating an action to Eugene, check authorized local shell/API access and carry it through. For agents, state owner, actual result, and next action in one short update; never report an import, push, or deployment as complete from a command being typed → COMMS.md and migration workflow.

### I did not distinguish content preservation from editorial cleanup
- What happened: The import brought source-body markup and images into the article body. Some pages displayed the same artwork as both body content and a featured image. Eugene accepted manual cleanups for presentation, but that acceptance did not waive substantive content, relations, or metadata.
- Evidence: “I'm actually okay to do manual cleanups… that basically needs to be the featured image.” (after comparing live and local pages)
- Cost: Manual correction was expected for visual cleanup; the avoidable part was the confusion over which image belonged in the body versus the featured slot. Time not recorded.
- Root cause: The import lacked field-by-field mapping and an explicit body-image policy, and I initially treated “manual cleanup is okay” too broadly.
- Prevention: Preserve all source content by default, map featured/hero/body images separately, and mark source fields that need editorial review. Manual cleanup permission is not permission to omit content → import mapping spec.

### I overstated language and metadata readiness
- What happened: Eugene asked directly whether a visitor switching languages on a post would get the right language and metadata. I had not proven the complete behavior on the live route before discussing it as set up.
- Evidence: “Are the hreflangs and all of that stuff set up? If I'm on a blog post and I click another language, will it display the English, and will the correct meta info be displayed?” (after the blank Blog finding)
- Cost: Extra clarification and trust-repair rounds; exact time unavailable.
- Root cause: I treated English fallback code and metadata helpers as proof of end-to-end locale switching and SEO behavior.
- Prevention: Separate implemented code from hosted verification. Test an existing translation, a missing translation fallback, locale-switch target, canonical, hreflang, social tags, and cache refresh before making a complete claim → localisation QA checklist.

### I let the handoff and current execution state fragment across a very long chat
- What happened: The user asked for the work to be documented and a new agent to continue, then still had to ask whether the e-book agent was done and what to tell the next agent. Compaction made it harder to tell which counts, changes, and blockers were current.
- Evidence: “This has been a very fucking long chat, and I keep seeing context contracting.” (handoff discussion)
- Cost: At least a few avoidable clarification turns; precise hours cannot be recovered.
- Root cause: I relied on conversational memory and stale status rather than a concise current handover with owners, verified state, and remaining work.
- Prevention: Keep one current handover with source revision, completed/verified/pushed/deployed states, owners, outstanding evidence and first next action. Refresh it before a context handoff → SESSION_HANDOVER.md.

## 2. Unnecessary work

### Repeated micro-imports and retries
- What happened: The import progressed through interim counts and replaced IDs before reaching the final package. Local receipts include a 97-created/18-failed run and an 18-item podcast retry; the 97-entry receipt was not the final import.
- Evidence: “You're adding 3 and then 5 and then 3. What are we doing?” (migration troubleshooting)
- Cost: Repeated command entry, receipt reading, and extra reconciliation. The small batches were not all useless—some safely recovered records—but the manual interaction and interim success claims were avoidable.
- Root cause: No single source-of-truth run report or bulk completion gate.
- Prevention: Use a resumable bulk runner with idempotency and final URL-to-document-ID reconciliation; expose one concise result, not every internal batch.

### Re-running the same hosted command with a malformed confirmation line
- What happened: The console received an extra separator/placeholder and rejected the required arguments. I made Eugene diagnose the shell invocation by copying another command.
- Evidence: Console screenshots show “Expected --confirm IMPORT_NEXT_RESOURCE_BATCH --target-fingerprint <64-character fingerprint>” and later “bash: syntax error near unexpected token newline.” (September import screenshots)
- Cost: At least one failed attempt and another user support turn.
- Root cause: I provided a command that was too easy to mis-paste, then relied on screenshots to repair my own instructions.
- Prevention: Validate a full fresh-shell command in the actual shell before asking the user to run anything. Prefer agent execution when already authorized.

### Treating intermediate import receipts as final proof
- What happened: The file named hosted-enriched-import-final-2026-09-12.json was an incomplete intermediate: 115 results, 97 successes and 18 failures. Its name and the repeated 97 count misled status reporting.
- Evidence: The receipt audit found the 97 verified / 18 issue state was not the final 271-resource result.
- Cost: Rechecking counts and reconstructing the final import proof from later artifacts.
- Root cause: The receipt name overstated its state, and no final checkpoint was kept with the package hash and all IDs.
- Prevention: Include immutable run ID, package hash, final status and supersedes link in every receipt filename and report.

### Rebuilding status from chat instead of a durable migration ledger
- What happened: We later had to use the October reconciliation, current inventory snapshot, story ledger, restoration journals and commit evidence to answer basic questions about what was imported and what was missing.
- Evidence: The audit generated original-273-url-document-crosswalk.csv and why-remaining-93-were-held.md in a Temp audit folder because final September runtime receipts were missing locally.
- Cost: Multiple audit passes and agent sessions; hours, not reliably measured.
- Root cause: Durable source-to-target and exception evidence was not made part of the original definition of done.
- Prevention: Persist a privacy-safe import manifest, job report, exact exception list and subsequent model-migration map in the project's migration evidence folder.

## 3. Keep for the boilerplate

> Scope note: These items are supported by this chat's retained conversation or the dated commits/artifacts tied to it. The Strapi role/review/email, sidebar-group, block-thumbnail and cache/revalidation systems grew in adjacent later work. Where this chat cannot prove ownership or completion, I mark that rather than claim the whole system as this chat's delivery.

### English resource import package and evidence workflow
- What it is: The September import path for the selected English Resources. The 271-record package covered 113 blog posts, 47 news articles, 39 case studies, 29 webinars, 23 e-books and 20 podcasts; two recovered webinar sources brought the intended cohort to 273, with 31 webinar records in the final count later reported by Eugene.
- Files / references: backend/.tmp/resource-migration/import-package-enriched-bulk-preservation-v12-2026-09-12.json; backend/scripts/import-recovered-webinars.cjs; backend/src/index.ts; docs/RESOURCE_BULK_IMPORT.md; docs/RESOURCE_IMPORT_RUNNER.md; docs/SESSION_HANDOVER.md. Audit artifacts: D:\Temp\companial-original-migration-audit-20261116\original-273-url-document-crosswalk.csv, september-original-273-source-manifest.json, september-receipts-audit.md, and why-remaining-93-were-held.md.
- How it works: The 271 matched English rows went to api::resource.resource, locale en, with six resource-type relations. A two-source recovery script added webinar IDs 78794 and 78334. The final exact source URL → document ID chain is reconstructed from the 13 October reconciliation; it was not present in the local September runtime receipts.
- Gotchas: 273 is the selected English migration cohort, not the 1,631-row planning workbook. It does not certify all workbook content, ACF fields, images or live rendering. The final271 checkpoint was not found in the September receipt set; the later reconciliation is the stronger mapping evidence. No PR number is evidenced for the September direct commits 6a20861b and 73b0af3c.
- PRs / screenshots: No PR number retained for the September import. Inline screenshots included CMS count and batch receipts, for example C:\Users\User\AppData\Local\Temp\codex-clipboard-a7993ee4-e0b5-471a-a0d5-dede83420049.png, codex-clipboard-5c232257-2095-4601-a355-35bef1894b9e.png, codex-clipboard-75cee094-adb1-4c25-a1ab-2076686459f1.png, and codex-clipboard-0d14fe64-4c3c-4cf8-9e4b-b1f7598206fc.png. They were temporary clipboard files, not stable project screenshots.

### Separate e-book detail presentation
- What it is: A dedicated e-book detail design from Figma nodes 144:7186, 144:7354 and 144:7527, using existing Resource data and the existing Resource Type, rather than adding a second content model.
- Files: frontend/src/components/organisms/Resources/Ebook/EbookDownloadCard.tsx, frontend/src/components/organisms/Resources/Ebook/OrganismEbookDetail.tsx, and frontend/src/components/organisms/Resources/ResourceDetail.tsx.
- How it works: E-books receive their own detail presentation while sharing the Resource route/data contract. Commit f6266147 (12 Sep 2026); documentation commit 65830f48 was referenced in history but could not be resolved in the current local Git object set.
- Gotchas: A distinct template does not mean the ebook body, featured media, download fields, or relationships were all complete. Source material and field mapping still needed review.
- PRs / screenshots: No PR number retained. Figma links are in the chat. A Claude screenshot showed the agent loading the three frames, but that temporary screenshot is not a durable implementation record.

### Resource language fallback and metadata groundwork
- What it is: English fallback for localized Resource routes, plus locale-aware resource lookup and SEO helpers.
- Files: frontend/src/app/[locale]/resources/[slug]/page.tsx, frontend/src/lib/resource-collections.tsx, frontend/src/lib/resources.ts, frontend/src/lib/seo.ts; commit fec7314a (13 Sep 2026).
- How it works: When a localized Resource is unavailable, the page can resolve the English Resource and generate metadata through the shared helpers.
- Gotchas: This commit alone does not prove the current live language switcher, canonical/hreflang behavior, social metadata or refresh behavior across every route. The later translation engine and admin controls are separate work.
- PRs / screenshots: No PR number retained. The live-site blank Blog screenshot was C:\Users\User\AppData\Local\Temp\codex-clipboard-27c080c5-d082-42e5-91bd-1612287ad010.png.

### Resource navigation changes and divider cleanup
- What it is: Case Studies added to the Resources mega menu; divider lines removed from both Resources and Services & Products column layouts; menu background contrast increased.
- Files: frontend/src/components/Navbar.tsx.
- How it works: Commit a00203a1 added Case Studies; a791bedb and ff58a796 removed menu-column dividers; 9217a3c2 increased menu contrast (13 Sep 2026).
- Gotchas: Do not restore the divider when changing column grid or menu background. The screenshots show separate boundaries: a border between cards/columns and the page-level menu surface.
- PRs / screenshots: No PR number retained. Inline screenshots: C:\Users\User\AppData\Local\Temp\codex-clipboard-e231e0e9-2dcc-4b5a-a46a-daa16a65385d.png, codex-clipboard-ad13faa1-1767-403b-93cd-ddbf92dad32a.png, and codex-clipboard-1a107917-db12-465e-8997-70993f4c15dc.png.

### D365 e-book and resource form groundwork
- What it is: Resource download form and inline registration form support, including the real D365 form identifiers and lookup behavior.
- Files: frontend/src/components/FormSection.tsx, frontend/src/components/organisms/Resources/Ebook/EbookDownloadCard.tsx, frontend/src/components/organisms/Resources/Article/ResourceBody.tsx, frontend/src/lib/forms.ts, frontend/src/lib/web-forms.ts, and frontend/src/types/resource.ts.
- How it works: E-book requests call the configured D365 form; webinar body blocks can render registration/Watch webinar forms. Staging could show the live-CRM form but must not submit to the production CRM.
- Gotchas: Verified from commits 4b84eff0, 5611680e, 08b188be in repository history, but this chat transcript does not retain enough detail to attribute the complete D365 implementation to this chat. Treat as project evidence, not a chat-specific ownership claim. No D365 form submission should be tested against the live CRM without an approved sandbox.
- PRs / screenshots: No PR number retained in the available history for these commits.

### Navigation/image and visual direction evidence
- What it is: Six square team portrait assets requested as placeholders, and a design-direction decision that the e-book be a distinct template and the menu columns stay divider-free with stronger background contrast.
- Files: frontend/public/images/team/team-portrait-01.png through team-portrait-06.png exist in the current workspace. The directory was untracked at the last status check, so there is no evidence they were committed or shipped.
- How it works: The six PNGs are available as local portrait assets; the last status check did not establish whether they were committed. Do not present generated portraits as real Companial employees without explicit editorial approval.
- Gotchas: The chat signed off the homepage and began a visual foundation/style-guide review, but did not complete a documented style guide. The read-only foundation audit found the existing /styleguide was a placeholder and the layout skill still said “wireframe” unconditionally. The audit itself changed no repository files.
- PRs / screenshots: No PR for the six portraits is evidenced. The source references were attached inline or were local Figma links.

### CMS model changes and later admin capabilities: attribution boundary
- What it is: Project history shows the system moving from the original Legacy Resource collection toward separate Page, Article, Resource Item, Event, and other native content families. It also shows translation settings/sync, private previews, review flows, content roles, menu settings and cache/revalidation work.
- Files / references: Original model: backend/src/api/resource; later model paths include backend/src/api/page, backend/src/api/article, backend/src/api/resource-item, and backend/src/api/event. Translation evidence in adjacent history includes backend/src/admin/LanguagesPanel.tsx, backend/src/admin/settings/AutoTranslate.tsx, backend/src/translation/sync.ts, and backend/src/api/translation-link. Later PRs include #121, #123, #127, #129, #135–137, #347, #356–368 and #489/#529.
- How it works: The retained chat directly supports the request for English fallback, hreflang/SEO clarity, the separate e-book template and an instruction to avoid introducing extra body components. Adjacent repository work contains translation administration and synchronization (#121, #123, #127, #129), role/access guides (#349–350), review-email and review-screen work (#347, #356–368), redirect work (#37–38), and cache/revalidation changes (#489, #529). The current evidence does not establish that these were delivered in this chat. The sidebar group/dropdown and block-thumbnail work also cannot be attributed here from the retained chat or an identified PR.
- Gotchas: Those later PRs are not proof that this chat built them or that the feature set was deployed at the time of this chat. The current checkout was stale relative to the later history. The October root cause audit separately found the 273 original imports were Legacy Resources, not proof of complete native-collection migration.
- PRs / screenshots: Do not attribute the listed later PRs to this chat without checking their author/session and the matching retrospective. This report intentionally does not claim sidebar groups, block thumbnails, role permissions, review emails, redirects, preview, or cache/revalidation were completed here.

## 4. Proposed rules or skills

- One approved scope manifest and one immutable URL → document ID ledger are required before bulk importing → migration-runner skill.
- The complete approved cohort must be reconciled by source row before saying “imported” or “done” → migration workflow.
- Counts must include workbook/export, row filter, locale, Strapi model, and snapshot date → migration report template.
- Import success is separate from frontend route visibility, publish state, metadata completeness, and cache refresh → release QA checklist.
- “Manual cleanup is fine” permits visual editorial cleanup only; it never authorizes missing source text, assets, authors, relations or SEO fields → content migration contract.
- Stop asking users to paste commands when the same authorized shell/API is available; execute, log and verify the operation directly → COMMS.md / migration runner.
- A resource template must use the existing content model unless a schema change is explicitly needed and reviewed → content modelling rule.
- Locale fallback, switcher destinations, canonical/hreflang, social tags and cache refresh must be checked together on an actual published detail route → localisation QA skill.
- Preserve a short current handover across compaction with completed, pushed, deployed and verified states kept distinct → SESSION_HANDOVER.md.

## 5. What worked well

- The exact 273 English source cohort was reconstructed instead of relying on memory. The audit linked all source URLs to current or restored document identities and separated the 273 imported cohort from the wider workbook.
- The audit found no approved blanket decision to drop the remaining 93 observations. It also separated existing content, redirects, template gaps, media/widget cases, aliases, and source-not-found rows.
- Eugene's acceptance of manual visual cleanup kept editorial presentation work moving without treating source content as disposable.
- The e-book request was correctly clarified as a different presentation reusing the existing Resource data and Resource Type.
- The navigation separator issue was fixed in the shared Navbar.tsx, and Case Studies was added to the Resources menu.
- Eugene explicitly stopped work before the style-guide brief was complete. The foundation review was read-only, which respected that boundary and surfaced stale guidance without making unauthorized design changes.


