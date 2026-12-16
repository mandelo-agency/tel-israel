import type { RefObject } from "react";
import type { NavigationData } from "@/components/organisms/Navigation/propTypes";

export type OrganismMobileMenuProps = {
    data: NavigationData;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Gets focus back when the menu closes (the "Menu" pill). */
    returnFocusRef?: RefObject<HTMLButtonElement | null>;
};
