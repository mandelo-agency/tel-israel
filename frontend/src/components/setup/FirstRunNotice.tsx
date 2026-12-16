"use client";

// frontend/src/components/setup/FirstRunNotice.tsx
//
// Dev-only onboarding callout. Renders ONLY when the home page got no content
// from Strapi (page === null — i.e. the 403/no-permissions OR no-published-home
// state a fresh clone starts in). Points at the Next.js dev badge (bottom-left),
// explains that the red badge + the terminal 403s are EXPECTED at this point,
// and links to the exact fix in the setup guide.
//
// WHY IT EXISTS: on first `npm run dev`, a developer lands on the homepage, sees
// a red "Issues" badge + scary ❌ 403 lines in the terminal, and nothing tells
// them that's normal-before-setup. Silence reads as "broken." This turns that
// anxiety into "ah, expected — here's the next step."
//
// SELF-DISMISSING: it's driven by the same `page === null` signal the homepage
// uses to render its placeholder. The moment Strapi returns a real published
// home Page (permissions granted + content published), this stops rendering.
// Nothing to click, nothing to remember.
//
// NEVER IN PRODUCTION: the parent only mounts this when NODE_ENV !== production
// AND page === null. A real visitor to a deployed site never sees it.
//
// REMOVING IT: when you replace this placeholder homepage with the real project
// homepage, delete this component + its single <FirstRunNotice /> line in
// app/[locale]/page.tsx. It's intentionally isolated so cleanup is one deletion.

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function FirstRunNotice() {
    // Mount-gate so the fixed overlay doesn't flash during hydration, and so a
    // developer who actively dismisses it this session stays dismissed.
    const [dismissed, setDismissed] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted || dismissed) return null;

    return (
        <div className="pointer-events-none fixed bottom-20 left-4 z-[60] sm:bottom-24 sm:left-6">
            <aside className="pointer-events-auto relative max-w-sm rounded-2xl border border-amber-400/30 bg-neutral-900/95 p-5 pr-10 text-sm leading-relaxed text-white/80 shadow-2xl backdrop-blur">
                {/* curved arrow pointing down-left toward the Next dev badge in the corner */}
                <svg
                    className="absolute -bottom-9 left-3 hidden h-10 w-10 text-amber-400/70 sm:block"
                    viewBox="0 0 48 48"
                    fill="none"
                    aria-hidden
                >
                    <path
                        d="M30 6C30 20 22 30 10 36"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="1 5"
                    />
                    <path
                        d="M10 36l10-1M10 36l2-10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

                <button
                    type="button"
                    onClick={() => setDismissed(true)}
                    aria-label="Dismiss"
                    className="absolute right-3 top-3 text-white/40 transition-colors hover:text-white"
                >
                    <X className="size-4" />
                </button>

                <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-widest text-amber-300">
                    First run · expected
                </p>
                <p className="mb-3 text-white/85">
                    Seeing the red badge bottom-left and <code className="rounded bg-white/10 px-1 font-mono text-[0.8em]">403</code> lines in your terminal? That&apos;s normal right now — Strapi hasn&apos;t been given read permissions yet, so this page is showing placeholder content.
                </p>
                <p className="mb-4 text-white/65">
                    Grant the Public role <code className="rounded bg-white/10 px-1 font-mono text-[0.8em]">find</code> + <code className="rounded bg-white/10 px-1 font-mono text-[0.8em]">findOne</code> and publish a home page — the badge, the 403s, and this note all clear on their own.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                    <Link
                        href="/fonts"
                        data-bg="#000000"
                        className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-amber-300"
                    >
                        See the cool stuff →
                    </Link>
                    <Link
                        href="/setup/local"
                        data-bg="#0a0a0a"
                        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/40 hover:text-white"
                    >
                        Fix it now
                    </Link>
                </div>
            </aside>
        </div>
    );
}
