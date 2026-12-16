"use client";

// frontend/src/components/CornerNav.tsx
//
// THE shared top-left navigation for every guided page — both the framework
// tour (Home + "Steps") and the setup guide (Home + "Phases"). One component so
// the pill styling, dark/light adaptation, dropdown behaviour (close-on-click,
// no scroll-lock, no shadow, no focus ring) live in ONE place. Change here =
// change everywhere.
//
// USAGE:
//   <CornerNav menuLabel="Steps"  items={tourItems}  current={slug} dark />
//   <CornerNav menuLabel="Phases" items={setupItems} current={slug} dark
//             homeHref="/setup" homeLabel="Setup" />   // (optional overrides)
//
// `items` is a generic list of { href, number, label, bg } — the tour passes
// TOUR_STEPS mapped to it, setup passes SETUP_PHASES mapped to it. The dropdown
// marks `current` and each item carries its own data-bg for the page transition.
//
// `dark` controls the light/dark variant — pass the page's darkness (tour steps
// vary; setup pages are all dark). Same two colour branches as the Home pill in
// TourStep, kept identical so Home + the menu + the LocaleSwitcher read as one
// set on any background.

import { useState } from "react";
import { Home, List, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface CornerNavItem {
    /** Absolute app path, e.g. "/fonts" or "/setup/local". */
    href: string;
    /** Slug used to match `current` (the item's identity). */
    slug: string;
    /** Zero-padded order number shown muted ("01"…). */
    number: string;
    /** Item label. */
    label: string;
    /** The destination page's background hex, for the page-transition fade. */
    bg: string;
    /** Optional: this item is fully complete — shows an emerald check. */
    done?: boolean;
    /** Optional: started-but-not-done — shows a muted "n / m" count. */
    progressLabel?: string;
}

export function CornerNav({
    items,
    current,
    menuLabel,
    dark = true,
    homeHref = "/",
    homeBg = "#ffffff",
}: {
    items: CornerNavItem[];
    current: string;
    menuLabel: string;
    dark?: boolean;
    homeHref?: string;
    homeBg?: string;
}) {
    const [open, setOpen] = useState(false);

    // The ONE pill style, shared by Home + the menu trigger. Two variants only.
    const pill = dark
        ? "border-white/15 bg-white/5 text-white/60 hover:border-white/40 hover:text-white"
        : "border-neutral-200 bg-white/70 text-neutral-500 hover:border-neutral-400 hover:text-neutral-900";

    const menu = dark
        ? "border-white/15 bg-neutral-900/90 text-white"
        : "border-neutral-200 bg-white/90 text-neutral-900";

    const item = dark
        ? "text-white/70 focus:bg-white/10"
        : "text-neutral-600 focus:bg-neutral-100";

    const numIdle = dark ? "text-white/35" : "text-neutral-400";
    const numFocus = dark
        ? "group-focus/dropdown-menu-item:!text-white/50"
        : "group-focus/dropdown-menu-item:!text-neutral-500";
    const labelFocus = dark
        ? "group-focus/dropdown-menu-item:!text-white"
        : "group-focus/dropdown-menu-item:!text-neutral-900";
    const labelCurrent = dark ? "font-medium text-white" : "font-medium text-neutral-900";

    const pillBase =
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[0.7rem] uppercase tracking-widest backdrop-blur transition-colors outline-none focus:outline-none focus-visible:outline-none";

    return (
        <div className="fixed left-4 top-4 z-50 flex items-center gap-2 sm:left-6 sm:top-6">
            <Link href={homeHref} data-bg={homeBg} aria-label="Back to home" className={`${pillBase} ${pill}`}>
                <Home className="size-3.5" /> Home
            </Link>

            <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
                <DropdownMenuTrigger asChild>
                    <button type="button" aria-label={`Jump to a ${menuLabel.toLowerCase()}`} className={`${pillBase} ${pill}`}>
                        <List className="size-3.5" /> {menuLabel}
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                    align="start"
                    className={`max-h-[70vh] min-w-56 overflow-y-auto rounded-2xl border p-1.5 shadow-none ring-0 backdrop-blur ${menu}`}
                >
                    {items.map((it) => {
                        const isCurrent = it.slug === current;
                        return (
                            <DropdownMenuItem key={it.slug} asChild className={cn(`rounded-xl px-2.5 py-2`, it.done ? "data-[highlighted]:bg-white/10" : item)}>
                                <Link
                                    href={it.href}
                                    data-bg={it.bg}
                                    onClick={() => setOpen(false)}
                                    className="flex items-center justify-between gap-4"
                                >
                                    <span className="flex items-center gap-2.5">
                                        <span
                                            style={it.done ? { color: "#34d399" } : undefined}
                                            className={cn("font-mono text-[0.7rem]", !it.done && `${numIdle} ${numFocus}`)}
                                        >{it.number}</span>
                                        <span
                                            style={it.done ? { color: "#34d399" } : undefined}
                                            className={cn(!it.done && labelFocus, !it.done && (isCurrent ? labelCurrent : ""))}
                                        >{it.label}</span>
                                    </span>
                                    {it.done ? (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ stroke: "#34d399", flexShrink: 0 }} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    ) : it.progressLabel ? (
                                        <span className="shrink-0 font-mono text-[0.6rem] tabular-nums text-white/40">{it.progressLabel}</span>
                                    ) : isCurrent ? (
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ stroke: dark ? "#ffffff" : "#171717", flexShrink: 0 }} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    ) : null}
                                </Link>
                            </DropdownMenuItem>
                        );
                    })}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
