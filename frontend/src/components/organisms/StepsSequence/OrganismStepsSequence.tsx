"use client";

import { useEffect, useRef, useState } from "react";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import type { OrganismStepsSequenceProps } from "./propTypes";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Vier stappen door het verhaal, elk met een stripplaat.
 *
 * Op desktop (en zonder reduced motion) staat de tekst van de actieve stap vast in een sticky kolom, terwijl de
 * stripplaten er langs schuiven. Welke stap actief is, bepaalt een IntersectionObserver op de middenband van het
 * scherm. De tekst wisselt met een clip-reveal. Zo ontstaat er geen leeg vlak naast korte teksten.
 *
 * Op mobiel en bij `prefers-reduced-motion` staat alles gewoon gestapeld: tekst onder het beeld, geen sticky.
 */
export function OrganismStepsSequence({ steps }: OrganismStepsSequenceProps) {
    const stickyLayout = useMediaQuery("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const [active, setActive] = useState(0);
    const panelRefs = useRef<(HTMLLIElement | null)[]>([]);

    useEffect(() => {
        if (!stickyLayout) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
                });
            },
            { rootMargin: "-45% 0px -45% 0px" },
        );
        panelRefs.current.forEach((el) => {
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [stickyLayout, steps.length]);

    if (stickyLayout) {
        const current = steps[active] ?? steps[0];
        return (
            <div className="grid gap-12 md:grid-cols-12 md:items-start md:gap-12">
                <div className="flex flex-col justify-center gap-8 md:sticky md:top-32 md:col-span-5 md:h-[min(30rem,calc(100vh-12rem))]">
                    <div className="flex items-end gap-5">
                        <span className="font-heading text-6xl leading-none text-tel-orange">{pad(active + 1)}</span>
                        <div className="mb-2 flex flex-1 gap-2" aria-hidden>
                            {steps.map((step, i) => (
                                <span key={step.title} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-500", i <= active ? "bg-tel-orange" : "bg-tel-grey")} />
                            ))}
                        </div>
                    </div>
                    <MoleculeReveal key={active} className="flex flex-col gap-4">
                        <h3 className="font-heading text-3xl font-semibold leading-tight text-tel-night md:text-4xl">{current.title}</h3>
                        <p className="max-w-md text-lg leading-relaxed text-tel-grey-700">{current.text}</p>
                    </MoleculeReveal>
                </div>

                <ol className="flex flex-col gap-24 md:col-span-7">
                    {steps.map((step, i) => (
                        <li key={step.title} data-index={i} ref={(el) => void (panelRefs.current[i] = el)}>
                            <MoleculeReveal className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-tel-grey">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={step.image} alt={step.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                            </MoleculeReveal>
                        </li>
                    ))}
                </ol>
            </div>
        );
    }

    return (
        <ol className="flex flex-col gap-20 md:gap-32">
            {steps.map((step, i) => {
                const imageRight = i % 2 === 1;
                return (
                    <li key={step.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                        <MoleculeReveal
                            className={cn(
                                "relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-tel-grey md:col-span-6 md:aspect-[4/4.6]",
                                imageRight && "md:order-2",
                            )}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={step.image} alt={step.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                        </MoleculeReveal>

                        <div className={cn("flex flex-col gap-4 md:col-span-6", imageRight && "md:order-1")}>
                            <MoleculeReveal delay={0.15} className="flex gap-5">
                                <span className="font-heading text-5xl leading-none text-tel-orange">{pad(i + 1)}</span>
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-heading text-2xl font-semibold leading-tight text-tel-night md:text-3xl">{step.title}</h3>
                                    <p className="leading-relaxed text-tel-grey-700">{step.text}</p>
                                </div>
                            </MoleculeReveal>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
