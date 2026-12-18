import type { ReactNode } from "react";

export type SpecItem = { label: string; value: string };

export type SpecPrices = { hardcover: number; softcover: number; shipping: number };

export type OrganismSpecTableProps = {
    header: ReactNode;
    specs: readonly SpecItem[];
    prices: SpecPrices;
    coverImage: string;
    coverAlt: string;
    /** Anker naar het bestelformulier, bijvoorbeeld "#bestellen". */
    orderHref: string;
};
