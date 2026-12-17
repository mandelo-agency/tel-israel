// frontend/src/app/[locale]/setup/mail/page.tsx
//
// Setup guide — Phase 08 (optional): contact form mail via Resend.
// src/actions/contact.ts sends with nodemailer over SMTP; Resend's SMTP relay
// fits that without code changes. Skip this phase when the site has no form.
// This phase is the test setup only: Resend's test sender to
// <leeg>. The client's domain is Phase 12 (/setup/mail-launch, Before live),
// done before launch once the domain and DNS access are there.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { CopyCommand } from "@/components/setup/CopyCommand";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:mail:account", "setup:mail:test-setup"];

export default function SetupMail() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="mail" />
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
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 08 · optional · ~10 min</span>
                    </span>
                    <h1 className="h1">Contact form mail.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Only for sites with a contact form. The form sends a notification over SMTP; we use <strong className="text-white">Resend</strong> for that, on the shared Mandelo account. Here you set up the test sender, which needs no client data. The client&apos;s domain comes later, in Phase 12 (Before live). No form? Skip both.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Log in to Resend</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Log in at <strong className="text-white">resend.com</strong> with <code className="font-mono text-white">&lt;leeg&gt;</code> (login is in the password manager). All client domains live on this one account; don&apos;t create an account per client.
                    </p>
                    <Checklist
                        storageKey="setup:mail:account"
                        items={[{ id: "logged-in", label: "Logged in to Resend as <leeg>" }]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Test setup: no domain needed</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Resend&apos;s test sender <code className="font-mono text-white">onboarding@resend.dev</code> works without DNS, but only sends to the account&apos;s own address, <code className="font-mono text-white">&lt;leeg&gt;</code>. That&apos;s exactly what you want before launch: form mail never reaches the client, and no Mandelo domain is involved.
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">API Keys → Create API Key</strong>, name <code className="font-mono text-white">&lt;client&gt;-test</code>, permission <strong className="text-white">Sending access</strong>. Then in <strong className="text-white">Vercel → Settings → Environment Variables</strong>, give the six SMTP vars these values with <strong className="text-white">Environments = Preview + Development</strong> (not Production). Same values in <code className="font-mono text-white">frontend/.env.local</code> to test locally.
                    </p>
                    <CopyCommand label="Vercel env · Preview + Development">{`SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_USER=resend
SMTP_PASS=<the test key>
SMTP_FROM=Test <onboarding@resend.dev>
SMTP_TO=<leeg>`}</CopyCommand>
                    <p className="text-sm leading-relaxed text-white/70">
                        <strong className="text-white">Test the form.</strong> The contact form lives at <code className="font-mono text-white">/contact</code>.
                    </p>
                    <ol className="ml-4 list-decimal space-y-2 text-sm leading-relaxed text-white/70 marker:text-white/40">
                        <li><strong className="text-white">Locally:</strong> restart <code className="font-mono text-white">pnpm dev</code> after editing <code className="font-mono text-white">.env.local</code> (env vars are read at startup), then open <code className="font-mono text-white">http://localhost:&lt;port&gt;/contact</code>.</li>
                        <li><strong className="text-white">On Vercel Preview:</strong> push any branch and open <code className="font-mono text-white">&lt;preview-url&gt;/contact</code>.</li>
                        <li>Submit with your own name, email and a message.</li>
                        <li>Check: the mail &ldquo;New contact form submission from …&rdquo; is in <code className="font-mono text-white">&lt;leeg&gt;</code>; Reply goes to the address you filled in; <strong className="text-white">Resend → Emails</strong> shows Delivered; the entry is in Strapi under <strong className="text-white">Content Manager → Submission</strong>.</li>
                    </ol>
                    <Checklist
                        storageKey="setup:mail:test-setup"
                        items={[
                            { id: "test-key", label: "Test key created and saved in the password manager" },
                            { id: "test-vars", label: "SMTP vars set for Preview + Development, and a form test arrived in <leeg>" },
                        ]}
                    />
                    <Trap title="Form says sent, but no mail?">
                        The form saves to Strapi first, then mails. A missing or wrong <code className="font-mono">STRAPI_WRITE_TOKEN</code> (create on Submission) gives an error and no mail; on Vercel Preview it must be the live token, not <code className="font-mono">unset</code>. A mail failure is silent: the form still says sent because the lead is saved. Nothing in Resend → Emails? Check the <code className="font-mono">pnpm dev</code> terminal or the Vercel function logs for an SMTP error, usually a typo in <code className="font-mono">SMTP_PASS</code>.
                    </Trap>
                    <Trap title="Want a Mandelo sender instead?">
                        Use a subdomain like <code className="font-mono">dev.mandelo.nl</code>, never <code className="font-mono">mandelo.nl</code> itself: spam that comes in through a client form would hurt the reputation of our main domain.
                    </Trap>
                </div>


                <PhaseComplete
                    phaseNumber="08"
                    heading="Phase 08 complete."
                    body="The form mails our dev inbox through Resend. Before launch, once you have the client's domain and DNS access: Phase 12."
                    nextHref="/setup/content"
                    nextLabel="Continue to Before live: Phase 09 Content & CMS"
                    checklistKeys={CHECKLISTS}
                    totalItems={3}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/test" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 07: Acceptance test
                    </Link>
                    <Link href="/setup" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        All phases
                    </Link>
                    <Link href="/setup/content" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Before live: Phase 09 <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
