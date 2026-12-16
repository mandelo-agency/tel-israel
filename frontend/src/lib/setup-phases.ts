// frontend/src/lib/setup-phases.ts
//
// The single source of truth for the setup guide's phase ORDER, labels, AND
// completion source. Mirrors lib/tour-steps.ts for the tour. Read by:
//   • the /setup overview cards (PhaseCard)
//   • the shared corner "Phases" dropdown (SetupCornerNav → CornerNav)
// so the list — and how "done" is computed — lives in ONE place. Add/reorder a
// phase here and every consumer updates.
//
// `checklistKeys` + `totalItems` are the completion source: a phase is "done"
// when the ticked items across its Checklist storageKeys reach totalItems.
// countDoneItems() in lib/setup-storage.ts reads these. The overview card layers
// extra presentational data (body copy, the Phase-01 seed) on top — that stays
// in setup/page.tsx.

export interface SetupPhaseMeta {
    /** URL segment under /setup/ (e.g. "local" → /setup/local). */
    slug: string;
    /** Zero-padded phase number shown in the UI ("01"…"08"). */
    number: string;
    /** Short title for the dropdown + cards. */
    title: string;
    /** Platform icon shown alongside (⚙️ local · 🔧 Strapi · 🌊 DO · ▲ Vercel · ✅ test). */
    icon: string;
    /** Checklist storageKeys this phase contains (completion source). */
    checklistKeys: string[];
    /** Total items across all checklists in this phase (the denominator). */
    totalItems: number;
}

export const SETUP_PHASES: SetupPhaseMeta[] = [
    {
        slug: "local",
        number: "01",
        title: "Configure Strapi locally",
        icon: "⚙️",
        checklistKeys: ["setup:local:running", "setup:local:strapi", "setup:local:first-content"],
        totalItems: 12,
    },
    {
        slug: "digitalocean-postgres",
        number: "02",
        title: "DigitalOcean Postgres",
        icon: "🌊",
        checklistKeys: ["setup:do-postgres:project", "setup:do-postgres:database", "setup:do-postgres:credentials"],
        totalItems: 4,
    },
    {
        slug: "digitalocean-app",
        number: "03",
        title: "DigitalOcean App Platform",
        icon: "🌊",
        checklistKeys: ["setup:do-app:create", "setup:do-app:app-env", "setup:do-app:component-env", "setup:do-app:finalize", "setup:do-app:deploy", "setup:do-app:db-lock", "setup:do-app:admin-user", "setup:do-app:live-tokens", "setup:do-app:autodeploy"],
        totalItems: 13,
    },
    {
        slug: "digitalocean-spaces",
        number: "04",
        title: "DigitalOcean Spaces",
        icon: "🌊",
        checklistKeys: ["setup:do-spaces:create", "setup:do-spaces:keys", "setup:do-spaces:vars", "setup:do-spaces:paste", "setup:do-spaces:media-host", "setup:do-spaces:cors", "setup:do-spaces:done"],
        totalItems: 11,
    },
    {
        slug: "vercel",
        number: "05",
        title: "Vercel",
        icon: "▲",
        checklistKeys: ["setup:vercel:project", "setup:vercel:import", "setup:vercel:env", "setup:vercel:deploy", "setup:vercel:verify"],
        totalItems: 6,
    },
    {
        slug: "webhook",
        number: "06",
        title: "Revalidation webhook",
        icon: "🔧",
        checklistKeys: ["setup:webhook:config", "setup:webhook:verified"],
        totalItems: 2,
    },
    {
        slug: "test",
        number: "07",
        title: "Acceptance test",
        icon: "✅",
        checklistKeys: ["setup:test:result"],
        totalItems: 1,
    },
];
