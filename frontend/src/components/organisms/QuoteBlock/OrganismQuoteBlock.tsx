import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import type { OrganismQuoteBlockProps } from "./propTypes";

/** Eén opvallende quote tussen twee blokken, met een grote quote-mark. Hier de ambassadeur. */
export function OrganismQuoteBlock({ quote, by }: OrganismQuoteBlockProps) {
    return (
        <section aria-label="Uitgelichte recensie" className="relative overflow-hidden bg-tel-grey py-24">
            <div className="tel-wrap relative grid gap-8 md:grid-cols-12">
                <span aria-hidden className="pointer-events-none absolute -top-16 left-0 select-none font-heading text-[14rem] leading-none text-tel-blue/15 md:left-4">
                    “
                </span>
                <figure className="relative flex flex-col gap-8 md:col-span-10 md:col-start-2">
                    <MoleculeSplitHeading as="p" text={quote} className="font-heading text-3xl leading-snug text-tel-night md:text-5xl md:leading-tight" />
                    <figcaption className="flex items-center gap-4 text-tel-grey-700">
                        <span className="h-px w-12 bg-tel-orange" aria-hidden />
                        <span className="font-semibold text-tel-night">{by}</span>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
