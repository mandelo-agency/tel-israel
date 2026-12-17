// frontend/src/app/[locale]/setup/content/page.tsx
//
// Before live — Phase 09: content types, blocks and content are complete.
// From the Mandelo "Checklist 2.0" (Technisch + Online marketing rows),
// translated from WordPress terms to Strapi: post types → content types,
// content elements → blocks (components), inline editor → rich text.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:cms", "setup:live:content", "setup:live:admin"];

export default function SetupContent() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="content" />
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
                        <span className="text-base">🔧</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 09 · before live</span>
                    </span>
                    <h1 className="h1">Content &amp; CMS.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Every section in the design has a block, every page has real content, and the client can edit all of it. Check this in your <strong className="text-white">live Strapi</strong>, not just locally.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Content types and blocks</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go through the design page by page. Every repeating thing (news, projects, team members) is a content type; every section is a block in <code className="font-mono text-white">backend/src/components</code> with a matching component in the frontend.
                    </p>
                    <Checklist
                        storageKey="setup:live:cms"
                        items={[
                            { id: "content-types", label: "Content types made where needed" },
                            { id: "blocks", label: "A block for every section in the design" },
                            { id: "unused-removed", label: "Unused example content types and blocks removed", description: "Keep Page, Global, Redirect and Submission: the site uses them." },
                            { id: "rich-text", label: "Rich text styled for everything the editor can pick", description: "Headings, lists, links, quotes, bold and italic. Type one of each in Strapi and check the live page." },
                        ]}
                    />
                    <Trap title="Removing a content type deletes its data">
                        Remove unused types locally, commit, and let the deploy remove them on live. Never remove one that already has client content.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Real content, working links</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Search the live site for lorem ipsum, &ldquo;test&rdquo; and placeholder images. Click every link in the menu, footer and content. A link to <code className="font-mono text-white">#</code> or an empty href counts as broken.
                    </p>
                    <Checklist
                        storageKey="setup:live:content"
                        items={[
                            { id: "no-dummy", label: "Dummy and placeholder content removed", description: "Also unpublish or delete test pages in Strapi." },
                            { id: "links", label: "All links work: no href=\"#\" or empty links" },
                            { id: "socials", label: "Social media links point to the client's accounts" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Shared admin account</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Live Strapi → Settings → Administration Panel → Users → Invite new user</strong>. Invite <code className="font-mono text-white">&lt;leeg&gt;</code> as Super Admin and save the password in the shared password manager, so anyone on the team can get in after launch.
                    </p>
                    <Checklist
                        storageKey="setup:live:admin"
                        items={[{ id: "team-admin", label: "<leeg> is a Super Admin in live Strapi" }]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="09"
                    heading="Phase 09 complete."
                    body="The CMS covers the whole design and holds real content."
                    nextHref="/setup/design"
                    nextLabel="Continue to Phase 10: Design details"
                    checklistKeys={CHECKLISTS}
                    totalItems={8}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/mail" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 08: Mail test setup
                    </Link>
                    <Link href="/setup/design" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 10: Design details <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
