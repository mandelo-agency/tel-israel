// frontend/src/app/[locale]/setup/page.tsx
//
// Setup guide overview — the index of all 7 deploy phases. Each card links to a
// dedicated page that walks through that phase with checklist + copy-buttons + traps.
// Each card shows a live progress ring driven by the per-page Checklist
// components' localStorage state.
//
// Phase 01 is `autoComplete`: if the user is seeing /setup, they've already
// cloned + installed + booted (else this page can't render). Its card always
// reads as Done, and on first visit it SEEDS Phase 01's checklist storage as
// fully ticked so clicking in shows everything pre-checked.

import { PhaseCard, type PhaseCardData } from "@/components/setup/PhaseCard";
import { SetupCornerNav } from "@/components/SetupCornerNav";
import { Link } from "@/i18n/navigation";
import { BookOpen, ArrowLeft, Home, Sparkles } from "lucide-react";

const PHASES: PhaseCardData[] = [
    {
        slug: "local",
        number: "01",
        title: "Configure Strapi locally",
        body: "Verify the stack is running, configure Strapi admin, paste tokens, create first content. ~10 min.",
        icon: "⚙️",
        checklistKeys: ["setup:local:running", "setup:local:strapi", "setup:local:first-content"],
        totalItems: 12,
        seedComplete: true,
        checklistItemIds: {
            "setup:local:running": ["strapi-up", "frontend-up"],
        },
    },
    {
        slug: "digitalocean-postgres",
        number: "02",
        title: "DigitalOcean Postgres",
        body: "Create a DO project, provision the production database, capture credentials. ~15 min.",
        icon: "🌊",
        checklistKeys: ["setup:do-postgres:project", "setup:do-postgres:database", "setup:do-postgres:credentials"],
        totalItems: 4,
    },
    {
        slug: "digitalocean-app",
        number: "03",
        title: "DigitalOcean App Platform",
        body: "Deploy the Strapi backend. The biggest step. ~30 min.",
        icon: "🌊",
        checklistKeys: ["setup:do-app:create", "setup:do-app:app-env", "setup:do-app:component-env", "setup:do-app:finalize", "setup:do-app:deploy", "setup:do-app:db-lock", "setup:do-app:admin-user", "setup:do-app:live-tokens", "setup:do-app:autodeploy"],
        totalItems: 13,
    },
    {
        slug: "digitalocean-spaces",
        number: "04",
        title: "DigitalOcean Spaces",
        body: "Bucket + CDN for production media. ~15 min.",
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
];

export default function SetupOverview() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            {/* Shared corner nav (Home + Phases). No phase is "current" on the
                overview, so the Phases dropdown marks nothing — correct, you're on
                the index. Same component as every phase page. */}
            <SetupCornerNav current="" />
            {/* hero — matches phase-page pattern: centered, prose capped, gradient separator */}
            <section className="container flex flex-col items-center gap-8 pt-24 pb-12 text-center">
                <div className="flex max-w-2xl flex-col items-center gap-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">Setup guide</span>
                    <h1 className="h1">Zero to live, in seven phases.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Follow these in order. Each phase is a single page with a checklist you can tick off as you go, copy-buttons on every command and env var, and the traps inline at the exact step they bite. Your progress is saved in this browser — close the tab and come back, you&apos;re where you left off.
                    </p>
                    <p className="max-w-xl text-xs leading-relaxed text-white/40">
                        Icons: <span className="text-white/60">⚙️</span> your local machine · <span className="text-white/60">🔧</span> Strapi admin · <span className="text-white/60">🌊</span> DigitalOcean · <span className="text-white/60">▲</span> Vercel.
                    </p>
                </div>
            </section>

            {/* separator — same gradient line as the phase pages, closes the gap with intent */}
            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            {/* phase cards — single column inside the same reading-width container as the phase pages */}
            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <ol className="flex flex-col gap-4">
                    {PHASES.map((phase) => (
                        <li key={phase.slug}>
                            <PhaseCard phase={phase} />
                        </li>
                    ))}
                </ol>

                {/* Not a phase — the spot-lookup shelf. Sits outside the numbered flow. */}
                <Link
                    href="/setup/reference"
                    data-bg="#0a0a0a"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.04]"
                >
                    <BookOpen className="size-5 shrink-0 text-white/50 transition-colors group-hover:text-white" aria-hidden />
                    <span className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-white">Reference &amp; gotchas</span>
                        <span className="text-sm text-white/55">Not a phase — conventions, the dev-port tweak, and the hard-won &ldquo;watch out&rdquo; list. Dip in whenever something bites.</span>
                    </span>
                </Link>

                {/* bottom escape nav — home + the loud framework CTA */}
                <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                        href="/"
                        data-bg="#ffffff"
                        className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                    >
                        <Home className="size-4" /> Back to home
                    </Link>
                    <Link
                        href="/fonts"
                        data-bg="#000000"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
                    >
                        <Sparkles className="size-4" /> See the cool stuff
                    </Link>
                </div>
            </section>
        </main>
    );
}
