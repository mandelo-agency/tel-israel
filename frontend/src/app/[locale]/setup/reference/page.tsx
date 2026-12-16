// frontend/src/app/[locale]/setup/reference/page.tsx
//
// Setup guide — Reference & gotchas. The spot-lookup page: icon legend, dev-port
// change, stack conventions, and the "watch out" list. Not a phase — it's the
// shelf you reach for when something bites. Linked from the /setup overview and
// from the README (which stays lean and points here).

import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { Trap } from "@/components/setup/Trap";
import { CopyCommand } from "@/components/setup/CopyCommand";

export default function SetupReference() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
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
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                        <span className="mr-2 text-base">📑</span>Reference &amp; gotchas
                    </span>
                    <h1 className="h1">Spot-lookups.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Not a phase — the shelf you reach for when something bites. Conventions, the dev-port tweak, and the hard-won &ldquo;watch out&rdquo; list. Skim it once; come back when you hit a wall.
                    </p>
                </div>
            </section>

            {/* separator */}
            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                {/* icon legend */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">Icon legend</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        These show up throughout the guide so you always know which surface you&apos;re on:
                    </p>
                    <ul className="flex flex-col gap-2 text-sm leading-relaxed text-white/70">
                        <li><span className="mr-2">⚙️</span> Your local machine (terminal, editor)</li>
                        <li><span className="mr-2">🔧</span> Strapi admin (browser — <code className="font-mono text-white">localhost:1337/admin</code> or live)</li>
                        <li><span className="mr-2">🌊</span> DigitalOcean (App Platform, Postgres, Spaces)</li>
                        <li><span className="mr-2">▲</span> Vercel (frontend hosting)</li>
                    </ul>
                </div>

                {/* dev port */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">Changing the dev port</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        The dev server reads its port from <code className="font-mono text-white">NEXT_PUBLIC_SITE_URL</code> in <code className="font-mono text-white">frontend/.env.local</code> (default <code className="font-mono text-white">5555</code>). To use a different port for this project:
                    </p>
                    <CopyCommand label="frontend/.env.local">{`NEXT_PUBLIC_SITE_URL=http://localhost:5577`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">
                        That&apos;s the only change needed — the dev script, canonical URLs, OG tags, and sitemap all read from it and stay in sync. If you&apos;ve already wired the local Strapi webhook, update its URL to match (🔧 Settings → Webhooks → edit).
                    </p>
                </div>

                {/* stack & conventions */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">Stack &amp; key conventions</h2>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Strapi 5</strong> — TypeScript, SQLite local / Postgres prod, i18n nl + en.</li>
                        <li><strong className="text-white">Next.js 16</strong> — App Router, Turbopack, Server Components, on-demand revalidation.</li>
                        <li><strong className="text-white">next-intl v4</strong> with <code className="font-mono text-white">localePrefix: &quot;as-needed&quot;</code> — <code className="font-mono text-white">/over-ons</code> (nl) and <code className="font-mono text-white">/en/about</code> (en).</li>
                        <li><strong className="text-white">i18n routing</strong> lives in <code className="font-mono text-white">proxy.ts</code> — Next 16 renamed <code className="font-mono text-white">middleware.ts</code> → <code className="font-mono text-white">proxy.ts</code>.</li>
                        <li><strong className="text-white">Cache policy</strong> — pure on-demand (<code className="font-mono text-white">revalidate: false</code> + tag-based, webhook-driven). Dev bypasses cache (<code className="font-mono text-white">cache: &quot;no-store&quot;</code>) so edits show immediately locally.</li>
                        <li><strong className="text-white">Cache tags</strong> — every <code className="font-mono text-white">strapiFetch</code> requires a <code className="font-mono text-white">type</code> (the content type&apos;s <code className="font-mono text-white">singularName</code>), emitted as the tag <code className="font-mono text-white">strapi:&lt;type&gt;</code> — matches what the webhook sends as <code className="font-mono text-white">model</code> (singular). No pluralization anywhere.</li>
                        <li><strong className="text-white">Writes</strong> (contact form) use a Server Action with a direct <code className="font-mono text-white">fetch</code> POST + <code className="font-mono text-white">STRAPI_WRITE_TOKEN</code>. <code className="font-mono text-white">strapiFetch</code> is read-only.</li>
                    </ul>
                </div>

                {/* adding a content type */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">Adding a new content type, end to end</h2>
                    <ol className="ml-4 list-decimal space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li>🔧 Strapi: create the content type. Note its <code className="font-mono text-white">singularName</code> (this is your <code className="font-mono text-white">type</code>).</li>
                        <li>⚙️ Frontend: hand-type its shape in <code className="font-mono text-white">frontend/src/types/strapi.ts</code> (don&apos;t import backend-generated types).</li>
                        <li>⚙️ Fetch it: <code className="font-mono text-white">strapiFetch&lt;MyType[]&gt;(&quot;/my-types&quot;, {`{ type: "my-type", locale, populate: "*" }`})</code>.</li>
                        <li><strong className="text-white">Revalidation</strong> — the <code className="font-mono text-white">type</code> tag handles data refresh automatically. Own routed pages? Add a path branch in <code className="font-mono text-white">api/revalidate/route.ts</code>. Sitewide chrome (footer, nav)? Add the type to <code className="font-mono text-white">SITEWIDE_MODELS</code> there. Embedded as a relation? Add its tag to those pages&apos; fetch <code className="font-mono text-white">{`{ tags }`}</code>.</li>
                        <li><strong className="text-white">Dynamic-zone blocks</strong> — see <code className="font-mono text-white">frontend/src/components/blocks/</code> for the pattern; add a case to <code className="font-mono text-white">BlockRenderer.tsx</code>.</li>
                    </ol>
                </div>

                {/* gotchas / don't-dos */}
                <div className="flex flex-col gap-5">
                    <h2 className="text-2xl font-medium">Watch out — the hard-won list</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Each of these cost real time at least once. Skim them now so they ring a bell later.
                    </p>

                    <Trap title="Never add a global revalidate timer to fetches">
                        Background refetches hammer Strapi under load. The cache is on-demand (webhook-driven) by design. Per-page timers only if a page genuinely needs one.
                    </Trap>

                    <Trap title="Never run npm audit fix --force">
                        The vulnerability warnings on Strapi/Next installs are normal noise. <code className="font-mono">--force</code> pulls breaking major versions and wrecks the install. Leave them.
                    </Trap>

                    <Trap title="Draft &amp; Publish fires TWO webhooks">
                        One Publish sends <code className="font-mono">entry.update</code> + <code className="font-mono">entry.publish</code>. Expected and idempotent — not a bug.
                    </Trap>

                    <Trap title="Single types use a SINGULAR REST path">
                        <code className="font-mono">/api/global</code> (single type) vs <code className="font-mono">/api/pages</code> (collection). Easy to trip on.
                    </Trap>

                    <Trap title="The contact form honeypot is fax_number">
                        Any value in <code className="font-mono">fax_number</code> rejects the submission (bots autofill it; humans never see it). Don&apos;t &ldquo;fix&rdquo; it by removing the field.
                    </Trap>

                    <Trap title="The webhook Trigger button returns 400 — that's HEALTHY">
                        Strapi&apos;s test button sends a sample event that matches none of the 5 real entry events, so <code className="font-mono">400 Unsupported event</code> means the URL is reachable AND the secret matched. A wrong secret returns <code className="font-mono">401</code> instead.
                    </Trap>

                    <Trap title="Use this template only copies COMMITTED state">
                        Always commit + push before duplicating the boilerplate, or your latest work won&apos;t carry over.
                    </Trap>

                    <Trap title="node_modules won't delete on Windows">
                        A running process or the editor locks it. <code className="font-mono">taskkill /F /IM node.exe</code>, fully quit the editor, then <code className="font-mono">Remove-Item -Recurse -Force node_modules</code>.
                    </Trap>

                    <Trap title="Windows strips leading dots on rename">
                        Explorer drops the dot when renaming <code className="font-mono">.env*</code> files. Use PowerShell: <code className="font-mono">Rename-Item &quot;env.local.example&quot; &quot;.env.local.example&quot;</code>.
                    </Trap>
                </div>

                {/* footer nav */}
                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Back to setup overview
                    </Link>
                </div>
            </section>
        </main>
    );
}
