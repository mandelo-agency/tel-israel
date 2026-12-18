"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { OrganismIntroTextProps } from "./propTypes";

const MUTED = "rgba(21, 37, 65, 0.18)";
const INK = "#152541";

/**
 * Lange tekst die woord voor woord donker wordt terwijl je scrollt (On Scroll Text). Gekoppeld aan de scroll,
 * niet aan een tijd. Met `prefers-reduced-motion` staat de tekst direct in zijn volle kleur.
 */
export function OrganismIntroText({ text, className }: OrganismIntroTextProps) {
    const ref = useRef<HTMLParagraphElement>(null);
    const words = text.split(" ");

    // Layout-effect: de grijze startkleur staat er al voordat de browser de eerste keer tekent.
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;
        const spans = Array.from(el.querySelectorAll<HTMLSpanElement>(".tel-word"));
        const tween = gsap.fromTo(
            spans,
            { color: MUTED },
            {
                color: INK,
                stagger: 0.1,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            },
        );
        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, []);

    return (
        <p ref={ref} className={cn("text-xl leading-relaxed md:text-2xl md:leading-relaxed", className)}>
            {words.map((word, i) => (
                <span key={i} className="tel-word">
                    {word}
                    {i < words.length - 1 ? " " : null}
                </span>
            ))}
        </p>
    );
}
