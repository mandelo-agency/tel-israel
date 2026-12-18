import type { ReactNode } from "react";

export type MoleculeRevealProps = {
    /** Richting van de clip-path reveal: van onder naar boven, van links, of van rechts. */
    from?: "bottom" | "left" | "right";
    /** Vertraging in seconden, bijvoorbeeld om elementen na elkaar te laten komen. */
    delay?: number;
    as?: "div" | "figure";
    className?: string;
    children: ReactNode;
};
