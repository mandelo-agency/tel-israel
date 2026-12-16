# Agent instructions

Read the skill that matches the task before you start. Skills live in `.agents/skills/`.

- `delivery-rules`: at the start of every task, and before reporting anything as done, verified or migrated.
- `strapi-backend`: before creating or changing any Strapi content type, field, block, role, locale, admin setting, seed or data migration. The step by step guide is `backend/BACKEND-GUIDE.md`.
- `ui-consistency`: before building or styling buttons, tags, close buttons, cards or popups, before any easing or duration change, and right after importing a shadcn block or snippet.

Background: `docs/retros/2026-companial/RETRO.md` explains why these rules exist.

Anything generic built for a client project is built here at the same time, or logged in `docs/BOILERPLATE_BACKLOG.md` the same day with paths and PRs.

## Design system (Samen Duurzaam)

Tokens live in `frontend/src/app/globals.css` and `frontend/src/styles/`. Living reference: `/styleguide` (dev only). Design canvas is 1440px.

- **Grid:** every block lays out on `.grid-layout`: 12 columns with a 32px gap on desktop (80px columns in the 1312px container), 2 columns with a 24px gap on mobile (below 768px). Match each element in the design to the nearest column span (`col-span-2 md:col-span-6 lg:col-span-3`); never invent widths or fixed pixel columns. Never `col-span-12` without `md:` (use `col-span-full`).
- **Motion:** use only the tokens `ease-signature` (`.62,0,.08,1`, 500ms for buttons), `ease-out-expo`, `ease-action`, `ease-focus`. No new curves or durations in components.
- **Buttons:** only `AtomButton`, `AtomIconButton` and `AtomLink`. Button hover: fill shrinks to 95% and darkens, label rolls up. Icon button hover (mouse only): circle shrinks to 90%, icon rolls sideways.

## Tooling and hosting

- Package manager is **pnpm** (`packageManager` in each `package.json`). Never use npm or yarn, never commit a `package-lock.json`. Run commands per app: `cd backend && pnpm …`, `cd frontend && pnpm …`.
- With pnpm, only direct dependencies are importable. If code imports a package, it must be in that app's `package.json`.
- The CMS (`backend/`) is hosted on **Railway** (settings in the Railway dashboard, no `railway.json`; root directory `/backend`, Railway Postgres via `DATABASE_URL`). Steps are in `backend/README.md`.

## Frontend structure (`frontend/src/`)

- `app/`: all pages and routes (Next App Router). Pages stay thin: fetch data, then render a template or organisms.
- `components/`: atomic design, one folder per component:
  - `atoms/` smallest building blocks (button, badge, input, icon)
  - `molecules/` small groups of atoms (form field, card header)
  - `organisms/` page sections (header, footer, hero, CMS blocks)
  - `templates/` page layouts that place organisms
- `utils/`: small pure helpers with no app state.
- `lib/`: setup and clients for external services (Strapi, GSAP, SEO).
- `context/`: React context providers.
- `store/`: client state stores.
- `hooks/`, `types/`, `styles/`, `fonts/`: as named.

### Component naming

Folder is the plain name in PascalCase. The file and the export get the level as prefix (`Atom`, `Molecule`, `Organism`, `Template`). Props types go in `propTypes.ts` next to it.

```
components/atoms/Badge/AtomBadge.tsx
components/atoms/Badge/propTypes.ts
components/molecules/Card/MoleculeCard.tsx
components/molecules/Card/propTypes.ts
components/organisms/Header/OrganismHeader.tsx
components/organisms/Header/propTypes.ts
components/templates/Page/TemplatePage.tsx
components/templates/Page/propTypes.ts
```

```ts
// components/atoms/Badge/propTypes.ts
export type AtomBadgeProps = {
  label: string;
  variant?: "default" | "outline";
};
```

```tsx
// components/atoms/Badge/AtomBadge.tsx
import type { AtomBadgeProps } from "./propTypes";

export function AtomBadge({ label, variant = "default" }: AtomBadgeProps) {
  return <span data-variant={variant}>{label}</span>;
}
```

`propTypes.ts` holds TypeScript types, not the `prop-types` package. A component only imports from its own level or lower (an atom never imports a molecule).

New components always follow this structure. Older flat components in `components/` are moved into it only when a task already changes them, in the same PR. Don't migrate untouched components.
