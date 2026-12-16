// frontend/src/app/[locale]/setup/performance/page.tsx
//
// Before live — Phase 14: Next.js checks and speed. From the Mandelo
// "Checklist 2.0" (Next.js rows, page speed, and caching from Technisch and
// Deployment).

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:rendering", "setup:live:caching", "setup:live:speed"];

export default function SetupPerformance() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="performance" />
            <section className="container flex flex-col items-center gap-8 pt-24 pb-12 text-center">
                <Link
                    href="/setup"
                    data-bg="#0a0a0a"
                    className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-white/40 transition-colors hover:text-white"
                >
                    <ArrowLeft className="size-3" /> Back to setup
                </Link>
                <div className="flex max-w-2xl flex-col items-center gap-4">
                    <span className="flex items-center gap-2">
                        <span className="text-base">⚡</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 14 · before live</span>
                    </span>
                    <h1 className="h1">Next.js &amp; performance.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Pages come from the cache, secrets stay on the server, and the site is fast on a phone.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Rendering and env vars</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Run a production build and read the route list at the end. <code className="font-mono text-white">○</code> is static, <code className="font-mono text-white">ƒ</code> is rendered per request. CMS pages should be cached and refreshed by the webhook, not <code className="font-mono text-white">ƒ</code> by accident.
                    </p>
                    <CopyCommand label="Terminal · frontend/">{`pnpm build`}</CopyCommand>
                    <Checklist
                        storageKey="setup:live:rendering"
                        items={[
                            { id: "rendering", label: "Each route renders the way it should: no unexpected ƒ or force-dynamic" },
                            { id: "public-env", label: "Only truly public vars start with NEXT_PUBLIC_", description: "Anything with NEXT_PUBLIC_ ends up in the browser. Tokens, SMTP and secrets never do." },
                            { id: "locale-fetchers", label: "Every Strapi fetch passes the locale", description: "Only matters on multi-language sites. Switch language and check every block changes." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Caching in production</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Run this twice on the live site. The second time <code className="font-mono text-white">x-vercel-cache</code> should say <code className="font-mono text-white">HIT</code> (or <code className="font-mono text-white">PRERENDER</code>):
                    </p>
                    <CopyCommand label="Terminal">{`curl -sI https://<live-site>/ | grep -i -E "x-vercel-cache|cache-control"`}</CopyCommand>
                    <Checklist
                        storageKey="setup:live:caching"
                        items={[
                            { id: "webhook", label: "Revalidate webhook works: a Strapi edit shows on live within seconds", description: "Set up in Phase 06. Check again now that the content types are final." },
                            { id: "cache-headers", label: "Pages are served from cache in production (headers checked)" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Page speed</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Test the homepage and the heaviest page (most images or video) on <a href="https://pagespeed.web.dev" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">pagespeed.web.dev</a>. Look at mobile first. Usual fixes: <code className="font-mono text-white">sizes</code> on images, <code className="font-mono text-white">priority</code> on the hero image, smaller videos.
                    </p>
                    <Checklist
                        storageKey="setup:live:speed"
                        items={[{ id: "pagespeed", label: "Page speed checked on mobile and desktop, big issues fixed" }]}
                    />
                    <Trap title="Test the live URL, not localhost">
                        Dev mode is slow on purpose. Only the production build on Vercel gives a real score.
                    </Trap>
                </div>

                <PhaseComplete
                    phaseNumber="14"
                    heading="Phase 14 complete."
                    body="The site is cached, safe with its env vars, and fast."
                    nextHref="/setup/devices"
                    nextLabel="Continue to Phase 15: Browsers & devices"
                    checklistKeys={CHECKLISTS}
                    totalItems={6}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/seo" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 13: SEO
                    </Link>
                    <Link href="/setup/devices" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 15: Browsers &amp; devices <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
