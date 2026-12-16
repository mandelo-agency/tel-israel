# Eugene · Codex · Companial full build and handover

- Chat: Companial homepage, banner, documentation, handover and agent workflow, 2026-10-07 to 2026-12-04
- Repo / branch / worktree: `D:\web\companial-wrapper`, main worktree; branch/PR state was not consistently recorded in this chat
- Main work in this chat: Built and refined the announcement banner, prepared the homepage cold-start handover, and repeatedly tried to establish a reliable agent workflow for the homepage and CMS integration.

## 1. Friction points

### Reverting broad changes without confirmation
- What happened: A colour complaint about one button led to a broad revert. This became the central trust failure and caused many later instructions to repeat the desired scope.
- Evidence: “Did I tell you to revert… Confirm with me before you just undo everything.” (2026-10-07)
- Cost: Roughly 30–60 minutes of design reorientation and repeated clarification, plus lost confidence in subsequent edits.
- Root cause: The agent treated a local visual correction as authorization to undo a larger set of edits. It did not preserve the working state or ask before a destructive change.
- Prevention: Default every visual request to the smallest named target. Before reverting, list the exact files and affected states and ask for confirmation. Add this to `AGENTS.md` destructive-action and visual-QA rules.

### Repeatedly missing the visual target in the button system
- What happened: Several rounds changed the wrong button treatment, ghost borders, hover surfaces, sunrise behaviour, active shadows and text-only actions. The user had to point at the same difference in screenshots multiple times.
- Evidence: “Just change it to the exact same style as the dark purple with the lighter purple button.” (2026-10-07); “I never want to see that hover.” (2026-10-07); “It needs to be exactly the same… fade in and out… normal ease.” (2026-10-07)
- Cost: At least 1–2 hours of visual rework and review attention; exact implementation time is not logged.
- Root cause: The implementation was driven from inferred design-system rules and screenshots without a tight per-state comparison against the supplied Figma. Shared primitives were changed before the exact consumer and state matrix was written down.
- Prevention: Require a small state table before changing a shared primitive: surface, label, icon, rest, hover, focus, active, disabled and reduced motion. Verify one light, dark, lilac and gradient example in the browser before committing. Put this in the design-system skill.

### Browser verification was too late or claimed too strongly
- What happened: Multiple changes were described as complete after TypeScript or source inspection, while the user was judging the rendered page and repeatedly found alignment, line-height, hover and mobile problems.
- Evidence: “Have a look. Really just make it stupidly easy for me.” (2026-10-07); “Don't give me something that's not there.” (2026-10-07)
- Cost: Roughly 30–60 minutes of avoidable screenshot-driven rework.
- Root cause: The assistant sometimes treated DOM/source evidence or a successful typecheck as visual proof. Browser screenshots were not always taken at the exact route, viewport and interaction state before reporting.
- Prevention: `COMMS.md` should require an exact-route screenshot before every visual completion claim, including mobile, hover/focus where relevant, and the actual homepage rather than only `/styleguide`.

### Banner line-height and font-weight overrides created a 1px type defect
- What happened: The banner used an explicit `leading-normal` override and forced Bold emphasis, causing the line-height mismatch and changing the serif-like visual impression the user noticed. The correction later restored the shared `text-sm` rhythm and Semi Bold.
- Evidence: “we've got that line height issue again, the 1px line height issue, and it changes the serif font.” (2026-10-07)
- Cost: About 10–20 minutes plus another review round.
- Root cause: A local utility overrode the central typography contract instead of consuming the existing role.
- Prevention: Ban local line-height and weight overrides on shared chrome unless a Figma measurement proves them. Add a typography audit to the banner checklist.

### The agent workflow was not communicated as a real handover
- What happened: The user repeatedly asked for a cold-start handover, a new agent, a plan in the repo and a clear transfer. The assistant sometimes supplied build recipes or vague status instead of letting the repository docs carry the context.
- Evidence: “The only thing he needs to think for themselves is: remember that you built out the style page, and the next agent did not.” (2026-10-07); “Add that link to the handover browser.” (2026-10-07)
- Cost: Roughly 30–45 minutes of repeated prompting and context repair.
- Root cause: The handover, board and chat prompt were not treated as one startup route. The agent also did not consistently distinguish “fresh agent has started” from “fresh agent has implemented and pushed.”
- Prevention: Make `Read project` resolve `AGENTS.md`, `COMMS.md`, `DELIVERY_BOARD.md`, `SESSION_HANDOVER.md` and the page brief in that order. Every delegation reply must state: agent started, files changed, checks, commit, push status and next action.

