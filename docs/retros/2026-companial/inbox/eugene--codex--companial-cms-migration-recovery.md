# Eugene · Codex · Companial CMS structure, migrations and recovery

- Chat: Initial CMS/editor screenshots and migration concerns through the 97-item import handoff, approximately 2026-11-12–2026-12-04; the visible record includes earlier work summaries and a fresh-chat handoff.
- Repo / branch / worktree: Main project `D:\web\companial-wrapper`, plus isolated recovery, forms, docs and migration workspaces noted below. This was a long coordination chat, not one implementation branch; branch/PR provenance is incomplete for several changes.
- Main work in this chat: CMS structure and editor workflow, content recovery and migration reconciliation, D365 form rules, app documentation relocation, launch checks and a standalone handoff for the still-outstanding import.

## 1. Friction points

### The CMS content model was patched before its editorial structure was settled
- What happened: Content families lived or were edited through a shared Page model while the desired permission boundaries required distinct content types. UI permission patches and the correct collection-model discussion happened in the same stream, so it was hard to tell a workaround from a finished structure. Eugene repeatedly had to restate that the collections themselves must match how editors work.
- Evidence: “Each of those needed to have its own collection type, but the fucking agent went and hacked the shit out of it!” (conversation history); “Perhaps a good place to start is with one page with the community, getting it right.”
- Cost: Eugene explicitly said the team had spent “3 or 4 fucking hours with the agents” on issues. That is a user-reported total for the surrounding debugging, not a measured estimate attributable only to the shared-Page mistake. More rework is likely, but this chat does not support a precise total.
- Root cause: The team treated permissions and sidebar presentation as the first problem instead of first agreeing the content ownership model, then validating the model against real records, routes, editor fields and permissions. Several agents worked in batches without one reconciled schema/migration ledger.
- Prevention: Before any permission patch, require an editorial-model table: content family → collection UID → frontend route → locale behavior → who can create/update/publish → migration source/count. Reject a Page-based workaround when a family is required to be independently permissionable. Put this in `EDITORIAL_AUTOMATION.md` and the Strapi migration checklist; require schema/API proof before content cutover.

### Migration “missing” status was asserted before database and source evidence were reconciled
- What happened: The webinar/recording discussion bounced between rename/filter incompatibility, disconnected records, missing database entries, backups and possible deletion. Statements about totals also shifted (31/35/36), and blame toward a person was considered without evidence. The safer answer required checking the actual database, historical backup, source site, decision workbook and route mapping together.
- Evidence: “Of course, you need to check the fucking database. Check. It might be somewhere in the database still.” and “I'm telling you now, it's somewhere in the database. It's just not pointing to the right stuff.” (conversation history).
- Cost: Several hours of high-stress investigation and recovery coordination are evident, but the transcript does not isolate a reliable number. Do not count the separate user-reported 3–4-hour agent-debugging period again as an additional measured loss.
- Root cause: Early answers inferred deletion from what the frontend or current collection showed. Naming changes, collection compatibility, locale filters, live URLs, source data and historical backups were not initially represented in one evidence ledger. No evidence in this chat proves Adnan deleted the records.
- Prevention: For every recovery claim, first produce an ID-level reconciliation across live DB, backup DB, published/draft/locale state, source URL and current route. Use “not found in this query” until all locations are checked. Record counts with their scope (records, locales, URL observations); never infer intent or deletion from absence in one collection.

### “Verified” in the workbook did not visibly resolve the original red warning
- What happened: The workbook retained the original “Not migrated (404 op nieuwe site)” note while another column showed `Verified`. Eugene reasonably read the red source note as saying the row was still broken. The sheet needed a clear resolution state and evidence, with the old observation preserved for traceability.
- Evidence: “But why do I still see the ‘not migrated’? Why would you not change that? I mean, that's so stupid. You need to make it green or something to see that I have fixed it.”
- Cost: At least one avoidable review-and-correction round; roughly 15–30 minutes of attention, estimate only. The confusion risked obscuring real outstanding rows.
- Root cause: The status design did not visually distinguish immutable source notes from current resolution. “Verified” was too generic and the red note remained the most salient signal.
- Prevention: Keep the original note in a clearly named “Source observation (unchanged)” column; add “Resolution” with explicit values (`Recovered`, `Redirect verified`, `Still missing`, `Needs decision`) and conditional formatting that makes resolved rows green. Reopen the actual SharePoint workbook and inspect the affected rows before claiming it is updated.

