# Eugene · Codex · Event detail and site chrome

- Chat: Event page build, then footer rebuild, 2026 (exact dates unavailable in chat export)
- Repo / branch / worktree: `D:\web\companial-wrapper`, branch observed during retro: `codex/harvest-time-workflow`; no PR or worktree details in this chat
- Main work in this chat: Frontend event-page sections, slider sizing/stacking, and footer; no Strapi or data migration work was performed here.

## 1. Friction points

### CMS and migration work was not in this chat
- What happened: The request says CMS structure and migrations were the worst friction, but this conversation contains no CMS schema, content migration, import, or migration execution. The work here was frontend wireframe implementation. I cannot honestly attribute migration problems or quote migration evidence from this chat.
- Evidence: "did you do a lot of migrations in this chat?" followed by my answer, "I did not run database, CMS, content, or production migrations." (dates unavailable)
- Cost: No migration time can be assigned from this chat. Any CMS migration friction happened elsewhere and needs that conversation or records for evidence.
- Root cause: The retrospective scope may include more than this chat's visible history, but no earlier migration summary or transcript was present in the context I could inspect.
- Prevention: Preserve and provide the relevant migration chat/export or handover when asking for a cross-chat retrospective; do not infer migrations from unrelated CMS discussions. Put this in the retro intake process, not a code skill.

### Implementation was reported as visually verified without browser evidence
- What happened: I repeatedly gave detailed visual claims and spoon-fed browser test steps, but the visible record shows type checks and Figma screenshot retrieval, not actual route screenshots or interaction testing. Some claims were framed as verified when they were only inferred from markup.
- Evidence: "Verify at `/nl/events/companial-isv-connect-2026`" and "Confirm ... drag still works" were presented as follow-up tests for the user, not checks I had run. (dates unavailable)
- Cost: At least 1–2 hours of potential review and re-checking across several sections; exact user time is unknown.
- Root cause: I treated source inspection and successful TypeScript checks as enough, contrary to the project communication instructions requiring a rendered screenshot before saying a section is visible or verified.
- Prevention: Do not use "verified" for visual behavior without opening the exact route and inspecting its rendered state, including section boundaries and mobile. Record screenshot paths when captured. Put this in the frontend delivery checklist and `COMMS.md`.

### The slider implementation diverged from the established working example
- What happened: The first presenter slider used a naive moving carousel and hand-built arrows/counter. It had to be replaced after the user required cloning the split stacked demo and using existing nav parts.
- Evidence: "The current version is wrong — it built a naive sliding block off the bare engine primitives instead of cloning the proven pattern." (date unavailable)
- Cost: One full rework round, roughly 1–2 hours including review and rewrite; estimate only.
- Root cause: I did not inspect and clone the documented working split-stack pattern before authoring the slider.
- Prevention: For additions to a proven interaction system, read its designated reference and clone a working consumer before changing markup. Add a checklist item to the slider reference emphasizing a code-level clone before adaptation.

### EventHero geometry needed repeated correction
- What happened: The first full-bleed treatment canceled container gutters with `breakout` then re-added the same padding inside the left panel. A later correction changed the layout to normal container padding with only the media panel breaking out and changed the min-height token.
- Evidence: "the current full-bleed approach is messy (it cancels the container padding with `breakout` then re-adds px-[var(--padding-container)] on the left panel — a pointless round-trip)." (date unavailable)
- Cost: Two implementation/review rounds, roughly 30–60 minutes; estimate only.
- Root cause: I followed the broad full-bleed description without translating the specified panel edges into the existing `breakout-end` utility and did not inspect the final geometry critically.
- Prevention: For split full-bleed sections, state which panel edge escapes the container before coding. Reuse the layout utilities and verify the result at the requested breakpoints. Put this as an example in the layout skill.

### Shared slider layer z-index bug was fixed only after a user report
- What happened: Layer z-index increased without bound across a session, eventually overtaking the drag viewport and potentially the site header. The defect was in shared slider code and was not caught by the prior checks.
- Evidence: "after advancing a few slides, the layer image climbs above the invisible drag viewport (drag stops working) and above the nav" (date unavailable)
- Cost: One debugging/fix pass, roughly 30–60 minutes; browser validation was left as instructions, not performed in this chat.
- Root cause: A module-global ever-increasing counter had no bound, region ownership, or teardown reset.
- Prevention: Layer effects need bounded per-region stacking and an explicit relationship to viewport/header z-indexes. Add a stress test that advances through repeated loops and confirms drag/navigation remain available.

### Footer social icon import failed on the first type check
- What happened: I imported social brand icons from `lucide-react`; TypeScript showed those exports were unavailable. I then switched to the repository's installed `react-icons/fa6` package.
- Evidence: TypeScript reported "Module 'lucide-react' has no exported member 'Instagram'" (and likewise for LinkedIn, Twitter, and YouTube). (date unavailable)
- Cost: One avoidable correction, about 10–20 minutes; estimate only.
- Root cause: I assumed lucide exposed brand marks instead of checking the installed package and existing `footer7` usage first.
- Prevention: Check installed exports and nearby component examples before choosing library icons; run the project's local type checker immediately after edits.

