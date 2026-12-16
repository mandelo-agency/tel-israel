// frontend/src/app/[locale]/setup/test/page.tsx
//
// Setup guide — Phase 07: Acceptance test.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupTest() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="test" />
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
                        <span className="text-base">✅</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 07 · ~5 min</span>
                    </span>
                    <h1 className="h1">Acceptance test.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Prove the whole pipeline works. If this test passes, your client can edit content in Strapi and see it reflect on the live site within seconds — no redeploy required.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Open the live Vercel URL</h2>
                    <p className="text-sm leading-relaxed text-white/70">In one browser tab.</p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Open the live Strapi admin</h2>
                    <p className="text-sm leading-relaxed text-white/70">In another browser tab — your live Strapi&apos;s <code className="font-mono text-white">/admin</code>.</p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Edit visible content in Strapi → Save → Publish</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Pick a piece of content that&apos;s clearly visible on the live page (e.g. the home Hero block&apos;s heading). Change a word. Save. Publish.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Reload the live Vercel page</h2>
                    <Checklist
                        storageKey="setup:test:result"
                        items={[
                            {
                                id: "change-visible",
                                label: "The change appears on reload",
                                description: "Without a redeploy — Vercel's edge cache for this content was invalidated by the webhook.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. Optional bonus check</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Open the Strapi webhook&apos;s history (Settings → Webhooks → your prod webhook → History) and check the most recent fire returned 200. If it&apos;s 401, your <code className="font-mono text-white">REVALIDATE_SECRET</code> doesn&apos;t match. If the webhook didn&apos;t fire at all, your URL is wrong.
                    </p>
                </div>

                <PhaseComplete
                    phaseNumber="07"
                    heading="🎉 You’re live."
                    body="The full pipeline works. Your client can now edit content in Strapi and see it reflect on the live site within seconds. Go build the project."
                    nextHref="/setup/mail"
                    nextLabel="Site has a contact form? Phase 08: mail"
                    checklistKeys={["setup:test:result"]}
                    totalItems={1}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/webhook" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 06: Webhook
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/mail" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 08: Mail (optional) <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
