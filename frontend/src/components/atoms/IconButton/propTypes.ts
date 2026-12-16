import type { ComponentPropsWithoutRef } from "react";
import type { IconName } from "../Icon/icons";

type Common = {
    icon: IconName;
    /** Required: the button has no visible text. */
    label: string;
    /** light = white disc · grey = #F4F6F8 disc · green = brand · ghost-inverse = 8% white on dark */
    variant?: "light" | "grey" | "green" | "ghost-inverse";
    /** sm 36 · md 44 · lg 48 px */
    size?: "sm" | "md" | "lg";
    className?: string;
};

export type AtomIconButtonProps =
    | (Common & { href: string; decorative?: undefined } & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">)
    | (Common & { href?: undefined; decorative?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">)
    /** Look only, inside a larger link (e.g. the arrow on a card): a hidden <span>, no own hover. */
    | (Omit<Common, "label"> & { decorative: true; href?: undefined; label?: undefined });
