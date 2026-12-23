"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap-config";
import { cn } from "@/lib/utils";
import type { OrganismStepsSequenceProps } from "./propTypes";

const pad = (n: number) => String(n).padStart(2, "0");

// Hoeveel een plaat per stapniveau kleiner wordt, en hoeveel procent van zijn hoogte hij omhoog schuift.
const STACK_SHRINK = 0.05;
const STACK_LIFT = 6;

/**
 * Vier stappen door het verhaal, elk met een stripplaat.
 *
 * Op desktop (zonder reduced motion) ligt één stage vast terwijl je scrollt. De stripplaten stapelen één voor één
 * over de vorige heen: elke plaat schuift via een clip-path omhoog. Klein onderaan staat een bijschrift met het
 * stapnummer, de titel en een voortgangsbalk.
 *
 * Op mobiel en bij `prefers-reduced-motion` staat alles gestapeld: tekst onder het beeld, geen pin.
 */
export function OrganismStepsSequence({ steps }: OrganismStepsSequenceProps) {
    const stackLayout = useMediaQuery("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const [active, setActive] = useState(0);
    const stageRef = useRef<HTMLDivElement>(null);
    const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
    const lastIndex = useRef(0);

    useLayoutEffect(() => {
        const stage = stageRef.current;
        const panels = panelRefs.current.filter((el): el is HTMLDivElement => el !== null);
        if (!stackLayout || !stage || panels.length < 2) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: stage,
                start: "top top",
                end: `+=${panels.length * 80}%`,
                pin: true,
                scrub: true,
                onUpdate: (self) => {
                    const idx = Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1)));
                    if (idx !== lastIndex.current) {
                        lastIndex.current = idx;
                        setActive(idx);
                    }
                },
            },
        });

        // Elke volgende plaat staat eerst onder het beeld, in de rij, en schuift in één tijdseenheid helemaal omhoog over
        // de stapel heen. Hij wordt niet afgesneden: de plaat is steeds volledig zichtbaar. Tegelijk worden de platen
        // eronder kleiner en schuiven ze omhoog, zodat de stapel in diepte oploopt: hoe verder terug, hoe kleiner.
        // De stapel staat gecentreerd: yPercent -50 is het midden van de stage. Alles beweegt via GSAP, zodat er maar
        // één transformatie per plaat is.
        panels.forEach((panel) => gsap.set(panel, { yPercent: -50 }));
        panels.slice(1).forEach((panel, k0) => {
            const k = k0 + 1;
            tl.fromTo(panel, { yPercent: 160 }, { yPercent: -50, duration: 1, ease: "none" }, k0);
            for (let j = 0; j < k; j++) {
                const depth = k - j;
                tl.to(panels[j], { scale: 1 - STACK_SHRINK * depth, yPercent: -50 - STACK_LIFT * depth, duration: 1, ease: "none" }, k0);
            }
        });

        return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
        };
    }, [stackLayout, steps.length]);

    if (stackLayout) {
        const current = steps[active] ?? steps[0];
        return (
            <div ref={stageRef} className="relative h-[100svh] w-full overflow-hidden bg-white">
                {steps.map((step, i) => (
                    <div
                        key={step.title}
                        ref={(el) => {
                            panelRefs.current[i] = el;
                        }}
                        className="tel-panel absolute left-1/2 top-1/2 h-[60svh] w-auto origin-center -translate-x-1/2 overflow-hidden bg-tel-grey"
                        style={{ aspectRatio: "4 / 5", zIndex: i + 1 }}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={step.image} alt={step.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                    </div>
                ))}

                <div className="absolute inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 text-center" aria-live="polite">
                    <div className="tel-caption gap-3 text-base">
                        <span className="font-heading text-tel-orange">{pad(active + 1)}</span>
                        <span>{current.title}</span>
                    </div>
                    <div className="flex gap-1.5" aria-hidden>
                        {steps.map((step, i) => (
                            <span key={step.title} className={cn("h-1 w-8 rounded-full transition-colors duration-300", i <= active ? "bg-tel-orange" : "bg-tel-grey")} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <ol className="flex flex-col items-center gap-20 md:gap-32">
            {steps.map((step, i) => (
                <li key={step.title} className="flex w-full flex-col items-center gap-8 text-center">
                    <MoleculeReveal className="tel-panel relative aspect-[4/5] w-full max-w-md overflow-hidden bg-tel-grey">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={step.image} alt={step.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                    </MoleculeReveal>
                    <MoleculeReveal delay={0.15} className="flex max-w-md flex-col items-center gap-3">
                        <span className="font-heading text-4xl leading-none text-tel-orange">{pad(i + 1)}</span>
                        <h3 className="font-heading text-2xl font-semibold leading-tight text-tel-night md:text-3xl">{step.title}</h3>
                        <p className="leading-relaxed text-tel-grey-700">{step.text}</p>
                    </MoleculeReveal>
                </li>
            ))}
        </ol>
    );
}
