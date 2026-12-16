# Brief: turn the Companial Strapi work into the Mandelo boilerplate

For: Antigravity (Neon). From: Eugene. Date: 4 Dec 2026.

## Goal
The Companial CMS has a lot of strong custom Strapi work. Bring the reusable parts into the Strapi backend of `D:\web\mandelo-boilerplate`, made generic, documented and visible, so the next project starts from it and any agent knows exactly how to build the backend without supervision.

## Repos
- Source, READ ONLY: `D:\web\companial-wrapper` (backend/src, backend/src/admin, backend/src/api, backend/src/components, docs/). Never edit, commit or run migrations here. Never connect to its production CMS or database.
- Target: `D:\web\mandelo-boilerplate` (backend + frontend). Work on a new branch, open a PR, do not merge.
- Later, after Eugene approves: mirror into `D:\web\dova-monorepo\boilerplates\strapi`. Not in this round.
- Read first: `D:\web\mandelo-boilerplate\docs\retros\2026-companial\RETRO.md` (the ranked friction list), then the inbox files for detail. The "Keep for the boilerplate" sections in the inbox files list file paths and PRs per feature. The biggest friction on Companial was the CMS structure: agents put everything under one Pages collection, which later cost a full migration into collection types per family. The boilerplate must make that impossible to repeat. Also read `docs\postmortems\2026-11-13-flat-page-model.md` and `docs\infra\cms-scaling.md` in the source repo.
- Communication with Eugene: read `D:\business\eugene-business-os\COMMS.md` first. Short, plain, bullets.

## Step 1: inventory (report before building)
Go through the Companial backend thoroughly and list every custom feature: what it does, where it lives, generic or Companial-specific, keep / adapt / drop. At least check:
- Content structure: one collection type per content family (pages, services and subpages, articles and news, resources, success stories, events, people, company pages), site settings, navigation and footer split, taxonomy.
- Admin shell: sidebar groups with dropdowns and icons (ContentSidebar, ContentSidebarNavigation), BrandShell and admin theme, Home dashboard, editor sections layout.
- Blocks: component thumbnails (ComponentThumbnail) and plain block names, block pickers per section.
- Localisation: language sync from the default language, AI translation (translation-*), translation grid, global translation panel, language permissions.
- Roles and review: field grants, regional roles per language, proofreader, reviewer, global publisher, review workflow, worklist, review notifications and emails.
- Editing safety: edit locks, page revisions and version history, delete guard, duplicate copy.
- Preview: draft preview tickets, preview cache.
- Media: media folders, metadata, replace media refresh.
- SEO: SEO fields that fall back to page fields, SEO checks.
- Redirects (the boilerplate already has a version, compare and keep the best).
- Forms: the CRM form integration, made generic (provider adapter, D365 as one example).
- Caching: on-demand revalidation webhook. Default must be that a normal page view makes zero CMS calls (global, footer, navigation, events cached). Companial hit 100% CPU because of this.

Send Eugene the inventory as a short table and wait for his OK on the keep list before porting.

## Step 2: build into the boilerplate
- Generic only: no Companial names, content, roles, IDs, CRM fields, URLs or secrets. Use neutral demo content.
- Brand in the CMS, not in code: admin colours, logo and accent editable from a Settings screen (or one clearly documented config file if Strapi cannot do it at runtime). Changing the brand must take one place.
- Block pictures: every block has a thumbnail and a plain name ("Left image, right text"). The thumbnail can be picked or uploaded from the CMS settings, not hardcoded.
- Sidebar: groups, order and icons set in one config.
- Roles: a ready-made role set (super admin, publisher, editor per language, reviewer, proofreader) created by a seed script, with the review workflow and email notifications working locally (use a local mail catcher).
- Schema changes are additive first. Any migration ships as a dry-run script with a read-back check.
- Seed script with demo content for every content type and block, in two languages.
- Localisation as a full working system, not just locales: ship `docs/LOCALISATION_MATRIX.md` (one row per content type: localised, English fallback, listings per locale, hreflang, migrate existing translations), English-first sync with AI translation, proofread and suggest-a-fix flow for regions, and translatable menu, footer and tags. Migration metadata fields are never localised. Every new field must be classified for translation.
- Add `docs/BOILERPLATE_BACKLOG.md` and the rule: anything generic built for a client project is built in the boilerplate at the same time, or logged there the same day.

## Step 3: documentation for agents
- `backend/BACKEND-GUIDE.md`: how the CMS is structured and why, with exact steps and file paths for: adding a content type, adding a field, adding a block, changing a block's thumbnail, adding a sidebar group, adding a language, adding a role, changing the brand colours, wiring a new form provider.
- A skill for agents (`.agents/skills/strapi-backend/SKILL.md`, same format as the existing skills): the rules, including "never put a new content family under Pages", "additive first", "every block gets a thumbnail and plain name", "no CMS call per page view".
- Screenshots of every feature in `docs/screenshots/`, referenced from the guide.
- Your own recommendations on how the boilerplate should work, in a short section at the end.

## Step 4: show Eugene
- It must run locally with one command from the README. Give the exact PowerShell command (fresh shell, starts with the full `cd`).
- A walkthrough page with URLs and screenshots of: sidebar groups, block thumbnails, brand settings, languages and translation, roles and review flow with the email, preview, edit lock and versions, redirects, forms.
- Then open it for Eugene and walk him through what can be done.

## Rules
- Do not touch `D:\web\companial-wrapper` beyond reading. No production systems, no deploys, no secrets in the repo.
- Branch plus PR, not merged. Conventional commits.
- Verify everything locally before reporting. Report: PR link, what was ported, what was dropped and why, files changed, how to run it.
