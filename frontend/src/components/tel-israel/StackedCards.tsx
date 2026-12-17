"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Draggable } from "gsap/Draggable";
import { gsap } from "@/lib/gsap-config";

gsap.registerPlugin(Draggable);

export type StackItem = { id: string; src: string; alt: string };

// Gedrag en timing van de Osmo-resource "Stacked Cards": de bovenste kaart sleep je weg,
// de volgende komt naar voren, en de weggegooide kaart schuift onderaan weer in.
const ROTATE = 4;
const EASE_BEFORE = { duration: 0.2, ease: "power2.out" };
const EASE_AFTER = { duration: 1, ease: "elastic.out(1,0.75)" };

export function StackedCards({ items }: { items: readonly StackItem[] }) {
    // Volgorde van de stapel als indices in `items`. Vooraan staat de bovenste kaart.
    const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
    // Rotatierichting; wisselt bij elke wissel, zoals in de resource.
    const [tilt, setTilt] = useState(ROTATE);
    // Verhoogt om de sleep-instanties opnieuw op te bouwen na een snap-back.
    const [cycle, setCycle] = useState(0);

    const wrapRefs = useRef<(HTMLDivElement | null)[]>([]);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    // Kaart die na een wissel van onderen moet inschuiven.
    const pendingIn = useRef<{ idx: number; from: number } | null>(null);
    const flickRef = useRef<(() => void) | null>(null);

    useLayoutEffect(() => {
        const pending = pendingIn.current;
        if (!pending) return;
        pendingIn.current = null;
        const el = cardRefs.current[pending.idx];
        if (el) gsap.fromTo(el, { x: pending.from, rotation: 0 }, { x: 0, rotation: 0, ...EASE_AFTER });
    }, [order]);

    useEffect(() => {
        const frontIdx = order[0];
        const secondIdx = order[1];
        const frontEl = cardRefs.current[frontIdx];
        const secondEl = cardRefs.current[secondIdx];
        const frontWrap = wrapRefs.current[frontIdx];
        const secondWrap = wrapRefs.current[secondIdx];
        if (!frontEl || !secondEl || !frontWrap || !secondWrap) return;

        frontWrap.style.pointerEvents = "auto";
        secondWrap.style.pointerEvents = "none";

        const width = frontEl.getBoundingClientRect().width;
        const full = width * 1.15;
        const t = width * 0.1;

        let frontDrag: Draggable | undefined;
        let secondDrag: Draggable | undefined;

        const advance = (from: number) => {
            pendingIn.current = { idx: frontIdx, from };
            setTilt((v) => -v);
            setOrder((o) => [...o.slice(1), o[0]]);
        };

        const flick = (dir?: "left" | "right", skipHome = false, releaseX = 0) => {
            const d = dir ?? (tilt > 0 ? "right" : "left");
            frontDrag?.disable();
            const exitX = d === "right" ? full : -full;

            if (skipHome) {
                advance(Number(gsap.getProperty(frontEl, "x")));
                return;
            }
            gsap.fromTo(
                frontEl,
                { x: releaseX, rotation: 0 },
                {
                    x: exitX,
                    ...EASE_BEFORE,
                    onComplete() {
                        gsap.set(frontEl, { x: 0, rotation: 0 });
                        advance(exitX);
                    },
                },
            );
        };

        const resetCycle = () => setCycle((c) => c + 1);

        frontDrag = Draggable.create(frontEl, {
            type: "x",
            onDrag() {
                let raw = this.x;
                if (Math.abs(raw) > full) {
                    const over = Math.abs(raw) - full;
                    raw = (raw > 0 ? 1 : -1) * (full + over * 0.1);
                }
                gsap.set(frontEl, { x: raw, rotation: 0 });
            },
            onDragEnd() {
                const x = this.x;
                const dir = x > 0 ? "right" : "left";
                this.disable();
                secondDrag?.enable();
                frontWrap.style.pointerEvents = "none";
                secondWrap.style.pointerEvents = "auto";

                if (Math.abs(x) <= t) {
                    gsap.to(frontEl, { x: 0, rotation: 0, ...EASE_BEFORE, onComplete: resetCycle });
                } else if (Math.abs(x) <= full) {
                    flick(dir, false, x);
                } else {
                    flick(dir, true);
                }
            },
        })[0];

        secondDrag = Draggable.create(secondEl, {
            type: "x",
            onDrag() {
                let raw = this.x;
                if (Math.abs(raw) > full) {
                    const over = Math.abs(raw) - full;
                    raw = (raw > 0 ? 1 : -1) * (full + over * 0.2);
                }
                gsap.set(secondEl, { x: raw, rotation: 0 });
            },
            onDragEnd() {
                gsap.to(secondEl, { x: 0, rotation: 0, ...EASE_BEFORE });
            },
        })[0];
        secondDrag.disable();

        flickRef.current = () => flick();

        return () => {
            frontDrag?.kill();
            secondDrag?.kill();
        };
    }, [order, tilt, cycle]);

    return (
        <div className="flex w-full flex-col items-center gap-8">
            <div className="relative w-full max-w-[22rem] select-none">
                <div style={{ paddingTop: "117.5%" }} />
                {order.map((idx, pos) => {
                    const item = items[idx];
                    const deg = pos === 0 || pos === 2 ? tilt : -tilt;
                    const active = pos <= 1;
                    return (
                        <div
                            key={item.id}
                            ref={(el) => {
                                wrapRefs.current[idx] = el;
                            }}
                            className="absolute inset-0"
                            style={{ zIndex: pos < 3 ? 3 - pos : 0, transform: `rotate(${deg}deg)` }}
                        >
                            <div
                                ref={(el) => {
                                    cardRefs.current[idx] = el;
                                }}
                                className="absolute inset-0 overflow-hidden border-[0.1875em] border-tel-night bg-white"
                                style={{
                                    borderRadius: "1.6em",
                                    boxShadow: active ? "0 0.5em 0 0 rgba(0,0,0,0.15)" : "0 0.5em 0 0 rgba(0,0,0,0)",
                                    transition: "box-shadow 0.25s cubic-bezier(0.625,0.05,0,1)",
                                }}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    draggable={false}
                                    loading="lazy"
                                    className="pointer-events-none absolute object-cover"
                                    style={{
                                        top: "0.9em",
                                        left: "0.9em",
                                        width: "calc(100% - 1.8em)",
                                        height: "calc(100% - 4.5em)",
                                        borderRadius: "0.7em",
                                        userSelect: "none",
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            <button
                type="button"
                onClick={() => flickRef.current?.()}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-tel-orange pl-5 pr-6 text-sm font-semibold text-white transition-colors hover:bg-tel-orange-700"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="M1 4V10H7" stroke="currentColor" strokeWidth="2" />
                    <path d="M23 20V14H17" stroke="currentColor" strokeWidth="2" />
                    <path d="M20.5 8.99998C19.6855 6.75968 18.0244 4.92842 15.8739 3.89992C13.7235 2.87143 11.2553 2.72782 9 3.49998C7.7459 3.98238 6.59283 4.69457 5.6 5.59998L1 9.99998M23 14L18.4 18.4C16.6963 20.0855 14.3965 21.0308 12 21.0308C9.60347 21.0308 7.30368 20.0855 5.6 18.4C4.69459 17.4072 3.9824 16.2541 3.5 15" stroke="currentColor" strokeWidth="2" />
                </svg>
                Schuif door
            </button>
        </div>
    );
}
