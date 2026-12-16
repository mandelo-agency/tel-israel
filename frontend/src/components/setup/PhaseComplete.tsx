"use client";

// frontend/src/components/setup/PhaseComplete.tsx
//
// Phase completion block — hidden until every checklist item in this phase is
// ticked, then revealed with a full-screen emoji celebration burst.
//
// Drop this in place of the static green "Phase XX complete" div on every phase
// page. Pass the same checklistKeys + totalItems that setup-phases.ts uses for
// this phase so the count stays in sync.
//
// The celebration fires once per session (tracked in a local ref so navigating
// away and back doesn't re-fire).

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap-config";
import { Link } from "@/i18n/navigation";
import { countDoneItems } from "@/lib/setup-storage";
import { cn } from "@/lib/utils";

const PARTY_POOL = ["🏆", "🎉", "🥳", "🎊", "✨", "🚀", "💪", "🌟", "🔥", "⚡"];

function fireCompletionCelebration() {
    if (typeof document === "undefined") return;
    const count = 28;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    for (let i = 0; i < count; i++) {
        const span = document.createElement("span");
        span.textContent = PARTY_POOL[i % PARTY_POOL.length];
        // Scatter origins across the bottom two-thirds of the viewport
        const startX = Math.random() * vw;
        const startY = vh * 0.5 + Math.random() * vh * 0.5;
        span.style.cssText = `
            position: fixed;
            left: ${startX}px;
            top: ${startY}px;
            font-size: ${24 + Math.random() * 20}px;
            line-height: 1;
            pointer-events: none;
            user-select: none;
            z-index: 9999;
            will-change: transform, opacity;
        `;
        document.body.appendChild(span);

        const w = span.offsetWidth;
        const h = span.offsetHeight;
        span.style.left = `${startX - w / 2}px`;
        span.style.top = `${startY - h / 2}px`;

        // Each particle shoots upward with random horizontal spread + rotation
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.8;
        const dist = 200 + Math.random() * 350;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist + 60; // slight gravity
        const rot = (Math.random() - 0.5) * 360;
        const delay = Math.random() * 0.4;
        const dur = 1.6 + Math.random() * 0.6;

        const tl = gsap.timeline({ onComplete: () => span.remove() });
        tl.fromTo(span, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(2)", delay });
        tl.to(span, { x: tx, y: ty, rotation: rot, opacity: 0, duration: dur, ease: "power2.out" }, delay + 0.06);
    }
}

export function PhaseComplete({
    phaseNumber,
    heading,
    body,
    nextHref,
    nextLabel,
    checklistKeys,
    totalItems,
}: {
    phaseNumber: string;
    heading: string;
    body: string;
    nextHref: string;
    nextLabel: string;
    checklistKeys: string[];
    totalItems: number;
}) {
    const [isComplete, setIsComplete] = useState(false);
    const celebratedRef = useRef(false);

    const check = () => {
        const done = countDoneItems(checklistKeys);
        const complete = totalItems > 0 && done >= totalItems;
        setIsComplete(complete);
        if (complete && !celebratedRef.current) {
            celebratedRef.current = true;
            // Small delay so the block has time to render before particles fly
            setTimeout(fireCompletionCelebration, 120);
        }
    };

    useEffect(() => {
        check();
        // Poll every 300ms to catch same-tab checklist ticks (sibling component
        // state changes don't fire storage events, so we poll instead).
        const interval = setInterval(check, 300);
        window.addEventListener("storage", check);
        return () => {
            clearInterval(interval);
            window.removeEventListener("storage", check);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!isComplete) return null;

    return (
        <div className={cn(
            "flex flex-col gap-4 rounded-3xl border border-emerald-400/30 bg-emerald-400/[0.04] p-6",
            "animate-in fade-in slide-in-from-bottom-4 duration-500"
        )}>
            <div className="flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <h2 className="text-2xl font-medium text-emerald-300">{heading}</h2>
            </div>
            <p className="text-sm leading-relaxed text-white/80">{body}</p>
            <Link
                href={nextHref}
                data-bg="#0a0a0a"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-emerald-300"
            >
                {nextLabel} <ArrowRight className="size-4" />
            </Link>
        </div>
    );
}