### Agent QA did not meet the apples-to-apples content check Eugene needed
- What happened: Agents left fields empty or did not populate all editor fields, then some frontend checks focused on responsiveness or isolated pages instead of comparing CMS content to the rendered page. Eugene asked for every relevant CMS field, especially hero content, to be entered and displayed so he could compare like for like.
- Evidence: “The agent didn't fill in all the fields, and that's making me furious to see this again.”; “For the rest, we are checking the content of the CMS against the frontend.”
- Cost: The user reported 3–4 hours with agents and repeated manual pointing-out. The precise share caused by incomplete content population is unknown.
- Root cause: The acceptance checklist measured code/UI existence rather than a complete populated content fixture and a field-by-field rendered comparison. Agents also misread the scope as a responsive audit of the whole frontend.
- Prevention: Each content-family QA fixture must populate every field that can change the frontend, then record CMS value → frontend location → result for each field. Responsive checks apply only to the explicitly responsive scope (webinar form here); all other checks are content parity at agreed desktop references. Do not report “fully tested” from source review alone.

### SEO defaults became locked/custom data instead of editable fallbacks
- What happened: The intended SEO behavior was clear: suggest the page title, derive a description from page content, use the hero image when present, leave canonical empty, and fall back to the global social image only at render time. The deployed UI instead showed populated values as custom/greyed fields, a global image in the editor, and an explicit canonical URL. Eugene had to explain that defaults should not remove editability or be persisted as overrides.
- Evidence: “Why would agents make it so that I can't change anything?” and “The social share image should pull in something from the hero, not automatically from the global. If there's nothing to pull in, there should be nothing displaying, but on the frontend, it should pull in the global image.”
- Cost: At least two rounds of clarification and review. Exact engineering/rework time is not supported by the chat.
- Root cause: The implementation conflated a derived frontend fallback with a saved CMS value, and did not test the published-entry edit flow. “Automatically filled” was interpreted as persisting values rather than calculating suggestions/fallbacks while keeping explicit overrides editable.
- Prevention: Specify each SEO field as `editor value`, `derived suggestion`, and `render fallback`; keep canonical blank unless explicitly set. Test editability on both draft and published entries, then verify actual HTML metadata and social image precedence.

### Communication blurred plans, actions and verified live state
- What happened: Eugene repeatedly had to ask whether agents were active, whether a deployment was live, what had actually been changed, and why work stopped. At points, responses explained plans while he was asking for a direct answer or a concrete handoff. The workbook update was also described as done before the user could see the resolved status in the actual list.
- Evidence: “Why did you stop?”; “Never stop. Don't stop, especially if you've got agents running.”; “You're being fucking vague. You're not saying what is missing or what is not.”
- Cost: Repeated status-chasing across many turns; a rough 30–60 minutes of user attention is plausible, not directly timed.
- Root cause: No stable task ledger separated `planned`, `changed locally`, `merged`, `deployed`, `checked live`, and `externally updated`. The assistant also asked again about choices already supplied and did not always answer the sentence-level question first.
- Prevention: Every status update starts with the direct answer, then gives exact state per item and the next action. Keep a compact handover with owner, evidence, live status and blocker; don’t say “done” until the requested destination (CMS, workbook, deployment, email draft) is verified.

