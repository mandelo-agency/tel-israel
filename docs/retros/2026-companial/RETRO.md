# Companial retro: what hurt most and what the boilerplate must fix

From 17 friction reports (Eugene's Claude and Codex chats, Jan, the 20 Nov meeting). Full detail per chat in `inbox/`. Ranked by cost.

## Top 10 friction points

| # | Friction | Cost | Fix |
|---|---|---|---|
| 1 | **CMS model.** Everything under one Pages collection and one Resource bucket. Led to the November migration into collection types, permission workarounds, and editors unable to find fields in the demo. | Days, plus a client demo | Boilerplate ships one collection per content family from day one, plus a backend guide and skill. Agents never invent the structure. |
| 2 | **Localisation decided late.** Locales changed after import. A language filter was built and removed. Imports broke translation state. Menu, footer and tags were untranslatable on demo morning. | 10+ h, and a gap admitted in the demo | `LOCALISATION_MATRIX.md` signed off before any import. The translation system ships in the boilerplate. Every new field is classified for translation. |
| 3 | **Migration.** "Done" four times. Elementor HTML patched quirk by quirk. Micro-batches. Counts confused (1,631, 273 and 93). Writes went straight to production. No ledger. | 20+ h | One migration ledger file. Dry-run with a read-back check. Staging first. One bulk job. "Done" means checked on the public site and in the CMS. |
| 4 | **"Done" without proof.** Not matching Figma. Verification claimed but not done. No reload before reporting. | Many review rounds | No "done" without evidence: a Figma measurement, a browser screenshot, and git status or the diff. |
| 5 | **CMS load.** 100% CPU for days. A slow editor. The "14 editors" question came late. | A morning outage, half a day of queue work | Cache global, footer, navigation and events by default. Slim populate. CPU alert at go-live. |
| 6 | **Agent communication.** Long replies. Status drift. Stale handoffs. Eugene made the operator. Answers from a summary instead of the source. | Hours of re-explaining | COMMS.md in the boilerplate. Mark every status built, planned or open. One live handover file per stream. Open the primary source before stating a number. |
| 7 | **Motion loops.** Easing and timing tuned blind, round after round. | Hours per effect | Motion skill with fixed easings and durations. Reproduce first, then fix. |
| 8 | **Workflow tax.** PR clicking. GitHub Actions minutes. Worktree sprawl. Wrong browser profile. Wrong project. | 1 to 2 h a week | Local pre-push checks, `gh` installed, one checkout per person, browser profile named in the brief. |
| 9 | **Client systems found late.** D365 sandbox permissions discovered one failure at a time. Image sizes specified too late. | 3 to 4 h | An access checklist at kickoff (CRM, DNS, hosting). An image spec per content type in the boilerplate. |
| 10 | **Scope and hours.** Hours not tracked per proposal item. Extras given for free. | +385 h unbilled | One hours sheet per project, rows are the proposal items. A phase 2 list from day one. Monthly budget against spent to the PM. |

## The boilerplate must ship
- One collection per content family, sidebar groups with icons, and site settings split into global, navigation and footer.
- A thumbnail and a plain name on every block, with the picture editable in the CMS.
- Brand colours and logo editable in the CMS.
- Localisation: the matrix template, English-first sync, AI translation, proofread flow, and translatable menu, footer and tags.
- Roles per language, review workflow, Reviews list and emails.
- Edit lock, revisions, preview, redirects, and a generic form integration.
- Caching with on-demand revalidation. No CMS call per page view.
- Seed content in two languages, a `BACKEND-GUIDE.md`, and a `strapi-backend` skill.

## Rule for agents
When something is built for a client project and it's generic, build it in the boilerplate at the same time, or log it in `docs/BOILERPLATE_BACKLOG.md` the same day.
