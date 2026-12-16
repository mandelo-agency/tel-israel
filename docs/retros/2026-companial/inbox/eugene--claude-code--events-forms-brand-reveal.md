# Eugene · claude-code · Companial events, D365 forms, brand reveal setup

- Chat: Companial Project Lego wireframe build → D365 events and forms integration → brand reveal shell, 14 Sep – 23 Sep 2026 (earlier wireframe work before 14 Sep survives only as a compaction summary)
- Repo / branch / worktree: `D:\web\companial-wrapper` on `main` (frontend Vercel, backend DigitalOcean), plus `D:\web\companial-brand-reveal` (new) and `D:\web\dova-monorepo` (factory update)
- Main work in this chat: home/solutions wireframes, D365 event sync with cron, event page to Adnan's mock, website→D365 forms and registration, preview gate, brand reveal repo/Vercel, Dova factory skills

Honest scope note: this chat did **not** cover the Strapi collection restructure (moving off a single Page collection), the sidebar/dropdown work, block thumbnails, localisation/AI translation, roles and review workflow, or the WordPress content migrations. Those happened in other sessions and need their own retro. Sections 1 and 3 below only describe what this chat actually touched; I have not invented CMS findings to fill the template.

## 1. Friction points

### Permissions in the client's D365 sandbox discovered one failure at a time
- What happened: Eugene's D365 account could create events and speakers but not fields, not forms, not form copies. Each limit was found by trying, failing, and then asking the client.
- Evidence: "Fucking poes man!!!! here is the fuking instructions!" (22 Sep, after the form save failed silently), "I want to say I would prefer if I've got fucking control. Do not even give that as an option about the UTM fields. How can a developer work like this?" (23 Sep)
- Cost: ~2 h across two days (field creation attempt, form drag-and-drop attempts, save/publish loop, "Save as" attempt), plus two client emails.
- Root cause: no upfront access check. We started integration work on the assumption that a logged-in account could customise. The sandbox is deploy-only from DEV for anything schema-related, which Milan only said after we asked.
- Prevention: a "client system access checklist" run before any integration sprint: list the exact roles needed (D365: Marketing Manager + System Customizer), test one create of each kind (field, form, record) on day one, and put the result in PROJECT.md. Belongs in the boilerplate's `docs/PROJECT.md` template under Integrations, and as a step in a `client-integration-kickoff` skill.

