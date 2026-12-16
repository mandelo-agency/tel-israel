// frontend/src/app/[locale]/setup/railway-media/page.tsx
//
// Setup guide — Phase 04 (Railway): media volume.
// No DO_SPACE_* vars on Railway → Strapi keeps its local upload provider
// (backend/config/plugins.ts), which writes to public/uploads. Railway's disk is
// wiped on every deploy, so that folder gets a volume.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupRailwayMedia() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="railway-media" />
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
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 04 · ~5 min</span>
                    </span>
                    <h1 className="h1">Railway media volume.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Strapi stores uploads in <code className="font-mono text-white">public/uploads</code>. Railway wipes the service&apos;s disk on every deploy, so mount a volume there and uploads stay. Blocks with video or lots of media? Pick DigitalOcean Spaces on <Link href="/setup" data-bg="#0a0a0a" className="underline underline-offset-4 hover:text-white">/setup</Link> instead (CDN).
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Attach a volume</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Right-click the <strong className="text-white">strapi</strong> service on the canvas → <strong className="text-white">Attach volume</strong> (or <strong className="text-white">⌘K → Volume</strong>). Mount path:
                    </p>
                    <CopyCommand label="Mount path">{`/app/public/uploads`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">Railway redeploys the service with the volume attached.</p>
                    <Checklist
                        storageKey="setup:rw-media:volume"
                        items={[{ id: "volume-attached", label: "Volume attached to strapi at /app/public/uploads, redeploy finished" }]}
                    />
                    <Trap title="Volume = one replica">
                        A service with a volume can&apos;t scale to more replicas. Fine for a CMS. If a project ever needs more, switch to an S3 bucket via the <code className="font-mono">DO_SPACE_*</code> vars (any S3-compatible storage works).
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Note the media host for Vercel</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Images are served by Strapi itself, from your Railway domain. In Phase 05 you set <code className="font-mono text-white">NEXT_PUBLIC_MEDIA_HOST</code> to that host, without <code className="font-mono text-white">https://</code>:
                    </p>
                    <CopyCommand label="Vercel env (Phase 05)">{`NEXT_PUBLIC_MEDIA_HOST=<your-service>.up.railway.app`}</CopyCommand>
                    <Checklist
                        storageKey="setup:rw-media:host"
                        items={[{ id: "media-host-noted", label: "Media host saved in your secrets note for Phase 05" }]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Test it</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Upload an image in the live admin&apos;s <strong className="text-white">Media Library</strong>. Then trigger a redeploy (<strong className="text-white">Deployments → ⋯ → Redeploy</strong>) and check the image is still there.
                    </p>
                    <Checklist
                        storageKey="setup:rw-media:verify"
                        items={[{ id: "upload-survives", label: "Uploaded image still loads after a redeploy" }]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="04"
                    heading="Phase 04 complete."
                    body="The backend is done: database, Strapi and media all on Railway. Next: deploy the frontend."
                    nextHref="/setup/vercel"
                    nextLabel="Continue to Phase 05: Vercel"
                    checklistKeys={["setup:rw-media:volume", "setup:rw-media:host", "setup:rw-media:verify"]}
                    totalItems={3}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/railway-app" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 03: Strapi service
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/vercel" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 05: Vercel <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
