// frontend/src/app/[locale]/setup/github/page.tsx
//
// Setup guide — Phase 02: Push to GitHub.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { Trap } from "@/components/setup/Trap";

export default function SetupGithub() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <section className="container flex flex-col items-center gap-8 pt-24 pb-12 text-center">
                <Link
                    href="/setup"
                    data-bg="#0a0a0a"
                    className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-white/40 transition-colors hover:text-white"
                >
                    <ArrowLeft className="size-3" /> Back to setup
                </Link>
                <div className="flex max-w-2xl flex-col items-center gap-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                        <span className="mr-2 text-base">⚙️</span>Phase 02 · ~5 min
                    </span>
                    <h1 className="h1">Push to GitHub.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Get your repo onto GitHub so Vercel and DigitalOcean can pull from it. This is mechanical but matters — every later phase relies on the repo being there.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Initialise git (if not already)</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        If you cloned manually or want to re-init, run:
                    </p>
                    <CopyCommand label="Initialise repo">{`git init`}</CopyCommand>
                    <Trap title="Use this template — already done for you">
                        If you used GitHub&apos;s <strong>Use this template</strong> button, the repo is already a git repo and pushed. Skip to step 4. This step is for if you cloned manually or want to re-init.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Create a new repo on GitHub</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">github.com → New repository</strong>. Name it (matching your local folder name is fine). Leave it empty — no README, no .gitignore, no license (we already have those). Click Create.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Add the remote</h2>
                    <CopyCommand label="Add origin">{`git remote add origin https://github.com/<your-org>/<your-repo>.git`}</CopyCommand>
                    <Trap title="Use this template only copies committed state">
                        If you ever duplicate this repo as a template for a new project, always commit and push first — uncommitted changes don&apos;t carry over.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. First commit + push</h2>
                    <CopyCommand label="Stage all">{`git add .`}</CopyCommand>
                    <CopyCommand label="Commit">{`git commit -m "Initial commit from boilerplate"`}</CopyCommand>
                    <CopyCommand label="Rename branch">{`git branch -M main`}</CopyCommand>
                    <CopyCommand label="Push">{`git push -u origin main`}</CopyCommand>
                    <Trap title="Already had commits from the boilerplate?">
                        No problem — <code className="font-mono">git push -u origin main</code> still pushes the existing history. You just need the remote to exist and be empty.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. Confirm it landed</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Refresh your GitHub repo page in the browser — you should see all the boilerplate files. Tick this off when you do.
                    </p>
                    <Checklist
                        storageKey="setup:github:done"
                        items={[
                            {
                                id: "pushed",
                                label: "Repo is pushed to GitHub",
                                description: "Files are visible at github.com/<your-org>/<your-repo>.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4 rounded-3xl border border-emerald-400/30 bg-emerald-400/[0.04] p-6">
                    <h2 className="text-2xl font-medium text-emerald-300">Phase 02 complete.</h2>
                    <p className="text-sm leading-relaxed text-white/80">
                        Repo is on GitHub. Both DigitalOcean and Vercel can now pull it. Next: spin up the production database.
                    </p>
                    <Link
                        href="/setup/digitalocean-postgres"
                        data-bg="#0a0a0a"
                        className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-emerald-300"
                    >
                        Continue to Phase 03: DigitalOcean Postgres <ArrowRight className="size-4" />
                    </Link>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/local" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 01: Local setup
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/digitalocean-postgres" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 03: Postgres <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
