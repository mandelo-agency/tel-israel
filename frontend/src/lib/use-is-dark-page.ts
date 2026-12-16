"use client";

// frontend/src/lib/use-is-dark-page.ts
//
// Tells a GLOBAL chrome component (one that lives in the Header/layout, not in a
// page) whether the CURRENT page is dark or light — so it can adapt its styling
// the same way the in-page Home/Steps pills do via `step.dark`.
//
// WHY THIS EXISTS: the Home + Steps pills know their page's darkness because
// TourStep passes them `step.dark`. The LocaleSwitcher lives in the global
// Header and has no `step`, so it can't. But every page declares its background
// on its root via `data-bg="#hex"` (the page-transition contract). This hook
// reads that hex, computes its luminance, and returns `isDark`. The switcher
// then flips light/dark exactly like the Home pill — truly readable on both
// backgrounds, no hardcoded colour.
//
// It re-reads on pathname change (new page = new data-bg) and once more on the
// next frame (the transition may swap the bg slightly after navigation).

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Parse a #rrggbb / #rgb hex to perceived luminance 0..1. Non-hex → treated as light. */
function hexLuminance(hex: string | null | undefined): number {
    if (!hex) return 1;
    let h = hex.trim().replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    if (h.length !== 6) return 1;
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    // Rec. 601 luma — good enough for a dark/light decision.
    return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function useIsDarkPage(): boolean {
    const pathname = usePathname();
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const read = () => {
            // The current page's root declares its colour via data-bg. Fall back to
            // the body's computed/inline bg (the transition writes the page colour
            // there) if no data-bg element is mounted yet.
            const el = document.querySelector("[data-bg]");
            const hex = el?.getAttribute("data-bg") ?? document.body.style.backgroundColor;
            setIsDark(hexLuminance(hex) < 0.5);
        };
        read();
        // Re-read after the transition settles (bg can swap a frame later).
        const id = requestAnimationFrame(read);
        return () => cancelAnimationFrame(id);
    }, [pathname]);

    return isDark;
}