### Agent guessed root causes instead of reading the error
- What happened: three wrong theories in a row for the Vercel "install the GitHub integration first" message (repo access, collaborator, transferred-repo redirect) before the real cause (the Vercel login's GitHub scopes did not include the `mandelo-agency` account). Same pattern on the D365 form save: guessed "32 events use this form" before the actual "Insufficient Permissions" dialog appeared.
- Evidence: "I've never had issues with this. I've done it with multiple fucking sites. I'm so annoyed right now." (23 Sep), "you are wrong bro" with a screenshot proving repo access was "All repositories" (23 Sep)
- Cost: ~45 min and Eugene doing the import himself in the end.
- Root cause: agent behaviour. Explaining before observing; each explanation was plausible and cheap to say, expensive to verify.
- Prevention: rule in COMMS.md: on any permission or integration error, read the exact error text or the provider's own account/scope page before proposing a cause; one cause per message; say "I don't know yet, checking X" rather than a theory. Also: GitHub `mandelo-agency` is a personal account, not an org; write that in `docs/PROJECT.md` so no agent reaches for org settings again.

### Wrong browser profile, repeatedly
- What happened: two Chrome profiles are connected (gmail for GitHub/Vercel, Mandelo for Dynamics/Gmail). The agent opened Dynamics in the gmail profile (login page) and Vercel in the Mandelo profile (Hobby account) more than once.
- Evidence: "Bro, it's the wrong browser, bro. It's the wrong fucking browser." (17 Sep), "Rememnbr to fucking use the Mandelo browser profile FUCK MAN!!!!!!" (22 Sep), "Nope other browser please...." (23 Sep)
- Cost: ~30 min total, plus a stray Microsoft sign-in tab left in the wrong profile.
- Root cause: `list_connected_browsers` names them "Browser 1" and "Browser 2" with no hint of which account is signed in; the mapping lived only in chat memory and reset between sessions.
- Prevention: a one-line table in `docs/PROJECT.md` ("Dynamics, Gmail, SharePoint → Mandelo profile; GitHub, Vercel, DigitalOcean → gmail profile") and a COMMS rule: before the first browser action of a session, state which profile and why. The browser tool itself should surface the signed-in account; until it does, the agent checks `document.visibilityState` plus a known logged-in URL before acting.

### Slow, confusing D365 tooling: form designer drag-and-drop and D365 "fake success"
- What happened: the D365 form designer only accepts real mouse drags, which the browser tool cannot do, so adding UTM hidden fields fell to Eugene by hand. D365 also answered "Success" to event registrations that never became records; the public `registrations/count` stayed 0 while the event's own count went up.
- Evidence: "How the fuck do I publish it?" (22 Sep), "Bru, this fucking system dynamics confuses me so fucking much. I don't know where to find what." (22 Sep), "Registration count was that on 1 before the form submittion?" (22 Sep, the check that actually proved it)
- Cost: ~1.5 h of drag attempts and HTML-view attempts; the registration-record mystery is still open with Milan.
- Root cause: tooling (no native drag in the browser tool) and a client system whose API success does not mean a record exists.
- Prevention: `d365-forms` skill with: read-only probes first (form definition, submissions tab, event registration count via Dataverse Web API), "success" from the public forms API is not proof, verify a record exists; hidden fields are added by a human in the designer, give exact clicks, do not attempt drags. Keep the Dataverse Web API snippets we used (`/api/data/v9.2/...`) as the fast way to inspect and create records from the signed-in browser.

### Shadcn CLI run wrong and overwrote project files
- What happened: ran four components in one command with the local binary and the old registry URL; it hung for 20 minutes, then `-o` overwrote `button.tsx`, `input.tsx`, `label.tsx`, `separator.tsx`, `textarea.tsx` and removed the project's `xl` button size.
- Evidence: "Ag poes man! Is that what you have been doing the past 20 fucking mins!!!!" (22 Sep), "Should be few secs!" (22 Sep)
- Cost: ~30 min, plus a `git checkout` of five UI files.
- Root cause: `components.json` had the outdated registry URL (`shadcnblocks.com/r/{name}` instead of `www.shadcnblocks.com/r/{style}/{name}`); agent did not read the shadcnblocks CLI page first; `-o` used out of habit.
- Prevention: already fixed in the Dova factory `shadcn` skill: one block per `npx shadcn@latest add @shadcnblocks/<name>`, never `-o`, registry URL with `{style}`. Boilerplate `components.json` must ship the correct URL.

### Wrong project twice
- What happened: a popup/drag-handle and Railway question belonged to Assepoester; the agent spotted it the first time but on the second mention started grepping the Assepoester repo before Eugene stopped it.
- Evidence: "Rather leyt me know im on the wrong project pleae.... this was thw wrong project" (23 Sep)
- Cost: 5 min, but trust.
- Root cause: agent acted on a vague instruction instead of confirming the project when the previous message had already flagged the mismatch.
- Prevention: COMMS rule: if a request mentions files, screens or services not in the current repo, say which project it looks like and stop. No searching other repos from a Companial session.

### Image sizes: speakers at 144×144 and event images too small, found late
- What happened: D365 stores speaker photos as thumbnails and only hands those out via the API; event images were uploaded at 723×276. Both only showed up once real pages rendered. The agent also had Eugene upload six photos to six random real speakers (alphabetical pick) before the demo speakers existed.
- Evidence: "It feels like you're fucking trying to sabotage me, you piece of shit." (22 Sep, after the real-speaker photo mistake), "Image quality are pretty bad brotha. Especially the speaker." (22 Sep)
- Cost: ~1 h (upload, remove photos from six real speakers, create demo speakers, re-upload), and an image spec email.
- Root cause: agent chose test data without reading what it was; D365 behaviour not known upfront.
- Prevention: rule: test data in a client system is always clearly named (`Demo Speaker 1`), never a real record; and the image-size spec (event 1920×1022 min 1000×532, speaker 800×800) goes into `docs/DESIGN.md` on day one for any D365 events project.

### Chat-level: too many questions, then too few
- What happened: Eugene repeatedly asked the agent to stop asking the client small questions ("why don't we just do"), then later the agent over-corrected and did things (new.companial.com DNS to Adnan) that Theo had reserved for another purpose.
- Evidence: "Bro, don't get into a conversation loop with these people" (22 Sep), Theo: "this website is not supposed to be hosted on new.companial.com" (23 Sep)
- Cost: one retracted DNS email, a domain added and removed on Vercel, ~20 min.
- Root cause: no written map of who decides what (Theo owns domains and client-facing commitments; Eugene owns the build).
- Prevention: `docs/PROJECT.md` "Decision owners" table is already a section in PROJECT_LEGO; the boilerplate template should make it mandatory, and COMMS should say: anything that creates a client-facing commitment (domain, date, cost) is confirmed with the Mandelo PM first.

## 2. Unnecessary work

- new.companial.com added to the companial-wrapper Vercel project, DNS record emailed, then removed and re-added to the brand-reveal project the same day. Cause: no decision-owner check.
- `contact2` shadcnblocks block pulled in as a base for the form, then deleted unused; the form was written from scratch on `field`, `skeleton`, `spinner`, `checkbox`.
- `botid` npm package installed for invisible bot detection; never wired. Honeypot + signed stamp + rate limit covered it. Either wire it or remove the dependency.
- First consent submission with flat `msdynmkt_purposeid;channels;optinwhenchecked` keys created a contact with a warning; replaced by `consentsubmissionvalues` JSON. One throwaway contact in the sandbox.
- Three test registration contacts (Reg1–Reg4, UtmTest, Test, Test2) and the "Website demo event" live in the sandbox pending clean-up.
- Local Node file server (port 17777) to push speaker photos into D365 from the page: blocked by mixed-content before it did anything; chunked base64 injection attempted next and abandoned for flooding the chat. Photos were uploaded by hand.
- Cron `reInit` inside the reInit handler (would have looped forever) caught before push; worth a line in the slider notes.

## 3. Keep for the boilerplate

### D365 event sync (Strapi service + cron)
- Files: `backend/src/api/event/services/event.ts`, `backend/src/api/event/services/d365-enums.ts`, `backend/src/api/event/content-types/event/schema.json`, `backend/config/server.ts` (cron), `backend/scripts/sync-events.js`.
- How: every 5 min (`EVENT_SYNC_CRON`, `off` disables) fetch `/events/published`, keep only live events with `msevtmgt_websitepreference = 192350003`, upsert into Strapi, unpublish absent ones; Strapi's publish lifecycle triggers Next revalidation. Postgres advisory lock (`pg_try_advisory_lock`) so two app containers never run it together.
- Synced custom data: `membersOnly` (`ticc_membersonly`), `workloadText` + `workloads` (`ticc_workloadtext` split on `;`), image (`msevtmgt_eventimageurl` then `image`), `speakers` and `sessions` as JSON fields per event, building name/city/country.
- Gotchas: D365 config changes take ~10 min to reach the public API and can return an empty 400 meanwhile; the sync leaves data untouched on failure. Option sets arrive as `{ value }` objects. Speaker photos need the API token, so never store the raw path.

### Speaker photo proxy
- Files: `backend/src/api/event/routes/speaker-image.ts`, `backend/src/api/event/controllers/event.ts` (`speakerImage`).
- How: `GET /api/event-speakers/:id/image` fetches from D365 with the token server-side, 1-day cache, 404 on empty body so the frontend shows a placeholder. Sync checks for an empty photo once and stores `null`.
- Gotcha: D365 only serves 144×144 unless the speaker image column is set to store full images or a custom image URL field is added (open with Milan).

### Website → D365 forms and event registration
- Files: `backend/src/api/event/services/d365-forms.ts`, `backend/src/api/event/routes/web-forms.ts`, controller handlers `formDefinition`, `formSubmit`, `eventRegister`; frontend `src/lib/web-forms.ts`, `src/components/WebForm.tsx`, `src/components/EventRegisterForm.tsx`, `src/components/UtmCapture.tsx`, `src/app/api/forms/[...path]/route.ts`.
- How: read a D365 marketing form by id (`landingpageforms/forms/{id}`), parse fields/consents/messages from its HTML, render in our styling; submit to the same URL with `publishedFormUrl`, `submissionType: "FormCapture"`, `fields[]`; event registration posts to `eventmanagement/form/{formId}/event/{readableEventId}/registration` (no `submissionType`). Consent is one `consentsubmissionvalues` field per tick with the compliance settings id. Only fields the D365 form declares are forwarded.
- Spam: honeypot `website_url`, HMAC-signed fill-time stamp (3 s min, 6 h max, `FORM_STAMP_SECRET`), per-IP rate limit; bots get a fake success. Captcha lives at site level, not in the form (meeting decision).
- UX: skeleton while loading, `fieldset disabled` + spinner while sending, thank-you panel with first name, D365 error text shown inline, values kept on error. Full/sold-out still shows the neutral thank-you (meeting decision).
- Status codes from D365's own script: 0 success, 1 validation, 2 error, 100 event full, 101 event not live, 102 form not live, 103 form not found, 106 waitlisted, 108 success with sessions.
- Gotchas: "Success" does not guarantee a registration record; verify in Dynamics. Registration form id is parsed from the event's `publicEventUrl` (`standaloneforms/{id}`). Sessions come from our synced data, the form HTML only has a template. UTM and hidden fields are dropped until they exist on the D365 form.

### Preview password gate
- File: `frontend/src/proxy.ts` (Next 16 middleware) in both repos.
- How: when `PREVIEW_PASSWORD` is set, every page returns a 401 HTML form; POST to `/preview-unlock` sets a 30-day HttpOnly cookie holding the SHA-256 of the password. Deleting the env var opens the site. API routes stay open so server-to-server (D365, revalidate) keeps working.
- Gotcha: a Vercel env added after a build needs a redeploy.

### Slider engine: no nav when everything fits
- Files: `frontend/src/components/slider/SliderProvider.tsx` (`scrollable`), `SliderNav.tsx` (`SliderCounter` wrapper).
- How: single Embla snap point → `watchDrag` off, arrows and counter hidden; re-evaluated on resize. Only call `reInit` when the setting flips (otherwise infinite loop).

### Event page layout
- Files: `EventHero.tsx` (normal section padding, image at 1000:532 minimum stretching with text, no viewport height), `EventBody.tsx` (red placeholders for fields D365 does not deliver yet), `EventSpeakers.tsx` (1 featured / 2 side-by-side / 3+ carousel, 3 per row on laptop, bio side panel from every layout), `lib/event-adapters.ts` (local wall-clock date parsing, `daysUntilStart`, `eventLocationLine`).
- Convention worth keeping: red text = "wireframe shows it, data source does not exist yet".

### Dova factory update (applies to every new project)
- Files: `D:\web\dova-monorepo\agent-kit\manifest.json` (kit 1.2.0), `agent-kit/templates/atomic-design.md`, `agent-kit/templates/comms.md`, `agent-kit/templates/agents-block.md`, `.agents/skills/{tailwind-4-docs,shadcn,interaction-design,composition-patterns,react-best-practices,web-design-guidelines,skill-authoring}`.
- How: `npm run create:project -- --profile next|strapi --name <x>` seeds all skills plus `ATOMIC-DESIGN.md` and `COMMS.md`; the doctor enforces strict skill frontmatter and flags client names.
- Gotcha: the Tailwind docs snapshot is licensed and stays uncommitted; each project syncs it.

### Brand reveal shell
- `D:\web\companial-brand-reveal`, Dova `next` profile, gate on, `docs/PROJECT.md` and `docs/DESIGN.md` filled with the brief and "pending Carmen". Pattern for any client one-pager.

### Strapi-side items from this chat (the part of section 3 that applies here)
- Collection structure: only the Event content type changed (three JSON fields `workloads`, `speakers`, `sessions`, booleans/strings for the rest). No move away from Pages happened in this chat.
- Caching and revalidation: Strapi publish lifecycle → `frontend/src/app/api/revalidate/route.ts` via `routed-collections.ts`; proven end-to-end (upload in D365 → sync → page refreshed within 5 min). Speaker image proxy adds a 1-day CDN cache.
- Preview: password gate above. Roles, review workflow, emails, localisation, block thumbnails, redirects: not touched in this chat.

## 4. Proposed rules or skills

- `Read the exact error or scope page before naming a cause; one cause per message` → COMMS.md
- `Before the first browser action, state the profile and why; profile map lives in docs/PROJECT.md` → COMMS.md + PROJECT.md template
- `Client system access checklist on day one: roles, one create per record type, written down` → new `client-integration-kickoff` skill
- `Test records in client systems are named Demo/Test, never real people` → COMMS.md
- `Client-facing commitments (domains, dates, costs) go through the Mandelo PM first` → COMMS.md + PROJECT.md decision owners
- `Wrong project mentioned: say so and stop, never search another repo` → COMMS.md
- `shadcn: one block per command, never -o, registry URL with {style}` → `shadcn` skill (done)
- `D365: API "success" is not a record; verify in Dynamics; hidden fields are a human drag, give clicks` → new `d365-forms` skill
- `Red text in UI = data source missing; remove when the field lands` → `interaction-design` or ATOMIC-DESIGN.md
- `Image specs for a client CMS/CRM in docs/DESIGN.md before any upload` → DESIGN.md template
- `Never pipe binary or base64 through the chat; find a server-side route or hand it to the human` → COMMS.md

## 5. What worked well

- Proving each integration step with a read-only call before building: `/events/published`, `registrations/count`, form definition parse, one test submission. Every "it works" in the client emails was backed by an actual record or count.
- The 5-minute cron with the advisory lock: no scripts, no console, and the first bug (two containers racing) was caught from the runtime logs and fixed the same morning.
- Emails kept to three lines with the link first; Eugene's "developer bro, not corporate puppet" voice held up with the client.
- The event page built from Adnan's mock in one pass, with red placeholders instead of invented content, so the client saw exactly what was missing on their side.
- Using the signed-in Dynamics tab's own Web API (`/api/data/v9.2`) to inspect fields, create demo events and link speakers; far faster than the UI and the only way to see real field names.
- Pushing the factory update before creating the new project, so the brand reveal started with the full kit and the doctor clean.
- The SESSION_HANDOVER rewrite with an explicit "do not build, confirm back first" instruction for the next agent.
