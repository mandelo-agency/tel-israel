"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";
import { prefersReducedMotion } from "@/lib/motion";
import type { OrganismStripFiguresProps } from "./propTypes";

/**
 * De stripfiguren horen bij de sectie eronder: ze staan op de bovenrand daarvan en rijden mee omhoog.
 * Met de parallax gaan ze sneller dan de sectie, zodat ze uit beeld verdwijnen voordat die bovenaan staat.
 * Plaats dit als eerste kind van een `relative` sectie; die sectie is de trigger.
 */
export function OrganismStripFigures({ image, alt }: OrganismStripFiguresProps) {
    const figureRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const figure = figureRef.current;
        const section = figure?.parentElement;
        if (prefersReducedMotion() || !figure || !section) return;
        const tween = gsap.fromTo(
            figure,
            { yPercent: 0 },
            { yPercent: -100, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: true } },
        );
        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, []);

    return (
        <div ref={figureRef} className="pointer-events-none absolute inset-x-0 bottom-full flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={alt} className="h-auto w-[min(72vw,560px)] max-w-none md:w-[min(40vw,560px)]" />
        </div>
    );
}
