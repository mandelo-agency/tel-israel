# Eugene · claude.ai (Claude, project "Companial") · launch week operations

- Chat: post-launch operations, 23 Nov to 4 Dec 2026
- Repo / branch: mandelo-agency/companial-wrapper, sandbox clone and worktrees, PRs via GitHub API
- Main work in this chat: monday to SharePoint tracker sync, small frontend fixes (mobile menu), old WordPress site on WP Engine, CMS roles, client emails, scope and hours decks, CMS CPU incident, Codex hand-offs

## 1. Friction points

### CMS at 100% CPU for days before anyone noticed
- What happened: from about 24 Nov the website sent the CMS 200 to 300 requests a second. P95 response time went to 10 s on the evening of 26 Nov. Found on 27 Nov only because Codex could not reach the API.
- Evidence: DigitalOcean Insights, CPU at 98 to 100% on 3 instances; logs show "caller site:production" GET /api/site-footer 1.5 s, /api/global, /api/events and huge populate[navigation] chains. Eugene: "we need to fix the fucking cause!!! Im sure this is not the second time this was mentioned".
- Cost: a morning of firefighting, a restart, and CMS editors blocked. An earlier fix (PR #354: DB pool 4 to 10, scale to 3 containers) treated the symptom.
- Root cause: site fetches not served from the Next cache, plus oversized populate queries. Exact commit still under investigation by Codex at the time of writing.
- Prevention: boilerplate default that global, footer, navigation and events come from the Next cache with on-demand revalidation only, so a page view makes zero CMS calls. Slim populate by default. A CPU and request-rate alert on DigitalOcean from day one. Belongs in the strapi-fetch skill and the deploy guide.

### Answering from a partial source instead of the primary one
- What happened: I gave Eugene wrong facts several times because I read a summary or an old file instead of the live source.
- Evidence: said Eugene's total was about 371 h (double counted November; real 271.83 h). Said Dyonne's 395 h was "not in the sheet" after reading only the old "Herkomst" note; Eugene sent that to Dyonne and had to correct it. Said 1,631 pages was "far more than the 72 hours assumed" when the 72 h was for 5,000+ pages. Said drafts were still waiting when they had been sent. Treated "70 hours" for the calculators as fixed after Eugene had misunderstood.
- Cost: wrong messages to colleagues, trust, several correction rounds.
- Root cause: answering fast from what was loaded instead of opening the live sheet, mailbox or document first.
- Prevention: rule "before stating a number or status to Eugene, open the primary source (live sheet, sent mail, Harvest) in this turn". Belongs in COMMS.md and the agent-kit base rules.

### The issue tracker sync was heavy and fragile
- What happened: hourly monday to SharePoint sync through Eugene's Chrome. The SharePoint tab froze, tab groups disappeared, REST output got blocked as "[BLOCKED: Cookie/query string data]", and every run carried a 1,500 word prompt.
- Evidence: "The SharePoint tab froze, JS calls timed out" (27 Nov); runs continued while Eugene said "I'm on 99% at the moment on tokens".
- Cost: tokens every hour, a missed run, manual workarounds (reading descriptions in 500 character slices).
- Root cause: no API access to SharePoint, so a browser had to stand in. A client tracker that Mandelo's team (JB) did not want to open.
- Prevention: agree one tracker with the client at kickoff (monday, with a client form) or get a SharePoint app registration. If a sync is needed, make it a small script with its rules in a file, not a long prompt. Pause automatic runs when the owner is low on tokens.

### Old WordPress site moved but logins broken
- What happened: after moving the old site to companial.wpenginepowered.com, wp-admin failed for Adnan. The Turnstile check only works on companial.com. Old menu links needed a cache clear after the search and replace.
- Evidence: Adnan, 26 Nov: "How about wp-admin? It gives an error".
- Cost: client noticed before we did, half an hour of fixing.
- Root cause: no checklist for retiring an old site.
- Prevention: "old site handover" checklist: password protect, search and replace URLs, clear cache, disable domain-bound plugins (Turnstile, reCAPTCHA, security lockouts), log in once as a test before telling the client.

### Codex doing things nobody asked for
- What happened: Codex added a "Vercel branch deployment guard" to the redirect PR, and removing it triggered a preview build.
- Evidence: Codex: "I added it to honor do not deploy; it was unnecessary for SP-135 and is now removed."
- Cost: an extra round and a moment of worry about production deploys.
- Prevention: briefs to other agents say "no changes outside the named files and tickets; ask first". Every brief ends with "report files changed".

### Hours and scope data spread over four places
- What happened: hours lived in Harvest (Eugene), Simplicate (Mandelo team), Dyonne's sheet and the proposal emails. CRM forms (core scope) and the event portal (separate) were mixed in one row; a 50 h "landing page" budget could not be traced.
- Evidence: Dyonne's sheet row "CRM / event portal, APART factureren 75.96 h"; her note "Die 32 (en 269) staan in niets dat ik maakte".
- Cost: days of back and forth, the scope deck rebuilt several times, a too optimistic message to Theo ("60 to 90 h") before the real total (+385 h) was known.
- Root cause: time was not tagged per proposal item from the start, and nobody owned one overview during the build.
- Prevention: at kickoff, one hours sheet per project with the proposal items as rows. Harvest and Simplicate tasks named exactly like those items. A monthly "budget vs spent" check sent to the PM, so an overrun is flagged early, as promised to the client on 2 Oct.

### Client text needed many rounds
- What happened: drafts to Theo, Adnan, Dyonne and Fernando went back and forth on tone and length.
- Evidence: "That's not my language", "make it even more in my language, and shorter".
- Root cause: drafting before reading COMMS.md and the recipient's context.
- Prevention: read COMMS.md before every client or colleague draft (Eugene now asks for this explicitly). Shortest version first.

### Automated checks and duplicate items
- GitHub Actions foundation checks burnt the free minutes in two days and flooded inboxes (also raised in the 20 Nov meeting). Prevention: local pre-push checks in the boilerplate.
- monday ended up with duplicate items for SP-111 and SP-112. Prevention: the sync checks for an existing "SP-<id>:" item before creating one.

## 2. Unnecessary work
- Phase 2 and calculator slides built into the scope deck, then removed on 1 Dec because the deck should only show where we stand.
- The first email draft to Adnan about SP-138, written before checking the old site, deleted and rewritten.
- Hourly sync runs where nothing had changed, each carrying the full prompt.

## 3. Keep for the boilerplate
- Mobile menu: Sheet focus fix (onOpenAutoFocus, no focus ring pill) and 24 px menu and close icons. frontend/src/components/Navbar.tsx, PRs #521, #522, #523.
- Redirect rule: one hop from old URL to final page, categories to /blog and /events (PR #528, SP-135).
- Caching default (see first friction point): zero CMS calls per page view.
- Client tracker rules that worked: OWNER rule (anything visible is frontend, real CMS work is backend), NOTE rule (full description with clickable links on every imported ticket), status mirror table. Worth a small "client-tracker-sync" skill.
- Old site retirement checklist (see above).
- CMS role guides per role, with "Your flow" first, as the handover standard (5 guides).

## 4. Proposed rules or skills
- Open the primary source before stating a number or status → COMMS.md / agent-kit base rules
- No CMS call per page view: cache global, footer, navigation, events; slim populate → strapi-fetch skill
- CPU and request-rate alert on the CMS host at go-live → deploy guide
- Additive-first schema changes with a dry-run migration and read-back → new strapi-schema skill
- Old site retirement checklist → mandelo-boilerplate docs
- One hours sheet per project, rows = proposal items, monthly budget vs spent to the PM → project kickoff template
- Briefs to other agents: named files only, no extra changes, report files changed → agent-kit brief template
- Local pre-push checks instead of GitHub Actions minutes → boilerplate scripts

## 5. What worked well
- Ticket loop: tracker item, fix, PR, merge, Vercel deploy, client note, often under an hour.
- Owner and note rules made the tracker usable for JB without opening SharePoint.
- Plain voice drafts once COMMS.md was read first.
- Checking the old site directly settled SP-138 in minutes instead of guessing.
- Codex as a second pair of hands when Claude tokens ran low, with a tight brief.