### `ANIMATIONS.md` was missing and the documentation request remained incomplete
- What happened: I found no `ANIMATIONS.md`, documented the lever in other files, then stopped rather than creating the expected human-facing entry. The requested one-line documentation was not delivered.
- Evidence: "There is no `ANIMATIONS.md` anywhere in the repo" and "I did not fabricate it" (date unavailable)
- Cost: The docs task remained open; roughly 10–20 minutes of later follow-up, estimate only.
- Root cause: I treated a missing expected file as a reason not to complete the explicitly requested documentation, rather than checking the repository instructions and making the minimal appropriate file or reporting a true access blocker.
- Prevention: When a specifically requested documentation target is missing, resolve whether it is obsolete or should be created; do not silently omit that deliverable. Track incomplete items explicitly.

### Type-check commands were inconsistently run from the project directory
- What happened: A later `npx tsc --noEmit` invocation ran outside `frontend` and pulled an unrelated `tsc` package. Running the project's local binary from `frontend` passed.
- Evidence: "This is not the tsc command you are looking for" followed by `node_modules/.bin/tsc --noEmit` returning `TSC_OK`. (date unavailable)
- Cost: One failed check and rerun, about 5–10 minutes.
- Root cause: The working directory was not explicit in one command.
- Prevention: Run the exact required command from the named package directory, and use that package's local binary when `npx` resolution is ambiguous.

## 2. Unnecessary work

### Presenter slider first pass
- What happened: Hand-built moving slide, arrows, and counter were replaced by a clone of `SplitStackedSliderDemo` using the existing stacked/layer engine and named nav parts.
- Evidence: User identified it as a "naive sliding block" and required the proven §3 pattern. (date unavailable)
- Cost: One replaced implementation, roughly 1–2 hours; estimate only.
- Root cause: I skipped the prescribed working example.
- Prevention: Clone the established working component before adapting a slider.

### EventHero breakout round-trip
- What happened: Outer full breakout plus left-side gutter re-add was replaced with a normal container and a right-side breakout only.
- Evidence: "it cancels the container padding with `breakout` then re-adds px-[var(--padding-container)] ... a pointless round-trip." (date unavailable)
- Cost: One replaced layout pass, roughly 30–45 minutes; estimate only.
- Root cause: I did not model the requested per-panel edge behavior.
- Prevention: Decide panel breakout edges explicitly before applying container utilities.

### Presenter icon placeholder
- What happened: The lucide image icon was replaced by per-presenter DiceBear avatar images to make the clip-wipe visibly testable.
- Evidence: "replace the placeholder lucide ImageIcon ... with a real per-presenter illustrated avatar image" (date unavailable)
- Cost: Small replacement, about 15–30 minutes; estimate only. The placeholder itself was explicitly requested as a temporary wireframe state, so this was not inherently wasted work; it was superseded by a later visual-testing request.
- Root cause: The initial scope asked for a placeholder, then the need to see the wipe clearly changed.
- Prevention: Keep the avatar fixture shape ready for image URLs when a visual effect depends on distinct layer imagery; no general default change is justified.

### Initial footer icon imports
- What happened: Four unavailable lucide brand imports were replaced with the already-installed Font Awesome 6 icons.
- Evidence: The first type check listed all four missing exports. (date unavailable)
- Cost: A small failed implementation round, about 10–20 minutes; estimate only.
- Root cause: Library assumption without checking existing footer code.
- Prevention: Reuse the repo's existing social icon package and inspect its existing examples first.

## 3. Keep for the boilerplate

### Event detail page wireframe section patterns
- What it is: Separate event hero, body, presenter, registration, and recordings components composed into the event slug route.
- Files: `frontend/src/components/EventHero.tsx`, `EventBody.tsx`, `EventPresenter.tsx`, `EventRegisterForm.tsx`, `EventRecordings.tsx`, `frontend/src/app/[locale]/events/[slug]/page.tsx`.
- How it works: Uses section components, typed fixtures, and the layout skeleton. The route was changed to render fixtures for arbitrary slugs instead of fetching Strapi and returning 404.
- Gotchas: This is wireframe fixture content, not a CMS-integrated event page. The static route change bypasses the previous `getEventBySlug`/`notFound` behavior. Revisit before production. No PR number or screenshot path was recorded.

### Layer-mode presenter slider
- What it is: A split stacked slider with image region, text region, reveal recipes, and shared slider nav.
- Files: `frontend/src/components/EventPresenter.tsx`, `frontend/src/components/tour-demos/SplitStackedSliderDemo.tsx`, `frontend/src/components/slider/slide-reveal-core.ts`, `frontend/src/components/slider/SliderReveal.tsx`, `frontend/src/components/slider/SliderNav.tsx`.
- How it works: Reuses Embla and the established stacked/layer reveal pattern. Per-region layer ordering was changed to a bounded recency list; the slider counter now inherits `currentColor` so it works on dark and light backgrounds.
- Gotchas: Changes to shared slider primitives affect tour demos as well as the event page. Browser stress verification was requested but not evidenced here. No PR number or screenshot path was recorded.