### Homepage versus style-guide scope was repeatedly confused
- What happened: The user asked to build the homepage top to bottom while preserving the style page as documentation. Work was repeatedly discussed as if a style-guide example were sufficient proof of the production page.
- Evidence: “Obviously, these things need to be added right to the top of the page where the banner actually sits.” (2026-10-07); “Keep it on the style page… but we are starting to build this thing.” (2026-10-07)
- Cost: Roughly 20–40 minutes of correction and uncertainty about what was live in `/`.
- Root cause: The style guide was treated as the implementation destination instead of the shared contract and evidence surface.
- Prevention: Every section brief must name both the style-guide anchor and the production route. Completion requires screenshots of both when the shared primitive is changed.

### CMS and migration work is the largest unresolved friction in this chat
- What happened: The user explicitly identifies “CMS structure and the migrations” as the worst friction and asks for collection structure, sidebar groups, block thumbnails, localisation, AI translation, roles, review emails, preview, redirects, D365 forms, caching and revalidation. This chat contains handover statements and project-level references to those areas, but not enough primary implementation evidence to reconstruct every migration safely.
- Evidence: “The CMS structure and the migrations were the worst friction for me, so dig into that properly.” (2026-12-04)
- Cost: Unknown from this chat; likely the largest project-level source of rework. Do not assign invented hours.
- Root cause: CMS decisions were spread across agents, chats, hosted deployment state and migration workbooks. The handover did not consistently record schema-before/schema-after, migration command, hosted API result, rollback path and editor verification together.
- Prevention: Require one migration record per schema change: collection/component UID, old and new fields, migration script or manual steps, hosted deployment revision, API response, permissions, content sample, rollback plan and frontend cache/revalidation evidence. Put the procedure in `EDITORIAL_AUTOMATION.md`, the Strapi skill and `PR_WORKFLOW.md`.

### Deployment status and ownership were often unclear
- What happened: The user repeatedly asked whether an agent had started, implemented, pushed, or whether Strapi was deployed. Answers sometimes blurred local commit, remote push, DigitalOcean build and frontend visibility.
- Evidence: “Did the agent push it bro????” and “Why are you not asking me to let you know once Strapi is deployed?” (2026-10-07)
- Cost: Roughly 20–40 minutes of status chasing and avoidable frustration.
- Root cause: No single deployment ledger distinguished local, Git remote, CI preview, DigitalOcean Live, hosted Strapi API and Vercel frontend.
- Prevention: Add a deployment status block to every handover: local SHA, remote branch/PR, CI result, backend Live revision/API check, frontend preview URL, CMS content verification and remaining blocker.

## 2. Unnecessary work

### Broad button and hover iterations
- What happened: Ghost borders, pink/violet hover states, sunrise exit timing, white active shadows and hover surfaces were changed, then rejected or replaced.
- Evidence: “The ghost buttons, all of them, look horrible.” (2026-10-07)
- Cost: At least 1–2 hours of visual iteration.
- Root cause: No approved version matrix before implementation and too much interpretation from isolated screenshots.
- Prevention: Build two or three isolated visual variants first, get Eugene’s choice, then port one chosen variant into the shared primitive.

### Documentation and handover rewrites after the work was already underway
- What happened: The handover was repeatedly corrected from banner review, to homepage start, to navigation handoff, and finally to a cold-start workflow. Some edits were valuable, but several were reactive rather than planned.
- Evidence: “It needs to be something for the next agent to read over, and that's it.” (2026-10-07)
- Cost: Roughly 30 minutes of documentation churn.
- Root cause: The board, page brief and handover were not established as the canonical chain at the beginning.
- Prevention: Create the board assignment and page brief before the first implementation commit; handover records only current state, not chat history.

