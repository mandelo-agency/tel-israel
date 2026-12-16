// frontend/src/app/[locale]/setup/devices/page.tsx
//
// Before live — Phase 15: cross-browser and responsive checks. From the
// Mandelo "Checklist 2.0" (Cross browser checken + Responsive rows).

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:browsers", "setup:live:screens"];

export default function SetupDevices() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="devices" />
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
                        <span className="text-base">📱</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 15 · before live</span>
                    </span>
                    <h1 className="h1">Browsers &amp; devices.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Click through every page on the live site in each browser and at each screen size. Do it last, once content and design are final.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Browsers</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Watch the animations, page transitions, sliders, forms and the menu.
                    </p>
                    <Checklist
                        storageKey="setup:live:browsers"
                        items={[
                            { id: "safari", label: "Safari (Mac and iPhone)" },
                            { id: "chrome", label: "Chrome" },
                            { id: "firefox", label: "Firefox" },
                            { id: "edge", label: "Edge" },
                        ]}
                    />
                    <Trap title="Safari bites most">
                        Smooth scroll, video autoplay, sticky elements and backdrop blur behave differently in Safari, and the iPhone address bar changes the viewport height. Test on a real iPhone, not only the simulator in DevTools.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Screen sizes</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        DevTools device mode is fine for a first pass. Also drag the window slowly from wide to narrow: layouts often break between breakpoints.
                    </p>
                    <Checklist
                        storageKey="setup:live:screens"
                        items={[
                            { id: "desktop", label: "Desktop (1440px and wider)" },
                            { id: "laptop", label: "Laptop (around 1280px)" },
                            { id: "tablet", label: "Tablet (768–1024px, portrait and landscape)" },
                            { id: "mobile", label: "Mobile (375px, on a real phone)" },
                        ]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="15"
                    heading="Phase 15 complete."
                    body="The site works in every browser and on every screen."
                    nextHref="/setup/go-live"
                    nextLabel="Continue to Phase 16: Go live"
                    checklistKeys={CHECKLISTS}
                    totalItems={8}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/performance" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 14: Next.js &amp; performance
                    </Link>
                    <Link href="/setup/go-live" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 16: Go live <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