### Match-height sizing lever
- What it is: `data-match-height` scans stacked slide regions, clone-measures natural content height, writes a root CSS variable, and applies min-height; supports named groups, item opt-ins, and var-only mode.
- Files: `frontend/src/components/providers/ScrollAnimationsProvider.tsx`, `frontend/src/components/EventPresenter.tsx`, `frontend/src/components/tour-demos/StackedSliderDemo.tsx`, `SplitStackedSliderDemo.tsx`, `VerticalPickerSlider.tsx`, `.claude/skills/motion/references/levers.md`, `.claude/skills/motion/SKILL.md`.
- How it works: Re-measures after fonts load, on width changes, and on `settledKey`; cleans styles and vars on teardown. Event presenter exposes `--match-presenter`.
- Gotchas: The human-facing `frontend/ANIMATIONS.md` entry was not added because the file was absent. No screenshot path or PR number was recorded.

### Event registration visual form
- What it is: Two-column registration panel with field layout, session multi-select, privacy acceptance, and a non-submitting button.
- Files: `frontend/src/components/EventRegisterForm.tsx`.
- How it works: Local state supports session multi-select and privacy acceptance; no network submission is wired. The fields are labeled accessibly, with placeholders inside inputs; company and job title share a row; disclaimer is full text.
- Gotchas: All values remain fixtures and the D365 TODO is unresolved. No screenshot or PR number was recorded.

### Event recordings section
- What it is: Light-grey section with header filters and a responsive three-card grid.
- Files: `frontend/src/components/EventRecordings.tsx`.
- How it works: Preserves the card markup and adds a third fixture, with visual-only filter buttons.
- Gotchas: Card data and language are placeholders; no actual filtering or API source. No screenshot or PR number was recorded.

### Footer and locale picker dark variant
- What it is: Responsive dark footer with tagline, four link groups, aligned legal/social/locale bottom grid, and existing locale switcher.
- Files: `frontend/src/components/Footer.tsx`, `frontend/src/components/LocaleSwitcher.tsx`, `frontend/src/components/Navbar.tsx`, `frontend/public/img/logo.svg`.
- How it works: Reuses the existing wordmark asset, inverts its monochrome appearance for dark background, uses Font Awesome brand icons, and adds an optional trigger className to `LocaleSwitcher` for footer contrast.
- Gotchas: Placeholder links remain; `/contact` was selected as the connect destination without route verification in this chat. No screenshot or PR number was recorded.

### Strapi and migrations
- What it is: None built or changed in this chat.
- Files: No Strapi schema, collection structure, sidebar groups/dropdowns, block thumbnails/pictures, localization/AI translation, roles/permissions, review workflow/emails, preview, redirects, D365 form integration, caching, or revalidation was implemented here.
- How it works: Not applicable. The chat only referenced the existing event route's Strapi fetch scaffolding before replacing it with wireframe rendering; it did not create or migrate CMS structure.
- Gotchas: Do not present this chat as evidence for CMS migration friction or as a source of reusable Strapi implementation. No PR numbers or screenshot paths exist in this record.

### Worktree and delivery evidence
- What it is: The retro session observed branch `codex/harvest-time-workflow` and a dirty tree containing unrelated review and handover files.
- Files: No worktree-specific implementation evidence beyond the component paths above.
- How it works: No commits, pushes, PRs, deployments, or screenshots were recorded in the chat.
- Gotchas: The observed branch may not be the branch used when the earlier implementation occurred. Do not attribute unrelated dirty files to this chat.

## 4. Proposed rules or skills
- Read and clone the relevant working slider demo before authoring a new slider → `.agents/skills/motion/references/sliders.md`.
- For split full-bleed sections, name the exact escaping panel edges and use existing breakout utilities → `.agents/skills/layout/SKILL.md`.
- Report visual verification only after opening the exact route and inspecting a screenshot; otherwise label it as unverified → `COMMS.md` and frontend delivery checklist.
- Check available exports and existing icon-library use before importing brand icons → frontend component workflow.
- When a named documentation target is missing, resolve whether to create it and track the deliverable to completion → agent workflow.
- Retrospectives must distinguish the current chat from other project conversations and must not invent migration evidence → retro intake/template.

## 5. What worked well
- The user gave precise acceptance criteria and corrected the specific layout and slider deviations quickly.
- Existing section components and typed fixtures made the event wireframe easy to split into independent parts.
- Reusing the slider provider, reveal engine, named nav controls, locale switcher, and logo asset kept shared behavior centralized.
- TypeScript caught the unsupported social icon imports before delivery.
- The user explicitly separated visual-only form behavior from real D365 submission, preventing accidental network wiring.
- The final footer structure used matching four-column grids for link and bottom bands, preserving the requested alignment.
