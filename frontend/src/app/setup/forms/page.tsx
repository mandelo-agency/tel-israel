// frontend/src/app/[locale]/setup/forms/page.tsx
//
// Before live — Phase 11: forms, legal pages and cookies. From the Mandelo
// "Checklist 2.0" (form rows in Technisch, legal + cookie rows in SEO & infra).
// The contact form already has a honeypot (components/ContactForm.tsx +
// actions/contact.ts); a privacy checkbox is not built in.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checklist } from "@/components/setup/Checklist";
import { PhaseComplete } from "@/components/setup/PhaseComplete";
import { Trap } from "@/components/setup/Trap";
import { OrganismSetupCornerNav } from "@/components/organisms/SetupCornerNav/OrganismSetupCornerNav";

const CHECKLISTS = ["setup:live:forms", "setup:live:legal", "setup:live:cookies"];

export default function SetupForms() {
    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <OrganismSetupCornerNav current="forms" />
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
                        <span className="text-base">📝</span>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">Phase 11 · before live</span>
                    </span>
                    <h1 className="h1">Forms &amp; legal.</h1>
                    <p className="max-w-xl text-base leading-relaxed text-white/70">
                        Forms that look right, keep spam out and ask for consent, plus the pages the law expects. Ask the client for the privacy statement and terms early: they write them, we add them.
                    </p>
                </div>
            </section>

            <div className="container flex justify-center pb-16">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            <section className="mx-auto flex max-w-3xl flex-col gap-14 px-4 pt-0 pb-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">1. Forms</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Submit every form empty, with a wrong email, and correctly. The contact form already drops bots with a hidden honeypot field. If spam still gets through after launch, add Cloudflare Turnstile.
                    </p>
                    <Checklist
                        storageKey="setup:live:forms"
                        items={[
                            { id: "form-styling", label: "Form styling done: fields, focus, errors, success message" },
                            { id: "bot-protection", label: "Bot protection on every form: spam is blocked, real submissions come through" },
                            { id: "privacy-checkbox", label: "Privacy (AVG) checkbox on every form, linking to the privacy statement", description: "Not built in: add it to the form and require it in the server action." },
                            { id: "target-email", label: "Each form mails the right inbox", description: "SMTP_TO on Production is set in Phase 12." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">2. Legal pages</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        Add both as pages in Strapi and link them in the footer.
                    </p>
                    <Checklist
                        storageKey="setup:live:legal"
                        items={[
                            { id: "privacy", label: "Privacy statement delivered by the client and on the site" },
                            { id: "terms", label: "Terms and conditions delivered by the client and on the site", description: "Only if the client has them; not every site needs them." },
                        ]}
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-medium">3. Cookies</h2>
                    <p className="text-sm leading-relaxed text-white/70">
                        A consent banner is needed once the site sets tracking or marketing cookies (Google Analytics with ads features, Meta Pixel, YouTube embeds). Cookieless analytics like Vercel Analytics or Plausible need none.
                    </p>
                    <Checklist
                        storageKey="setup:live:cookies"
                        items={[{ id: "cookie-consent", label: "Cookie consent added, or confirmed not needed", description: "Tracking scripts load only after consent." }]}
                    />
                    <Trap title="A banner that loads scripts before consent doesn't count">
                        Open the site in a private window, don&apos;t click the banner, and check DevTools → Application → Cookies. No tracking cookies should be there yet.
                    </Trap>
                </div>

                <PhaseComplete
                    phaseNumber="11"
                    heading="Phase 11 complete."
                    body="Forms work, and the site meets the privacy basics."
                    nextHref="/setup/mail-launch"
                    nextLabel="Continue to Phase 12: Client mail domain"
                    checklistKeys={CHECKLISTS}
                    totalItems={7}
                />

                <div className="flex items-center justify-between border-t border-white/10 pt-8">
                    <Link href="/setup/design" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        <ArrowLeft className="size-4" /> Phase 10: Design details
                    </Link>
                    <Link href="/setup/mail-launch" data-bg="#0a0a0a" className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white">
                        Phase 12: Client mail domain <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
