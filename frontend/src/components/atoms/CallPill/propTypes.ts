import type { ComponentPropsWithoutRef } from "react";

export type AtomCallPillProps = {
    /** `tel:` link, e.g. "tel:<leeg>". */
    href: string;
    label: string;
    className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">;
