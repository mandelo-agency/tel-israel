// frontend/src/app/[locale]/setup/digitalocean-app/page.tsx
//
// Setup guide — Phase 03: DigitalOcean App Platform.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupDigitalOceanApp() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="digitalocean-app" />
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
                        <span className="text-base" style={{ color: "white" }}>🌊</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 03 · ~30 min</span>
                    </span>
                    <h1 className="h1">DigitalOcean App Platform.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Deploy the Strapi backend. This is the biggest phase — lots of env vars, and they must sit at the right scope or Strapi won&apos;t boot. Take it one step at a time and tick as you go.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">

                {/* 1 — Create the app */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Create the App</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">DigitalOcean → Projects → your project</strong>. You&apos;ll see the database already listed there. In the <strong className="text-white">Create something new</strong> panel, click <strong className="text-white">Create an App</strong>.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        On the <strong className="text-white">Choose a deployment source</strong> screen, fill in each field:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Git provider</strong> — GitHub (authorize DO to access your repos if you haven&apos;t already)</li>
                        <li><strong className="text-white">Repository</strong> — select your project&apos;s repo</li>
                        <li><strong className="text-white">Branch</strong> — <code className="font-mono text-white">main</code></li>
                        <li><strong className="text-white">Source directory</strong> — <code className="font-mono text-white">/backend</code>. This is a monorepo, so Strapi lives in the <code className="font-mono text-white">backend</code> folder, not the repo root. Leave this blank and the build fails.</li>
                        <li><strong className="text-white">Autodeploy</strong> — leave it ON for now</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Click <strong className="text-white">Next</strong>. DO detects the Node.js app and shows the build settings. Check these two fields are filled in (set them yourself if either is blank):
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Build command</strong> — <code className="font-mono text-white">npm run build</code></li>
                        <li><strong className="text-white">Run command</strong> — <code className="font-mono text-white">npm start</code></li>
                    </ul>
                    <Trap title="Stop before you deploy">
                        Don&apos;t click Deploy yet. The env vars come first (step 2) — deploying without them just boot-loops.
                    </Trap>
                    <Checklist
                        storageKey="setup:do-app:create"
                        items={[
                            {
                                id: "app-created",
                                label: "App created with source directory set to /backend",
                                description: "GitHub connected, branch main, source directory /backend, build + run commands confirmed. Stopped before deploying.",
                            },
                        ]}
                    />
                </div>

                {/* 2 — Environment variables */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Environment variables</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        On the app review screen, find the <strong className="text-white">Environment variables</strong> section (inside the resource card). Click <strong className="text-white">Edit</strong>, then <strong className="text-white">Add from .env</strong> and paste the block below.
                    </p>
                    <CopyCommand label="Environment variables → Add from .env">{`APP_KEYS=<from backend/.env>
API_TOKEN_SALT=<from backend/.env>
ADMIN_JWT_SECRET=<from backend/.env>
TRANSFER_TOKEN_SALT=<from backend/.env>
ENCRYPTION_KEY=<from backend/.env>
JWT_SECRET=<from backend/.env>
REVALIDATE_SECRET=<same as frontend/.env.local>
STRAPI_PLUGIN_I18N_INIT_LOCALE_CODE=nl
DATABASE_CLIENT=postgres
DATABASE_HOST=<from Phase 02>
DATABASE_PORT=<from Phase 02>
DATABASE_NAME=<from Phase 02>
DATABASE_USERNAME=<from Phase 02>
DATABASE_PASSWORD=<from Phase 02>
DATABASE_SSL=true
DATABASE_SSL_REJECT_UNAUTHORIZED=false`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">
                        Then replace each <code className="font-mono text-white">&lt;placeholder&gt;</code> with your real value:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li>The six secrets + <code className="font-mono text-white">REVALIDATE_SECRET</code> — from <code className="font-mono text-white">backend/.env</code> (Phase 01)</li>
                        <li>The five <code className="font-mono text-white">DATABASE_*</code> values — the Postgres credentials you copied in Phase 02</li>
                        <li>Everything else is already filled in — leave it as-is</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Finally, click each secret row and tick <strong className="text-white">Encrypt</strong>. These are the 8 that need it:
                    </p>
                    <ul className="ml-4 list-disc space-y-1.5 text-sm text-white/70 marker:text-white/30">
                        <li><code className="font-mono text-white">APP_KEYS</code></li>
                        <li><code className="font-mono text-white">API_TOKEN_SALT</code></li>
                        <li><code className="font-mono text-white">ADMIN_JWT_SECRET</code></li>
                        <li><code className="font-mono text-white">TRANSFER_TOKEN_SALT</code></li>
                        <li><code className="font-mono text-white">ENCRYPTION_KEY</code></li>
                        <li><code className="font-mono text-white">JWT_SECRET</code></li>
                        <li><code className="font-mono text-white">REVALIDATE_SECRET</code></li>
                        <li><code className="font-mono text-white">DATABASE_PASSWORD</code></li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">Then verify:</p>
                    <Checklist
                        storageKey="setup:do-app:app-env"
                        items={[
                            {
                                id: "encrypted-secrets",
                                label: "All 8 secrets marked Encrypted",
                                description: "The 8 vars listed above — click each row and tick Encrypt.",
                            },
                            {
                                id: "db-creds-real",
                                label: "DATABASE_* placeholders replaced with real Phase 02 values",
                                description: "Host, Port, Name, Username, Password.",
                            },
                            {
                                id: "revalidate-matches",
                                label: "REVALIDATE_SECRET matches frontend/.env.local byte-for-byte",
                                description: "Stray spaces or newlines cause a silent 401 on the webhook later.",
                            },
                            {
                                id: "placeholders-cleared",
                                label: "No placeholders left anywhere",
                                description: "A literal <from backend/.env> value will crash Strapi at boot.",
                            },
                        ]}
                    />
                </div>

                {/* 3 — App-level environment variables */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. App-level environment variables</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Scroll down to the <strong className="text-white">App-level environment variables</strong> section. Click <strong className="text-white">Edit</strong>, then <strong className="text-white">Add from .env</strong> and paste:
                    </p>
                    <CopyCommand label="App-level environment variables → Add from .env">{`PORT=8080
HOST=0.0.0.0`}</CopyCommand>
                    <Checklist
                        storageKey="setup:do-app:component-env"
                        items={[
                            {
                                id: "component-scope",
                                label: "PORT and HOST added to App-level environment variables",
                                description: "DO routes HTTP traffic to port 8080 — PORT must be set here or you get 502s.",
                            },
                        ]}
                    />
                </div>

                {/* 4 — Create the app */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Create the app</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Further down the same review screen, fill in the last few fields:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Datacenter region</strong> — must match the region you chose for the database in Phase 02. For EU: <strong className="text-white">Amsterdam • Datacenter 3 • AMS3</strong>.</li>
                        <li><strong className="text-white">Connect app to VPC network</strong> — leave this unchecked for now.</li>
                        <li><strong className="text-white">App name</strong> — rename it to something meaningful, e.g. <code className="font-mono text-white">acme-app</code>. Lowercase, dashes allowed.</li>
                        <li><strong className="text-white">Select a project</strong> — make sure this is set to your client project, not the default.</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Check the <strong className="text-white">Summary</strong> panel on the right — it shows your app name, specs, and total monthly cost. When everything looks right, click <strong className="text-white">Create app</strong>.
                    </p>
                    <Checklist
                        storageKey="setup:do-app:finalize"
                        items={[
                            {
                                id: "finalized",
                                label: "Region, app name, and project set — then Create app clicked",
                                description: "Region matches the database. App name is meaningful. Assigned to the correct project.",
                            },
                        ]}
                    />
                </div>

                {/* 5 — Watch the logs */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. Watch the logs</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        You&apos;ll land on the <strong className="text-white">Activity</strong> tab. Click <strong className="text-white">Go to Build Logs</strong> to follow the build. The build takes around 3–5 minutes. When it finishes you&apos;ll see <code className="font-mono text-white">build complete</code> at the bottom of the log.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        Once the build completes, switch to the <strong className="text-white">Deploy logs</strong> tab. A successful boot prints a project info table and ends with:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><code className="font-mono text-white">Strapi started successfully</code></li>
                        <li>A project info table showing <code className="font-mono text-white">Database: postgres</code> and your version</li>
                        <li>A prompt to create your first administrator at <code className="font-mono text-white">http://0.0.0.0:8080/admin</code></li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Back on the Activity tab you&apos;ll see the status flip to <strong className="text-white">Healthy</strong> and a <strong className="text-white">Live App</strong> button appear. That&apos;s your live Strapi URL.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        If something goes wrong, check these first:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li>Boot-looping with <code className="font-mono text-white">Missing admin.auth.secret</code> — an env var landed at the wrong scope. Go back to step 2 and confirm all 16 vars are in the <strong className="text-white">Environment variables</strong> section.</li>
                        <li><code className="font-mono text-white">connection refused</code> or database errors — check your <code className="font-mono text-white">DATABASE_*</code> values match the credentials from Phase 02 exactly.</li>
                        <li>Build fails immediately — <code className="font-mono text-white">Source directory</code> is wrong or blank. It must be <code className="font-mono text-white">/backend</code>.</li>
                        <li>502 errors after deploy — <code className="font-mono text-white">PORT</code> is missing or not set to <code className="font-mono text-white">8080</code> in App-level environment variables (step 3).</li>
                    </ul>
                    <Checklist
                        storageKey="setup:do-app:deploy"
                        items={[
                            {
                                id: "deployed",
                                label: "App deployed and booted successfully",
                                description: "Activity tab shows Healthy. Deploy logs show Strapi started successfully.",
                            },
                        ]}
                    />
                </div>

                {/* 6 — Live admin */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">6. Create the live admin user</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Click the <strong className="text-white">Live App</strong> button that appeared on the Activity screen. That URL — something like <code className="font-mono text-white">https://your-app.ondigitalocean.app</code> — is your permanent backend URL. Bookmark it now. Your clients and team will use it.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        Add <code className="font-mono text-white">/admin</code> to the URL to open the Strapi admin panel and create your first administrator.
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li>This is a <strong className="text-white">separate</strong> admin from your local one — different database, different login.</li>
                        <li>Use real credentials. This is production.</li>
                    </ul>
                    <Checklist
                        storageKey="setup:do-app:admin-user"
                        items={[
                            {
                                id: "admin-created",
                                label: "Live admin user created",
                                description: "Live App URL bookmarked. Admin accessible at /admin.",
                            },
                            {
                                id: "media-settings",
                                label: "Media Library settings set like local",
                                description: "Settings → Media Library: Responsive friendly upload OFF, Size optimization OFF. Settings live per database, so the live admin needs them too.",
                            },
                        ]}
                    />
                </div>

                {/* 7 — Lock the DB */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">7. Lock the database down</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">DigitalOcean → Projects → your project</strong>. You’ll see the database listed there. Click it, then open the <strong className="text-white">Network Access</strong> tab and click <strong className="text-white">Add Trusted Sources</strong>.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        In the dialog, select <strong className="text-white">Quick select Droplets, Kubernetes clusters, Apps, and tags</strong> — this lets you pick directly from your existing DO resources. A dropdown will appear showing your apps; select your backend app (e.g. <code className="font-mono text-white">acme-app</code>). Then click <strong className="text-white">Add Trusted Sources</strong> to confirm.
                    </p>
                    <Checklist
                        storageKey="setup:do-app:db-lock"
                        items={[
                            {
                                id: "db-locked",
                                label: "Database trusted sources locked to this app only",
                                description: "Settings → Trusted Sources → add your App Platform app. All other inbound connections are now denied.",
                            },
                        ]}
                    />
                </div>

                {/* 8 — Live tokens */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">8. Mint fresh API tokens for the live DB</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In the live Strapi admin, go to <strong className="text-white">Settings → API Tokens</strong>.
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Read-only token</strong> — Strapi ships a default <code className="font-mono text-white">Read Only</code> token. Click it → <strong className="text-white">View token</strong> (top right) → <strong className="text-white">Copy</strong>. This one stays viewable — you can come back and re-copy it any time you&apos;re logged into the live admin.</li>
                        <li><strong className="text-white">Write token</strong> — Click <strong className="text-white">Create new API Token</strong>. Name it <code className="font-mono text-white">frontend-write</code>, Token duration: <strong className="text-white">Unlimited</strong>, Token type: <strong className="text-white">Custom</strong>, permissions: <code className="font-mono text-white">Submission → create</code> only. Save → copy immediately. Unlike the read token, a <strong className="text-white">custom token is shown only once</strong> — if you lose it you regenerate.</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Drop both into your <strong className="text-white">project secrets note</strong> (the scratch note with your DB password and <code className="font-mono text-white">REVALIDATE_SECRET</code>) so Phase 05 is a copy-paste. You can always re-copy the read token from the admin, but the write token you&apos;ll want saved.
                    </p>
                    <Checklist
                        storageKey="setup:do-app:live-tokens"
                        items={[
                            {
                                id: "read-token",
                                label: "Read-only token copied from the live admin",
                                description: "Settings → API Tokens → the default Read Only token → View token → Copy. Stays viewable — re-copy any time.",
                            },
                            {
                                id: "write-token",
                                label: "Write token created (scoped to Submission create) and saved",
                                description: "Custom token, shown only once — save it to your secrets note for Phase 05.",
                            },
                        ]}
                    />
                    <Trap title="Tokens are tied to the database they're made in">
                        A token minted against your local DB will silently 401 against production. These must be fresh, made right here in the live admin.
                    </Trap>
                </div>

                {/* 9 — Autodeploy */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">9. Autodeploy</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Autodeploy is ON right now, which is fine for setup. Turn it OFF before handing the site to the client — otherwise any commit to main triggers a redeploy and briefly breaks the admin while they’re working in it.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        To turn it off: go to your app → <strong className="text-white">Settings</strong> tab → click the <strong className="text-white">Web Service component</strong> (the second tile, not the App tile) → scroll down to the <strong className="text-white">Source</strong> section → click <strong className="text-white">Edit</strong> → toggle <strong className="text-white">Autodeploy</strong> off → Save.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        To deploy manually after pushing a backend change: go to your app → click the blue <strong className="text-white">Actions</strong> button (top right) → <strong className="text-white">Force Rebuild and Deploy</strong>. Leave <strong className="text-white">Clear build cache</strong> unchecked unless you’re chasing a stubborn build issue — clearing it slows the build significantly.
                    </p>
                    <Checklist
                        storageKey="setup:do-app:autodeploy"
                        items={[
                            {
                                id: "autodeploy-noted",
                                label: "Autodeploy noted — turn it OFF before handing over to the client",
                            },
                        ]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="03"
                    heading="Phase 03 complete."
                    body="Backend is live. The Strapi admin runs at your DO app's URL. Next: set up Spaces so media survives deploys."
                    nextHref="/setup/digitalocean-spaces"
                    nextLabel="Continue to Phase 04: DigitalOcean Spaces"
                    checklistKeys={["setup:do-app:create", "setup:do-app:app-env", "setup:do-app:component-env", "setup:do-app:finalize", "setup:do-app:deploy", "setup:do-app:admin-user", "setup:do-app:db-lock", "setup:do-app:live-tokens", "setup:do-app:autodeploy"]}
                    totalItems={14}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/digitalocean-postgres" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 02: Postgres
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/digitalocean-spaces" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 04: Spaces <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
