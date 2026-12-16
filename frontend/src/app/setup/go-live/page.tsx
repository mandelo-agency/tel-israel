// frontend/src/app/[locale]/setup/go-live/page.tsx
//
// Before live — Phase 16: the launch itself. From the Mandelo "Checklist 2.0"
// (Deployment rows, HTTPS, analytics, Search Console, site: check). Indexing is
// gated by NEXT_PUBLIC_ALLOW_INDEXING (app/robots.ts); canonicals and the
// sitemap use NEXT_PUBLIC_SITE_URL (lib/seo.ts).

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AtomForHost } from "@/components/atoms/ForHost/AtomForHost";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:infra", "setup:live:domain", "setup:live:indexing", "setup:live:google"];

export default function SetupGoLive() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="go-live" />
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
                        <span className="text-base">🚀</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 16 · launch day · ~30 min + DNS wait</span>
                    </span>
                    <h1 className="h1">Go live.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Point the client&apos;s domain at the site and let Google in. Agree the launch moment with the client: the DNS change is the switch.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Check the production setup</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <AtomForHost host="railway">
                            Postgres and Strapi run in the same Railway project and region, and Strapi connects over the private network (<code className="font-mono text-white">DATABASE_URL=$&#123;&#123;Postgres.DATABASE_URL&#125;&#125;</code>). Strapi is one long-running server with its own connection pool, so it needs no PgBouncer.
                        </AtomForHost>
                        <AtomForHost host="digitalocean">
                            The managed database and the app run in the same region. Strapi is one long-running server with its own connection pool; add a connection pool in the database settings only if you run more than one instance.
                        </AtomForHost>{" "}
                        Then check that only the production branch deploys: Vercel → Settings → Git → Production Branch is <code className="font-mono text-white">main</code>, and the CMS deploys from <code className="font-mono text-white">main</code> only.
                    </p>
                    <Checklist
                        storageKey="setup:live:infra"
                        items={[
                            { id: "db", label: "Managed database with connection pooling, in the same region as the app" },
                            { id: "deploy-branch", label: "Production deploys only from the production branch" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Connect the client&apos;s domain</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Vercel → your project → Settings → Domains</strong>. Add the domain and its <code className="font-mono text-white">www</code> version, and redirect one to the other. Vercel shows the DNS records; the client&apos;s DNS contact adds them. Vercel issues the HTTPS certificate on its own. Then check:
                    </p>
                    <CopyCommand label="Terminal · should answer 308 to https://">{`curl -sI http://<client-domain>/ | head -3`}</CopyCommand>
                    <Checklist
                        storageKey="setup:live:domain"
                        items={[
                            { id: "domain", label: "Client domain live on Vercel, www and non-www redirect to one" },
                            { id: "https", label: "HTTP redirects to HTTPS" },
                        ]}
                    />
                    <Trap title="Lower the DNS TTL a day before">
                        Ask the DNS contact to set the TTL of the old records to 300 seconds the day before. Then the switch takes minutes, not hours.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Turn on indexing and analytics</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Vercel → Settings → Environment Variables</strong>, <strong className="text-white">Production</strong> only, then redeploy:
                    </p>
                    <CopyCommand label="Vercel env · Production">{`NEXT_PUBLIC_SITE_URL=https://<client-domain>
NEXT_PUBLIC_ALLOW_INDEXING=true`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">
                        <code className="font-mono text-white">/robots.txt</code> now allows crawling, and canonicals and the sitemap use the client&apos;s domain. Load analytics only when the host is the production domain, so previews and test deploys don&apos;t count.
                    </p>
                    <Checklist
                        storageKey="setup:live:indexing"
                        items={[
                            { id: "indexing", label: "Indexing on for Production only, redeployed, robots.txt allows crawling" },
                            { id: "analytics", label: "Analytics only on the production domain" },
                        ]}
                    />
                    <Trap title="Never set ALLOW_INDEXING on Preview">
                        Preview URLs would end up in Google next to the real site. Keep it empty there.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Google</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In <a href="https://search.google.com/search-console" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">Search Console</a>, add the domain (verify with a DNS TXT record) and submit <code className="font-mono text-white">https://&lt;client-domain&gt;/sitemap.xml</code>. Ask the client to add their own Google account as owner too. A few days later, search <code className="font-mono text-white">site:&lt;client-domain&gt;</code> in Google.
                    </p>
                    <Checklist
                        storageKey="setup:live:google"
                        items={[
                            { id: "search-console", label: "Site added to Search Console and sitemap submitted" },
                            { id: "site-check", label: "site:<domain> checked in Google: new pages show up, no old or test pages" },
                        ]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="16"
                    heading="Phase 16 complete. It's live."
                    body="The client's domain serves the site, and Google knows about it."
                    nextHref="/setup/remove-guide"
                    nextLabel="Last step, Phase 17: Remove the guide"
                    checklistKeys={CHECKLISTS}
                    totalItems={8}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/devices" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 15: Browsers &amp; devices
                    </Link>
                    <Link href="/setup/remove-guide" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 17: Remove the guide <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
