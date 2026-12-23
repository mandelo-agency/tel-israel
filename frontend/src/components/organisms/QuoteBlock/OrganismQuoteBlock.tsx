import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import type { OrganismQuoteBlockProps } from "./propTypes";

/**
 * Eén opvallende quote tussen twee blokken: een gecentreerd stripvak met de tekst en een bijschrift eronder.
 * Hier de ambassadeur.
 */
export function OrganismQuoteBlock({ quote, by }: OrganismQuoteBlockProps) {
    return (
        <section aria-label="Uitgelichte recensie" className="tel-halftone relative z-10 overflow-hidden bg-tel-grey py-20">
            <div className="tel-wrap flex justify-center">
                <figure className="tel-panel tel-panel--orange flex w-full max-w-3xl flex-col items-center gap-6 bg-white px-6 py-10 text-center md:px-12 md:py-12">
                    <MoleculeSplitHeading as="p" text={quote} className="font-heading text-2xl leading-snug text-tel-night md:text-3xl md:leading-snug" />
                    <figcaption className="tel-caption">{by}</figcaption>
                </figure>
            </div>
        </section>
    );
}
