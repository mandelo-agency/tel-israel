import type { ComponentPropsWithoutRef, ComponentPropsWithRef, ReactNode } from "react";

type Common = {
    /** primary = green fill · secondary = outline on light · inverse = outline on dark · forest = dark-green pill */
    variant?: "primary" | "secondary" | "inverse" | "forest";
    /** md = 48px (nav, cards) · lg = 56px, min 184px wide (hero, section CTAs) */
    size?: "md" | "lg";
    /** Trailing badge or icon (e.g. a count or an AtomIcon in a circle). */
    end?: ReactNode;
    children: ReactNode;
    className?: string;
};

export type AtomButtonProps =
    | (Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">)
    /** A <button> takes a ref (React 19: a plain prop, spread onto the element). */
    | (Common & { href?: undefined } & Omit<ComponentPropsWithRef<"button">, "children" | "className">);
