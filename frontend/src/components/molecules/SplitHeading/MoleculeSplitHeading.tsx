"use client";

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { gsap } from "@/lib/gsap-config";
import { splitIntoMaskedLines, type LineSplit } from "@/lib/line-reveal";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { MoleculeSplitHeadingProps } from "./propTypes";

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Woorden uit `accent` in de oranje accentkleur. De rest van de tekst blijft ongewijzigd.
function withAccent(text: string, accent?: readonly string[]): ReactNode {
    if (!accent?.length) return text;
    const pattern = new RegExp(`(${accent.map(escapeRegExp).join("|")})`, "g");
    return text.split(pattern).map((part, i) =>
        accent.includes(part) ? (
            <span key={i} className="text-tel-orange">
                {part}
            </span>
        ) : (
            part
        ),
    );
}

/**
 * Kop met een SplitText-regelreveal: elke regel schuift omhoog uit een masker, één keer, wanneer de kop in beeld komt.
 * Bij `prefers-reduced-motion` blijft de kop gewoon staan.
 */
export function MoleculeSplitHeading({ as = "h2", text, accent, className, delay = 0 }: MoleculeSplitHeadingProps) {
    const ref = useRef<HTMLHeadingElement | HTMLParagraphElement | null>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;

        let split: LineSplit | null = null;
        let tween: gsap.core.Tween | null = null;
        let cancelled = false;

        // Splitsen pas als de webfonts geladen zijn; anders staan de regels op de verkeerde plek.
        void document.fonts.ready.then(() => {
            if (cancelled) return;
            split = splitIntoMaskedLines(el);
            if (!split) return;
            tween = gsap.fromTo(
                split.lines,
                { yPercent: 110 },
                {
                    yPercent: 0,
                    duration: DURATION.reveal,
                    stagger: 0.12,
                    delay,
                    ease: EASE.reveal,
                    scrollTrigger: { trigger: el, start: "top 88%", once: true },
                },
            );
        });

        return () => {
            cancelled = true;
            tween?.kill();
            split?.revert();
        };
    }, [delay]);

    const Tag = as;
    return (
        <Tag ref={ref as RefObject<HTMLHeadingElement>} className={cn("tel-heading", className)}>
            {withAccent(text, accent)}
        </Tag>
    );
}
