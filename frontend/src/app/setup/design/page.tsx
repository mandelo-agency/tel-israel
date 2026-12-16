// frontend/src/app/[locale]/setup/design/page.tsx
//
// Before live — Phase 10: the visual details. From the Mandelo "Checklist 2.0"
// (Visueel rows, plus the 404 page and menu dropdown from Technisch).

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:brand", "setup:live:interaction", "setup:live:images"];

export default function SetupDesign() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="design" />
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
                        <span className="text-base">🎨</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 10 · before live</span>
                    </span>
                    <h1 className="h1">Design details.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        The small things a client notices first. Compare with the Figma design while you go.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Brand</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Replace the boilerplate icons in <code className="font-mono text-white">frontend/public/favicon/</code> (<code className="font-mono text-white">favicon.ico</code>, <code className="font-mono text-white">favicon.svg</code>, <code className="font-mono text-white">apple-touch-icon.png</code>). Fonts load through next/font in <code className="font-mono text-white">src/fonts</code>; nothing should fall back to a system font.
                    </p>
                    <Checklist
                        storageKey="setup:live:brand"
                        items={[
                            { id: "favicon", label: "Client favicon in every format" },
                            { id: "logo-svg", label: "Logo is an SVG, sharp on every screen" },
                            { id: "font", label: "Font family consistent across the site" },
                            { id: "mandelo-footer", label: "Mandelo credit in the footer" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Interaction</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Hover everything with a mouse. For the 404, open a URL that doesn&apos;t exist, like <code className="font-mono text-white">/this-page-does-not-exist</code>. If you still see Next&apos;s default page, add a <code className="font-mono text-white">not-found.tsx</code>.
                    </p>
                    <Checklist
                        storageKey="setup:live:interaction"
                        items={[
                            { id: "hover-buttons", label: "Hover effects on buttons" },
                            { id: "hover-footer", label: "Hover effects on footer links" },
                            { id: "hover-links", label: "Hover effects on all other links" },
                            { id: "menu-dropdown", label: "Menu dropdown works (mouse, touch and keyboard)", description: "Only when the menu has subitems." },
                            { id: "404", label: "404 page styled in the site's design" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Images per screen size</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        next/image serves a smaller file per screen width, but only when <code className="font-mono text-white">sizes</code> matches the layout. A half-width image needs something like <code className="font-mono text-white">sizes=&quot;(min-width: 1024px) 50vw, 100vw&quot;</code>. Check in DevTools → Network on mobile width that the downloaded images are small.
                    </p>
                    <Checklist
                        storageKey="setup:live:images"
                        items={[{ id: "image-sizes", label: "Images load the right size per screen (sizes set on every next/image)" }]}
                    />
                    <Trap title="Without sizes, phones download the desktop image">
                        next/image with <code className="font-mono">fill</code> and no <code className="font-mono">sizes</code> assumes 100vw, so a small card image downloads at full screen width.
                    </Trap>
                </div>

                <PhaseComplete
                    phaseNumber="10"
                    heading="Phase 10 complete."
                    body="The site looks and feels finished."
                    nextHref="/setup/forms"
                    nextLabel="Continue to Phase 11: Forms & legal"
                    checklistKeys={CHECKLISTS}
                    totalItems={10}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/content" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 09: Content &amp; CMS
                    </Link>
                    <Link href="/setup/forms" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 11: Forms &amp; legal <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
