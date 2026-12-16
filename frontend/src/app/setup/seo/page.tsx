// frontend/src/app/[locale]/setup/seo/page.tsx
//
// Before live — Phase 13: SEO. From the Mandelo "Checklist 2.0" (Online
// marketing + SEO & infra rows). What exists: per-page SEO component + Global
// defaults (lib/seo.ts), canonicals from NEXT_PUBLIC_SITE_URL, app/robots.ts,
// Redirect content type in Strapi (read by proxy.ts). What doesn't: a sitemap
// and JSON-LD.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:meta", "setup:live:crawl", "setup:live:redirects"];

export default function SetupSeo() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="seo" />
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
                        <span className="text-base">🔍</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 13 · before live</span>
                    </span>
                    <h1 className="h1">SEO.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Make sure Google can find every page and shows it well. The client fills in the texts; we make sure the fields are there and work.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Titles and descriptions</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Strapi → Global</strong> holds the site name, default description and default share image. Each page has its own <strong className="text-white">SEO</strong> component that overrides them. Check the result in the page source or with a share preview tool.
                    </p>
                    <Checklist
                        storageKey="setup:live:meta"
                        items={[
                            { id: "seo-basics", label: "SEO basics set in Global: site name, default description, share image" },
                            { id: "meta-title", label: "Every page has a meta title" },
                            { id: "meta-description", label: "Every page has a meta description" },
                            { id: "json-ld", label: "Schema.org (JSON-LD) added where it helps", description: "At least Organization or LocalBusiness on the homepage. Not built in: add a script tag of type application/ld+json." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Sitemap, robots, canonicals</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <code className="font-mono text-white">app/robots.ts</code> exists. There is no sitemap yet: add <code className="font-mono text-white">app/sitemap.ts</code> that lists the published Strapi pages per locale, then point robots at it:
                    </p>
                    <CopyCommand label="frontend/src/app/robots.ts · in the returned object">{`sitemap: \`\${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml\`,`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">
                        Canonical URLs are built from <code className="font-mono text-white">NEXT_PUBLIC_SITE_URL</code> (lib/seo.ts), unless a page sets its own <code className="font-mono text-white">canonicalURL</code>.
                    </p>
                    <Checklist
                        storageKey="setup:live:crawl"
                        items={[
                            { id: "sitemap", label: "/sitemap.xml lists every published page" },
                            { id: "robots", label: "/robots.txt is there" },
                            { id: "sitemap-in-robots", label: "Sitemap linked in robots.txt" },
                            { id: "canonical", label: "Canonical URLs correct: production domain, right locale" },
                        ]}
                    />
                    <Trap title="robots.txt blocks everything until go-live">
                        That&apos;s on purpose: it allows crawling only when <code className="font-mono">NEXT_PUBLIC_ALLOW_INDEXING=true</code>, which you set in Phase 16. Before that, a check here only proves the file is there.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Redirects from old URLs</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Replacing an existing site? List the old site&apos;s URLs (its sitemap, or Search Console → Pages), and add a redirect for each one that moved in <strong className="text-white">Strapi → Redirect</strong> (<code className="font-mono text-white">from</code>, <code className="font-mono text-white">to</code>, 301). Publish them; no deploy needed.
                    </p>
                    <Checklist
                        storageKey="setup:live:redirects"
                        items={[{ id: "old-urls", label: "Redirects for old URLs added and spot-checked", description: "Open five old URLs on the live site: each lands on the right new page." }]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="13"
                    heading="Phase 13 complete."
                    body="Every page is findable and has proper titles, descriptions and redirects."
                    nextHref="/setup/performance"
                    nextLabel="Continue to Phase 14: Next.js & performance"
                    checklistKeys={CHECKLISTS}
                    totalItems={9}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/mail-launch" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 12: Client mail domain
                    </Link>
                    <Link href="/setup/performance" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 14: Next.js &amp; performance <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
