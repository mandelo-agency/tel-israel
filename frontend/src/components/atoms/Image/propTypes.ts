import type { StrapiMedia } from "@/lib/strapi";

export type AtomImageProps = {
    media: StrapiMedia;
    /** Defaults to the file's alt text in Strapi. Pass "" for a decorative image. */
    alt?: string;
    sizes?: string;
    priority?: boolean;
    /** Fill the (positioned) parent; width and height then come from CSS. */
    fill?: boolean;
    className?: string;
};
