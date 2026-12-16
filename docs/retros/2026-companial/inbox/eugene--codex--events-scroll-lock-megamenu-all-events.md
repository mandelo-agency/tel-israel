# Eugene · Codex · Events, scroll lock, mega-menu and AllEvents

- Chat: Scroll-lock and events-page implementation, first request through AllEvents fixture expansion, date range unavailable in transcript
- Repo / branch / worktree: `D:\web\companial-wrapper`; branch/worktree not recorded in this chat
- Main work in this chat: Frontend interaction and animation work for `/events`, shared scroll locking, and the desktop mega-menu; no Strapi work was performed

## 1. Friction points

### Repeated animation diagnosis was wrong
- What happened: The inner mega-menu animation appeared inert. I diagnosed Tailwind's arbitrary animation parser as rejecting a delay, then later found the checked-in `.next` output did compile the old class. That made the diagnosis contradictory and wasted a round before moving to a real `@utility`.
- Evidence: "The inner content (cards/text) still snaps in AFTER the box fade completes" and later "the @utility route emits the delay reliably."
- Cost: Roughly 1–2 hours across investigation and another implementation/tuning pass; runtime visual verification was explicitly not done.
- Root cause: I treated an incomplete/stale compiled artifact as proof of a parser limitation, then stated the inference as fact. I also overclaimed expected browser behavior without testing it.
- Prevention: For Tailwind utility failures, inspect source, generated CSS after a fresh compile, and the computed rule before naming parser behavior; label stale artifacts as inconclusive. Add this diagnostic rule to the frontend debugging checklist.

### Promo-card fix was initially proposed without tracing the actual layout boundary
- What happened: I first said bottom-pinning would not help because the content row reflowed independently of the Viewport, and proposed fixed height as the root fix. The user then specified fixed height, and the work proceeded. The prior explanation failed to account for how the fixed panel and its scrollers actually interacted.
- Evidence: "Both resolve to the new panel bottom on the same frame → identical snap." The user then requested "Give the panel a FIXED height tall enough for the tallest tab".
- Cost: About 30–60 minutes of discussion/rework. No screenshot or runtime check was available in this chat to confirm the resulting behavior.
- Root cause: I reasoned from component layers without validating the final DOM/CSS sizing behavior. The fixed-height change was accepted, but the original claim was too categorical.
- Prevention: Before rejecting a layout proposal, trace actual containing blocks, computed sizing, overflow and animation ownership from source. Distinguish source-level inference from browser-verified behavior.

### Scroll-lock work needed multiple rounds to isolate Radix primitive behavior
- What happened: Global `data-scroll-locked` observation was removed, Navbar got explicit `useLockScroll`, then filter Selects were changed to `DropdownMenu modal={false}`, and SearchCommand later needed its own explicit lock. The end state is more intentional, but initial global coupling hid which overlay owned the lock.
- Evidence: "Radix Select ALWAYS engages react-remove-scroll" and "Restore the background scroll-freeze for the search command palette".
- Cost: Roughly 45–90 minutes across three focused fixes and audits.
- Root cause: Scroll ownership was centralized around an implementation detail (`data-scroll-locked`) rather than declared by each overlay. Select's behavior was not checked before the first attempted `modal={false}` tweak.
- Prevention: Establish an overlay policy in the frontend component guide: use `useLockScroll(open)` only for overlays that intentionally freeze the page; use non-modal DropdownMenu for lightweight pickers; do not infer Radix Select lock behavior from its modal prop.

### Verification claims exceeded what was actually checked
- What happened: Several responses described precise visual outcomes as expected facts even though the user repeatedly prohibited browser/dev-server checks. Later the mega-menu was reported as still snapping, and the inner utility was reported to have no visible effect.
- Evidence: "What to test in your browser" appeared repeatedly, while the user later clarified "it made ZERO visible difference" and "it's working now — just refining feel".
- Cost: Roughly 30–60 minutes of user-led diagnosis and tuning, plus reduced confidence in implementation claims.
- Root cause: I blurred static reasoning/type-check results with runtime verification and wrote overly confident predictions.
- Prevention: State only source-level facts when browser testing is forbidden. Keep runtime behavior marked unverified; reserve “works” or “confirmed visually” for an actual inspected render.

