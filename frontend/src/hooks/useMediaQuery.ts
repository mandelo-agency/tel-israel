"use client";

import { useSyncExternalStore } from "react";

/**
 * Leest een media query en blijft meelopen als die verandert (bijvoorbeeld de voorkeur voor minder beweging).
 * Op de server is de waarde `false`; het volgende render-moment levert de echte waarde.
 */
export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        (onChange) => {
            const list = window.matchMedia(query);
            list.addEventListener("change", onChange);
            return () => list.removeEventListener("change", onChange);
        },
        () => window.matchMedia(query).matches,
        () => false,
    );
}
