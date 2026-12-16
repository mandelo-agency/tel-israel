import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { IconName } from "../Icon/icons";

export type AtomLinkProps = {
    href: string;
    /** cta = green line draws in · nav = green bar under (also for aria-current) · subtle = thin line in text colour (footer) · pill = grey pill pops in (navigation bar) */
    variant?: "cta" | "nav" | "subtle" | "pill";
    /** Optional trailing icon that nudges right on hover. */
    icon?: IconName;
    disabled?: boolean;
    children: ReactNode;
    className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">;