### AllEvents implementation needed follow-up data and option logic
- What happened: Build B was first implemented with six events and a page size of three. Follow-up requests added smart disjunctive options, then a 14-event fixture and page size nine. This is reasonable staged scope, but more fixture volume could have been anticipated when designing pagination.
- Evidence: "since we only have 6 events, use PAGE_SIZE = 3" followed by "real API returned 14 published events" and "DEFAULT PAGE SIZE = 9".
- Cost: About 30–60 minutes of additional edits and verification across the follow-ups.
- Root cause: Build B's brief explicitly prescribed six fixture rows and page size three; the later volume requirement was new information, not a failure to follow instructions. The implementation did correctly keep facets data-derived.
- Prevention: For demo pagination, ask or inspect the expected data volume before choosing page size; when fixture count is explicitly specified, use the requested count and keep the page size easy to adjust.

### The retrospective cannot substantiate the stated CMS migration friction
- What happened: The request says CMS structure and migrations were the worst friction, but this chat contains no Strapi schema, migration, sidebar, localization, permissions, review workflow, preview, redirect, D365 form, or revalidation work. Reporting those as implemented here would be fabricated.
- Evidence: The complete task history in this chat covers frontend scroll locking, NavigationMenu animation/layout, and `AllEvents.tsx` only.
- Cost: No implementation time in this chat; the requested CMS retrospective detail cannot be recovered from this evidence.
- Root cause: The retrospective asks for a wider project history than this chat contains.
- Prevention: Scope a per-chat retrospective to this chat's evidence, and link/import the migration chat or handover when CMS history must be covered. Do not infer work from the overall project.

## 2. Unnecessary work

- The `fade-in-slide-down` keyframe was added after diagnosing the inner cold-open snap, then replaced by `nav-panel-in/out` on the Viewport and removed when the Viewport became the single source of truth. It was a short-lived implementation, not a lasting default. No PR or screenshot recorded.
- The first inner animation used `animate-[nav-content-in_..._0.12s_both]`; I later incorrectly claimed the delay token prevented compilation. A subsequent compiled artifact showed that exact rule did compile. It was replaced with a contextual cold-open gate and then with `nav-content-enter` as an `@utility`, followed by timing and rail-direction refinements. The initial diagnosis and repeated tuning were avoidable.
- The global `ScrollLockWatcher` was removed as requested. An attempted `modal={false}` on Radix Select was then removed because it did not disable Select's scroll lock; the filters were replaced by non-modal DropdownMenus. That intermediate prop had no lasting value.
- No CMS migration or Strapi structure was built, replaced, or undone in this chat.

## 3. Keep for the boilerplate

