// frontend/src/app/[locale]/setup/digitalocean-spaces/page.tsx
//
// Setup guide — Phase 04: DigitalOcean Spaces. Used by both hosts (Railway can
// pick Spaces for media too); host-specific bits are wrapped in <AtomForHost>.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AtomForHost } from "@/components/atoms/ForHost/AtomForHost";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

export default function SetupDigitalOceanSpaces() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="digitalocean-spaces" />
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
                        <span className="text-base">🌊</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 04 · ~15 min</span>
                    </span>
                    <h1 className="h1">DigitalOcean Spaces.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Set up object storage for production media. Strapi&apos;s default upload provider is local-disk, which gets wiped on every deploy. Media lives on Spaces instead, with a CDN in front.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Create the Space</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">Storage → Spaces Object Storage → Create Bucket</strong>. Fill in the fields:
                    </p>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><strong className="text-white">Datacenter region</strong> — the region of your backend (Phase 02). For EU: <strong className="text-white">Amsterdam • Datacenter 3 • AMS3</strong>.</li>
                        <li><strong className="text-white">Storage type</strong> — <strong className="text-white">Standard Storage</strong>. Do not pick Cold Storage — it has no CDN support and the boilerplate requires CDN.</li>
                        <li><strong className="text-white">Enable CDN</strong> — tick this checkbox now. It’s on the creation screen — easier to enable here than hunting for it later.</li>
                        <li><strong className="text-white">Bucket name</strong> — something meaningful, e.g. <code className="font-mono text-white">acme</code>. Lowercase, dashes allowed. Cannot be changed after creation.</li>
                        <li><strong className="text-white">Select a project</strong> — assign it to your client project<AtomForHost host="railway"> (on Railway: create a DigitalOcean project for the client first if there is none)</AtomForHost>.</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Then click <strong className="text-white">Create a Spaces Bucket</strong> in the Summary panel on the right.
                    </p>
                    <Checklist
                        storageKey="setup:do-spaces:create"
                        items={[
                            {
                                id: "bucket-created",
                                label: "Bucket created in the right region with CDN enabled",
                                description: "Region matches Phase 02, Standard Storage, Enable CDN ticked, assigned to your project.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Create scoped access credentials</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">Storage → Spaces Object Storage</strong> and click the <strong className="text-white">Access Keys</strong> tab at the top (it&apos;s a tab on the Spaces page, NOT inside your bucket). Click <strong className="text-white">Create Access Key</strong>. In the dialog:
                    </p>
                    <ol className="ml-4 list-decimal space-y-3 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li>Leave <strong className="text-white">Limited Access</strong> selected (the default) — this scopes the key to one bucket instead of your whole account.</li>
                        <li>In the <strong className="text-white">Buckets</strong> list, tick the checkbox next to <strong className="text-white">your bucket</strong>. A <strong className="text-white">Permissions</strong> control appears on that row — set it to <strong className="text-white">Read / Write / Delete</strong> (all three).</li>
                        <li>Under <strong className="text-white">Give this access key a name</strong>, replace the auto-filled <code className="font-mono text-white">key-…</code> with something meaningful, e.g. <code className="font-mono text-white">acme-backend</code>.</li>
                        <li>Click <strong className="text-white">Create Access Key</strong>.</li>
                    </ol>
                    <p className="text-sm leading-relaxed text-white/70">
                        DO now shows the <strong className="text-white">Access Key</strong> and <strong className="text-white">Secret Key</strong>. Copy <strong className="text-white">both</strong> somewhere safe right now — the Secret is only shown once and can&apos;t be retrieved later (you&apos;d have to delete the key and make a new one).
                    </p>
                    <Checklist
                        storageKey="setup:do-spaces:keys"
                        items={[
                            {
                                id: "keys-copied",
                                label: "Access Key + Secret Key created and copied",
                                description: "Scoped to this bucket, Read/Write/Delete. Both values saved somewhere safe — the Secret is shown only once.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Build your 6 Spaces env vars</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Every value comes from one place plus your two keys. Go to <strong className="text-white">Storage → Spaces Object Storage</strong>, click your bucket, and look at the top-right corner. There&apos;s a dropdown with two options — <strong className="text-white">Origin Endpoint</strong> and <strong className="text-white">CDN Endpoint</strong> — and a URL box next to it.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Both URLs include your bucket name</strong> (e.g. <code className="font-mono text-white">https://acme.ams3.digitaloceanspaces.com</code>). That&apos;s normal. Here&apos;s exactly what each one is for:
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="flex flex-col gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.05] p-4">
                            <span className="font-mono text-[0.7rem] uppercase tracking-widest text-emerald-300">CDN Endpoint → use as-is</span>
                            <p className="text-sm leading-relaxed text-white/70">Switch the dropdown to <strong className="text-white">CDN Endpoint</strong>, copy the URL, and paste it straight into <code className="font-mono text-white">DO_SPACE_CDN</code>. No edits. It&apos;s the one with <code className="font-mono text-white">.cdn.</code> in it.</p>
                            <code className="mt-1 block break-all rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-emerald-200">https://acme.ams3.cdn.digitaloceanspaces.com</code>
                        </div>
                        <div className="flex flex-col gap-2 rounded-2xl border border-rose-500/40 bg-rose-500/[0.05] p-4">
                            <span className="font-mono text-[0.7rem] uppercase tracking-widest text-rose-300">Origin Endpoint → delete the bucket</span>
                            <p className="text-sm leading-relaxed text-white/70">Switch to <strong className="text-white">Origin Endpoint</strong>. Its URL also starts with your bucket, but <code className="font-mono text-white">DO_SPACE_ENDPOINT</code> must be region-only — <strong className="text-white">delete the <code className="font-mono text-white">acme.</code> prefix</strong>:</p>
                            <code className="mt-1 block break-all rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-white/40"><span className="text-rose-400 line-through">acme.</span>ams3.digitaloceanspaces.com</code>
                            <code className="block break-all rounded-lg bg-black/30 px-3 py-2 font-mono text-xs text-emerald-200">https://ams3.digitaloceanspaces.com</code>
                        </div>
                    </div>
                    <p className="text-sm leading-relaxed text-white/70">
                        Your <strong className="text-white">region</strong> (<code className="font-mono text-white">ams3</code>) and <strong className="text-white">bucket name</strong> (<code className="font-mono text-white">acme</code>) are just the two parts of that URL — read them straight off it. Copy the block below, then fill in your region, bucket, and the two keys from step 2:
                    </p>
                    <CopyCommand label="Spaces env vars — replace region, bucket, and keys">{`DO_SPACE_ENDPOINT=https://<region>.digitaloceanspaces.com
DO_SPACE_CDN=https://<bucket>.<region>.cdn.digitaloceanspaces.com
DO_SPACE_REGION=<region>
DO_SPACE_BUCKET=<bucket>
DO_SPACE_ACCESS_KEY=<access key from step 2>
DO_SPACE_SECRET_KEY=<secret key from step 2>`}</CopyCommand>
                    <Trap title="ENDPOINT must be REGIONAL, WITHOUT the bucket">
                        Note <code className="font-mono">DO_SPACE_ENDPOINT</code> is <strong className="text-white">region only</strong> (<code className="font-mono">https://fra1.digitaloceanspaces.com</code>) — it does NOT contain the bucket, even though the Endpoint string you read it from does. The bucket belongs in <code className="font-mono">DO_SPACE_CDN</code> only. Pasting the full bucket-prefixed endpoint into ENDPOINT double-prefixes and breaks every upload.
                    </Trap>
                    <Checklist
                        storageKey="setup:do-spaces:vars"
                        items={[
                            {
                                id: "vars-filled",
                                label: "All 6 vars filled in with real region, bucket, and keys",
                                description: "No <region>, <bucket>, or <...from step 2> placeholders left anywhere.",
                            },
                            {
                                id: "endpoint-regional",
                                label: "DO_SPACE_ENDPOINT is region-only (no bucket)",
                                description: "https://fra1.digitaloceanspaces.com — the bucket appears in DO_SPACE_CDN only.",
                            },
                        ]}
                    />
                </div>

                <AtomForHost host="railway">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Paste them onto the LIVE backend</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        In Railway, open the <strong className="text-white">strapi</strong> service → <strong className="text-white">Variables → Raw Editor</strong>, add your filled-in block and <strong className="text-white">Update Variables</strong>. Then open <code className="font-mono text-white">DO_SPACE_ACCESS_KEY</code> and <code className="font-mono text-white">DO_SPACE_SECRET_KEY</code> (⋯ menu) and <strong className="text-white">Seal</strong> them. Click <strong className="text-white">Deploy</strong> to apply.
                    </p>
                    <Checklist
                        storageKey="setup:do-spaces:paste"
                        items={[
                            { id: "vars-pasted", label: "6 vars added to the strapi service's Variables" },
                            { id: "keys-encrypted", label: "DO_SPACE_ACCESS_KEY + DO_SPACE_SECRET_KEY sealed", description: "Sealed values can't be read back in the dashboard. Keep them in your password manager." },
                            { id: "redeployed", label: "Deployed and the service is Active again", description: "Strapi switches to Spaces as soon as DO_SPACE_BUCKET is set." },
                        ]}
                    />
                </div>

                </AtomForHost>
                <AtomForHost host="digitalocean">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Paste them onto the LIVE backend</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to <strong className="text-white">DigitalOcean → Apps → your backend app → Settings</strong>. Select the <strong className="text-white">App tile</strong> on the left (NOT the Web Service component — these are app-wide config, same place as PORT and HOST). Scroll to <strong className="text-white">App-Level Environment Variables → Edit → Add from .env</strong>, paste your filled-in block, and Save. Mark <code className="font-mono text-white">DO_SPACE_ACCESS_KEY</code> and <code className="font-mono text-white">DO_SPACE_SECRET_KEY</code> as <strong className="text-white">Encrypted</strong>. Saving triggers a redeploy.
                    </p>
                    <Checklist
                        storageKey="setup:do-spaces:paste"
                        items={[
                            {
                                id: "vars-pasted",
                                label: "6 vars added to App-Level Environment Variables",
                                description: "App tile selected (not the Web Service component), same place as PORT and HOST.",
                            },
                            {
                                id: "keys-encrypted",
                                label: "DO_SPACE_ACCESS_KEY + DO_SPACE_SECRET_KEY marked Encrypted",
                                description: "Click each row, tick Encrypt — same as the Phase 03 secrets.",
                            },
                            {
                                id: "redeployed",
                                label: "Saved and redeploy finished",
                                description: "Saving triggers a redeploy. Wait for the app to go Healthy again before testing.",
                            },
                        ]}
                    />
                </div>
                </AtomForHost>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">5. Set the Next.js media host</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <code className="font-mono text-white">next/image</code> needs the CDN hostname in its <code className="font-mono text-white">remotePatterns</code>. Add to <code className="font-mono text-white">frontend/.env.local</code> (we&apos;ll also add it to Vercel in Phase 05):
                    </p>
                    <CopyCommand label="frontend/.env.local">{`NEXT_PUBLIC_MEDIA_HOST=<bucket>.<region>.cdn.digitaloceanspaces.com`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">Hostname only, no protocol.</p>
                    <Checklist
                        storageKey="setup:do-spaces:media-host"
                        items={[
                            {
                                id: "media-host-set",
                                label: "NEXT_PUBLIC_MEDIA_HOST added to frontend/.env.local",
                                description: "Hostname only (no https://), e.g. acme.fra1.cdn.digitaloceanspaces.com. Goes into Vercel too in Phase 05.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">6. Allow the bucket to be read in the browser (CORS)</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Without this, uploads succeed but thumbnails show blank in the Strapi Media Library and the browser console logs a <code className="font-mono text-white">CORS error</code> — the browser is blocking the cross-origin image request. Fix it on the bucket:
                    </p>
                    <ol className="ml-4 list-decimal space-y-3 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li>Go to <strong className="text-white">Storage → Spaces Object Storage → your bucket → Settings</strong>. Scroll to <strong className="text-white">CORS Configurations</strong> and click <strong className="text-white">Add</strong>.</li>
                        <li><strong className="text-white">Origin</strong> — enter <code className="font-mono text-white">*</code> (allows any origin to read media). Tighten to your exact frontend + admin domains later if you want; <code className="font-mono text-white">*</code> is fine to start.</li>
                        <li><strong className="text-white">Allowed Methods</strong> — tick <strong className="text-white">GET</strong> and <strong className="text-white">HEAD</strong>. That&apos;s all that&apos;s needed to display media (uploads happen server-side via the S3 API, not the browser, so no PUT/POST here).</li>
                        <li><strong className="text-white">Allowed Headers</strong> — click <strong className="text-white">Add Header</strong> and enter <code className="font-mono text-white">*</code>.</li>
                        <li><strong className="text-white">Access Control Max Age</strong> — <code className="font-mono text-white">5</code>.</li>
                        <li>Click <strong className="text-white">Save CORS Configuration</strong>.</li>
                        <li><strong className="text-white">Purge the CDN cache</strong> — REQUIRED, do not skip. On the same <strong className="text-white">Settings</strong> page, scroll to the <strong className="text-white">CDN (Content Delivery Network)</strong> section and click <strong className="text-white">Purge Cache</strong> → purge the whole bucket. Wait ~30 seconds, then hard-refresh.</li>
                    </ol>
                    <Trap title="You MUST purge the CDN cache after saving CORS — or it still fails">
                        DigitalOcean&apos;s CDN edge servers cache responses that were served <strong className="text-white">before</strong> you added the CORS rule — and those cached copies have no CORS headers. So right after saving CORS, images can STILL fail (blank thumbnail / red <code className="font-mono">CORS error</code> in the console) even though the rule is correct. Purging forces the edge to refetch with the new headers. This is the single most common &quot;I set CORS but it&apos;s still broken&quot; trap.
                    </Trap>
                    <Checklist
                        storageKey="setup:do-spaces:cors"
                        items={[
                            {
                                id: "cors-added",
                                label: "CORS rule added (Origin *, GET + HEAD, Headers *)",
                                description: "Bucket → Settings → CORS Configurations → Add. Without it, Media Library thumbnails stay blank with a console CORS error.",
                            },
                            {
                                id: "cdn-purged",
                                label: "CDN cache purged after saving CORS",
                                description: "Settings → CDN (Content Delivery Network) → Purge Cache → whole bucket. Required — without it the edge keeps serving the old no-CORS response and images still fail.",
                            },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">7. Confirm + verify with a test upload</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Go to your LIVE Strapi admin → Media Library → upload a test image. Then check each item below.
                    </p>
                    <Checklist
                        storageKey="setup:do-spaces:done"
                        items={[
                            { id: "upload-works", label: "Test upload appears with a CDN URL", description: "File URL should end in your .cdn.digitaloceanspaces.com host. Thumbnails may flash blank for a few seconds while the CDN warms — refresh." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">8. (Optional) Mirror Spaces vars locally</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Rare — only if you want a local Strapi to also upload to Spaces instead of local-disk. Paste the same 6 vars into <code className="font-mono text-white">backend/.env</code>. If <code className="font-mono text-white">DO_SPACE_BUCKET</code> is unset locally, the upload provider falls back to local-disk — which is what most projects want for dev. Skip this step unless you have a specific reason.
                    </p>
                </div>

                <PhaseComplete
                    phaseNumber="04"
                    heading="Phase 04 complete."
                    body="Media is on Spaces with CDN. Next: get the Next.js frontend deployed on Vercel."
                    nextHref="/setup/vercel"
                    nextLabel="Continue to Phase 05: Vercel"
                    checklistKeys={["setup:do-spaces:create", "setup:do-spaces:keys", "setup:do-spaces:vars", "setup:do-spaces:paste", "setup:do-spaces:media-host", "setup:do-spaces:cors", "setup:do-spaces:done"]}
                    totalItems={11}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <AtomForHost host="railway">
                    <Link href="/setup/railway-app" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 03: Strapi service
                    </Link>
                    </AtomForHost>
                    <AtomForHost host="digitalocean">
                    <Link href="/setup/digitalocean-app" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 03: App Platform
                    </Link>
                    </AtomForHost>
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
