// frontend/src/app/[locale]/setup/railway-postgres/page.tsx
//
// Setup guide — Phase 02 (Railway): project + Postgres.
// The DigitalOcean version is /setup/digitalocean-postgres; the switch on /setup
// picks which one the guide shows.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupRailwayPostgres() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="railway-postgres" />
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
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 02 · ~5 min</span>
                    </span>
                    <h1 className="h1">Railway Postgres.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Create one Railway project for this client and add the production database to it. The Strapi service joins the same project in Phase 03, so there are no credentials to copy around.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Create the project</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In Railway, pick the right workspace (top left), then <strong className="text-white">New Project → Empty project</strong>. Open <strong className="text-white">Settings</strong> and rename it after the client (e.g. <code className="font-mono text-white">acme</code>).
                    </p>
                    <Checklist
                        storageKey="setup:rw-postgres:project"
                        items={[
                            {
                                id: "project-created",
                                label: "Project created in the right workspace and named after the client",
                                description: "The database, the Strapi service and the volume all live in this project.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Add Postgres</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        On the project canvas: <strong className="text-white">+ Create → Database → PostgreSQL</strong>. It&apos;s ready in under a minute. Keep the service name <code className="font-mono text-white">Postgres</code>: Phase 03 refers to it as <code className="font-mono text-white">{"${{Postgres.DATABASE_URL}}"}</code>.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        Pick a region close to the client in the service&apos;s <strong className="text-white">Settings → Deploy → Region</strong> (EU: Amsterdam). Use the same region for the Strapi service.
                    </p>
                    <Checklist
                        storageKey="setup:rw-postgres:database"
                        items={[
                            {
                                id: "postgres-added",
                                label: "Postgres service is running, named Postgres, in the client's region",
                                description: "Its Variables tab shows DATABASE_URL. You don't copy it: Strapi references it.",
                            },
                        ]}
                    />
                    <Trap title="Renamed the database service?">
                        The reference uses the service name. If you call it <code className="font-mono">db</code>, the variable in Phase 03 becomes <code className="font-mono">{"${{db.DATABASE_URL}}"}</code>.
                    </Trap>
                </div>

                <PhaseComplete
                    phaseNumber="02"
                    heading="Phase 02 complete."
                    body="Project and database are live. Next: deploy Strapi into the same project."
                    nextHref="/setup/railway-app"
                    nextLabel="Continue to Phase 03: Railway Strapi service"
                    checklistKeys={["setup:rw-postgres:project", "setup:rw-postgres:database"]}
                    totalItems={2}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/local" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 01: Configure Strapi locally
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/railway-app" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 03: Strapi service <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
