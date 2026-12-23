"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap-config";
import { splitIntoMaskedLines } from "@/lib/line-reveal";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import type { OrganismTestimonialsProps } from "./propTypes";

// Seconden per recensie bij autoplay. Het voortgangsvlak op de actieve pil loopt in deze tijd vol.
const AUTOPLAY_SECONDS = 7;
// Minimale veeg (px) die als wissel telt op een touchscreen.
const SWIPE_PX = 48;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Recensies als één vast blok: het boek blijft links staan, en rechts wisselt alleen de quote. De bronnen bovenaan
 * zijn tabs met een voortgangsvlak. Autoplay pauzeert bij hover en focus; met `prefers-reduced-motion` staat hij uit.
 * Een veeg op de quote wisselt de recensie, het blok zelf beweegt niet.
 */
export function OrganismTestimonials({ reviews, image, imageAlt }: OrganismTestimonialsProps) {
    const count = reviews.length;
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const autoplay = !reducedMotion;
    const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const tweenRef = useRef<gsap.core.Tween | null>(null);
    const pausedRef = useRef(false);
    const counterRef = useRef<HTMLSpanElement>(null);
    const counterValue = useRef(1);
    const quoteRef = useRef<HTMLQuoteElement>(null);
    const swipeStart = useRef<number | null>(null);

    const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

    // Autoplay: het voortgangsvlak van de actieve pil loopt vol; daarna de volgende recensie.
    useEffect(() => {
        fillRefs.current.forEach((fill, i) => {
            if (fill && i !== index) gsap.set(fill, { scaleX: 0 });
        });
        const fill = fillRefs.current[index];
        if (!autoplay || !fill || count < 2) return;
        const tween = gsap.fromTo(
            fill,
            { scaleX: 0 },
            {
                scaleX: 1,
                duration: AUTOPLAY_SECONDS,
                ease: "none",
                onComplete: () => go(index + 1),
            },
        );
        if (pausedRef.current) tween.pause();
        tweenRef.current = tween;
        return () => {
            tween.kill();
            tweenRef.current = null;
        };
    }, [index, autoplay, count, go]);

    // Pauzeren en weer starten behoudt de voortgang; een wissel (pijl, pil of veeg) start opnieuw.
    useEffect(() => {
        pausedRef.current = paused;
        if (paused) tweenRef.current?.pause();
        else tweenRef.current?.play();
    }, [paused]);

    // Nieuwe quote: de regels schuiven uit hun masker omhoog. De blockquote heeft `key={index}`, dus elke wissel is
    // een nieuw element en de split begint vers.
    useLayoutEffect(() => {
        const el = quoteRef.current;
        if (!el || prefersReducedMotion()) return;
        const split = splitIntoMaskedLines(el);
        if (!split) return;
        const tween = gsap.fromTo(split.lines, { yPercent: 110 }, { yPercent: 0, duration: DURATION.line, stagger: 0.06, ease: EASE.reveal });
        return () => {
            tween.kill();
            split.revert();
        };
    }, [index]);

    // Teller: telt op in plaats van te springen.
    useEffect(() => {
        const el = counterRef.current;
        if (!el) return;
        if (prefersReducedMotion()) {
            el.textContent = pad(index + 1);
            counterValue.current = index + 1;
            return;
        }
        const obj = { v: counterValue.current };
        const tween = gsap.to(obj, {
            v: index + 1,
            duration: DURATION.button,
            ease: EASE.move,
            onUpdate: () => {
                if (counterRef.current) counterRef.current.textContent = pad(Math.round(obj.v));
            },
            onComplete: () => {
                counterValue.current = index + 1;
            },
        });
        return () => {
            tween.kill();
        };
    }, [index]);

    const review = reviews[index];
    if (!review) return null;

    return (
        <div
            className="tel-wrap"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
        >
            <div className="mb-10 flex gap-3 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Kies een bron">
                {reviews.map((item, i) => {
                    const selected = i === index;
                    return (
                        <AtomButton
                            key={item.by}
                            variant={selected ? "primary" : "inverse"}
                            size="md"
                            aria-pressed={selected}
                            onClick={() => go(i)}
                            className="shrink-0"
                            style={selected ? ({ "--btn-fill": "#ffffff", "--btn-text": "#152541" } as CSSProperties) : undefined}
                        >
                            <span
                                ref={(el) => {
                                    fillRefs.current[i] = el;
                                }}
                                aria-hidden
                                className="pointer-events-none absolute inset-0 origin-left rounded-(--radius-2xl) bg-tel-blue/35"
                                style={{ transform: "scaleX(0)" }}
                            />
                            <span className="relative flex items-center gap-3">
                                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-tel-orange font-heading text-sm text-white">
                                    {item.by.charAt(0)}
                                </span>
                                <span className="max-w-44 truncate">{item.by}</span>
                            </span>
                        </AtomButton>
                    );
                })}
            </div>

            <div className="tel-panel tel-panel--orange grid min-h-[30rem] overflow-hidden md:grid-cols-[5fr_7fr]">
                <MoleculeReveal as="figure" from="left" className="relative m-0 min-h-80 bg-white md:min-h-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt={imageAlt} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full select-none object-contain p-10" />
                </MoleculeReveal>

                <div
                    className="relative flex touch-pan-y select-none flex-col justify-center gap-8 overflow-hidden bg-gradient-to-br from-[#8ecbff] via-tel-blue to-tel-blue-700 p-8 text-white md:p-14"
                    onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
                        swipeStart.current = event.clientX;
                    }}
                    onPointerUp={(event: PointerEvent<HTMLDivElement>) => {
                        const start = swipeStart.current;
                        swipeStart.current = null;
                        if (start === null) return;
                        const dx = event.clientX - start;
                        if (Math.abs(dx) >= SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
                    }}
                    onPointerCancel={() => {
                        swipeStart.current = null;
                    }}
                >
                    <span aria-hidden className="pointer-events-none absolute -top-10 right-8 select-none font-heading text-[12rem] leading-none text-white/15">
                        “
                    </span>

                    <blockquote key={index} ref={quoteRef} className="relative font-heading text-2xl leading-snug md:text-[2rem] md:leading-snug">
                        {review.quote}
                    </blockquote>

                    <div className="relative flex items-center gap-4">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tel-orange font-heading text-xl text-white">
                            {review.by.charAt(0)}
                        </span>
                        <span className="font-semibold leading-snug">{review.by}</span>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-6">
                <div className="flex items-baseline gap-2 font-mono text-sm text-white/80" aria-live="polite">
                    <span ref={counterRef}>01</span>
                    <span aria-hidden>/</span>
                    <span>{pad(count)}</span>
                </div>
                <div className="flex gap-3">
                    <AtomIconButton icon="chevron-left" label="Vorige recensie" variant="ghost-inverse" size="md" onClick={() => go(index - 1)} />
                    <AtomIconButton icon="chevron-right" label="Volgende recensie" variant="ghost-inverse" size="md" onClick={() => go(index + 1)} />
                </div>
            </div>
        </div>
    );
}
