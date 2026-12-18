"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "@/lib/gsap-config";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import type { MoleculeRevealProps } from "./propTypes";

// Clip-path reveals in plaats van blur of opacity: het element is er meteen, het wordt zichtbaar door een masker.
const CLIP = {
    bottom: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
    left: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
    right: ["inset(0 0 0 100%)", "inset(0 0 0 0%)"],
} as const;

export function MoleculeReveal({ from = "bottom", delay = 0, as = "div", className, children }: MoleculeRevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;
        const [start, end] = CLIP[from];
        const tween = gsap.fromTo(
            el,
            { clipPath: start },
            {
                clipPath: end,
                duration: DURATION.reveal,
                delay,
                ease: EASE.reveal,
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
        );
        return () => {
            tween.kill();
            gsap.set(el, { clearProps: "clipPath" });
        };
    }, [from, delay]);

    const Tag = as;
    return (
        <Tag ref={ref as RefObject<HTMLDivElement>} className={className}>
            {children}
        </Tag>
    );
}
