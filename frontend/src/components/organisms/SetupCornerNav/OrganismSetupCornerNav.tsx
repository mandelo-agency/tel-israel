"use client";

// frontend/src/components/organisms/SetupCornerNav/OrganismSetupCornerNav.tsx
//
// Setup guide's top-left nav: Home + a "Phases" dropdown of the setup phases
// for the picked CMS host and media storage (see lib/setup-host.ts).
// Thin adapter over the shared <CornerNav> — maps SETUP_PHASES to the generic
// item shape, AND layers in live progress: each phase shows an emerald check
// when complete, or an "n / m" count when started. Progress reads the SAME
// namespaced localStorage the /setup cards use (countDoneItems), so the
// dropdown and the cards always agree.
//
// All styling/behaviour lives in CornerNav (one place to change). Setup phase
// pages are all dark (#0a0a0a), so dark defaults true; each item's destination
// bg is #0a0a0a for the transition.
//
// WHY re-read on mount: localStorage is browser-only and same-tab writes don't
// fire `storage` events. Navigating between phases remounts this nav, so the
// progress marks refresh each time you land on a new phase — same approach as
// PhaseCard.

import { useEffect, useMemo, useState } from "react";
import { CornerNav } from "@/components/CornerNav";
import { phasesFor } from "@/lib/setup-phases";
import { useSetupHost, useSetupMedia } from "@/lib/setup-host";
import { countDoneItems } from "@/lib/setup-storage";
import type { OrganismSetupCornerNavProps } from "./propTypes";

export function OrganismSetupCornerNav({ current, dark = true }: OrganismSetupCornerNavProps) {
    const host = useSetupHost();
    const media = useSetupMedia();
    const phases = useMemo(() => phasesFor(host, media), [host, media]);
    // done[slug] = count of ticked items for that phase. Computed client-side
    // after mount (0 everywhere during SSR / first paint, then fills in).
    const [doneBySlug, setDoneBySlug] = useState<Record<string, number>>({});

    useEffect(() => {
        const next: Record<string, number> = {};
        for (const p of phases) next[p.slug] = countDoneItems(p.checklistKeys);
        setDoneBySlug(next);
    }, [phases]);

    const items = phases.map((p) => {
        const done = doneBySlug[p.slug] ?? 0;
        const isComplete = p.totalItems > 0 && done >= p.totalItems;
        const isStarted = done > 0 && !isComplete;
        return {
            href: `/setup/${p.slug}`,
            slug: p.slug,
            number: p.number,
            label: p.title,
            bg: "#0a0a0a",
            done: isComplete,
            progressLabel: isStarted ? `${done} / ${p.totalItems}` : undefined,
        };
    });

    return <CornerNav items={items} current={current} menuLabel="Phases" dark={dark} />;
}
