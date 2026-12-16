import type { StrapiMedia } from "@/lib/strapi";

/** The `call-button` single type as the frontend reads it (Dutch only). */
export type CallButtonData = {
    enabled: boolean;
    label: string;
    /** International format without spaces, e.g. "<leeg>". */
    phoneNumber: string;
    avatar: StrapiMedia | null;
};

export type OrganismCallButtonFloatProps = {
    label: string;
    phoneNumber: string;
    /** Avatar photo, or null for an empty disc. */
    avatar: StrapiMedia | null;
};
