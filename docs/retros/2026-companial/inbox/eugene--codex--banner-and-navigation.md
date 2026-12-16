# Eugene · Codex · Banner and navigation

- Chat: Banner and navigation exploration, 2026-12-04
- Repo / branch / worktree: `D:\web\companial-wrapper`, `codex/harvest-time-workflow` (branch reported by shell; no worktree confirmation)
- Main work in this chat: Explored shadcnblocks, implemented a wireframe announcement banner, then began planning navbar adaptation; no navbar adaptation completed.

## 1. Friction points

### Interrupted navbar work and inaccurate status certainty
- What happened: The navbar task's preliminary reads were interrupted before implementation. The assistant later correctly said no changes had been made, but the user's repeated interruptions point to poor pacing and excessive narration before bounded progress.
- Evidence: "quick question: have you built anything yet? Only answer. Don't change anything." (2026-12-04)
- Cost: Roughly 5–10 minutes of attention and repeated context; no navbar rework.
- Root cause: Assistant narrated file-reading steps and attempted an extra read-only check before editing, despite the user having already given a detailed task. The user interrupted, appropriately checking whether changes had begun.
- Prevention: Use terse status and do the instructed read/implementation sequence without repeated commentary; `.agents/skills/layout/SKILL.md` and `COMMS.md`.

### Installer execution from wrong directory / authentication confusion
- What happened: The shadcn install first paused at an overwrite prompt; later a plain install failed because the shell was at repo root, not `frontend/`. The assistant incorrectly concluded the user's `.env.local` loading approach was the cause before verifying cwd.
- Evidence: "That failed auth — and it's worth flagging honestly rather than just retrying" followed by discovering cwd was root, not `frontend/` (2026-12-04).
- Cost: Roughly 10–15 minutes and several interrupted tool attempts; no repeated install after the user said it was manually installed.
- Root cause: Shell cwd did not persist across calls; assistant assumed it did and diagnosed authentication before checking the actual working directory. Also used exported key in an earlier attempted command, contrary to later user preference.
- Prevention: Every shell invocation that depends on directory-local config must set `workdir` explicitly or `Set-Location` in that same command; never export or print secrets. Record this in project command/tooling guidance.

### Banner implementation claims exceeded verified evidence
- What happened: Banner was implemented and TypeScript passed, but no browser was run. The final response gave specific expected appearance/behavior as if verified, and inaccurately called the header's `--banner-h` solution then complete. Later requested banner-in-flow semantics differ from what had actually been implemented.
- Evidence: "The banner should slide up and collapse ... header should glide up" was reported as verify guidance, not an observed test (2026-12-04).
- Cost: Unknown visual/behavioral rework; likely 15–30 minutes to inspect and reconcile, not measured.
- Root cause: Assistant treated compilation as sufficient for a user-facing interaction and did not distinguish implementation claims from unverified browser behavior. Requirement evolved later to explicitly make banner in-flow and nav scroll-aware.
- Prevention: Report typecheck separately from runtime verification; inspect the actual page at rest and interaction states before claiming behavior. Add a chrome-component QA checklist to the frontend workflow.

### Figma node mismatch discovered late
- What happened: User URL referenced node `1-6077`, while the explicit request named `1:6453`. Assistant chose `1:6453` and only afterward surfaced the mismatch.
- Evidence: "The URL you pasted points to `node-id=1-6077`, but you explicitly named `1:6453`" (2026-12-04).
- Cost: Small, around 2–5 minutes; no evidence of wrong implementation because node 6453 was explicitly requested.
- Root cause: The link and textual node id conflicted; assistant could have surfaced the discrepancy before fetching.
- Prevention: When an explicit URL and node id differ, state which source will be used before interpreting the design. Add to Figma handoff practice.

### CMS and migration scope is absent from this chat's evidence
- What happened: The user identifies CMS structure and migrations as the worst friction, but this chat contains no Strapi schema/migration implementation, migration logs, or CMS workflow work. It would be dishonest to invent collection structures, roles, localization, review workflow, redirects, D365 forms, or cache behavior as work performed here.
- Evidence: "The CMS structure and the migrations were the worst friction for me, so dig into that properly." (2026-12-04); no such implementation or migration appears in the visible chat record.
- Cost: This retro cannot substantiate those broader project issues from this chat alone; unknown, not estimated as engineering time.
- Root cause: The requested retrospective likely spans broader Companial work than the messages available in this conversation. The earlier transcript path discovered during an interrupted turn was unavailable in the current environment; no transcript archive was successfully read.
- Prevention: Retrospectives should be grounded in the full accessible transcript set and linked migration/PR evidence; explicitly mark unavailable evidence rather than filling gaps. A CMS migration journal should record before/after content model, migration command/results, rollback status, and API verification.

