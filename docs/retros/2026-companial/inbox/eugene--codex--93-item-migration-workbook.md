# Eugene · Codex · 93-item migration workbook

- Chat: “Read project. Use SharePoint to update Check Migrated content.xlsx…” through the request for a Claude handoff, 2026-11-17–2026-12-04
- Repo / branch / worktree: `D:\web\companial-wrapper`; branch/worktree not established in the retained chat context
- Main work in this chat: Prepare and verify a workbook containing 93 migration markings, then attempt to replace the SharePoint workbook; the SharePoint replacement was not completed.

## 1. Friction points

### SharePoint update left incomplete
- What happened: I built a clean local workbook with all 93 marks but did not successfully upload/replace the existing SharePoint file. The user asked to hand the task to Claude rather than have me continue.
- Evidence: “The SharePoint workbook still needs to be replaced with this clean file.” (2026-11-17)
- Cost: Roughly 30–60 minutes of browser/upload work and at least one extra user turn to request a usable Claude prompt; exact time is not available.
- Root cause: I let a failure in direct cell entry lead to a new artifact workflow, then handed off before completing the core external update. My final turn summarized status instead of giving the immediately requested direct handoff until the user had to ask again.
- Prevention: For spreadsheet edits targeting a connected cloud file, check connector availability and write/replace capabilities first, then choose one end-to-end path and verify the cloud file before stopping. If browser upload is required, inspect the folder contents and upload controls before creating intermediate workbook artifacts. Put the cloud-document completion checklist in the spreadsheet skill.

### Browser cell entry damaged the live workbook during experimentation
- What happened: Direct entry of long destination URLs failed and shifted focus into the Name Box, creating accidental named ranges and partial edits. A clean local copy had to be rebuilt from the original workbook to avoid carrying those changes forward.
- Evidence: “The live workbook tab currently contains partial experimental edits and accidental named ranges (`perience`, `perienceVerified`, `rified`) plus possibly corrupted general page cell D4.” (2026-11-17)
- Cost: Roughly 15–30 minutes, one failed editing round, plus rebuild and visual review; estimates only.
- Root cause: I used a live production-like shared workbook as a scratch surface before confirming reliable multi-cell paste or a supported workbook editing connector. I did not make a copy before testing entry behavior.
- Prevention: Before editing a connected workbook, use a duplicate or local working copy for a write-path test. For bulk edits, bind the workbook through the artifact/session integration or upload a validated replacement; avoid using coordinate-driven typing for long multi-column payloads. Add a preflight/rollback-safe workflow to the spreadsheet skill.

### The tool handoff was weak and the first answer missed the user’s immediate need
- What happened: After the user said “Maybe Claude can connect better to this,” I responded with a status handoff summary rather than a copyable, complete instruction. The user had to ask: “Brow, give me the fucking proper message to send to Claude.”
- Evidence: “Fair call. I’ve stopped without running any imports.” (2026-11-17), followed by the user’s correction (2026-11-17).
- Cost: One avoidable turn and a few minutes of friction.
- Root cause: I treated the comment as a request for closure instead of inferring the practical need: a ready-to-send task brief. I also did not clearly distinguish “file ready” from “SharePoint updated.”
- Prevention: When a user names a replacement tool/person after a stalled task, supply a copyable handoff containing the exact source, destination, completed checks, known hazards, and remaining action in the same response. Report external writes as incomplete until verified.

### Project-wide CMS and migration history was not available in this chat record
- What happened: The requested retro asks for extensive Strapi structure and migration history, but this chat’s retained history only covers the 93-row workbook marking and SharePoint attempt. The user specifically says CMS structure and migrations were the worst friction, yet the detailed implementation events, PRs and artifacts are not present here.
- Evidence: The first task was “Use SharePoint to update Check Migrated content.xlsx from the completed 93-item marking list…” (2026-11-17). The only retained migration artifact is the final marking list and workbook summary.
- Cost: Unknown; no defensible estimate for the broader CMS/migration work can be reconstructed from this chat alone.
- Root cause: The request spans Companial work beyond the scope and preserved transcript of this chat. A project board/handover is not a substitute for evidence of what this chat built.
- Prevention: Keep retrospective-ready delivery notes alongside each migration: source inventory, source-to-target mapping, collection model decisions, import command and dry-run/result, reconciliation counts, exceptions, PR/deployment identifiers, and screenshots. When a retro requests the entire account history, inspect linked task chats/artifacts before asserting specifics; mark unavailable evidence plainly.

## 2. Unnecessary work

