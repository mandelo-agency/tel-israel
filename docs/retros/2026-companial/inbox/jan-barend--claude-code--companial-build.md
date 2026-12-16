# AI friction retro: Companial website build

Period: 16 Oct – 27 Nov 2026 · Source: ~900 of Jan's prompts across 71 Claude Code sessions (main checkout plus 13 worktrees) · Written 27 Nov 2026

This retro covers where working with the AI cost time, caused rework or caused frustration, based only on what Jan typed. Each item gives the pattern, real prompts as evidence, and what fixed it or would fix it.

---

## TL;DR

| # | Friction | Impact | Status |
|---|----------|--------|--------|
| 1 | "Matches the design" claimed without checking Figma | Many review rounds per block | Mostly fixed (memory rule + Figma MCP), still comes back |
| 2 | AI misunderstood intent and argued instead of listening | Long loops, frustration | Partly fixed |
| 3 | Going in circles on motion/animation tuning | Hours per effect | Ongoing |
| 4 | Git/branch state confusion ("identical with main", conflicts) | Small but frequent blockers | Ongoing |
| 5 | Over-engineering: too many fields, too much logic, wrong block | Rework, later cleanup migration | Improved after the CMS cleanup |
| 6 | Architecture debt from early AI-built structure (Offer, partner stories, case-study resources, hardcoded templates) | A full CMS migration in November | Mostly paid off |
| 7 | Local vs remote environment mix-ups | Testing against the wrong data | Ongoing |
| 8 | Client-facing text: wrong tone, length, or channel | Many draft rounds | Improved (memory rule) |
| 9 | Hitting token/usage limits | Work blocked, sessions ran in "save mode" | Workaround in place |
| 10 | Tooling outages (Figma MCP, `gh` missing, expired previews) | Lost time, workarounds | External |
| 11 | Session/worktree sprawl | Lost overview, merge conflicts | Mostly fixed (memory rule) |

---

## 1. Claiming the design matches when it doesn't

The biggest source of rework. Blocks were delivered as "done" but didn't match Figma, so Jan had to point out each difference himself.

- "yhis is not according the design … Fix this block according design." (21 Oct)
- "Its not good enough. Who we are is not inline with figma" (2 Nov)
- "Get to know us is not according design apply it **and dont let me say it agian**" (2 Nov)
- "Idk man you are failing me." (2 Nov)
- "Its not inline with event overview page in figma" (30 Oct)
- "the cards are not figma 1:1 look at the vertical alignment…" (4 Nov)
- "works but focus effect is different from the figma link ive sent you right?" (12 Nov)

About 15 prompts say "not according / not inline / not conform design" outright. Many more are corrections at pixel level (max-w, spacing, text-balance, hover states) that the AI could have measured itself.

**Root cause:** the AI read the design loosely or from memory and didn't compare the Figma node with the render.
**What helped:** the memory rule *"Verify against Figma: measure the node vs the render before saying it matches"*, and targeting specific Figma node links.
**Still to do:** make a measured Figma ↔ render check the default before any "done", not something Jan has to ask for.

## 2. Not understanding intent, then arguing about it

Several long loops where the AI kept answering a different question.

- Partner stories (6 Nov): "No I think you get me wrong its na resource, its a success story" → "You dont get it. Case story / resources carousel is just worng and shouldd refer to successs stories. **Why you dont listen**". It took a pasted Slack thread showing Eugene's approval before the AI moved.
- Company page types (10 Nov): "I think you get me wrong here. I want the redirects converted to pages with pagetypes…"
- Levels and pricing (13 Nov): "what do you mean FAQ needs a choice, You must see them seperately Dont touch the faq"
- Placement block (26 Nov): "bro its just a placement block. So there are unnecesary fields…"
- Monday comments: "this is not what i meant. First look ad his advice than my advice", "its not done yet. We did it but still present it like an option"

"You get me?" shows up about 12 times, which says Jan often wasn't sure the AI had understood him.

**Root cause:** the AI anchored on its first reading, or on the existing code, instead of Jan's words. It pushed back on decisions Jan had already made.
**Fix:** when Jan corrects the framing, restate his intent in one line and act on it. Don't re-argue a decision the team has already made.

## 3. Going in circles on motion and transitions

Animation work took the most iterations per feature. The page transition / hero session on 24 Nov is the clearest case:

