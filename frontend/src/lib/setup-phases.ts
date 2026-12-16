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
// the Phase-01 seed on top — that stays in OrganismSetupPhaseList.
//
// `host` marks a CMS-hosting phase, `media` a media-storage phase. Only the
// phases for the host + media picked on /setup show (lib/setup-host.ts and
// phasesFor). Every combination uses 02–04, so later numbers never change.
//
// `stage: "live"` phases (09+) are the "Before live" checklist: the overview lists
// them under their own heading. The last one removes the whole guide.

import type { SetupHost, SetupMedia } from "@/lib/setup-host";

export interface SetupPhaseMeta {
    /** URL segment under /setup/ (e.g. "local" → /setup/local). */
    slug: string;
    /** Zero-padded phase number shown in the UI ("01"…"17"). */
    number: string;
    /** Short title for the dropdown + cards. */
    title: string;
    /** Platform icon shown alongside (⚙️ local · 🔧 Strapi · 🚂 Railway · 🌊 DO · ▲ Vercel · ✅ test · ✉️ mail · 🎨 design · 📝 forms · 🔍 SEO · ⚡ performance · 📱 devices · 🚀 launch · 🧹 cleanup). */
    icon: string;
    /** One-line summary on the /setup card. */
    body: string;
    /** Set on CMS-hosting phases: shown only when this host is picked. */
    host?: SetupHost;
    /** Set on media phases: shown only when this media storage is picked (any host). */
    media?: SetupMedia;
    /** "live" = a "Before live" phase: listed under its own heading after setup. */
    stage?: "live";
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
        body: "Verify the stack is running, configure Strapi admin, paste tokens, create first content. ~10 min.",
        icon: "⚙️",
        checklistKeys: ["setup:local:running", "setup:local:strapi", "setup:local:first-content"],
        totalItems: 12,
    },
    {
        slug: "railway-postgres",
        number: "02",
        title: "Railway Postgres",
        body: "Create a Railway project and add the production database. ~5 min.",
        host: "railway",
        icon: "🚂",
        checklistKeys: ["setup:rw-postgres:project", "setup:rw-postgres:database"],
        totalItems: 2,
    },
    {
        slug: "railway-app",
        number: "03",
        title: "Railway Strapi service",
        body: "Deploy the Strapi backend from GitHub and wire it to the database. ~20 min.",
        host: "railway",
        icon: "🚂",
        checklistKeys: ["setup:rw-app:service", "setup:rw-app:env", "setup:rw-app:domain", "setup:rw-app:deploy", "setup:rw-app:admin-user", "setup:rw-app:live-tokens"],
        totalItems: 11,
    },
    {
        slug: "railway-media",
        number: "04",
        title: "Railway media volume",
        body: "Keep uploads across deploys with a volume. ~5 min.",
        host: "railway",
        media: "volume",
        icon: "🚂",
        checklistKeys: ["setup:rw-media:volume", "setup:rw-media:host", "setup:rw-media:verify"],
        totalItems: 3,
    },
    {
        slug: "digitalocean-postgres",
        number: "02",
        title: "DigitalOcean Postgres",
        body: "Create a DO project, provision the production database, capture credentials. ~15 min.",
        host: "digitalocean",
        icon: "🌊",
        checklistKeys: ["setup:do-postgres:project", "setup:do-postgres:database", "setup:do-postgres:credentials"],
        totalItems: 4,
    },
    {
        slug: "digitalocean-app",
        number: "03",
        title: "DigitalOcean App Platform",
        body: "Deploy the Strapi backend. The biggest step. ~30 min.",
        host: "digitalocean",
        icon: "🌊",
        checklistKeys: ["setup:do-app:create", "setup:do-app:app-env", "setup:do-app:component-env", "setup:do-app:finalize", "setup:do-app:deploy", "setup:do-app:db-lock", "setup:do-app:admin-user", "setup:do-app:live-tokens", "setup:do-app:autodeploy"],
        totalItems: 14,
    },
    {
        slug: "digitalocean-spaces",
        number: "04",
        title: "DigitalOcean Spaces",
        body: "Bucket + CDN for production media. ~15 min.",
        media: "spaces",
        icon: "🌊",
        checklistKeys: ["setup:do-spaces:create", "setup:do-spaces:keys", "setup:do-spaces:vars", "setup:do-spaces:paste", "setup:do-spaces:media-host", "setup:do-spaces:cors", "setup:do-spaces:done"],
        totalItems: 11,
    },
    {
        slug: "vercel",
        number: "05",
        title: "Vercel",
        body: "Deploy the Next.js frontend. ~15 min.",
        icon: "▲",
        checklistKeys: ["setup:vercel:project", "setup:vercel:import", "setup:vercel:env", "setup:vercel:deploy", "setup:vercel:verify"],
        totalItems: 6,
    },
    {
        slug: "webhook",
        number: "06",
        title: "Revalidation webhook",
        body: "Wire Strapi to ping Next on content edits so prod cache invalidates. ~5 min.",
        icon: "🔧",
        checklistKeys: ["setup:webhook:config", "setup:webhook:verified"],
        totalItems: 2,
    },
    {
        slug: "test",
        number: "07",
        title: "Acceptance test",
        body: "Edit content in live Strapi, watch it appear on live Vercel. ~5 min.",
        icon: "✅",
        checklistKeys: ["setup:test:result"],
        totalItems: 1,
    },
    {
        slug: "mail",
        number: "08",
        title: "Contact form mail (optional)",
        body: "Only with a contact form: Resend test sender to our dev inbox. Needs no client data. ~10 min.",
        icon: "✉️",
        checklistKeys: ["setup:mail:account", "setup:mail:test-setup"],
        totalItems: 3,
    },
    {
        slug: "content",
        number: "09",
        title: "Content & CMS",
        body: "Content types and blocks complete, no dummy content, every link works, shared admin account.",
        stage: "live",
        icon: "🔧",
        checklistKeys: ["setup:live:cms", "setup:live:content", "setup:live:admin"],
        totalItems: 8,
    },
    {
        slug: "design",
        number: "10",
        title: "Design details",
        body: "Favicon, SVG logo, one font, hover states, menu dropdown, 404 page, responsive images.",
        stage: "live",
        icon: "🎨",
        checklistKeys: ["setup:live:brand", "setup:live:interaction", "setup:live:images"],
        totalItems: 10,
    },
    {
        slug: "forms",
        number: "11",
        title: "Forms & legal",
        body: "Form styling, spam protection, privacy checkbox, privacy statement, terms, cookie consent.",
        stage: "live",
        icon: "📝",
        checklistKeys: ["setup:live:forms", "setup:live:legal", "setup:live:cookies"],
        totalItems: 7,
    },
    {
        slug: "mail-launch",
        number: "12",
        title: "Client mail domain",
        body: "Only with a contact form, once you have the client's domain and DNS access: verify it in Resend, production key, Production SMTP vars. ~15 min + DNS wait.",
        stage: "live",
        icon: "✉️",
        checklistKeys: ["setup:mail:domain", "setup:mail:key", "setup:mail:env", "setup:mail:test"],
        totalItems: 6,
    },
    {
        slug: "seo",
        number: "13",
        title: "SEO",
        body: "Meta titles and descriptions, sitemap, robots, canonicals, structured data, old-URL redirects.",
        stage: "live",
        icon: "🔍",
        checklistKeys: ["setup:live:meta", "setup:live:crawl", "setup:live:redirects"],
        totalItems: 9,
    },
    {
        slug: "performance",
        number: "14",
        title: "Next.js & performance",
        body: "Rendering per route, env var prefixes, locale in fetchers, caching headers, page speed.",
        stage: "live",
        icon: "⚡",
        checklistKeys: ["setup:live:rendering", "setup:live:caching", "setup:live:speed"],
        totalItems: 6,
    },
    {
        slug: "devices",
        number: "15",
        title: "Browsers & devices",
        body: "Safari, Chrome, Firefox and Edge, on desktop, laptop, tablet and mobile.",
        stage: "live",
        icon: "📱",
        checklistKeys: ["setup:live:browsers", "setup:live:screens"],
        totalItems: 8,
    },
    {
        slug: "go-live",
        number: "16",
        title: "Go live",
        body: "Production infra check, client domain on Vercel, indexing and analytics on, Search Console.",
        stage: "live",
        icon: "🚀",
        checklistKeys: ["setup:live:infra", "setup:live:domain", "setup:live:indexing", "setup:live:google"],
        totalItems: 8,
    },
    {
        slug: "remove-guide",
        number: "17",
        title: "Remove the guide",
        body: "Delete the setup guide, tour and styleguide. Only the client's site stays. ~10 min.",
        stage: "live",
        icon: "🧹",
        checklistKeys: ["setup:live:delete", "setup:live:verify-removed"],
        totalItems: 4,
    },
];

/** The phases for a host + media pick: shared phases, the host's own, the media phase. */
export function phasesFor(host: SetupHost, media: SetupMedia): SetupPhaseMeta[] {
    return SETUP_PHASES.filter((p) => (p.media ? p.media === media : !p.host || p.host === host));
}
