"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { OrganismStepsPinnedProps } from "./propTypes";

// Hoeveel scroll (als deel van de schermhoogte) elke stap krijgt.
const SCROLL_PER_STEP = 0.6;

/**
 * Vier stappen die je één voor één doorloopt: de sectie blijft vast staan, de scroll bepaalt welke stap actief is.
 * De stripplaat schuift met een clip-path naar binnen, en de voortgangsbalk laat zien waar je bent.
 * Met `prefers-reduced-motion` staat er geen pin: de stappen staan onder elkaar (CSS in styles/tel-israel.css).
 */
export function OrganismStepsPinned({ steps }: OrganismStepsPinnedProps) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);
    const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [active, setActive] = useState(0);
    const firstRun = useRef(true);

    useEffect(() => {
        const wrap = wrapRef.current;
        const sticky = stickyRef.current;
        if (!wrap || !sticky || prefersReducedMotion()) return;

        const count = steps.length;
        const trigger = ScrollTrigger.create({
            trigger: wrap,
            start: "top top",
            end: () => `+=${window.innerHeight * SCROLL_PER_STEP * count}`,
            pin: sticky,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                const index = Math.min(count - 1, Math.floor(self.progress * count));
                setActive(index);
            },
        });
        return () => trigger.kill();
    }, [steps.length]);

    // Stripplaten wisselen met een clip-path. Bij de eerste keer zonder animatie, zodat er geen flits is.
    useLayoutEffect(() => {
        if (prefersReducedMotion()) return;
        steps.forEach((_, i) => {
            const el = slideRefs.current[i];
            if (!el) return;
            const clipPath = i === active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)";
            if (firstRun.current) gsap.set(el, { clipPath });
            else gsap.to(el, { clipPath, duration: DURATION.reveal, ease: EASE.reveal });
        });
        firstRun.current = false;
    }, [active, steps]);

    return (
        <div ref={wrapRef} className="tel-steps relative">
            <div ref={stickyRef} className="tel-steps__sticky tel-wrap grid h-svh items-center gap-10 py-24 md:grid-cols-12">
                <div className="tel-steps__frame relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-tel-grey md:col-span-6 md:aspect-[4/4.6]">
                    {steps.map((step, i) => (
                        <div
                            key={step.image}
                            ref={(el) => {
                                slideRefs.current[i] = el;
                            }}
                            className="tel-steps__slide absolute inset-0"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={step.image} alt={step.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-8 md:col-span-6">
                    <div className="tel-steps__progress flex gap-2" aria-hidden>
                        {steps.map((_, i) => (
                            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-tel-night/15">
                                <span
                                    className="block h-full origin-left bg-tel-orange transition-transform duration-500 ease-[var(--ease-signature)]"
                                    style={{ transform: `scaleX(${i <= active ? 1 : 0})` }}
                                />
                            </span>
                        ))}
                    </div>

                    <ol className="flex flex-col gap-6">
                        {steps.map((step, i) => (
                            <li
                                key={step.title}
                                data-active={i === active}
                                aria-current={i === active ? "step" : undefined}
                                className={cn("tel-step flex gap-5 transition-colors duration-500 ease-[var(--ease-signature)]", i === active ? "text-tel-night" : "text-tel-night/35")}
                            >
                                <span className="font-heading text-5xl leading-none text-tel-orange">{String(i + 1).padStart(2, "0")}</span>
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-heading text-2xl font-semibold leading-tight md:text-3xl">{step.title}</h3>
                                    <p className="leading-relaxed text-tel-grey-700">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    );
}