- "when navigating there is still a white gap / hickup…" → "This should be the hero color thats it right. That is what wrong. **I told you earlier**" → "pattern isnt correctly yet. somethimes flickers…" → "fade to next main bg is not the case right now. And you know it. **you are doing cirlces right.**"
- AI-button stars (13 Nov): 6 rounds ("I dont like the rotation", "when filling the outline disapears", "keep design icon…").
- Copy-as-Markdown button: "check is not visible" → "check is still not visible…" → "copied is not vertical alligned".
- Dots grid: "flickering", "radius way less", "dont like it".

**Root cause:** fixes were made blind, without watching the result frame by frame on a slow network, and some fixes treated symptoms. The motion skill exists, but the AI didn't always apply its rules (start state on the element, one transform writer).
**Fix:** for motion bugs, reproduce first (throttled network, recording or screenshots per frame), name the root cause, then change the code. Jan's "try a navigation between 2 dark heroes on 3G. Tell me the fix" is the right pattern.

## 4. Git and branch state confusion

Small blockers that kept coming back:

- "commit changes to branch so I can open the pr. Now it says that it is. Identical with main" (16 Nov)
- "psuh it, it says its same as main" (18 Nov), "cannot see cahnges with main" (19 Nov)
- "well it should compare with main service card inline links is already merged to main"
- 12 prompts about merge conflicts ("It conflicts ofc, cuase earlier I mearched it", "#256 has merche conflicts")
- "sp4 is merged so keep only the changes for this use case in a branch"
- "its on main now?", "are the changes on main?", "do i have any local changes"

**Root cause:** the AI said work was "done" before committing and pushing it to the right branch. Branches were cut from stale bases. Several sessions edited the same files in parallel.
**Fix:** before saying "ready for PR", run `git status` and `git log origin/main..HEAD` and show the result. Always branch from a fresh `origin/main`.

## 5. Over-engineering

Jan regularly had to strip complexity back out:

- "there is no need for some much logic. the left side just have a max width…" → "dont use the max-w" (19 Nov)
- "use the template row way not height calculations with js" (13 Nov)
- "menuLabel, serviceKey are unnecessary right" (5 Nov)
- "I feel like publicationDate, featuredImage and HeroImage might be unnceccesary" (9 Nov)
- "why is this pr needed? The link is id based right" (10 Nov)
- "Its too much text in sidebar" (12 Nov)
- "I dont think this is in design maybe remove it for now as an option" (25 Nov)
- "B should remove those leftover pages, not hide them unneccesary code" (23 Nov)

**Fix:** default to the smallest change that matches the design. Propose extra fields or options only when the design or the ticket needs them.

## 6. Architecture debt from earlier AI decisions

Fast early building left structural problems that cost a whole November migration:

- **Offer → Service → Sub-service**, then later all of it folded into **Page + `pageType`** (20 Oct → 5 Nov → 10 Nov).
- **Partner stories** built on Resources (type case study) instead of Success Stories: "Eugene acknowledged the flaw, forgot to implement it and it is now our duty to fix this".
- **Case-study resources:** "They should not exist and is a mistake we've made".
- **Hardcoded old templates** kept showing up: "its a template again. These old templates keep popping up and are hardcoded." "How were these unused blocks created in the first place?" Old URLs such as `/partner-stories/...` were still live on 25 Nov.
- **Heroes inside blocks** had to be migrated out into dedicated hero fields.
- A breaking schema change landed before its consumer was ready: Eugene's integration hold on 29 Oct ("preserve existing fields/relations until their replacement is deployed"), and the earlier "record the additive-only lesson" after main broke (19 Oct).

**What helped:** the backend-first, additive-first PR workflow; dry-run migration scripts with read-back; Jan asking "what is best practice?" before he builds.
**Fix:** for every new content type or block, ask first "does this already exist?" Jan often had to ask himself: "event calendar does already exist right in sections.home-events. Can we not extend it?", "membership band is the already existing Gradient call to action", "why is the quote layout not a thing by default?"

## 7. Local vs remote environment mix-ups

- "localhost doesnt have the prod strapi data, but local data" (16 Oct)
- "locally I dont have success stories and resources fix that. make it even with prod." (24 Nov)
- "They are locally only 404's" (19 Nov)
- "the source in json is not correct, cause its localhost for now and will not work on remote ofc"
- "i dont see the readonly urls why?" / "no on prod remote strapi"
- "it shouldnt show password screen, why is that a thing?"
- "why is membership a 404 when on prod its a page"
- "just use remote strapi and local dev server with the changes", "you can also just use the local strapi / database no need for a whole new installation"
- "I want to test the changes in my vscode window and browser so dont make an own project ike brute force something"