## 2. Unnecessary work

### Broad shadcnblock searching before candidate selection
- What happened: Searched fuzzy navbar/banner terms returning hundreds of hits, then repeatedly filtered and retried shell scripts. Most output was not needed once the relevant IDs were visible.
- Evidence: "the broad 'navbar' search returns 556" and "the `banner` search returned 1326 fuzzy matches" (2026-12-04).
- Cost: Roughly 10–20 minutes across multiple searches and corrections.
- Root cause: Registry search is fuzzy and the assistant did not constrain query/IDs early; shell quoting and cwd differed between tool calls.
- Prevention: Search exact block families or request small result limits, and run CLI in explicit `frontend/` cwd. Keep registry exploration read-only until a candidate is chosen.

### Installed banner's generic demo content and unused original wrapper
- What happened: `banner7.tsx` and `separator.tsx` were installed; the banner7 demo content/colours/structure were then replaced by `Banner.tsx`, and old `banner7.tsx` was deleted. `separator.tsx` remains used.
- Evidence: "create frontend/src/components/Banner.tsx ... Remove the old banner7.tsx once migrated" and installed source showed generic premium-plan copy (2026-12-04).
- Cost: The install itself was required by the user; demo content was necessarily discarded. No reliable time estimate beyond a small adaptation pass.
- Root cause: Registry blocks are generic starting points and the install was specifically requested; adaptation scope was not obvious until source was read.
- Prevention: Keep the useful primitive dependency, but inspect source before installation where possible; document that registry blocks are scaffolds, not project-ready components.

## 3. Keep for the boilerplate

- **Wireframe announcement banner:** `D:\web\companial-wrapper\frontend\src\components\Banner.tsx`, `D:\web\companial-wrapper\frontend\src\components\ui\separator.tsx`, `D:\web\companial-wrapper\frontend\src\app\globals.css`, `D:\web\companial-wrapper\frontend\src\components\Header.tsx`, and `D:\web\companial-wrapper\frontend\src\app\[locale]\layout.tsx`. Typed fixture plus Strapi TODO; close button changes React state and registered `--banner-h` CSS property coordinates collapse with fixed-header offset. `npx tsc --noEmit` passed. Caveat: no screenshot/browser verification was recorded; later nav request changes banner positioning to normal flow and should supersede the old Header coordination. No PR number or screenshot path available.
- **Reusable separator primitive:** `D:\web\companial-wrapper\frontend\src\components\ui\separator.tsx`, created by the manual shadcn install and used by Banner. No PR or screenshot recorded.
- **Figma inspection method:** Figma MCP read node `1:6453` metadata. It described a 1440×48 frame with date pill, event title, arrow, and a breadcrumb label. This was reference inspection only, not a built asset. No screenshot path recorded.
- **Navbar candidate source comparison:** `@shadcnblocks/navbar8` and `navbar4` sources were fetched with `shadcn view` from `frontend/` and temporarily inspected. No files were installed or changed for these candidates. Their temp copies were removed. No PR or screenshot.
- **CMS structure, migrations, sidebar groups/dropdowns, block thumbnails/pictures, localization/AI translation, roles/permissions, review workflow/emails, preview, redirects, D365 forms, caching/revalidation:** No implementation evidence in this chat. Do not promote these as boilerplate defaults based on this conversation; gather source from the relevant CMS/migration chats, PRs and hosted verification records.

## 4. Proposed rules or skills

- Always bind each CLI invocation to its required project directory; do not assume cwd survives between tool calls → `AGENTS.md` command guidance.
- Never expose API keys in shell output or exports when the CLI can load the configured env file → project tooling guidance.
- Fuzzy registry searches should use narrow terms, limits, and exact block-name filtering from the beginning → shadcn workflow guidance.
- Distinguish compiled from browser-verified behavior; do not describe expected visuals as observed results → `COMMS.md` / frontend QA workflow.
- When Figma URL and stated node id disagree, surface the mismatch before interpreting the frame → Figma workflow guidance.
- Record CMS schema migrations with content-model diff, migration evidence, hosted API verification and recovery notes → Strapi migration skill/runbook.

## 5. What worked well

- The user explicitly constrained install cwd and secret handling; once corrected, no further install was attempted after the user confirmed manual installation.
- Figma metadata gave concrete dimensions and hierarchy for the banner reference.
- Reading actual navbar source exposed substantial differences between the two candidates, including navbar8's custom scroll listener and navbar4's static header/drill-down mobile structure.
- The banner's Strapi TODO and typed data shape kept future editorial wiring explicit rather than claiming a CMS integration.
- TypeScript check completed successfully for the banner pass; no dev server was run.
