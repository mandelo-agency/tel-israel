import type { ComponentPropsWithoutRef } from "react";
import type { NavDropdownCard } from "@/components/organisms/Navigation/propTypes";

export type MoleculeNavCardProps = {
    card: NavDropdownCard;
    /** Product: cut-out image on a grey card (Installaties). Photo: full photo with a tag (Voor wie). */
    cardStyle: "Product" | "Photo";
    /** lg = desktop dropdown (300px cards) · sm = mobile menu (2 columns). */
    size?: "lg" | "sm";
    className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">;
