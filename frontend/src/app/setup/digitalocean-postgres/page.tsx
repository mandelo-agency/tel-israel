// frontend/src/app/[locale]/setup/digitalocean-postgres/page.tsx
//
// Setup guide — Phase 02: DigitalOcean Postgres.
// Creates a DO project first (the container for all resources), then provisions
// the Postgres database inside it.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupDigitalOceanPostgres() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="digitalocean-postgres" />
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
                        <span className="text-base">🌊</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 02 · ~15 min</span>
                    </span>
                    <h1 className="h1">DigitalOcean Postgres.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        First you'll create a DigitalOcean project to group all your resources (database, app, spaces) in one place. Then you'll provision the Postgres database inside it.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">

                {/* 1 — Create a DO project */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Create a DigitalOcean project</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        A project is a container that groups all your resources for this client — the database, the app, and the spaces bucket all live under it. Makes billing, access, and teardown clean.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">DigitalOcean → Projects → New Project</strong>. Fill in the form:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Project name</strong> — name it after the client (e.g. <code className="font-mono text-white">Acme</code>)</li>
                        <li><strong className="text-white">Environment type</strong> — Production</li>
                        <li><strong className="text-white">Tell us what it&apos;s for</strong> — Web Application</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">Click <strong className="text-white">Create Project</strong>. On the next screen it will ask you to assign existing resources — click <strong className="text-white">Skip for now</strong>. You'll assign resources as you create them in the next steps.</p>
                    <Checklist
                        storageKey="setup:do-postgres:project"
                        items={[
                            {
                                id: "project-created",
                                label: "Project created and named after the client",
                                description: "Everything you create in the next steps — the database, the app, and the spaces bucket — will be assigned to this project.",
                            },
                        ]}
                    />
                </div>

                {/* 2 — Create the database */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Add a Postgres database</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go back to your project: <strong className="text-white">DigitalOcean → Projects → your project</strong>. In the <strong className="text-white">Create something new</strong> panel you’ll see a <strong className="text-white">Create an App</strong> option among others. Ignore those for now — instead go to <strong className="text-white">DigitalOcean → Databases → Create Database</strong>. At the bottom of the create screen, set <strong className="text-white">Select a project</strong> to your project so it stays grouped.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        On the create screen, work through each section top to bottom:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Database engine</strong> — select <strong className="text-white">PostgreSQL</strong> (latest version). Ignore the Streaming &amp; Caching and Search &amp; Vector options below it — those are not what you need.</li>
                        <li><strong className="text-white">Database configuration</strong> — <strong className="text-white">Basic – Shared CPU</strong> is fine to start. You can scale up later.</li>
                        <li><strong className="text-white">CPU options</strong> — leave on <strong className="text-white">Regular</strong></li>
                        <li><strong className="text-white">Select a plan</strong> — <strong className="text-white">$13/mo</strong> (1 vCPU, 1 GB RAM) is enough for most projects to start</li>
                        <li><strong className="text-white">Storage size</strong> — leave the default (10 GiB). Autoscale storage can stay enabled.</li>
                        <li><strong className="text-white">Datacenter region</strong> — pick the region closest to your client. For EU use <strong className="text-white">Amsterdam • Datacenter 3 • AMS3</strong>. Whatever you pick here, you MUST use for App Platform and Spaces too.</li>
                        <li><strong className="text-white">Cluster name</strong> — rename it to something meaningful, e.g. <code className="font-mono text-white">acme-postgres</code>. The auto-generated name is hard to identify later when you have multiple clients on the same account.</li>
                        <li><strong className="text-white">Select a project</strong> — make sure this is set to your new project, not the default one.</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">Check the <strong className="text-white">Total monthly cost</strong> summary at the bottom, then click <strong className="text-white">Create Database Cluster</strong>. It takes 3–5 minutes to provision.</p>
                    <Checklist
                        storageKey="setup:do-postgres:database"
                        items={[
                            {
                                id: "region-chosen",
                                label: "Region chosen — you'll use this for everything",
                                description: "App Platform + Spaces must be in the same region as this database. Cross-region traffic is slow and expensive.",
                            },
                            {
                                id: "database-created",
                                label: "PostgreSQL database created and assigned to the project",
                                description: "Takes 3–5 minutes to provision. The status will show \"Active\" when it's ready.",
                            },
                        ]}
                    />
                    <Trap title="Pick the region carefully">
                        Whatever region you choose here, you MUST use for App Platform AND Spaces. Cross-region traffic adds latency and cost. Amsterdam (<code className="font-mono">ams3</code>) or Frankfurt (<code className="font-mono">fra1</code>) for EU clients.
                    </Trap>
                </div>

                {/* 3 — Acknowledge security step */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Acknowledge the security step</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        DO&apos;s Getting Started panel will now show step 2: <strong className="text-white">Secure this database cluster</strong>. It&apos;s letting you know the database is open to all connections by default and recommends locking it down.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        Click <strong className="text-white">Continue</strong>, then click <strong className="text-white">Skip</strong>. You can&apos;t lock it down yet — the App Platform app doesn&apos;t exist yet, so there&apos;s nothing to add as a trusted source. Phase 03 has a dedicated step to do this once the app is deployed.
                    </p>
                </div>

                {/* 4 — Copy credentials */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Copy the connection credentials</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        You can do this while the database is still provisioning. On the database overview page, look to the right side under <strong className="text-white">Connection Details</strong>. Make sure <strong className="text-white">Public network</strong> is selected, then click <strong className="text-white">Connection parameters</strong> to expand the values.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        You&apos;ll see five values. Copy each one and save it somewhere safe — you&apos;ll paste them into DigitalOcean App Platform in Phase 03. A password manager or a private notes app works fine. <strong className="text-white">Never share the password in Slack, email, or anywhere else.</strong>
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">host</strong> — ends in <code className="font-mono text-white">.db.ondigitalocean.com</code></li>
                        <li><strong className="text-white">port</strong> — usually <code className="font-mono text-white">25060</code></li>
                        <li><strong className="text-white">database</strong> — usually <code className="font-mono text-white">defaultdb</code></li>
                        <li><strong className="text-white">username</strong> — usually <code className="font-mono text-white">doadmin</code></li>
                        <li><strong className="text-white">password</strong> — click <strong className="text-white">show</strong> next to the masked value to reveal it, then copy it</li>
                    </ul>
                    <Checklist
                        storageKey="setup:do-postgres:credentials"
                        items={[
                            {
                                id: "creds-captured",
                                label: "All five values copied and saved somewhere safe",
                                description: "You'll paste them into the App Platform env vars in Phase 03. Don't close this tab yet — you may need to come back.",
                            },
                        ]}
                    />
                    <Trap title="Use discrete DATABASE_* params, NEVER DATABASE_URL">
                        DO bakes <code className="font-mono">?sslmode=require</code> into its connection string, which overrides Strapi&apos;s SSL settings and causes the dreaded <code className="font-mono">self-signed certificate in certificate chain</code> error. Use the discrete params. Leave <code className="font-mono">DATABASE_URL</code> unset.
                    </Trap>
                </div>

                <PhaseComplete
                    phaseNumber="02"
                    heading="Phase 02 complete."
                    body="Project created, database is live, credentials copied. Next: deploy the Strapi backend and wire it to this DB."
                    nextHref="/setup/digitalocean-app"
                    nextLabel="Continue to Phase 03: DigitalOcean App Platform"
                    checklistKeys={["setup:do-postgres:project", "setup:do-postgres:database", "setup:do-postgres:credentials"]}
                    totalItems={4}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/local" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 01: Configure Strapi locally
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/digitalocean-app" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 03: App Platform <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
