"use client";

// frontend/src/components/TourCornerNav.tsx
//
// Tour's top-left nav: Home + a "Steps" dropdown of all tour steps. Thin
// adapter over the shared <CornerNav> — maps TOUR_STEPS to the generic item
// shape. All styling/behaviour lives in CornerNav (one place to change).

import { CornerNav } from "@/components/CornerNav";
import { TOUR_STEPS } from "@/lib/tour-steps";

export function TourCornerNav({ current, dark = true }: { current: string; dark?: boolean }) {
    const items = TOUR_STEPS.map((s) => ({
        href: `/${s.slug}`,
        slug: s.slug,
        number: String(s.step).padStart(2, "0"),
        label: s.label,
        bg: s.bg,
    }));
    return <CornerNav items={items} current={current} menuLabel="Steps" dark={dark} />;
}
