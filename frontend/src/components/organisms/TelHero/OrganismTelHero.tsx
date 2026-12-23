"use client";

import { useEffect, useRef } from "react";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { gsap } from "@/lib/gsap-config";
import { prefersReducedMotion } from "@/lib/motion";
import type { OrganismTelHeroProps } from "./propTypes";

// Korrel als SVG-ruis, ingebed als data-URI.
const grain = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

/**
 * Hero: het verloop en de korrel schuiven langzaam mee met de scroll (parallax), het boek zweeft en gaat
 * de andere kant op. De titel komt regel voor regel binnen en de prijs schuift in als pil.
 */
export function OrganismTelHero({ title, subtitle, text, buttonLabel, buttonHref, priceLabel, image, imageAlt, figureImage, figureAlt }: OrganismTelHeroProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const bookRef = useRef<HTMLDivElement>(null);
    const figureRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (prefersReducedMotion() || !sectionRef.current) return;
        const scrollTrigger = { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true };
        const bg = gsap.to(bgRef.current, { yPercent: 18, ease: "none", scrollTrigger });
        const book = gsap.to(bookRef.current, { yPercent: -10, ease: "none", scrollTrigger });
        // De figuren schuiven sneller dan het boek en de achtergrond: zo ontstaat de gelaagdheid.
        const figure = gsap.to(figureRef.current, { yPercent: -16, ease: "none", scrollTrigger });
        return () => {
            bg.kill();
            book.kill();
            figure.kill();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="sticky top-0 z-0 h-screen overflow-hidden text-white"
            style={{ background: "linear-gradient(115deg, #152541 0%, #254172 30%, #0397ff 66%, #eef8ff 100%)" }}
        >
            <div ref={bgRef} aria-hidden className="pointer-events-none absolute -inset-y-[10%] inset-x-0">
                <div className="tel-halftone--light absolute inset-0 opacity-60" />
                <div className="absolute inset-0 opacity-[0.22] mix-blend-soft-light" style={{ backgroundImage: grain }} />
            </div>

            {/* Stripfiguren: achter de tekst, voor het boek. Geen schaduw; de parallax zit op de wrapper. */}
            <div ref={figureRef} aria-hidden={false} className="pointer-events-none absolute inset-x-0 z-20 flex justify-center" style={{ bottom: "-8vh" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={figureImage} alt={figureAlt} className="h-auto w-[min(72vw,560px)] max-w-none md:w-[min(40vw,560px)]" />
            </div>

            <div className="tel-wrap relative grid h-full items-center gap-10 pt-16 md:grid-cols-12">
                <div className="relative z-30 flex flex-col items-center gap-6 text-center md:col-span-5">
                    <MoleculeSplitHeading as="h1" text={title} className="tel-title-ink font-heading text-6xl font-semibold leading-[1.02] tracking-tight text-white md:text-8xl xl:text-[7.5rem]" />
                    <MoleculeReveal delay={0.25}>
                        <p className="mx-auto max-w-sm text-lg leading-relaxed text-white/85">
                            {subtitle}. {text}
                        </p>
                    </MoleculeReveal>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                        <MoleculeReveal delay={0.45}>
                            <AtomButton href={buttonHref} variant="primary" size="lg">
                                {buttonLabel}
                            </AtomButton>
                        </MoleculeReveal>
                    </div>
                </div>

                <div className="relative md:col-span-7">
                    {/* De prijs als tekstballon op de hoek van het boek, licht gekanteld zoals een balloon in een strip. */}
                    <div className="absolute z-10" style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%) rotate(1deg)" }}>
                        <span className="tel-bubble text-lg">{priceLabel}</span>
                    </div>
                    <div ref={bookRef} className="tel-float mx-auto w-full max-w-xl">
                        {/* Priority-beeld: de hero is het eerste wat je ziet, dus niet lazy. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={image}
                            alt={imageAlt}
                            data-pointer-parallax
                            data-parallax-depth="0.02"
                            data-parallax-channel="slow"
                            data-parallax-tilt="1"
                            className="relative w-full drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
