"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { gsap } from "@/lib/gsap-config";
import { setupKey } from "@/lib/setup-storage";
import { cn } from "@/lib/utils";

/**
 * Checklist — tappable list items that PERSIST in localStorage so a half-finished
 * deploy can close the tab and pick up tomorrow without losing place.
 *
 * THE FUN BITS:
 *   1. A progress ring (SVG dashoffset, GSAP-tweened — same pattern as
 *      SliderProgressRing) shows how far through the list you are. Ring + count
 *      shift to emerald when 100% complete.
 *   2. Every tick (unchecked → checked) fires a small burst of emojis from the
 *      check icon. The emoji set ESCALATES with completion %:
 *        early ticks → sparkles ✨,
 *        mid → party 🎉,
 *        late → rocket 🚀,
 *        and the FINAL tick that completes the list → trophy burst 🏆 (bigger,
 *        more particles, slower spread — the dopamine cherry).
 *      Inspired by Asana's tick celebration. Pure GSAP, particles append to
 *      document.body so checklist overflow can't clip them.
 *
 * Hydration: SSR renders unchecked; a client effect reads localStorage on mount and
 * applies. Brief flash on first paint (only on the rare first-ever visit) is
 * accepted — the alternative is a useLayoutEffect+null-render flash.
 *
 * §3d-compliant: NO per-frame setState. The ring's GSAP tween writes
 * strokeDashoffset straight to the SVG, driven only by completion-count changes.
 */

export type ChecklistItem = {
    id: string;
    label: React.ReactNode;
    description?: React.ReactNode;
};

// Emoji palette by progress tier. Each tier's pool overlaps the previous so the
// transition between tiers reads as a gradient, not a sudden switch.
const EMOJI_TIERS: { upTo: number; pool: string[] }[] = [
    { upTo: 0.34, pool: ["✨", "⭐", "💫", "✨", "⭐"] },
    { upTo: 0.67, pool: ["🎉", "✨", "🎈", "🌟", "🎉"] },
    { upTo: 1.0, pool: ["🚀", "🎉", "🎊", "💪", "🔥"] },
];
const COMPLETION_POOL = ["🏆", "🎉", "🥳", "🎊", "✨", "🚀", "💪", "🌟"];

function pickEmojiPool(progressBefore: number): string[] {
    return (EMOJI_TIERS.find((t) => progressBefore <= t.upTo) ?? EMOJI_TIERS[0]).pool;
}

/**
 * Fire an emoji burst from a screen point. Each particle: appears with a small
 * back-out pop, drifts in a mostly-upward arc with a touch of gravity, rotates, and
 * fades. Particles are absolute-positioned to document.body so parent overflow can't
 * clip them and z-stacking can't hide them. Cleaned up onComplete.
 */