**Fix:** state up front which CMS (local or hosted) and which frontend each test uses. The default is now the local dev server against the remote Strapi, in Jan's own checkout (memory rule).

## 8. Client and team communication drafts

Writing Monday, Slack and email text took many rounds:

- Length: "make it shorter", "korter en wat informeler", "compacter", "make it simpler its just the client", "heel kort en compact en informeel het is gwn mn collega"
- Wrong content: "Leave this out they are the editors", "dont rewrite the descriptions just advise them they are the editors", "make it her choice and not that we set it up", "not the last alinea"
- Wrong channel: "No it should be a post on the monday ticket"
- Acting too early: "Also not update the client. Like you did on the monday ticket. Only if I say so and the ticket is completed?" (19 Nov); "its already there idk what are you waiting for"
- Factual checks: "the Send button would move up about 250 px… I dont tink this is true or is it?"

**What helped:** the memory rule *"Monday updates only on request"*, plus the fixed flow: show an example → Jan approves → post → set status.
**Fix:** keep client text short and plain from the first draft. The client is the editor, so advise them; don't do their work or promise it.

## 9. Usage and token limits

- "Im almost out of the tokens, this happends often now. How can I proceed best way forward?" (4 Nov)
- From then on, session briefs carried: "Jan is near his weekly usage limit (97%), work token-efficiently".
- "CMS is silent now, continue" and "Probeer het opnieuw" point to interrupted or failed runs.

**Cause:** big full-page Figma reads, screenshots, fan-out subagents, and loading every skill reference.
**Workaround:** target Figma nodes, prefer text checks over screenshots, and keep skill loading lazy (AGENTS.md now says this).

## 10. Tooling friction

- **Figma MCP outage** (13 Nov): "Its crucial to read thee through the figma mcp. Why can't you access it?" → "is there currently an outage" → fell back to screenshots.
- **`gh` CLI not installed:** every PR is opened by hand in the browser ("I'll open the PR myself" about 20 times).
- **Preview links expiring** during design iteration: "draft expired", "preview link expired".
- **Browser pane sign-in and password** for the Vercel preview and the Strapi admin.
- **Third-party "Osmo Supply" snippets** carry their own "Instructions for AI" (*don't modify, ask questions first*) that clash with Jan's actual request to adapt them.

## 11. Session and worktree sprawl

- Up to 9 parallel sessions (Pre-live Checklist), each in its own worktree. This led to merge conflicts and "which branch is this on?" questions.
- "Also I want to test the changes in my vscode window", which became the memory rule *"Work in main checkout"* on a branch, not a worktree.
- "yes but it ran in like a subsession but isn't affiliated with FAQ arrow transition session", "okay not nest it inside this session"

**Fix:** use parallel sessions only for truly independent work. Otherwise work on one branch in the main checkout.

---

## What worked well

Not everything was friction. These patterns held up and are worth keeping:

- **Plan → approve → build → test → PR → merge → client update.** The ticket loop from mid-November ran smoothly, often in under an hour per ticket.
- **Backend PR first, deploy, then frontend.** After the early breakages this stopped main from breaking.
- **Temporary preview pages** for design decisions, removed again afterwards.
- **Jan asking "what is best practice?"** before he commits to an approach. It often surfaced reuse (extend `home-events`, pageType enums, conditional fields).
- **Memory rules** turned repeated corrections into defaults: Figma verify, main checkout, Monday only on request.
- **Bulk content work** (service packs 02–06 from PDF/DOCX into CMS manifests) went fast once the pipeline existed.

## Recommendations

1. **No "done" without proof:** a Figma-vs-render measurement for UI, and `git status` plus the diff against `origin/main` for "ready for PR".
2. **Reuse check before new blocks or fields:** list existing blocks that could serve the need and propose extending one first.
3. **Smallest change by default:** no extra CMS options, JS logic or fields unless the design or ticket asks for them.
4. **Motion bugs:** reproduce on a throttled network, find the root cause, then fix. No blind tweak loops.
5. **When corrected, restate and comply:** one line saying "you mean X", then do X.
6. **Install `gh`** so PRs and merge status can be checked without manual browser steps.
7. **Keep sessions few:** one branch in the main checkout unless the work is truly independent.