### Implementing before asking Claude for visual versions
- What happened: Inline link styling was discussed as a possible improvement, but the workflow should have been to ask Claude for visual versions first, let Eugene choose, then hand the choice to the implementation agent.
- Evidence: “now he needs to give me versions… I need to ask him to hand it over to the agent he just spun up.” (2026-10-07)
- Cost: Small immediate cost, but high risk of another unapproved shared-style change.
- Root cause: Design exploration and implementation were mixed.
- Prevention: Add a design-variant gate for shared micro-interactions: preview, choose, handoff, implement, verify.

### Treating generic component scaffolds as production-ready design
- What happened: Generic button/banner patterns and old wireframe structures were repeatedly used as starting points despite the current Figma being simpler and the wireframes being stale.
- Evidence: “Don't reinvent the wheel… the wireframes are much out of date and they've simplified by a huge mile.” (2026-10-07)
- Cost: Several review rounds; exact cost not logged.
- Root cause: Existing code and old wireframes were not clearly labelled as reconciliation inputs rather than visual approval.
- Prevention: Every page brief must mark the approved Figma frame and explicitly label legacy wireframes as non-authoritative.

## 3. Keep for the boilerplate

### Cold-start project handover
- What it is: Repository-first startup through `AGENTS.md`, `COMMS.md`, `DELIVERY_BOARD.md`, `SESSION_HANDOVER.md`, the page brief and routed skills.
- File paths: `D:\web\companial-wrapper\AGENTS.md`, `COMMS.md`, `docs\SESSION_HANDOVER.md`, `docs\HOMEPAGE_BUILD_BRIEF.md`, `docs\DELIVERY_BOARD.md`.
- PRs: No PR number recorded in this chat. Local commits included `4e51251` for the navigation handover and `07fb7d4` for the banner typography correction.
- How it works: The next agent receives only “Read, check the project,” finds the assigned page, Figma source, current state and next action, and derives implementation from the repo.
- Gotchas: The board and handover must agree. Never rely on a long chat prompt or a remembered summary. No screenshot path was recorded for this handover itself.

### Optional Strapi Global announcement banner
- What it is: An optional Global announcement with date, message, destination and link label, rendered on the homepage and style guide.
- File paths: `frontend/src/components/Banner.tsx`, `frontend/src/components/SiteHeader.tsx`, announcement data/normalisation under `frontend/src/lib/`, and the relevant Strapi Global schema/API wiring under `backend/`.
- PRs: No PR number recorded. Backend wiring was associated with commit `3f3d049`; local frontend refinements were `ca7ba40` and `07fb7d4`.
- How it works: Missing or incomplete announcement data omits the broken action; content wraps on narrow widths; the measured banner height feeds fixed-header clearance; dismissal updates the reserved header state. The close circle remains white on hover. The link is a real anchor.
- Gotchas: The live editorial destination was still a preview choice (`/events`) in this chat. Do not treat it as approved final content. Reduced-motion runtime was not fully verified.
- Screenshot paths: User screenshots were attached in chat but no durable repo screenshot path was recorded.

### Shared action and motion contract
- What it is: `AtomBrandButton`, `AtomActionIcon`, `AtomActionCue` and the E5 interaction contract.
- File paths: `frontend/src/components/atoms/Action/`, `frontend/src/styles/actions.css`, `frontend/src/styles/tokens.css`, `/styleguide` action anchors.
- PRs: No PR number recorded. The chat references local commits `ca7ba40` and prior action/style-guide work, but no complete PR mapping.
- How it works: Fixed geometry, shared layered icon exchange, restrained symmetric 400ms ease, keyboard focus, reduced-motion end states and context-specific tones.
- Gotchas: The contract only works if agents inspect the exact Figma state matrix. Do not apply a global hover change to solve one consumer.
- Screenshot paths: No durable screenshot path recorded.

