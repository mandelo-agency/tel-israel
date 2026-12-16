// frontend/src/app/[locale]/setup/railway-app/page.tsx
//
// Setup guide — Phase 03 (Railway): the Strapi service.
// Everything is set in the Railway dashboard. No railway.json: Railway's Config
// as Code is deprecated (new services can't use it) and its Infrastructure as
// Code manages the whole project, too much for a few service settings.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AtomForHost } from "@/components/atoms/ForHost/AtomForHost";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:rw-app:service", "setup:rw-app:env", "setup:rw-app:domain", "setup:rw-app:deploy", "setup:rw-app:admin-user", "setup:rw-app:live-tokens"];

export default function SetupRailwayApp() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="railway-app" />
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
                        <span className="text-base">🚂</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 03 · ~20 min</span>
                    </span>
                    <h1 className="h1">Railway Strapi service.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Deploy the <code className="font-mono text-white">backend</code> folder from GitHub. Railpack builds and starts it from <code className="font-mono text-white">package.json</code>, so the work here is a few service settings, variables and a domain.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Add the service from GitHub</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In the project from Phase 02: <strong className="text-white">+ Create → GitHub Repo</strong> and pick this repo (first time: allow Railway&apos;s GitHub app access to it). The first build will fail. That&apos;s expected, the root is still wrong.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">On the new service, open <strong className="text-white">Settings</strong>:</p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Source → Root Directory</strong>: <code className="font-mono text-white">/backend</code></li>
                        <li><strong className="text-white">Source → Watch Paths</strong>: <code className="font-mono text-white">/backend/**</code>, so frontend commits don&apos;t redeploy the CMS</li>
                        <li><strong className="text-white">Build / Start command</strong>: leave empty. Railpack runs <code className="font-mono text-white">pnpm build</code> and <code className="font-mono text-white">pnpm start</code> itself</li>
                        <li><strong className="text-white">Deploy → Healthcheck Path</strong>: <code className="font-mono text-white">/_health</code>, timeout <code className="font-mono text-white">300</code> (the first boot is slow)</li>
                        <li><strong className="text-white">Deploy → Restart Policy</strong>: leave the default (On Failure)</li>
                        <li><strong className="text-white">Deploy → Region</strong>: the same as Postgres</li>
                        <li>Rename the service to <code className="font-mono text-white">strapi</code> so the canvas stays readable</li>
                    </ul>
                    <Checklist
                        storageKey="setup:rw-app:service"
                        items={[
                            { id: "service-created", label: "Service added from the GitHub repo, in the same project as Postgres" },
                            { id: "root-dir", label: "Root Directory /backend, watch path /backend/**, healthcheck /_health (300 s)" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Variables</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Variables → Raw Editor</strong>, paste this, fill in the placeholders, then <strong className="text-white">Update Variables</strong>:
                    </p>
                    <CopyCommand label="Variables → Raw Editor">{`NODE_ENV=production
HOST=0.0.0.0
PORT=1337
APP_KEYS=<from backend/.env>
API_TOKEN_SALT=<from backend/.env>
ADMIN_JWT_SECRET=<from backend/.env>
TRANSFER_TOKEN_SALT=<from backend/.env>
JWT_SECRET=<from backend/.env>
ENCRYPTION_KEY=<from backend/.env>
STRAPI_PLUGIN_I18N_INIT_LOCALE_CODE=nl
DATABASE_CLIENT=postgres
DATABASE_URL=\${{Postgres.DATABASE_URL}}
PUBLIC_URL=<set in step 3>
IS_PROXIED=true`}</CopyCommand>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li>The six secrets: copy them from <code className="font-mono text-white">backend/.env</code>, or generate fresh ones. Keep them in your password manager either way.</li>
                        <li><code className="font-mono text-white">DATABASE_URL</code>: paste it literally. Railway fills in the private Postgres URL; no SSL settings needed on the private network.</li>
                        <li><code className="font-mono text-white">PUBLIC_URL</code>: leave the placeholder until step 3.</li>
                    </ul>
                    <Checklist
                        storageKey="setup:rw-app:env"
                        items={[
                            { id: "vars-set", label: "All variables saved, no <placeholder> left except PUBLIC_URL" },
                            { id: "db-ref", label: "DATABASE_URL shows as a reference to Postgres", description: "In the Variables list it resolves to a postgres.railway.internal URL, not an empty value." },
                        ]}
                    />
                    <Trap title="Don't set DATABASE_HOST / DATABASE_SSL here">
                        Those are the DigitalOcean route. With <code className="font-mono">DATABASE_URL</code> on Railway&apos;s private network, extra SSL flags only cause connection errors.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Domain and PUBLIC_URL</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Settings → Networking → Generate Domain</strong>, port <code className="font-mono text-white">1337</code>. Copy the URL (e.g. <code className="font-mono text-white">https://strapi-production-1234.up.railway.app</code>) and set it as <code className="font-mono text-white">PUBLIC_URL</code> in Variables. No trailing slash.
                    </p>
                    <Checklist
                        storageKey="setup:rw-app:domain"
                        items={[
                            { id: "public-url-set", label: "Domain generated and PUBLIC_URL set to it", description: "Strapi uses it for admin links and media URLs. Wrong or missing = broken admin login behind the proxy." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Deploy and watch the logs</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Railway shows a <strong className="text-white">Deploy</strong> button for the staged variable changes; click it. Open the deployment&apos;s <strong className="text-white">Build Logs</strong>, then <strong className="text-white">Deploy Logs</strong>. The first build takes a few minutes (Strapi admin build). It&apos;s live when the health check passes.
                    </p>
                    <Checklist
                        storageKey="setup:rw-app:deploy"
                        items={[
                            { id: "deployed", label: "Deployment is Active (green)" },
                            { id: "health-ok", label: "<domain>/_health answers (blank page, status 204)", description: "If the health check times out, the logs almost always show a database or missing-secret error." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. Create the live admin user</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Open <code className="font-mono text-white">&lt;domain&gt;/admin</code> and register the first admin. This is a new, empty database: your local admin and content aren&apos;t here. Use a strong password and store it.
                    </p>
                    <Checklist
                        storageKey="setup:rw-app:admin-user"
                        items={[
                            { id: "admin-created", label: "Live admin user created and stored in the password manager" },
                            { id: "media-settings", label: "Media Library settings set like local", description: "Settings → Media Library: Responsive friendly upload OFF, Size optimization OFF. Settings live per database, so the live admin needs them too." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">6. Mint API tokens for the live database</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Local tokens don&apos;t work here. In the live admin: <strong className="text-white">Settings → API Tokens</strong>. Copy the <strong className="text-white">Read Only</strong> token into your secrets note for Vercel (Phase 05). Only if the site has a form: create a custom token with <strong className="text-white">create</strong> on the form&apos;s content type.
                    </p>
                    <Checklist
                        storageKey="setup:rw-app:live-tokens"
                        items={[
                            { id: "read-token", label: "Live Read Only token saved for Vercel" },
                            { id: "write-token", label: "Write token created (or: no form on this site)" },
                        ]}
                    />
                </div>

                <AtomForHost media="volume">
                <PhaseComplete
                    phaseNumber="03"
                    heading="Phase 03 complete."
                    body="Strapi is live on Railway with its own admin and tokens. Next: a volume so uploads survive deploys."
                    nextHref="/setup/railway-media"
                    nextLabel="Continue to Phase 04: Railway media volume"
                    checklistKeys={CHECKLISTS}
                    totalItems={11}
                />
                </AtomForHost>
                <AtomForHost media="spaces">
                <PhaseComplete
                    phaseNumber="03"
                    heading="Phase 03 complete."
                    body="Strapi is live on Railway with its own admin and tokens. Next: DigitalOcean Spaces for media."
                    nextHref="/setup/digitalocean-spaces"
                    nextLabel="Continue to Phase 04: DigitalOcean Spaces"
                    checklistKeys={CHECKLISTS}
                    totalItems={11}
                />
                </AtomForHost>

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/railway-postgres" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 02: Postgres
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <AtomForHost media="volume">
                    <Link href="/setup/railway-media" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 04: Media <ArrowRight className="size-4" />
                    </Link>
                    </AtomForHost>
                    <AtomForHost media="spaces">
                    <Link href="/setup/digitalocean-spaces" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 04: Spaces <ArrowRight className="size-4" />
                    </Link>
                    </AtomForHost>
                </div>
            </section>
        </main>
    );
}
