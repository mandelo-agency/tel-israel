"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";
import { prefersReducedMotion } from "@/lib/motion";
import type { OrganismStripFiguresProps } from "./propTypes";

/**
 * De stripfiguren staan onderin de hero, achter de sectie eronder. Die sectie schuift er overheen en bedekt ze.
 * De parallax is iets trager dan de sectie: de figuren schuiven een klein stukje omhoog, de sectie haalt ze in.
 * Plaats dit in een `relative` element met een lagere stapel dan de sectie eronder; de parent is de trigger.
 */
export function OrganismStripFigures({ image, alt }: OrganismStripFiguresProps) {
    const figureRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const figure = figureRef.current;
        const parent = figure?.parentElement;
        if (prefersReducedMotion() || !figure || !parent) return;
        const tween = gsap.fromTo(
            figure,
            { yPercent: 0 },
            { yPercent: -15, ease: "none", scrollTrigger: { trigger: parent, start: "top top", end: "bottom top", scrub: true } },
        );
        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, []);

    return (
        <div ref={figureRef} aria-hidden={false} className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={alt} className="h-auto w-[min(72vw,560px)] max-w-none md:w-[min(40vw,560px)]" />
        </div>
    );
}
