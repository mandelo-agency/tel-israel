import type { SharedLink } from "@/components/organisms/Navigation/propTypes";
import type { StrapiMedia } from "@/lib/strapi";

/** shared.link: same shape as the navigation uses. */
export type FooterLink = SharedLink;

export type FooterSocialLink = {
    id: number;
    platform: "facebook" | "linkedin" | "instagram" | "youtube" | "x";
    url: string;
};

export type FooterLinkColumn = {
    id: number;
    heading: string;
    links: FooterLink[];
};

export type FooterVacancyCard = {
    image: StrapiMedia;
    title: string;
    link: FooterLink;
};

/** The `footer` single type, as returned by getFooter(). */
export type FooterData = {
    logo?: StrapiMedia | null;
    address?: string | null;
    phone?: string | null;
    email?: string | null;
    socialLinks?: FooterSocialLink[];
    linkColumns?: FooterLinkColumn[];
    vacancyCard?: FooterVacancyCard | null;
    certificationLogos?: StrapiMedia[] | null;
    copyrightName?: string | null;
    legalLinks?: FooterLink[];
};