### Role decisions were made before matching the person's real publishing scope
- What happened: Greta was initially discussed under a narrower marketing role; Eugene had to clarify that she needed to publish all content, including homepage content. Invitations and drafts also had to be corrected when a CMS entry URL was mistaken for the personal registration link.
- Evidence: “NO she needs to publish”; “We need to assign correct rilese.... check her email too”.
- Cost: Several rounds of role explanation and email correction, roughly 30–60 minutes of attention; estimate only.
- Root cause: Roles were described by label rather than tested against concrete content families and actions, and the account/invitation lifecycle was mixed with email drafting.
- Prevention: Use a role capability matrix with create/edit/publish by collection and language; verify the role in the live CMS before drafting the invitation. Keep the one-time registration URL separate from the CMS content URL and have a short invitation checklist.

### The remaining import count was not stable at handoff
- What happened: The user called the remaining work a 97-item import. The read-only migration closeout described 93 URL observations after the 38-story recovery, while an older September runner also contained “97 present / 18 absent” language unrelated to this queue. A fresh standalone Codex chat was created to reconcile the exact queue before importing.
- Evidence: “Now hand the 97-item import over to a fresh Codex agent with everything it needs so nothing gets lost. NOT SUB AGENT.” The handoff warned: “The audited ledger has 93 URL observations; do not assume that is identical to 97 import items.”
- Cost: Import did not start in this chat; reconciliation is a required safety step, not wasted import time. The count mismatch caused an extra handoff/reconciliation step; minutes not measurable.
- Root cause: Different artifacts counted rows, URLs, locales and import identities differently, and the old runner’s count looked deceptively relevant.
- Prevention: Every import brief must state unique source identities, locale variants, URL observations and excluded/already-present records as separate counts, with a single machine-readable queue as the execution authority. Never import to make a headline count match.

## 2. Unnecessary work

### Permission/UI patches around a shared content model
- What happened: Some permissions work was treated as a way to make the existing shared Page model usable, while the settled direction was to split independently managed families into their own collections. The chat does not identify every patch that was later removed, so this is a confirmed source of rework but not a complete list of reverted commits.
- Evidence: “This means we are hacking. We are patching and doing shitty work. Do you agree?”
- Cost: Included in the user-reported 3–4 hours above; do not add it again.
- Root cause: Implementing access controls before the content model was reviewed.
- Prevention: Model-first gate in the Strapi change checklist.

### Test/demo content and mistaken-language draft
- What happened: QA entries were created to test content and roles, and at least one English draft was created where the source was Dutch. The mistaken draft was backed up and deleted with Eugene’s explicit approval; test data was later cleaned.
- Evidence: The user specifically approved deleting “only that mistaken English draft” after clarifying the source was Dutch.
- Cost: Small cleanup and verification; exact time unknown.
- Root cause: Test data was not consistently isolated or labeled by locale before creation.
- Prevention: Use a dedicated QA naming/locale convention and cleanup ledger; verify the source language before creating migrated content.

### Repeated manual explanations of role/form/editor rules
- What happened: Rules were supplied in detail, then revisited as if open decisions: editors must not type CRM form IDs, page types should select forms automatically, and no page should show two forms. Eugene had to restate settled constraints.
- Evidence: “You're trying to be too fancy with your shit. What did you send to Greta?” and the detailed SP-29/SP-30 rule supplied in the chat.
- Cost: A few avoidable clarification rounds; roughly 20–40 minutes of attention, estimate only.
- Root cause: Constraints were not captured once as acceptance tests and carried into each agent’s brief.
- Prevention: Store explicit invariants in the task handover and automated schema tests, then link agents to them instead of paraphrasing.

## 3. Keep for the boilerplate