- **Explicit overlay scroll ownership:** `frontend/src/hooks/useLockScroll.ts`, `frontend/src/components/Navbar.tsx`, `frontend/src/components/SearchCommand.tsx`. Mobile navigation and the search dialog explicitly lock body scroll and stop Lenis; lightweight filters use `DropdownMenu modal={false}`. `ScrollLockWatcher.tsx` was deleted and removed from `frontend/src/app/[locale]/layout.tsx`. No PR number or screenshot path was recorded. Keep explicit ownership; do not globally watch Radix's `data-scroll-locked` attribute.
- **Non-locking multi-select filter pattern:** `frontend/src/components/AllEvents.tsx`, using `DropdownMenu modal={false}` and `DropdownMenuCheckboxItem`. Five facets (event type, product, month, country, audience) use OR within a facet and AND across facets; disjunctive option disabling considers other active facets. Active chips remove individual values, reset clears all facets, and filtering resets visible count. Fixture has 14 entries, with provisional facet values and one missing event type. `PAGE_SIZE` is nine. No PR or screenshot path recorded. Keep the no-Select rule for lightweight filters on Lenis pages.
- **Event-card API boundary and provisional fixture:** `frontend/src/components/AllEvents.tsx` defines a local D365-shaped `EventCardItem`, leaving the minimal Strapi detail-route `Event` interface untouched in `frontend/src/types/strapi.ts`. Category mapping is explicitly provisional, and product/country/audience facets have TODO markers. No actual D365-to-Strapi integration was done here; do not treat fixture fields or enum mapping as production data.
- **Controlled desktop NavigationMenu:** `frontend/src/components/Navbar.tsx` controls the open value, closes on `PageTransition`'s `settledKey` rather than link click, and leaves the mobile Sheet state separate. `frontend/src/components/transitions/PageTransition.tsx` supplies `settledKey`; `frontend/src/components/ui/navigation-menu.tsx` forwards Radix root props. No PR or screenshot path recorded. This avoids the panel persisting into a destination page while preserving the leave fade.
- **Mega-menu motion primitives:** `frontend/src/app/globals.css`, `frontend/src/components/Navbar.tsx`, `frontend/src/components/ui/navigation-menu.tsx`. Viewport open/close uses `nav-panel-in/out` keyframes so Radix Presence can retain the closing node; inner cold-open content uses a contextual selector and `nav-content-in`; the rail uses direction-aware `rail-reveal-down/up` utilities. Item-to-item horizontal distance was reduced from 52 to 2 in the shared NavigationMenuContent classes. No PR or screenshot path recorded. Verify generated CSS and actual motion before claiming visual success; compiled `.next` artifacts can be stale.
- **Mega-menu constant panel and right-column scrolling:** `frontend/src/components/Navbar.tsx`. MegaPanel uses `h-[34rem]`; rail owns `py-8` and its bottom promo; right column scrolls independently with `py-8` and top/bottom `h-8` gradients. Shared PanelScrollArea caps height and clips overflow. No PR/screenshot recorded. Gradient uses `from-background` over a `bg-muted/30` panel, which was reasoned to be close but not browser-verified. The right-side scroll/reveal markup was refined over multiple turns; inspect that the keyed animation wrapper, scroller and gradients still match the intended clipping behavior.
- **Visual desktop mega-menu backdrop:** `frontend/src/components/Navbar.tsx`, driven by controlled `navValue`, with opacity transition and click-to-close. It is intended to be visual only and adds no desktop scroll lock. No PR or screenshot path recorded. Its negative z-index inside the fixed header stacking context was asserted in chat but not visually verified; confirm scrim layering and click behavior before adopting as a boilerplate default.
- **Checks and artifacts:** repeated `npx tsc --noEmit` from `frontend/` passed with only an unrelated npm `msvs_version` warning. Browser/dev-server tests were explicitly not run. No branch, commit, PR number, or screenshots were recorded in this chat.
- **Strapi/CMS record:** none of the requested CMS topics were executed here: collection structure/migrations, sidebar groups/dropdowns, block thumbnails/pictures, localization/AI translation, roles/permissions, review workflow/emails, preview, redirects, D365 forms, caching/revalidation. No structures, screenshots, PRs, or migration outcomes can be carried forward from this chat. The only CMS-related references are TODO markers for future D365-to-Strapi event synchronization and provisional facets in `AllEvents.tsx`.

## 4. Proposed rules or skills

- Declare scroll locking per overlay; lightweight menus and filters use non-modal dropdowns, while true dialogs call the explicit Lenis/body lock hook → frontend component guidance.
- When an animation appears absent, confirm the active DOM element, compiled CSS rule, keyframe, and runtime computed animation before diagnosing Tailwind parser behavior → frontend debugging checklist.
- Do not describe visual outcomes as verified unless a rendered screenshot was inspected; respect explicit no-browser limits and label predictions as unverified → agent communication rules.
- Trace containing blocks and animated dimensions before proposing layout fixes; separate the clipping viewport from the measured content box → layout skill/reference.
- Keep provisional D365 enum/facet fixtures visibly marked and isolated from Strapi's route types → event integration guide when the D365 sync is implemented.

## 5. What worked well

- User requests were specific about scope, non-goals, and verification constraints; changes stayed focused and did not start a dev server or open a browser.
- Required files were read before edits, and TypeScript was run after each implementation group.
- The Radix NavigationMenu and Presence package source was inspected to answer mount and animation questions rather than relying only on assumptions.
- The event fixture remained separate from the minimal Strapi detail-route type, and the later option logic derived choices from fixture facets instead of duplicating option lists.
- Follow-up user observations corrected weak assumptions, especially around animation behavior; the final report should preserve those corrections rather than repeat the earlier claims.