### Live workbook experiments before selecting the bulk-update path
- What happened: Several direct browser cell-entry attempts were made; they created partial edits and accidental named ranges, after which a clean artifact was rebuilt from the original workbook.
- Evidence: “The browser editor is not preserving long URLs reliably, so I’m switching to the safe workbook route…” (2026-11-17)
- Cost: Roughly 15–30 minutes and one abandoned editing approach.
- Root cause: No initial workbook copy or connector capability check for bulk updates.
- Prevention: Test write behavior on a duplicate and use a deterministic bulk-write method before modifying the shared original.

### Local clean replacement artifact was not used to complete the requested destination update
- What happened: The clean file and verification outputs were generated and reviewed, but SharePoint replacement remained pending. The file was useful as a handoff but did not finish the task.
- Evidence: “Replace the existing SharePoint workbook with that clean file…” (Claude prompt prepared 2026-11-17; no completion evidence follows in this chat.)
- Cost: The artifact-generation and review work did not reach the requested cloud outcome; exact time unknown.
- Root cause: Stopping at a locally verified artifact rather than keeping the task open through SharePoint verification.
- Prevention: Define completion as the requested destination state, not as a valid intermediate file; keep the final upload and reopen verification in the same task.

## 3. Keep for the boilerplate

### Reconciled 93-item marking workbook (intermediate deliverable)
- What it is: A clean copy of the tracker with the completed status, verified destination URL, and evidence fields filled for 93 rows across eight sheets.
- File: `D:\web\companial-import-20261117\outputs\migration-redirect-tracker-final\Check Migrated content.xlsx`; source list: `D:\web\companial-import-20261117\docs\migration\reports\2026-11-17-final-93-excel-marking-list.md`; verification: `D:\web\companial-import-20261117\outputs\migration-redirect-tracker-final\verification.json`.
- How it works: Matches rows by old URL identity rather than row number, then writes status, destination, and `Verified` evidence into columns D–F. Counts: General pages 3, DE 12, NL 23, ES 9, IT 11, PT-BR 7, FR 22, Missing Urls v2 6.
- Gotchas: This is a local intermediate; this chat did not verify that it replaced the SharePoint workbook. Five pre-existing formula errors in column C were deliberately left unchanged.
- PRs / screenshots: No PR. Preview paths recorded in the chat summary: `D:\web\companial-import-20261117\outputs\migration-redirect-tracker-final\General-pages.png`, `Crawl-DE.png`, `Crawl-NL.png`, `Crawl-ES.png`, `Crawl-IT.png`, `Crawl-PT-BR.png`, `Crawl-FR.png`, `Missing-Urls-v2.png`.

### Strapi model, sidebar, blocks and thumbnails
- This chat did not implement or verify Strapi collection structure, sidebar groups/dropdowns, block thumbnails or pictures. No paths, PRs, or screenshots for those items are evidenced in this chat. They must be gathered from the migration implementation chats and repository history; do not treat the project-wide AGENTS instructions or current board as proof that this chat built them.

### Localisation, AI translation, permissions and editorial review
- This chat did not build or change localisation/AI translation, roles and permissions, review workflow or email notifications. No chat-specific file paths or PRs are evidenced here.

### Preview, redirects, D365 forms, cache and revalidation
- This chat prepared redirect verification markings in the workbook only. It did not create or modify preview behavior, redirects, Dynamics 365 forms, caching, or revalidation code. The tracker is migration evidence, not implementation of those systems.

## 4. Proposed rules or skills

- For bulk edits to a connected workbook, validate the editing path on a copy and do not experiment in the shared original → spreadsheet skill.
- Treat cloud replacement and reopen verification as required completion steps whenever a user asks to update a cloud workbook → spreadsheet skill.
- When handing work to another agent/tool, provide a copy-ready brief immediately and state what is complete versus pending → agent communication guidance.
- Migration jobs should emit a durable source-to-target mapping, row counts, exceptions, and deployment evidence with the marking list → migration workflow / project documentation.
- Retrospectives should only attribute changes supported by this chat’s transcript or linked artifacts; explicitly flag missing history → retro template guidance.

## 5. What worked well

- The final marking list was matched using old URL identity, making the workbook update resilient to row ordering.
- The local workbook was checked against all 93 expected identities and final values, then visually reviewed across the eight affected sheets.
- The failed live edits were identified and excluded from the clean replacement artifact; the five unrelated pre-existing formula errors were preserved rather than silently changed.
- The eventual Claude handoff clearly specified the source list, prepared workbook, damaged live-edit state, sample verification, and the instruction not to rerun imports.