### Content-family collections and editorial navigation
- What it is: The intended model separates independently managed content families so roles can be assigned at the right level. The chat and handoff name Community, Services, Service subpages, Success Stories, ISV Solutions, Company pages, Blog & News/article, Resource items and Events as separate editorial areas; legacy resources are hidden rather than treated as a target family. The screenshots show a grouped “Website content” sidebar with separate destinations.
- Paths / evidence: `D:\web\companial-wrapper\backend\`; editor screenshots are user attachments in this chat, not saved repository evidence. The fresh collection cutover was reported for community, services/subpages, success stories, ISV, company, article and resource-item. Exact schema filenames and a complete before/after schema diff are not preserved in this chat.
- How it works / gotchas: This structure permits per-family permissions and avoids presenting unrelated fields on one generic Page. Treat the Event/D365 collection separately. Verify the actual deployed schemas and record counts before calling the migration complete; this chat itself exposed uncertainty about that proof.
- PRs / screenshots: PR numbers for the original collection cutover are not recoverable from this transcript. User screenshots: `C:/Users/User/AppData/Local/Temp/codex-clipboard-83bbfbd3-2e58-430e-bb7b-06a937c9e479.png` and `...-272f8b87-4f5c-4dfd-beec-58c90b4bdc7d.png` are role/collection screenshots, but are temporary chat attachments, not durable boilerplate assets.

### CMS form IDs and form-selection invariants
- What it is: One central CRM connection config owns sandbox/production IDs in `backend/src/crm/connection.ts`. Keys include `form.contact`, `form.resourceDownload`, `form.expertBooking`, `form.isvEnquiry`, `form.newsSubscribe`, `form.eventsSubscribe`, `form.eventConsent` and `form.membership`.
- How it works: Event registration/consent, ISV enquiry, Contact, and gated Resource/Success Story download forms are automatic from type/context. General pages alone may expose an admin-only `None / Book a 1:1 / News & Events subscribe` choice. No editor types IDs; no page renders two forms; standard Blog & News editors get no Form block or Downloads and forms section. Existing article forms were mapped to central keys and old typed IDs removed after backup and verification.
- Paths / PRs: `backend/src/crm/connection.ts`; affected old field schemas include `backend/src/components/shared/subscribe-card.json`, `backend/src/components/sections/form-hero.json`, `backend/src/components/resource/form.json`, `backend/src/components/resource/delivery.json`, plus Page and ISV schemas. Forms report: `D:/web/companial-forms-sp29-sp30-20261116/docs/reports/2026-11-16-forms-sp29-sp30.md`. PRs #394 and #395; DigitalOcean deployment `b2947eac-6b8f-4ab1-8f8b-de14c95923e3` was reported Active. The report says campaign and central definitions plus published Article forms were checked, but writer create/save and real CRM submission were still unverified.
- Gotchas: Membership remains a separate central key even while mapped to Contact in Production, so it can switch later. Do not conflate Strapi editor control with D365 event source/sync.

### Translation safety, language roles and own-language editing
- What it is: Locale-specific editing/translation behavior was tightened, including own-language Blog & News and Resource writing, kept-text handling, proofreader field restrictions, reviewer roles and translation fingerprints.
- Paths / PRs: Fingerprint rule `ABSENT_WHILE_BLANK` in `backend/src/translation/content.ts`; `backend/scripts/test-services-fingerprint.cjs` is cited by the task brief. The release notes in chat mention PRs #351–#354 (editor UX, role guides, CMS QA, performance), #392/#393, and the #394/#395 forms work; the exact mapping of every release PR to a translation change is not fully preserved. Confirm source before copying any implementation into a boilerplate.
- How it works / gotchas: Keep blank-field translation state from changing existing fingerprints; preserve language locks and editor permissions. A translated entry must be verified in its own locale and on the rendered route, not inferred from the English entry.

### Review workflow and reviewer emails
- What it is: A simplified review inbox was reported: one editor, approve the latest version, publish-from-editor closes the review, approver identity shown, and reviewers by language. Review emails for reviewers/writers use the Companial brand; Resend was configured server-side.
- Evidence / paths: Summary stated nine language reviewer roles and that only language reviewers, never Super Admins, receive review mail. The exact code paths, PR and durable screenshots are not present in this chat; verify them from the forms/review worktree before adopting.
- Gotchas: Verify the live role matrix and actual email delivery. A successful role setup is not proof every reviewer can perform the intended transition.

### Preview and published frontend links
- What it is: Draft preview uses a signed preview ticket. The user initially questioned “Preview draft” on a published entry; the screenshot showed the Draft tab selected while the entry had a Published badge. The misunderstanding was corrected, but editors still need an obvious direct published URL alongside draft preview.
- How it works / gotchas: A saved draft preview is not a published route; preview forms are disabled. For a published entry, open the published locale/version and provide its canonical frontend URL separately. This chat did not establish the exact frontend preview implementation path or PR.
- Screenshot: `C:/Users/User/AppData/Local/Temp/codex-clipboard-07fc98da-cca3-4958-936d-2a79588dc856.png` (temporary attachment; no durable path).

### SEO inheritance and editor override contract
- What it is: The agreed behavior is a page-title fallback for SEO title, a description derived from the hero introduction or first body text, the page hero image for social sharing when one exists, then the global image only as a frontend fallback. Canonical URL stays empty unless an editor deliberately sets it. Editors can override derived suggestions.
- Paths / evidence: The Community collection rollout was described as including SEO inheritance, but the user screenshot showed locked-looking values, global social image and an explicit canonical URL. This chat does not preserve the implementation path/PR or prove the corrected behavior shipped. Do not treat that earlier “deployed” statement as verified.
- Gotchas: An inherited fallback must not silently persist as a custom override. Confirm both editor input behavior and rendered metadata for published and draft content.

### Redirects and one-hop policy
- What it is: One-hop redirects are a standing user requirement. The migration closeout distinguishes exact content, aliases, locale routes, overviews and exclusions; wildcards require both positive and negative tests so unrelated URLs cannot be redirected accidentally.
- Paths / evidence: Migration reports in `D:/web/companial-migration-gap-20261116/docs/migration/reports/`, especially `2026-11-16-full-workbook-closeout.md` and its `-rows.csv`. The docs move used `docs/migration/reports/2026-11-17-apps-docs-redirects.csv`; seven exact rules were reported on the old WP Engine site and 56 URL variants checked. Do not treat that seven-route docs set as proof that every general migration redirect is done.
- Gotchas: Keep trailing slash/query behavior explicit; test final destination and chain length, and avoid wildcard overreach. The 93 remaining observations were not all redirects and the final import was not executed in this chat.

### Apps documentation move and backups
- What it is: The seven current manuals were moved from `companial.com/apps-docs/` to `docs.companial.com`; 460 related media assets were inventoried/copied, seven old paths redirected, and WordPress backups downloaded and integrity-checked.
- Paths: Execution workspace `D:/web/companial-apps-docs-plan-20261117`, branch `codex/apps-docs-plan`, commit `9d43475d`; report `docs/migration/reports/2026-11-17-apps-docs-plan.md`. Backup archives are under `D:/CompanialBackups/2026-11-17/`. Evidence/screenshot folder is `D:/Temp/companial-apps-docs-20261117/` (individual filenames are listed in the report, including `docs-root-final-desktop.jpg`, `docs-backend-pages.jpg`, seven `*-desktop-final.jpg` and seven `*-mobile-final.jpg`, and `source-seven-redirects-published.jpg`).
- How it works / gotchas: Native WordPress pages and imported media preserve the docs; basic Elementor and Essential Addons widgets were required. Docs password protection was removed after backup, while the seven pages remained noindex. DNS was already pointed at WP Engine; no DNS change was needed. Keep the old main WP site intact for post-launch private reference until separately secured.

### Recovery and migration ledger
- What it is: Success Story recovery was reported as 38 observations restored/verified; the workbook had 45 affected rows updated, 44 green and one Efima row amber for editorial comparison. The full closeout explicitly said 38 of 572 noted observations were proved recovered, not that the entire workbook was complete.
- Paths: Recovery workspace `D:/web/companial-story-recovery-20261116`; broader ledger `D:/web/companial-migration-gap-20261116/docs/migration/reports/2026-11-16-full-workbook-closeout.md` and `2026-11-16-full-workbook-closeout-rows.csv`. A later read-only audit grouped the “93” as 29 existing/routing, 40 template/destination, 10 media/widget and 9 unavailable-source observations; this is not automatically a count of 93 content imports.
- Gotchas: Preserve original client notes but add a visually clear resolution column/status. Reconcile unique content identities separately from URL/locale observations. The outstanding import was handed to a fresh standalone Codex chat; it was not completed by this chat.

### Cache, revalidation and performance
- What it is: Project defaults recorded in the handoff are `strapiFetch` with `revalidate: false` plus tags and webhook-driven refresh, without global timed revalidation. A performance change was reported in PR #354: database pool 4→10, preview builds stopped pre-rendering every page, cheaper reads/indexes, and backend scaled to three containers.
- Paths / evidence: `frontend` data-layer behavior belongs with `.agents/skills/strapi-fetch/SKILL.md` and `backend` revalidation implementation; PR #354 was reported as the performance change. This chat does not preserve an end-to-end live cache invalidation test for every newly separated content family.
- Gotchas: Verify the webhook secret match without printing values and test a real edit → publish → revalidate → frontend refresh path for every new content type.

### Durable evidence gap
- What it is: The user attached many screenshots, but most are temporary clipboard files; there is no durable, indexed screenshot set for the Strapi collection schema, block thumbnails, all roles, AI translation or complete editorial forms in the chat record.
- Prevention: Save before/after evidence into the task report folder using stable names and link each screenshot to a specific route, locale, role and expected behavior. Do not cite a temporary clipboard path as a permanent project artifact.

## 4. Proposed rules or skills

- Settle content-family ownership and permission boundaries before UI patches or imports → `EDITORIAL_AUTOMATION.md` and Strapi migration checklist.
- Distinguish record IDs, locale variants and URL observations in every count → migration workflow and report template.
- Do not claim missing/deleted until live DB, backups, source site and locale/filter behavior are reconciled → recovery runbook.
- Workbook closure must preserve original notes while adding a prominent green resolution state and evidence URL → migration workbook template.
- Populate every frontend-affecting CMS field before content-parity QA; responsive checks only where assigned → CMS acceptance checklist.
- Report `planned / changed / merged / deployed / live-verified / externally-updated` separately → `COMMS.md` and handover template.
- Verify each role against collection × locale × action before inviting a user → role matrix and onboarding checklist.
- Form IDs belong only in central CRM connection settings; enforce no-ID schema, one-form-per-page and admin-only General Page selection with tests → forms schema tests and editor guidance.
- SEO fallbacks must remain editable suggestions, computed without storing overrides; leave canonical empty by default and use the global image only after page-level media fallback → editorial automation and SEO rendering tests.
- Use an exact-route one-hop redirect manifest with wildcard positive and negative tests → redirect import/verification tooling.
- Every migration handoff must identify the authoritative queue and explain count units before starting → `SESSION_HANDOVER.md` and migration report template.
- Keep permanent screenshots with route, locale, role and expected outcome metadata → QA evidence convention.

## 5. What worked well

- Eugene repeatedly corrected scope and clarified the intended content model, especially the distinction between separate CMS families and page-field hacks.
- Recovery was eventually treated as an evidence problem: use backups, IDs, locale state, current routes and source pages, and avoid accusing an editor without evidence.
- Temporary backup databases and recovery credentials were treated as temporary, with explicit cleanup confirmation and the production CMS left untouched.
- The central CRM connection rule gave the forms work a clear invariant and prevented editors from handling technical IDs.
- The docs move was backed up before editing, retained the old main WordPress environment, verified media integrity, and tested direct redirects without a DNS change.
- The migration closeout explicitly warned that “unresolved” did not mean “missing,” and separated routing/template/source cases from actual recovered content.
- When the user asked for a fresh Codex agent rather than a subagent, the work was handed to a standalone project chat with the source artifacts, known count discrepancy, recovery evidence and a warning not to confuse an unrelated old “97” script result with the current queue.

