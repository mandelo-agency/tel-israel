"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { gsap } from "@/lib/gsap-config";
import { setupKey } from "@/lib/setup-storage";
import { cn } from "@/lib/utils";

/**
 * PhaseCard — a single card on /setup that reflects how done that phase is by
 * reading the in-page Checklist components' localStorage keys. Mirrors the
 * progress ring in the Checklist component itself (SliderProgressRing pattern —
 * GSAP-tweened strokeDashoffset, no per-frame setState).
 *
 * Phase 01 is special: if the user is SEEING /setup, they've already cloned,
 * installed, and booted (otherwise the page can't render). So Phase 01 is
 * `autoComplete` — ring is full + emerald + check icon, no matter what. On first
 * visit it also SEEDS its own localStorage entries as fully ticked, so clicking
 * into Phase 01 shows everything pre-checked (no surprise trophy burst on landing).
 *
 * Why we read localStorage in here (not on the parent server page): localStorage
 * is browser-only. The card grid is a client island; the hero above it stays
 * server-rendered.
 */
export type PhaseCardData = {
    slug: string;
    number: string;
    title: string;
    body: string;
    icon: string;
    /**
     * Checklist `storageKey`s this phase contains. Sum of their items gives the
     * card's "X / Y done" count. Phase pages with no checklist pass [].
     */
    checklistKeys: string[];
    /** Total items across all checklists in this phase (used as denominator). */
    totalItems: number;
    /**
     * If true: SEEDS this phase's checklist localStorage entries as fully
     * ticked on first visit (only if no entry exists yet — never clobbers
     * real progress). For Phase 01 only — landing on /setup IS the proof
     * Phase 01 succeeded. After seeding, the card reads the REAL localStorage
     * state, so unticking an item on /setup/local correctly flips this card
     * back to in-progress. The card is NOT force-completed.
     */
    seedComplete?: boolean;
    /**
     * The full per-checklist item-id lists, so seedComplete can write each
     * storageKey with the right shape ({ [itemId]: true, ... }) on first visit.
     */
    checklistItemIds?: Record<string, string[]>;
};

const RING_SIZE = 28;
const RING_STROKE = 2;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRC = 2 * Math.PI * RING_RADIUS;

