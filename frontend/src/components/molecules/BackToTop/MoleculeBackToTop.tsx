"use client";

import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { useLenis } from "@/components/providers/LenisProvider";
import { getScrollToTop } from "@/lib/anchor-scroll";
import { cn } from "@/lib/utils";
import type { MoleculeBackToTopProps } from "./propTypes";

/** Green round button that scrolls the page to the top. The arrow points up, so its hover roll runs upward. */
export function MoleculeBackToTop({ label = "Naar boven", className }: MoleculeBackToTopProps) {
    const lenis = useLenis();

    return (
        <AtomIconButton
            icon="arrow-right"
            label={label}
            variant="green"
            size="lg"
            className={cn("-rotate-90", className)}
            onClick={() => (lenis ? lenis.scrollTo(0, getScrollToTop()) : window.scrollTo({ top: 0, behavior: "smooth" }))}
        />
    );
}
