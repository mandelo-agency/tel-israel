"use client";

// frontend/src/components/setup/SetupNav.tsx
//
// Shared navigation for setup guide pages. Gives every phase page a consistent
// way OUT — back to the setup overview, home, and (loudly) into the framework
// tour. Used both at the TOP (compact) and BOTTOM (full) of each page so a
// developer is never stuck deep in the guide with no escape to the fun stuff.

import { Link } from "@/i18n/navigation";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

/**
 * Top bar — compact row: back-to-overview (or home) on the left, a quiet
 * "See the framework" on the right. Sits in the hero.
 */
export function SetupNavTop() {
    return (
        <div className="flex w-full items-center justify-between">
            <Link
                href="/setup"
                data-bg="#0a0a0a"
                className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-white/40 transition-colors hover:text-white"
            >
                <ArrowLeft className="size-3" /> Back to setup
            </Link>
            <Link
                href="/fonts"
                data-bg="#000000"
                className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-widest text-amber-300/80 transition-colors hover:text-amber-300"
            >
                <Sparkles className="size-3" /> See the framework
            </Link>
        </div>
    );
}

/**
 * Bottom bar — fuller: home + back-to-overview on the left, and a LOUD amber
 * "See the cool stuff" CTA on the right (the tour is what sells, so it gets the
 * weight). Render this at the end of every phase page, above any prev/next.
 */
export function SetupNavBottom() {
    return (
        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
                <Link
                    href="/"
                    data-bg="#ffffff"
                    className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                    <Home className="size-4" /> Home
                </Link>
                <Link
                    href="/setup"
                    data-bg="#0a0a0a"
                    className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                    <ArrowLeft className="size-4" /> All phases
                </Link>
            </div>
            <Link
                href="/fonts"
                data-bg="#000000"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
            >
                <Sparkles className="size-4" /> See the cool stuff
            </Link>
        </div>
    );
}
