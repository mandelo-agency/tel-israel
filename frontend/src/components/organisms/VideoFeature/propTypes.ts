export type VideoItem = {
    eyebrow: string;
    headline: string;
    caption: string;
    poster: string;
    /** Vimeo speelt in de modal af. */
    vimeoId?: string;
    /** Facebook kan niet worden ingebed: die deel-pil opent een externe link. */
    facebookUrl?: string;
};

export type OrganismVideoFeatureProps = {
    videos: readonly VideoItem[];
};