### Fixed-header clearance and responsive banner QA
- What it is: A measured `NavSpacer`/header-height pattern that prevents the banner and nav covering first content.
- File paths: `frontend/src/components/NavSpacer.tsx`, `frontend/src/components/SiteHeader.tsx`, `frontend/src/styles/layout.css`, `frontend/src/app/globals.css`.
- PRs: No PR number recorded. Commits referenced in chat include `21c9f1a` and `3665551`.
- How it works: The banner measures its content, the header exposes the combined height, and the first page content clears it at desktop and narrow stress widths.
- Gotchas: A style-guide screenshot cannot replace production homepage verification. Test 320/375/768/1440px and a 246px stress width.
- Screenshot paths: No durable screenshot path recorded.

### Strapi and editorial workflow findings that should be kept, but are not proven by this chat
- What it is: The project direction includes moving reusable editorial content out of a monolithic Pages-only structure, using approved dynamic-zone blocks, shared link/action contracts, localisation, AI-assisted translation, role-based editorial access, review workflow/emails, preview, redirects, D365 forms, cache tags and webhook revalidation.
- File paths: The relevant implementation paths were not all established in this chat. The handover points to `docs/EDITORIAL_AUTOMATION.md`, `.agents/skills/strapi-fetch/SKILL.md`, `frontend/src/lib/routed-collections.ts`, `frontend/src/app/api/revalidate/route.ts`, backend event/form services and Strapi schemas.
- PRs: No migration PR numbers, schema revisions or deployment SHAs were recorded here.
- How it works: Do not promote these as completed boilerplate defaults from this report. Each must be reconciled against the migration chats, PRs, hosted API and CMS UI before being merged into the starter.
- Gotchas: This is the area Eugene identified as the worst friction. The next retro should attach collection UIDs, migration evidence, sidebar configuration, localisation/translation behaviour, roles, review notifications, preview and redirect verification rather than relying on conversation summaries.
- Screenshot paths: None recorded in this chat.

## 4. Proposed rules or skills

- A local visual request never authorises a broad revert; confirm the exact scope before undoing work → `AGENTS.md`.
- Shared visual primitives require a rest/hover/focus/active/disabled/reduced-motion state matrix before implementation → `design-system/SKILL.md`.
- A typecheck is not visual QA; every completion claim needs an exact-route screenshot at the relevant viewport → `COMMS.md`.
- Separate design exploration, user choice and implementation handoff for shared micro-interactions → `COMMS.md` and a design-variant skill.
- Every Strapi migration records UID, before/after schema, migration steps, hosted deployment, API proof, permissions and rollback → `EDITORIAL_AUTOMATION.md` and `strapi-fetch/SKILL.md`.
- Keep a deployment ledger that distinguishes local commit, PR, CI, DigitalOcean Live, hosted API and frontend preview → `SESSION_HANDOVER.md`.
- The board owns contributor/page assignment; the handover owns execution state; the page brief owns section and CMS detail → `DELIVERY_BOARD.md`, `SESSION_HANDOVER.md`, `PAGE_BRIEF_TEMPLATE.md`.
- Never call a style-guide example the completed homepage; verify the actual consumer route with real CMS content → `COMMS.md`.
- Do not invent CMS destinations, fields or migrations when hosted evidence is missing; record the blocker and required access → `EDITORIAL_AUTOMATION.md`.
- Mark legacy wireframes and generic installed components as reconciliation inputs, not visual approval → `HOMEPAGE_BUILD_BRIEF.md` and `DESIGN_FOUNDATION.md`.

## 5. What worked well

- Eugene supplied direct screenshots and corrected visual intent quickly; those screenshots exposed issues that source review alone missed.
- The repository eventually gained a useful cold-start pattern: the handover named the Figma frame, current section, style-guide anchors and next action.
- The banner became a reusable, optional CMS-driven component with real link semantics, measured header clearance and responsive wrapping.
- The final banner refinements were surgical: the close hover stayed white, the shared `text-sm` line height was restored, and emphasis returned to Semi Bold.
- The project’s action and layout skills captured valuable constraints: fixed button geometry, symmetric motion, reduced-motion support, shared tokens and `NavSpacer` clearance.
- The user correctly insisted on preserving the polished wireframe/layout foundation while applying the newer approved visual design.
- TypeScript and documentation checks were run for the final banner and handover units, and the local commits were clearly identified as unpushed.
