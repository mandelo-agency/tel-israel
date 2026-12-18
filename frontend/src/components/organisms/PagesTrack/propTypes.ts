import type { ReactNode } from "react";

export type PageItem = {
    image: string;
    alt: string;
};

export type OrganismPagesTrackProps = {
    pages: readonly PageItem[];
    /** Koptekst die boven de track blijft staan terwijl hij vastzit. */
    header: ReactNode;
};
