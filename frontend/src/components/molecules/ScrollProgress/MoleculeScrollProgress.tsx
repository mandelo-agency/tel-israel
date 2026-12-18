"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import { cn } from "@/lib/utils";

/** Dunne balk die meegroeit met de scrollvoortgang over de hele pagina. Plaats hem in een `relative` container. */
export function MoleculeScrollProgress({ className }: { className?: string }) {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;
        const trigger = ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
        });
        return () => trigger.kill();
    }, []);

    return (
        <div
            ref={barRef}
            aria-hidden
            style={{ transform: "scaleX(0)" }}
            className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-tel-orange", className)}
        />
    );
}
