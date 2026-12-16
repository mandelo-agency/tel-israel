# Agent instructions

Read the skill that matches the task before you start. Skills live in `.agents/skills/`.

- `delivery-rules`: at the start of every task, and before reporting anything as done, verified or migrated.
- `strapi-backend`: before creating or changing any Strapi content type, field, block, role, locale, admin setting, seed or data migration. The step by step guide is `backend/BACKEND-GUIDE.md`.
- `ui-consistency`: before building or styling buttons, tags, close buttons, cards or popups, before any easing or duration change, and right after importing a shadcn block or snippet.

Background: `docs/retros/2026-companial/RETRO.md` explains why these rules exist.

Anything generic built for a client project is built here at the same time, or logged in `docs/BOILERPLATE_BACKLOG.md` the same day with paths and PRs.
