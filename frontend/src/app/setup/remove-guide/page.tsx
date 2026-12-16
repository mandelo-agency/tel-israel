// frontend/src/app/[locale]/setup/remove-guide/page.tsx
//
// Before live — Phase 17, the last one: delete the setup guide, the tour and
// the styleguide so only the client's site is deployed. The delete list was
// checked with `pnpm exec tsc --noEmit` on a clean copy: nothing else imports
// these files. Keep it in step when you add guide or tour files.

import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:delete", "setup:live:verify-removed"];

export default function SetupRemoveGuide() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="remove-guide" />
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
                        <span className="text-base">🧹</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 17 · last step · ~10 min</span>
                    </span>
                    <h1 className="h1">Remove the guide.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Everything is done, so this guide, the tour and the styleguide can go. After this deploy, only the client&apos;s site is online. Tick the boxes before you delete: this page goes with it.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Delete the framework pages</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        On a fresh branch from <code className="font-mono text-white">main</code>, from the repo root:
                    </p>
                    <CopyCommand label="Terminal · repo root">{`cd frontend/src && git rm -r -q \\
  "app/[locale]/setup" "app/[locale]/tour" "app/[locale]/(tour)" "app/[locale]/styleguide" \\
  components/setup components/tour-demos \\
  components/organisms/SetupCornerNav components/organisms/SetupPhaseList \\
  components/molecules/SegmentedSwitch components/atoms/ForHost \\
  components/CornerNav.tsx components/TourCornerNav.tsx components/TourStep.tsx components/TourMenu.tsx \\
  lib/setup-host.ts lib/setup-phases.ts lib/setup-storage.ts lib/tour-steps.ts && cd ../..`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">
                        Then check the rest of the code for leftovers. The homepage should be the client&apos;s by now; if it still links to <code className="font-mono text-white">/setup</code> or <code className="font-mono text-white">/fonts</code>, remove those links. The two &ldquo;See /setup/local&rdquo; hints in the error messages of <code className="font-mono text-white">app/[locale]/page.tsx</code> and <code className="font-mono text-white">[slug]/page.tsx</code> can go too.
                    </p>
                    <CopyCommand label="Terminal · repo root">{`grep -rn -E '"/(setup|tour|styleguide|fonts)' frontend/src
cd frontend && pnpm exec tsc --noEmit && pnpm build`}</CopyCommand>
                    <Checklist
                        storageKey="setup:live:delete"
                        items={[
                            { id: "deleted", label: "Guide, tour and styleguide deleted on a branch" },
                            { id: "no-links", label: "No links to removed pages left; typecheck and build pass" },
                        ]}
                    />
                    <Trap title="Shared parts stay">
                        The sliders, page transitions, animations and the <code className="font-mono">ui/</code> components are not in the list: the site uses them. Only delete what the command names.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Deploy and check</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Merge the branch, let Vercel deploy, then open <code className="font-mono text-white">/setup</code>, <code className="font-mono text-white">/tour</code> and <code className="font-mono text-white">/styleguide</code> on the live domain.
                    </p>
                    <Checklist
                        storageKey="setup:live:verify-removed"
                        items={[
                            { id: "deployed", label: "Merged and deployed to production" },
                            { id: "404s", label: "/setup, /tour and /styleguide show the 404 page on the live domain" },
                        ]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="17"
                    heading="All done."
                    body="The guide is gone and only the client's site is online. Nice work."
                    nextHref="/"
                    nextLabel="Open the site"
                    checklistKeys={CHECKLISTS}
                    totalItems={4}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/go-live" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 16: Go live
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                </div>
            </section>
        </main>
    );
}