export function PhaseCard({ phase }: { phase: PhaseCardData }) {
    const [done, setDone] = useState(0);
    const [hydrated, setHydrated] = useState(false);

    const ringCircleRef = useRef<SVGCircleElement | null>(null);
    const ringScalar = useRef(0);

    // Hydrate from localStorage. seedComplete writes its keys as fully ticked
    // on first visit (only if no entry exists yet); after that the card reads
    // the REAL state, so unticking on the detail page flows back here.
    //
    // Listening to `storage` events would normally sync this card live with
    // another tab — but localStorage events only fire across tabs, not within
    // the same tab. To pick up changes made on /setup/local in the same tab,
    // we re-read on every mount (which happens when you navigate back to /setup).
    useEffect(() => {
        let total = 0;
        try {
            for (const key of phase.checklistKeys) {
                // Namespace per-project (see lib/setup-storage.ts) — must match the
                // key the Checklist component writes under.
                const nsKey = setupKey(key);
                if (phase.seedComplete) {
                    // Seed only if not already present — never clobber real progress.
                    const existing = localStorage.getItem(nsKey);
                    if (!existing) {
                        const itemIds = phase.checklistItemIds?.[key] ?? [];
                        const seeded: Record<string, boolean> = {};
                        for (const id of itemIds) seeded[id] = true;
                        localStorage.setItem(nsKey, JSON.stringify(seeded));
                    }
                }
                const stored = localStorage.getItem(nsKey);
                if (stored) {
                    const parsed = JSON.parse(stored) as Record<string, boolean>;
                    total += Object.values(parsed).filter(Boolean).length;
                }
            }
        } catch {
            // ignore (private mode, malformed JSON, etc.)
        }
        setDone(total);
        setHydrated(true);
    }, [phase.checklistKeys, phase.seedComplete, phase.checklistItemIds]);

    const target = phase.totalItems > 0 ? done / phase.totalItems : 0;
    const isComplete = hydrated && phase.totalItems > 0 && done >= phase.totalItems;
    const isStarted = hydrated && done > 0 && !isComplete;

    // Tween ring toward target.
    useEffect(() => {
        const circle = ringCircleRef.current;
        if (!circle) return;
        const tween = gsap.to(ringScalar, {
            current: target,
            duration: 0.65,
            ease: "power3.out",
            overwrite: "auto",
            onUpdate: () => {
                circle.style.strokeDashoffset = String(RING_CIRC * (1 - ringScalar.current));
            },
        });
        return () => {
            tween.kill();
        };
    }, [target]);

    return (
        <Link
            href={`/setup/${phase.slug}`}
            data-bg="#0a0a0a"
            className={cn(
                "group flex h-full flex-col gap-3 rounded-3xl border p-6 transition-colors",
                isComplete
                    ? "border-emerald-400/30 bg-emerald-400/[0.04] hover:border-emerald-400/50"
                    : isStarted
                        ? "border-white/20 bg-white/[0.02] hover:border-white/40"
                        : "border-white/10 hover:border-white/30 hover:bg-white/[0.02]"
            )}
        >
            <div className="flex items-center justify-between">
                <span
                    className={cn(
                        "flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest transition-colors",
                        isComplete ? "text-emerald-400" : "text-white/40"
                    )}
                >
                    <span className="text-base" style={{ color: "white" }}>{phase.icon}</span>
                    <span>Phase {phase.number}</span>
                </span>
                <div className="flex items-center gap-3">
                    {/* status indicator: arrow when untouched OR complete-but-emerald-check;
                        progress ring only appears once the user has STARTED ticking items
                        (empty ring on an untouched card reads as a broken checkbox). */}
                    {phase.totalItems > 0 && isStarted ? (
                        <svg
                            width={RING_SIZE}
                            height={RING_SIZE}
                            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                            className="-rotate-90"
                            aria-hidden
                        >
                            <circle
                                cx={RING_SIZE / 2}
                                cy={RING_SIZE / 2}
                                r={RING_RADIUS}
                                fill="none"
                                strokeWidth={RING_STROKE}
                                className="stroke-white/10"
                            />
                            <circle
                                ref={ringCircleRef}
                                cx={RING_SIZE / 2}
                                cy={RING_SIZE / 2}
                                r={RING_RADIUS}
                                fill="none"
                                strokeWidth={RING_STROKE}
                                strokeLinecap="round"
                                className="stroke-white transition-[stroke] duration-500"
                                style={{
                                    strokeDasharray: RING_CIRC,
                                    strokeDashoffset: RING_CIRC,
                                }}
                            />
                        </svg>
                    ) : null}
                    {isComplete ? (
                        <div className="flex size-7 items-center justify-center rounded-full border-2 border-emerald-400 text-emerald-400">
                            <Check className="size-3.5" strokeWidth={3} aria-hidden />
                        </div>
                    ) : (
                        <ArrowRight className="size-4 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                    )}
                </div>
            </div>
            <h2
                className={cn(
                    "text-2xl font-medium leading-tight",
                    isComplete && "text-emerald-50"
                )}
            >
                {phase.title}
            </h2>
            <p
                className={cn(
                    "text-sm leading-relaxed",
                    isComplete ? "text-emerald-100/60" : "text-white/60"
                )}
            >
                {phase.body}
            </p>
            {/* progress text — only shows once the user has STARTED, OR is fully done. Untouched stays clean. */}
            {hydrated && phase.totalItems > 0 && (isStarted || isComplete) ? (
                <span
                    className={cn(
                        "font-mono text-[0.65rem] uppercase tracking-widest transition-colors",
                        isComplete ? "text-emerald-400" : isStarted ? "text-white/50" : "text-white/30"
                    )}
                >
                    {isComplete
                        ? "Done"
                        : target >= 0.75
                            ? `Almost there · ${done} / ${phase.totalItems}`
                            : `${done} / ${phase.totalItems} done`}
                </span>
            ) : null}
        </Link>
    );
}
