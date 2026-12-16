// frontend/src/app/[locale]/setup/vercel/page.tsx
//
// Setup guide — Phase 05: Vercel.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AtomForHost } from "@/components/atoms/ForHost/AtomForHost";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupVercel() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="vercel" />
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
                        <span className="text-base">▲</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 05 · ~15 min</span>
                    </span>
                    <h1 className="h1">Vercel.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Deploy the Next.js frontend to Vercel and wire it to the live backend. It&apos;s a monorepo, so the one thing that needs care is pointing Vercel at the <code className="font-mono text-white">frontend</code> folder — after that the env vars are the real work.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Create the project on Vercel</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Vercel → Add New → Project</strong>. Under <strong className="text-white">Import Git Repository</strong>, pick the correct GitHub account/team in the dropdown, find your repo, and click <strong className="text-white">Import</strong>. On the <strong className="text-white">New Project</strong> screen:
                    </p>
                    <ol className="ml-4 list-decimal space-y-3 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li><strong className="text-white">Vercel Team</strong> + <strong className="text-white">Project Name</strong> — confirm the team is right; the name defaults to the repo name, change it if you like.</li>
                        <li><strong className="text-white">Root Directory</strong> — this is the important one. It defaults to <code className="font-mono text-white">./</code> (the repo root), which has no Next.js app. Click <strong className="text-white">Edit</strong>, select the <code className="font-mono text-white">frontend</code> folder, and Continue.</li>
                        <li><strong className="text-white">Application Preset</strong> — once the root is <code className="font-mono text-white">frontend</code>, this should flip to <strong className="text-white">Next.js</strong> on its own. If it still says <strong className="text-white">Other</strong>, open the dropdown and pick <strong className="text-white">Next.js</strong> yourself — don&apos;t leave it on Other.</li>
                        <li><strong className="text-white">Build and Output Settings</strong> — leave it exactly as-is. With the Next.js preset, the Build Command, Output Directory, and Install Command all show greyed placeholder text — those are Vercel&apos;s correct auto-defaults. Nothing to fill in or override here.</li>
                        <li><strong className="text-white">Do NOT click Deploy yet.</strong> Add the environment variables first (step 2), then deploy — a deploy without them just renders fallbacks.</li>
                    </ol>
                    <Trap title="Preset says 'Other'? Your Root Directory is still the repo root">
                        Vercel only detects Next.js once the Root Directory points at the folder that actually contains the Next app (<code className="font-mono">frontend</code>). On a fresh monorepo import it shows <strong className="text-white">Other</strong> + root <code className="font-mono">./</code> — that&apos;s the pre-fix state, not a working config. Set the root, confirm the preset becomes Next.js. If you deploy on “Other” it won&apos;t build the site.
                    </Trap>
                    <Checklist
                        storageKey="setup:vercel:project"
                        items={[
                            {
                                id: "root-frontend",
                                label: "Root Directory set to frontend",
                                description: "Edit → select the frontend folder. The repo root (./) has no Next.js app.",
                            },
                            {
                                id: "preset-nextjs",
                                label: "Application Preset is Next.js (not Other)",
                                description: "Should flip automatically once root is frontend. If it still says Other, set it manually.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Import your env vars from the file you already have</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        You don&apos;t build a new env file for this. Your <code className="font-mono text-white">frontend/.env.local</code> already has every key in the right shape — import it, then change only the handful of values that differ in production.
                    </p>
                    <ol className="ml-4 list-decimal space-y-3 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li>On the <strong className="text-white">New Project</strong> screen, expand <strong className="text-white">Environment Variables</strong> and click <strong className="text-white">Import .env</strong>.</li>
                        <li>In the file picker, select <code className="font-mono text-white">frontend/.env.local</code> from your project folder. Vercel reads every key, <strong className="text-white">strips all comments automatically</strong>, and fills in the list — all 12 vars at once.</li>
                        <li>Now fix the values that are still pointing at your local machine (see the next step).</li>
                    </ol>
                    <Trap title="Select frontend/.env.local — NOT backend/.env">
                        Pick the <strong className="text-white">frontend</strong> env file. The backend&apos;s <code className="font-mono">.env</code> holds Strapi secrets + DB creds that belong on the backend host (Phase 03), not Vercel. Importing the wrong one puts the wrong keys on the frontend.
                    </Trap>
                    <Checklist
                        storageKey="setup:vercel:import"
                        items={[
                            {
                                id: "env-imported",
                                label: "frontend/.env.local imported — all 12 keys showing",
                                description: "Comments stripped automatically. If you see fewer keys, you picked the wrong file.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Swap the local values for live ones</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        The import brought in your <strong className="text-white">local</strong> values. Going <strong className="text-white">top to bottom</strong> through the list exactly as it appears in Vercel — here&apos;s what to do with each:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><code className="font-mono text-white">NEXT_PUBLIC_STRAPI_URL</code> — <strong className="text-white">change.</strong> Your <strong className="text-white">live backend origin</strong>. <AtomForHost host="railway">It&apos;s the Railway domain from Phase 03 (e.g. <code className="font-mono text-white">https://strapi-production-1234.up.railway.app</code>).</AtomForHost><AtomForHost host="digitalocean">Get it from <strong className="text-white">DigitalOcean → your project</strong>: under <strong className="text-white">Apps</strong>, copy the URL next to your backend app (e.g. <code className="font-mono text-white">https://your-app.ondigitalocean.app</code>).</AtomForHost> Paste as-is — no trailing slash, no <code className="font-mono text-white">/admin</code>.</li>
                        <li><code className="font-mono text-white">STRAPI_API_TOKEN</code> 🔒 — <strong className="text-white">change.</strong> The <strong className="text-white">live read-only token</strong>: grab it from your secrets note, or re-copy any time from the live admin (<strong className="text-white">Settings → API Tokens → Read Only → View token</strong>). <span className="text-white/50">🔒 = mark Sensitive.</span></li>
                        <li><code className="font-mono text-white">STRAPI_WRITE_TOKEN</code> 🔒 — <strong className="text-white">only if this project has a form.</strong> Imports as <code className="font-mono text-white">unset</code> (same blank-blocks-deploy reason as SMTP). If there&apos;s a form, replace it with the <strong className="text-white">live write token</strong> from your secrets note (Phase 03 — the custom one; regenerate in the live admin if lost). No form? Leave it as <code className="font-mono text-white">unset</code>.</li>
                        <li><code className="font-mono text-white">NEXT_PUBLIC_SITE_URL</code> — <strong className="text-white">change.</strong> You haven&apos;t deployed yet, so you can&apos;t see the live URL — but you can build it. Vercel&apos;s default is your <strong className="text-white">Vercel project name</strong> (the <strong className="text-white">Project Name</strong> from step 1 — defaults to your repo name unless you renamed it) plus <code className="font-mono text-white">.vercel.app</code>:
                            <span className="mt-2 block"><CopyCommand label="NEXT_PUBLIC_SITE_URL — replace with your project name">{`https://<your-project-name>.vercel.app`}</CopyCommand></span>
                            After deploy, confirm it on the project&apos;s <strong className="text-white">Domains</strong> page — replace it if you add a custom domain, or if Vercel appended a suffix because the name was taken.</li>
                        <li><code className="font-mono text-white">NEXT_PUBLIC_PROJECT_ID</code> — <strong className="text-white">leave it</strong> (or delete it). It only namespaces the local setup guide&apos;s progress — it does nothing in production. Harmless either way.</li>
                        <li><code className="font-mono text-white">NEXT_PUBLIC_MEDIA_HOST</code> — <AtomForHost media="volume"><strong className="text-white">change.</strong> Your Railway domain without <code className="font-mono text-white">https://</code>, from Phase 04 (e.g. <code className="font-mono text-white">strapi-production-1234.up.railway.app</code>).</AtomForHost><AtomForHost media="spaces"><strong className="text-white">leave it.</strong> Your Spaces CDN host from Phase 04 — same in local and prod, so it imported correctly.</AtomForHost></li>
                        <li><code className="font-mono text-white">REVALIDATE_SECRET</code> 🔒 — <strong className="text-white">leave it — don&apos;t touch.</strong> It&apos;s the shared password that lets Strapi tell your site &ldquo;content changed, refresh it.&rdquo; <code className="font-mono text-white">pnpm run setup</code> generated it in Phase 01<AtomForHost host="digitalocean">, you set the same value on DigitalOcean in Phase 03</AtomForHost>, and the import carried it here — so it already matches. Changing it on one side only breaks revalidation. (Same value goes into the Strapi webhook in Phase 06.)</li>
                        <li><code className="font-mono text-white">SMTP_HOST</code> / <code className="font-mono text-white">SMTP_PORT</code> / <code className="font-mono text-white">SMTP_USER</code> 🔒 / <code className="font-mono text-white">SMTP_PASS</code> 🔒 / <code className="font-mono text-white">SMTP_FROM</code> / <code className="font-mono text-white">SMTP_TO</code> — <strong className="text-white">only if this project has a form.</strong> These import with the placeholder <code className="font-mono text-white">unset</code> (Vercel blocks a deploy on any <em>blank</em> var, so they ship non-empty). <code className="font-mono text-white">unset</code> is inert — mail just doesn&apos;t send. If the project sends mail, fill them in with Phase 08 (Resend). You can deploy now with <code className="font-mono text-white">unset</code> and do that later. No form? Leave them as <code className="font-mono text-white">unset</code>. (On an older clone these may be <em>empty</em> instead — if Vercel flags &ldquo;Value is required,&rdquo; either type <code className="font-mono text-white">unset</code> in or delete the row with the minus button.)</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Sensitive flags — fix the defaults.</strong> Vercel&apos;s <strong className="text-white">Import .env</strong> marks <em>every</em> imported var as <strong className="text-white">Sensitive</strong> (the padlock), which hides its value forever. Sort them out:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Turn Sensitive OFF</strong> for the <code className="font-mono text-white">NEXT_PUBLIC_*</code> vars (<code className="font-mono text-white">NEXT_PUBLIC_STRAPI_URL</code>, <code className="font-mono text-white">NEXT_PUBLIC_SITE_URL</code>, <code className="font-mono text-white">NEXT_PUBLIC_MEDIA_HOST</code>). They&apos;re <strong className="text-white">public by design</strong> — shipped to the browser, so locking them gives zero security but stops you reading them to verify. Keeping <code className="font-mono text-white">NEXT_PUBLIC_STRAPI_URL</code> readable matters: a wrong value here (e.g. still <code className="font-mono text-white">localhost</code>) is the #1 cause of a live site showing fallbacks, and you can only catch it if you can see it.</li>
                        <li><strong className="text-white">Keep Sensitive ON</strong> for the real secrets: <code className="font-mono text-white">STRAPI_API_TOKEN</code>, <code className="font-mono text-white">STRAPI_WRITE_TOKEN</code>, <code className="font-mono text-white">REVALIDATE_SECRET</code>, and (if filled) <code className="font-mono text-white">SMTP_USER</code> + <code className="font-mono text-white">SMTP_PASS</code>. These are credentials — encrypted and write-only is correct.</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Then set the <strong className="text-white">Environments</strong> dropdown on the vars to include all three — <strong className="text-white">Production</strong>, <strong className="text-white">Preview</strong>, and <strong className="text-white">Development</strong>. It defaults to &ldquo;Production and Preview&rdquo;; add Development so preview/dev builds aren&apos;t missing config.
                    </p>
                    <Trap title="Fresh tokens per environment">
                        A Strapi token from your local DB will <strong className="text-white">401</strong> against the live DB — that&apos;s why the two token values MUST be swapped, not left as imported. Use the ones you minted in the LIVE admin in Phase 03.
                    </Trap>
                    <Trap title="REVALIDATE_SECRET must match everywhere">
                        This one value lives in <code className="font-mono">frontend/.env.local</code>, <AtomForHost host="digitalocean">DigitalOcean App env, </AtomForHost>Vercel env, AND the Strapi webhook header (Phase 06). The import already carried it over from your local file — leave it exactly as-is so it stays byte-for-byte identical, or the webhook will silently 401.
                    </Trap>
                    <Checklist
                        storageKey="setup:vercel:env"
                        items={[
                            { id: "values-set", label: "Live values set, secrets marked Sensitive, all three Environments ticked", description: "STRAPI_URL + tokens + SITE_URL changed to live (and MEDIA_HOST with a Railway volume); REVALIDATE_SECRET left alone; padlock ON for the tokens + REVALIDATE_SECRET (+ SMTP creds if used); Environments = Production + Preview + Development." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Deploy</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        With env vars imported and the four live values set, click <strong className="text-white">Deploy</strong>. The first build takes a couple of minutes. (If you&apos;d already deployed before fixing the vars, instead go to <strong className="text-white">Deployments → top deployment → ⋯ → Redeploy</strong> — env-var changes don&apos;t apply to an existing build.)
                    </p>
                    <Checklist
                        storageKey="setup:vercel:deploy"
                        items={[
                            {
                                id: "build-succeeded",
                                label: "Deploy finished with a successful build",
                                description: "Vercel shows Ready. A failed build usually means a leftover placeholder or a missing env var.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. Verify the live site renders Strapi content</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Open your Vercel URL. The home page should pull content from the live Strapi. If you see fallback placeholders, jump to the debug cheat-sheet in the README — the most common cause is a forgotten <code className="font-mono text-white">STRAPI_API_TOKEN</code> or a token from the wrong DB.
                    </p>
                    <Checklist
                        storageKey="setup:vercel:verify"
                        items={[
                            {
                                id: "renders-live",
                                label: "Live site renders real Strapi content (no fallbacks)",
                                description: "Real headings/images, not placeholder text or asterisks. Fallbacks = the frontend got zero data from Strapi.",
                            },
                        ]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="05"
                    heading="Phase 05 complete."
                    body="Frontend is live and reading from live Strapi. Next: wire the revalidation webhook so content edits update the live site without a redeploy."
                    nextHref="/setup/webhook"
                    nextLabel="Continue to Phase 06: Revalidation webhook"
                    checklistKeys={["setup:vercel:project", "setup:vercel:import", "setup:vercel:env", "setup:vercel:deploy", "setup:vercel:verify"]}
                    totalItems={6}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <AtomForHost media="volume">
                    <Link href="/setup/railway-media" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 04: Media
                    </Link>
                    </AtomForHost>
                    <AtomForHost media="spaces">
                    <Link href="/setup/digitalocean-spaces" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 04: Spaces
                    </Link>
                    </AtomForHost>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/webhook" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 06: Webhook <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
