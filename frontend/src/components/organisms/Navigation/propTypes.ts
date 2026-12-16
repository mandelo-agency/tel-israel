import type { StrapiMedia } from "@/lib/strapi";

/** CMS shapes of the Navigation single type (api::navigation.navigation), as the frontend uses them. */

/** shared.link: reusable label + url. */
export type SharedLink = {
    id: number;
    label: string;
    url: string;
    openInNewTab?: boolean | null;
};

export type NavDropdownCard = {
    id: number;
    /** May contain "\n": a new line the editor typed. */
    title: string;
    url: string;
    tag?: string | null;
    image: StrapiMedia | null;
};

export type NavDropdown = {
    __component: "navigation.dropdown";
    id: number;
    label: string;
    cardStyle: "Product" | "Photo";
    cards: NavDropdownCard[];
};

export type NavLinkItem = SharedLink & { __component: "shared.link" };

export type NavItem = NavDropdown | NavLinkItem;

export type NavigationData = {
    logo: StrapiMedia | null;
    items: NavItem[];
    secondaryButton: SharedLink | null;
    primaryButton: SharedLink | null;
};

export type OrganismNavigationClientProps = {
    data: NavigationData;
};
