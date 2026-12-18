export type MoleculeSplitHeadingProps = {
    as?: "h1" | "h2" | "h3" | "p";
    /** De kop als platte tekst. Woorden uit `accent` krijgen de oranje accentkleur. */
    text: string;
    accent?: readonly string[];
    className?: string;
    /** Start van de regel-reveal, in seconden na de scroll-trigger (of na het laden voor de hero). */
    delay?: number;
};
