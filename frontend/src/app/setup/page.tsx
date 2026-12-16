// frontend/src/app/[locale]/setup/page.tsx
//
// Setup guide overview — the index of the deploy phases (01–08) and the
// "Before live" phases (09–17). Each card links to a
// dedicated page that walks through that phase with checklist + copy-buttons + traps.
// Each card shows a live progress ring driven by the per-page Checklist
// components' localStorage state.
//
// The cards and the Railway / DigitalOcean switch live in OrganismSetupPhaseList
// (a client island); phase data is in lib/setup-phases.ts.

import { OrganismSetupPhaseList } from "@/components/organisms/SetupPhaseList/OrganismSetupPhaseList";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";
import { Link } from "@/i18n/navigation";
import { BookOpen, Home, Sparkles } from "lucide-react";

export default function SetupOverview() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            {/* Shared corner nav (Home + Phases). No phase is "current" on the
                overview, so the Phases dropdown marks nothing — correct, you're on
                the index. Same component as every phase page. */}
            <OrganismSetupCornerNav current="" />
            {/* hero — matches phase-page pattern: centered, prose capped, gradient separator */}
            <section className="container flex flex-col items-center gap-8 pt-24 pb-12 text-center">
                <div className="flex max-w-2xl flex-col items-center gap-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">Setup guide</span>
                    <h1 className="h1">Zero to live.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        First the setup phases, then the Before live checklist. Follow them in order. Each phase is a single page with a checklist you can tick off as you go, copy-buttons on every command and env var, and the traps inline at the exact step they bite. Your progress is saved in this browser — close the tab and come back, you&apos;re where you left off.
                    </p>
                    <p className="max-w-xl text-xs leading-relaxed text-white/40">
                        Icons: <span className="text-white/60">⚙️</span> your local machine · <span className="text-white/60">🔧</span> Strapi admin · <span className="text-white/60">🚂</span> Railway · <span className="text-white/60">🌊</span> DigitalOcean · <span className="text-white/60">▲</span> Vercel.
                    </p>
                </div>
            </section>

            {/* separator — same gradient line as the phase pages, closes the gap with intent */}
            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            {/* phase cards — single column inside the same reading-width container as the phase pages */}
            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <OrganismSetupPhaseList />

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
