// frontend/src/app/[locale]/setup/webhook/page.tsx
//
// Setup guide — Phase 06: Revalidation webhook.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupWebhook() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="webhook" />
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
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 06 · ~5 min</span>
                    </span>
                    <h1 className="h1">Revalidation webhook.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Wire the LIVE Strapi admin to ping the LIVE Vercel app on content edits, so the Next.js cache invalidates and changes appear without a redeploy. It&apos;s a two-minute config in the Strapi admin.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Open the LIVE Strapi admin</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Open your live Strapi&apos;s <code className="font-mono text-white">/admin</code>. (NOT localhost — this webhook points the LIVE backend at the LIVE frontend.)
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Create a new webhook</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In the live admin, go to <strong className="text-white">Settings → Webhooks → Create new webhook</strong> and fill it in:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Name</strong> — anything, e.g. <code className="font-mono text-white">Vercel revalidation</code>. Just for your reference.</li>
                        <li><strong className="text-white">URL</strong> — your live Vercel URL + <code className="font-mono text-white">/api/revalidate</code> (e.g. <code className="font-mono text-white">https://your-project.vercel.app/api/revalidate</code>).</li>
                        <li><strong className="text-white">Header</strong> — add one: key is literally the word <code className="font-mono text-white">secret</code> (lowercase), value is your <code className="font-mono text-white">REVALIDATE_SECRET</code> — copy it straight from <code className="font-mono text-white">frontend/.env.local</code>.</li>
                        <li><strong className="text-white">Events</strong> — tick all five <strong className="text-white">Entry</strong> events (create, update, delete, publish, unpublish). <strong className="text-white">Leave Media unticked</strong> — media uploads don&apos;t change page content (pages reference files by URL), so Media events would just fire revalidations that do nothing. Entry events are what actually change what renders.</li>
                        <li><strong className="text-white">Save.</strong></li>
                    </ul>
                    <Trap title="The header key is literally the word secret, lowercase">
                        Not REVALIDATE_SECRET. The KEY is <code className="font-mono">secret</code>, the VALUE is the secret. The value must match byte-for-byte across the webhook config, DO env, Vercel env, and frontend/.env.local — a stray space or newline = silent 401.
                    </Trap>
                    <Checklist
                        storageKey="setup:webhook:config"
                        items={[
                            { id: "saved", label: "Webhook created and saved", description: "Name, URL (+ /api/revalidate), the 'secret' header with your REVALIDATE_SECRET, all 5 Entry events, Media off." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Test the webhook</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Click the webhook&apos;s &quot;Trigger&quot; button. The HEALTHY response is <code className="font-mono text-white">400 Unsupported event</code> — this means the URL is reachable AND the secret matched. A wrong secret returns 401 instead. The trigger sends a sample event that doesn&apos;t match any of the 5 supported entry events, so 400 is expected and good. Real revalidation only happens on actual entry edits.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Watch it fire on a real edit</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        The Trigger button only proves the URL + secret are right. To watch a real revalidation land, edit content and watch the request hit Vercel:
                    </p>
                    <ol className="ml-4 list-decimal space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li>▲ In Vercel, open your project → the <strong className="text-white">Logs</strong> tab (sidebar). Leave it open and live — it streams in real time.</li>
                        <li>🔧 In a second tab, open your LIVE Strapi admin → <strong className="text-white">Content Manager</strong> → the home <strong className="text-white">Page</strong>. Change something visible (e.g. the hero heading).</li>
                        <li>🔧 Click <strong className="text-white">Save</strong>, then <strong className="text-white">Publish</strong>.</li>
                        <li>▲ Back in the Vercel Logs tab, a request to <code className="font-mono text-white">/api/revalidate</code> appears with a <code className="font-mono text-white">200</code>. That&apos;s the webhook firing and your cache clearing.</li>
                        <li>▲ Reload your live site — the edit is there, no redeploy.</li>
                    </ol>
                    <Trap title="Don't panic if a log is slow or missing">
                        Vercel log delivery isn&apos;t always instant and retention is short (about an hour on Hobby, a day on Pro) — so watch the stream LIVE rather than hunting for it later. Filter by the <code className="font-mono">/api/revalidate</code> route to find it fast. Draft &amp; Publish fires <em>two</em> events (update + publish), so seeing two requests is normal, not a bug.
                    </Trap>
                    <Checklist
                        storageKey="setup:webhook:verified"
                        items={[
                            { id: "fired", label: "Saw /api/revalidate fire with a 200 on a real edit", description: "Published a change and watched the request land in the Vercel logs — the webhook is wired end to end." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. What actually revalidates (read this)</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Every published edit invalidates the matching <strong className="text-white">data cache</strong> tag, so anywhere that content is queried picks it up. Whether a <strong className="text-white">page at its own URL</strong> refreshes depends on the route existing:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li>The <strong className="text-white">home page</strong> (Page with slug <code className="font-mono text-white">home</code>) revalidates <code className="font-mono text-white">/</code>.</li>
                        <li><strong className="text-white">Root-level pages work out of the box.</strong> This project ships the <code className="font-mono text-white">[locale]/[slug]</code> route, so a new Page (e.g. slug <code className="font-mono text-white">about</code>) appears at <code className="font-mono text-white">/about</code> with no redeploy, and edits revalidate that URL automatically.</li>
                        <li><strong className="text-white">Collections with their own URL prefix</strong> (e.g. Case Studies at <code className="font-mono text-white">/case-studies/&lt;slug&gt;</code>, Events at <code className="font-mono text-white">/events/&lt;slug&gt;</code>) need a one-time wiring — see the next section.</li>
                    </ul>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">6. Adding a new collection (so it revalidates)</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        When you add a content type that has its OWN pages at a URL prefix — say <strong className="text-white">Case Studies</strong> at <code className="font-mono text-white">/case-studies/&lt;slug&gt;</code> — do these <strong className="text-white">three things</strong> so it renders AND revalidates. The webhook itself needs <strong className="text-white">no edits</strong>.
                    </p>
                    <ol className="ml-4 list-decimal space-y-3 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li>
                            <strong className="text-white">Register the route.</strong> Add ONE line to <code className="font-mono text-white">frontend/src/lib/routed-collections.ts</code>:
                            <pre className="mt-2 overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-xs text-white/80">{`ROUTED_COLLECTIONS = {
  "case-study": { prefix: "/case-studies" },
};`}</pre>
                            The key is the content type&apos;s Strapi <strong className="text-white">singularName</strong> (the exact string the webhook receives as <code className="font-mono text-white">model</code>); the prefix is its URL base.
                        </li>
                        <li>
                            <strong className="text-white">Add the route file.</strong> Copy <code className="font-mono text-white">app/[locale]/[slug]/page.tsx</code> to <code className="font-mono text-white">app/[locale]/case-studies/[slug]/page.tsx</code>, swap <code className="font-mono text-white">type: &quot;page&quot;</code> → <code className="font-mono text-white">type: &quot;case-study&quot;</code> and point the fetch path at the collection (<code className="font-mono text-white">/case-studies</code>).
                        </li>
                        <li>
                            <strong className="text-white">Add the type.</strong> A <code className="font-mono text-white">CaseStudy</code> interface in <code className="font-mono text-white">types/strapi.ts</code> (mirror <code className="font-mono text-white">Page</code>).
                        </li>
                    </ol>
                    <p className="text-sm leading-relaxed text-white/70">
                        That&apos;s it. Publishing a case study now fires the webhook, which reads the registry and revalidates <code className="font-mono text-white">/case-studies/&lt;slug&gt;</code> automatically — in every locale.
                    </p>
                    <Trap title="Use the singular, never the plural">
                        The registry key, the <code className="font-mono">type</code> you pass to strapiFetch, and Strapi&apos;s webhook <code className="font-mono">model</code> are ALL the content type&apos;s singularName (e.g. <code className="font-mono">case-study</code>, never <code className="font-mono">case-studies</code>). They must match exactly or the cache tag won&apos;t line up. The URL prefix in the registry is the only place the plural appears.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">7. Local dev needs no webhook</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        You don&apos;t set one up for localhost. In dev the frontend bypasses its cache, so Strapi edits show on the next reload without any webhook. This prod webhook is the only one you need.
                    </p>
                </div>

                <PhaseComplete
                    phaseNumber="06"
                    heading="Phase 06 complete."
                    body="Webhook is live. Final step: prove it all works end-to-end."
                    nextHref="/setup/test"
                    nextLabel="Continue to Phase 07: Acceptance test"
                    checklistKeys={["setup:webhook:config", "setup:webhook:verified"]}
                    totalItems={2}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/vercel" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 05: Vercel
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/test" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 07: Test <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
