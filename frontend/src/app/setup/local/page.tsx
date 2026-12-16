// frontend/src/app/[locale]/setup/local/page.tsx
//
// Setup guide — Phase 01: Configure Strapi locally.
// The README quick-start already handled clone/install/setup/boot.
// This phase picks up from there: verify the stack is running, configure
// the Strapi admin, paste tokens, and create first content.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AtomForHost } from "@/components/atoms/ForHost/AtomForHost";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupLocal() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="local" />
            {/* hero */}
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
                        <span className="text-base">⚙️</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 01 · ~10 min</span>
                    </span>
                    <h1 className="h1">Configure Strapi locally.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Your stack is already running. This phase verifies that, then walks the Strapi admin config the install script can&apos;t do for you.
                    </p>
                </div>
            </section>

            {/* separator */}
            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                {/* 1 — verify the stack is running */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Verify the local stack</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Two URLs should be reachable in your browser. Tick each as you confirm:
                    </p>
                    <Checklist
                        storageKey="setup:local:running"
                        items={[
                            {
                                id: "strapi-up",
                                label: "🔧 Strapi admin loads at http://localhost:1337/admin",
                                description: "If it doesn't: check your first terminal — Strapi takes ~30 seconds on first boot.",
                            },
                            {
                                id: "frontend-up",
                                label: "⚙️ Frontend loads at http://localhost:5555",
                                description: "Default port. If 5555 clashes with something else, change NEXT_PUBLIC_SITE_URL in frontend/.env.local — the dev script reads the port from there.",
                            },
                        ]}
                    />
                </div>

                {/* 2 — Strapi admin config */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. <span className="mr-2">🔧</span>Configure Strapi</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In the Strapi admin tab (http://localhost:1337/admin), work through this list. Tick each item as you go — your progress is saved in this browser.
                    </p>
                    <Checklist
                        storageKey="setup:local:strapi"
                        items={[
                            {
                                id: "admin",
                                label: "Create the admin user",
                                description: "It's the form you land on. Use a real email — Strapi uses it for password reset.",
                            },
                            {
                                id: "locale",
                                label: "Add the 'en' locale",
                                description: "Settings → Internationalization → Add locale → choose 'en' → Save. nl is already the default.",
                            },
                            {
                                id: "media-settings",
                                label: "Turn off Strapi's responsive image formats",
                                description: "Settings → Media Library: Responsive friendly upload OFF and Size optimization OFF (next/image makes the sizes from the original; Strapi's extra formats are never used). Auto orientation ON if listed. Save.",
                            },
                            {
                                id: "read-token",
                                label: (
                                    <>
                                        Grab the read-only token → this is your <code className="font-mono text-emerald-300">STRAPI_API_TOKEN</code>
                                    </>
                                ),
                                description: "Strapi 5 ships a 'Read Only' token by default — no need to create one. Settings → API Tokens → click 'Read Only' → 'View token' (top right, next to Save) → copy it. The frontend sends it with every read, so the Public role needs no permissions. Without it the frontend gets 403 on every fetch.",
                            },
                            {
                                id: "write-token",
                                label: (
                                    <>
                                        Create a write token (form-only) → this is your <code className="font-mono text-sky-300">STRAPI_WRITE_TOKEN</code>
                                    </>
                                ),
                                description: "Only needed if your project has a form. Settings → API Tokens → Create new → Name 'Write' → Token type 'Custom' → permissions: Submission → tick only 'create' → Save → 'View token' to copy. Skip this if there's no form.",
                            },
                        ]}
                    />
                    <Trap title="Strapi tokens are hashed against the DB they're minted in">
                        These tokens only work against THIS local SQLite database. You&apos;ll mint fresh ones against the live Postgres in Phase 03 — never reuse local tokens in production, they&apos;ll silently 401.
                    </Trap>
                </div>

                {/* 3 — Paste tokens */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Drop the tokens into <code className="font-mono text-white">frontend/.env.local</code></h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        These two lines <strong className="text-white">already exist</strong> in your <code className="font-mono text-white">frontend/.env.local</code> (the setup script wrote them). Don&apos;t add new lines — just type each token in after the <code className="font-mono text-white">=</code>:
                    </p>
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                        <div className="border-b border-white/10 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-widest text-white/40">
                            frontend/.env.local
                        </div>
                        <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed">
<span className="text-white/30"># Read-only token from step 2</span>{"\n"}<span className="text-emerald-300">STRAPI_API_TOKEN</span><span className="text-white/50">=</span><span className="text-white/40">paste-read-only-token-here</span>{"\n"}{"\n"}<span className="text-white/30"># Write token from step 2 — leave blank if no form</span>{"\n"}<span className="text-sky-300">STRAPI_WRITE_TOKEN</span><span className="text-white/50">=</span><span className="text-white/40">paste-write-token-here</span>
                        </pre>
                    </div>
                    <p className="text-sm leading-relaxed text-white/70">
                        Save the file. Next.js picks up env-var changes on its own — no restart needed.
                    </p>
                    <Trap title="Where is my REVALIDATE_SECRET?">
                        It&apos;s already in <code className="font-mono">frontend/.env.local</code> — the setup script wrote it there. Open that file and copy the value next to <code className="font-mono">REVALIDATE_SECRET=</code>. You&apos;ll paste it into the Strapi webhook in Phase 06 and into the Vercel env vars in Phase 05.
                    </Trap>
                </div>

                {/* 4 — Create first content */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Create your first content</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        On first load the home page renders with empty fields — Strapi has no content yet. To see real content, create the home Page in Strapi:
                    </p>
                    <Checklist
                        storageKey="setup:local:first-content"
                        items={[
                            {
                                id: "open-cm",
                                label: "Open Content Manager → Page → Create new entry",
                            },
                            {
                                id: "slug",
                                label: "Set slug to 'home'",
                                description: "The frontend home page fetches the Page with slug 'home', per locale. The slug field is what the route maps to.",
                            },
                            {
                                id: "fill",
                                label: "Add a Hero block and fill it in",
                                description: "Dynamic Zone → Add a component → sections → Hero. Fill the heading + subheading, optionally add an image, and use the rich-text 'content' field to write some body copy with bold/italic/links — that's the Blocks editor.",
                            },
                            {
                                id: "publish",
                                label: "Save → Publish",
                                description: "Drafts don't appear on the frontend until published.",
                            },
                            {
                                id: "reload",
                                label: "Hard-refresh http://localhost:5555 — your content appears",
                                description: "Ctrl+Shift+R. The heading + subheading show in the big hero at the top; the 'Live from Strapi' card below shows everything from your Hero block. Dev mode bypasses the cache so every reload shows your latest edit.",
                            },
                        ]}
                    />
                    <Trap title="The slug must be 'home' in EVERY locale">
                        The slug is a <strong className="text-white">localized</strong> field, so each locale has its own. The frontend fetches <code className="font-mono">slug=home</code> for whichever locale the route is on — so the <strong className="text-white">en</strong> entry&apos;s slug must be <code className="font-mono">home</code> too. If en silently renders fallbacks while nl works, open the entry, switch to the en locale in the dropdown, and check the slug reads <code className="font-mono">home</code>.
                    </Trap>
                </div>

                <AtomForHost host="railway">
                <PhaseComplete
                    phaseNumber="01"
                    heading="Phase 01 complete."
                    body="Strapi is configured locally, tokens are in your env file, and content appears on reload. Next: provision the production database."
                    nextHref="/setup/railway-postgres"
                    nextLabel="Continue to Phase 02: Railway Postgres"
                    checklistKeys={["setup:local:running", "setup:local:strapi", "setup:local:first-content"]}
                    totalItems={12}
                />
                </AtomForHost>
                <AtomForHost host="digitalocean">
                <PhaseComplete
                    phaseNumber="01"
                    heading="Phase 01 complete."
                    body="Strapi is configured locally, tokens are in your env file, and content appears on reload. Next: provision the production database."
                    nextHref="/setup/digitalocean-postgres"
                    nextLabel="Continue to Phase 02: DigitalOcean Postgres"
                    checklistKeys={["setup:local:running", "setup:local:strapi", "setup:local:first-content"]}
                    totalItems={12}
                />
                </AtomForHost>

                {/* footer nav */}
                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> All phases
                    </Link>
                    <AtomForHost host="railway">
                    <Link href="/setup/railway-postgres" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 02: Postgres <ArrowRight className="size-4" />
                    </Link>
                    </AtomForHost>
                    <AtomForHost host="digitalocean">
                    <Link href="/setup/digitalocean-postgres" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 02: Postgres <ArrowRight className="size-4" />
                    </Link>
                    </AtomForHost>
                </div>
            </section>
        </main>
    );
}