function fireEmojiBurst(centerX: number, centerY: number, pool: string[], grand: boolean) {
    if (typeof document === "undefined") return;

    const count = grand ? 12 : 6;
    const baseDistance = grand ? 150 : 90;
    const baseSize = grand ? 28 : 20;
    const baseDuration = grand ? 1.5 : 1.0;

    for (let i = 0; i < count; i++) {
        const span = document.createElement("span");
        span.textContent = pool[i % pool.length];
        span.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: ${baseSize}px;
            line-height: 1;
            pointer-events: none;
            user-select: none;
            z-index: 9999;
            will-change: transform, opacity;
        `;
        document.body.appendChild(span);

        // Center the element exactly on the click point (we know its size only AFTER
        // it's in the DOM). Doing this with left/top so GSAP's x/y deltas don't fight
        // a CSS translate.
        const w = span.offsetWidth;
        const h = span.offsetHeight;
        span.style.left = `${centerX - w / 2}px`;
        span.style.top = `${centerY - h / 2}px`;

        // Mostly upward, fanned ±~80°, with distance jitter.
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI * 0.9);
        const distance = baseDistance + Math.random() * (grand ? 100 : 60);
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance + (grand ? 50 : 30); // slight gravity pull
        const rotation = (Math.random() - 0.5) * (grand ? 200 : 140);
        const duration = baseDuration + Math.random() * 0.3;

        const tl = gsap.timeline({ onComplete: () => span.remove() });
        // Pop-in: scale from 0 with a gentle back-out.
        tl.fromTo(
            span,
            { scale: 0 },
            { scale: 1, duration: 0.28, ease: grand ? "back.out(2.2)" : "back.out(1.7)" }
        );
        // Drift + rotate + fade, slightly overlapping the pop-in.
        tl.to(
            span,
            { x: tx, y: ty, rotation, opacity: 0, duration, ease: "power2.out" },
            0.08
        );
    }
}

export function Checklist({
    storageKey: rawStorageKey,
    items,
}: {
    storageKey: string;
    items: ChecklistItem[];
}) {
    // Namespace the key per-project so multiple clones on localhost:5555 don't
    // share one localStorage bucket (see lib/setup-storage.ts).
    const storageKey = setupKey(rawStorageKey);
    const [checked, setChecked] = useState<Record<string, boolean>>({});
    const [hydrated, setHydrated] = useState(false);

    // PROGRESS RING refs (SliderProgressRing pattern — GSAP tweens a private scalar
    // and writes strokeDashoffset each tick; nothing teleports, mid-flight re-tweens
    // stack via overwrite:"auto").
    const ringCircleRef = useRef<SVGCircleElement | null>(null);
    const ringScalar = useRef(0); // 0..1 visual progress
    const RING_SIZE = 36;
    const RING_STROKE = 2;
    const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
    const RING_CIRC = 2 * Math.PI * RING_RADIUS;

    // Hydrate from localStorage on mount.
    useEffect(() => {
        try {
            const stored = localStorage.getItem(storageKey);
            if (stored) setChecked(JSON.parse(stored));
        } catch {
            // ignore
        }
        setHydrated(true);
    }, [storageKey]);

    const total = items.length;
    const totalDone = Object.values(checked).filter(Boolean).length;
    const target = total > 0 ? totalDone / total : 0;
    const isComplete = hydrated && total > 0 && totalDone === total;

    // Tween the ring toward target. Runs on hydration + every toggle.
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
    }, [target, RING_CIRC, hydrated]);

    const toggle = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
        const wasChecked = Boolean(checked[id]);
        const willCheck = !wasChecked;

        setChecked((prev) => {
            const next = { ...prev, [id]: willCheck };
            try {
                localStorage.setItem(storageKey, JSON.stringify(next));
            } catch {
                // ignore
            }
            return next;
        });

        // Burst ONLY on unchecked → checked. Unticking is a quiet undo.
        if (willCheck) {
            const button = e.currentTarget;
            const iconEl = button.querySelector("[data-check-icon]") ?? button;
            const rect = iconEl.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            const progressBefore = total > 0 ? totalDone / total : 0;
            const willComplete = totalDone + 1 === total;
            const pool = willComplete ? COMPLETION_POOL : pickEmojiPool(progressBefore);
            fireEmojiBurst(cx, cy, pool, willComplete);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            {/* progress header — ring + count, right-aligned. Always visible so you
                see it tick up from 0 / N to N / N. Colour shifts to emerald at 100%. */}
            <div className="flex items-center justify-end gap-3 px-1">
                <span
                    className={cn(
                        "font-mono text-[0.65rem] uppercase tracking-widest transition-colors duration-500",
                        isComplete ? "text-emerald-400" : "text-white/40"
                    )}
                >
                    {hydrated ? totalDone : 0} / {total}
                    {isComplete ? " · done" : ""}
                </span>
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
                        className={cn(
                            "transition-[stroke] duration-500",
                            isComplete ? "stroke-emerald-400" : "stroke-white"
                        )}
                        style={{
                            strokeDasharray: RING_CIRC,
                            strokeDashoffset: RING_CIRC, // starts empty; effect tweens it
                        }}
                    />
                </svg>
            </div>

            <ol className="flex flex-col gap-3">
                {items.map((item, i) => {
                    const isChecked = hydrated && Boolean(checked[item.id]);
                    return (
                        <li key={item.id}>
                            <button
                                type="button"
                                onClick={(e) => toggle(item.id, e)}
                                className={cn(
                                    "group flex w-full items-start gap-4 rounded-2xl border border-white/10 p-4 text-left transition-colors hover:border-white/30",
                                    isChecked && "border-emerald-400/30 bg-emerald-400/[0.03]"
                                )}
                            >
                                <span
                                    data-check-icon
                                    aria-hidden
                                    className={cn(
                                        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border transition-all",
                                        isChecked
                                            ? "border-emerald-400 bg-emerald-400 text-black"
                                            : "border-white/30 bg-transparent text-transparent group-hover:border-white/50"
                                    )}
                                >
                                    <Check className="size-3.5" strokeWidth={3} />
                                </span>
                                <div className="flex min-w-0 flex-col gap-1">
                                    <span className="flex items-baseline gap-2.5">
                                        <span className="shrink-0 font-mono text-[0.7rem] text-white/40">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span
                                            className={cn(
                                                "text-sm font-medium transition-colors",
                                                isChecked ? "text-white/40 line-through" : "text-white"
                                            )}
                                        >
                                            {item.label}
                                        </span>
                                    </span>
                                    {item.description ? (
                                        <span className="pl-[1.6rem] text-xs leading-relaxed text-white/50">
                                            {item.description}
                                        </span>
                                    ) : null}
                                </div>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
