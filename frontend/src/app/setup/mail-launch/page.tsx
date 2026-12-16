// frontend/src/app/[locale]/setup/mail-launch/page.tsx
//
// Before live — Phase 12 (only with a contact form): the client's mail domain.
// Split from Phase 08 because the domain and DNS access usually aren't there
// during setup. Phase 08 (test sender) keeps working until this is done.
// src/actions/contact.ts sends with nodemailer over SMTP; Resend's SMTP relay
// fits that without code changes. Skip this phase when the site has no form.
// Until launch, Preview/Development send with Resend's test sender to
// <leeg>; Production gets the client's domain.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:mail:domain", "setup:mail:key", "setup:mail:env", "setup:mail:test"];

export default function SetupMailLaunch() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="mail-launch" />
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
                        <span className="text-base">✉️</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 12 · before live · ~15 min + DNS wait</span>
                    </span>
                    <h1 className="h1">Client mail domain.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Only for sites with a contact form. Do this once you have the client&apos;s domain and someone who can edit its DNS. Until then the test setup from Phase 08 keeps working. Ask for the DNS contact well before launch: changes often go through the client&apos;s IT and can take days.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Add and verify the client&apos;s domain</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Domains → Add Domain</strong>. Enter the client&apos;s domain (e.g. <code className="font-mono text-white">samenduurzaam.nl</code>) and pick the EU region (<strong className="text-white">Ireland</strong>), so mail data stays in the EU.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        Resend shows a few DNS records (DKIM, SPF, and an MX for bounces). Add them at whoever manages the client&apos;s DNS, exactly as shown, then click <strong className="text-white">Verify DNS Records</strong>. It can take from minutes to a few hours.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        If the domain has no DMARC record yet, add one too. Gmail and Outlook trust mail more with it:
                    </p>
                    <CopyCommand label="DNS · TXT record on _dmarc">{`v=DMARC1; p=none;`}</CopyCommand>
                    <Checklist
                        storageKey="setup:mail:domain"
                        items={[
                            { id: "domain-added", label: "Client domain added in the EU region" },
                            { id: "domain-verified", label: "DNS records added and the domain shows Verified" },
                        ]}
                    />
                    <Trap title="Don't remove the client's existing mail records">
                        The client probably already gets mail (Microsoft 365, Google). Resend&apos;s records sit on their own names (like <code className="font-mono">resend._domainkey</code> and <code className="font-mono">send</code>). Add them; never replace the root MX or an existing SPF record. If the root already has an SPF record, ask before changing it.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Create the production API key</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">API Keys → Create API Key</strong>. Name it after the client and environment (e.g. <code className="font-mono text-white">samenduurzaam-production</code>), permission <strong className="text-white">Sending access</strong>, domain: the one from step 1. Copy the key: Resend shows it only once. It is the SMTP password.
                    </p>
                    <Checklist
                        storageKey="setup:mail:key"
                        items={[{ id: "key-created", label: "Sending-only key for this domain created and saved in the password manager" }]}
                    />
                    <Trap title="One key per client">
                        A key limited to one domain can&apos;t send for another client. If it leaks, you revoke one client&apos;s key, not all of them.
                    </Trap>
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Set the Production SMTP variables on Vercel</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Vercel → your project → Settings → Environment Variables</strong>. Add the six SMTP vars again with <strong className="text-white">Environments = Production</strong> only. The Preview + Development test values from Phase 08 stay, so test deploys keep mailing us, not the client:
                    </p>
                    <CopyCommand label="Vercel env · Production">{`SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_USER=resend
SMTP_PASS=<the production key from step 2>
SMTP_FROM=<Site name> <noreply@client-domain.nl>
SMTP_TO=<the client's inbox for form mail>`}</CopyCommand>
                    <ul className="ml-4 list-disc space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/30">
                        <li><code className="font-mono text-white">SMTP_USER</code> is literally <code className="font-mono text-white">resend</code>.</li>
                        <li><code className="font-mono text-white">SMTP_FROM</code> must use the verified domain. The visitor&apos;s address goes in Reply-To automatically, so the client can just hit reply.</li>
                        <li>Mark <code className="font-mono text-white">SMTP_PASS</code> as <strong className="text-white">Sensitive</strong>.</li>
                        <li>The form also saves submissions in Strapi, which needs <code className="font-mono text-white">STRAPI_WRITE_TOKEN</code> (Phase 03 and 05).</li>
                    </ul>
                    <p className="text-sm leading-relaxed text-white/70">
                        Then <strong className="text-white">Deployments → top deployment → ⋯ → Redeploy</strong>: env changes don&apos;t apply to an existing build. Keep <code className="font-mono text-white">frontend/.env.local</code> on the test values.
                    </p>
                    <Checklist
                        storageKey="setup:mail:env"
                        items={[
                            { id: "vars-set", label: "Six SMTP vars set for Production only, SMTP_PASS Sensitive" },
                            { id: "redeployed", label: "Redeployed" },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">4. Send a live test</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Fill in the contact form on the live site with your own address. The mail should land in <code className="font-mono text-white">SMTP_TO</code> within a minute, not in spam. In Resend, <strong className="text-white">Emails</strong> shows it as <strong className="text-white">Delivered</strong>.
                    </p>
                    <Checklist
                        storageKey="setup:mail:test"
                        items={[{ id: "mail-received", label: "Test mail arrived in the inbox, and Reply goes to the visitor", description: "Nothing in Resend's Emails list? Check the Vercel function logs: usually a typo in SMTP_PASS or an unverified FROM domain." }]}
                    />
                </div>

                <PhaseComplete
                    phaseNumber="12"
                    heading="Phase 12 complete."
                    body="Live form mail goes out from the client's own domain; test deploys still mail us."
                    nextHref="/setup/seo"
                    nextLabel="Continue to Phase 13: SEO"
                    checklistKeys={CHECKLISTS}
                    totalItems={6}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/forms" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 11: Forms &amp; legal
                    </Link>
                    <Link href="/setup/seo" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 13: SEO <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
