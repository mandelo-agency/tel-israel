import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIcon } from "@/components/atoms/Icon/AtomIcon";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import type { OrganismCtaProps } from "./propTypes";

const grain = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

/** De slotoproep: de titel met het oranje accent, het boek dat inklapt in beeld, en de knop naar het formulier. */
export function OrganismCta({ eyebrow, title, accent, text, buttonLabel, buttonHref, coverImage, coverAlt }: OrganismCtaProps) {
    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-r from-tel-night via-tel-deep to-tel-blue-700 text-white">
            <div aria-hidden className="tel-halftone--light pointer-events-none absolute inset-0 -z-10 opacity-60" />
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.22] mix-blend-soft-light" style={{ backgroundImage: grain }} />
            <div className="tel-wrap grid gap-12 py-24 md:grid-cols-12 md:items-center">
                <div className="flex flex-col items-center gap-6 text-center md:col-span-7">
                    <span className="tel-caption tel-caption--dark">{eyebrow}</span>
                    <MoleculeSplitHeading
                        as="h2"
                        text={`${title} ${accent}`}
                        accent={[accent]}
                        className="tel-title-ink font-heading text-5xl font-semibold leading-[1.02] md:text-8xl"
                    />
                    <MoleculeReveal delay={0.15}>
                        <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/80">{text}</p>
                    </MoleculeReveal>
                    <div>
                        <AtomButton href={buttonHref} variant="primary" size="lg" end={<AtomIcon name="arrow-right" size={10} />}>
                            {buttonLabel}
                        </AtomButton>
                    </div>
                </div>
                <MoleculeReveal from="left" delay={0.1} className="md:col-span-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={coverImage} alt={coverAlt} loading="lazy" className="mx-auto w-56 -rotate-3 drop-shadow-2xl transition-transform duration-700 ease-[var(--ease-out-expo)] hover:rotate-0 md:w-72" />
                </MoleculeReveal>
            </div>
        </section>
    );
}
