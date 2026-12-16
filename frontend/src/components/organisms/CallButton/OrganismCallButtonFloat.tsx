"use client";

import { AtomImage } from "@/components/atoms/Image/AtomImage";
import { useEffect, useId, useRef, useState } from "react";
import { AtomCallPill } from "@/components/atoms/CallPill/AtomCallPill";
import { cn } from "@/lib/utils";
import type { OrganismCallButtonFloatProps } from "./propTypes";

/** Pill folds into the avatar after this much scrolling (design: 160px). */
const FOLD_AFTER = 160;
/** A pill opened by tapping the avatar folds again after this much more scrolling (design: 80px). */
const REFOLD_AFTER = 80;

/**
 * Client part of OrganismCallButton: fixed bottom right, pill + avatar.
 * - Open at the top of the page, folded into the avatar once scrolled; the avatar opens/closes it.
 * - Moves up with the footer so it never covers the footer's content.
 */
export function OrganismCallButtonFloat({ label, phoneNumber, avatar }: OrganismCallButtonFloatProps) {
    const pillId = useId();
    const [folded, setFolded] = useState(false);
    const [lift, setLift] = useState(0);
    const openedAt = useRef<number | null>(null);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const y = window.scrollY;

            const footer = document.querySelector("footer");
            const overlap = footer ? window.innerHeight - footer.getBoundingClientRect().top + 4 : 0;
            setLift(Math.max(0, Math.round(overlap)));

            if (y <= FOLD_AFTER) {
                openedAt.current = null;
                setFolded(false);
            } else if (openedAt.current === null) {
                setFolded(true);
            } else if (Math.abs(y - openedAt.current) > REFOLD_AFTER) {
                openedAt.current = null;
                setFolded(true);
            }
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    const toggle = () => {
        if (folded) {
            openedAt.current = window.scrollY;
            setFolded(false);
        } else {
            openedAt.current = null;
            setFolded(true);
        }
    };

    return (
        <div
            className="fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-40 md:right-[max(24px,env(safe-area-inset-right))]"
            style={{ transform: lift ? `translateY(${-lift}px)` : undefined }}
        >
            <div className="flex items-center gap-2 transition-[opacity,translate] duration-(--duration-button) ease-out-expo starting:translate-y-8 starting:opacity-0 motion-reduce:transition-none">
                <AtomCallPill
                    id={pillId}
                    href={`tel:${phoneNumber}`}
                    label={label}
                    aria-hidden={folded || undefined}
                    tabIndex={folded ? -1 : undefined}
                    className={cn(
                        "origin-right transition-[opacity,translate,scale] motion-reduce:transition-none",
                        // Folding is quicker than opening, as in the design.
                        folded
                            ? "pointer-events-none translate-x-7 scale-50 opacity-0 duration-(--duration-base) ease-signature"
                            : "duration-(--duration-button) ease-out-expo",
                    )}
                />
                <button
                    type="button"
                    onClick={toggle}
                    aria-label={folded ? "Toon belknop" : "Verberg belknop"}
                    aria-expanded={!folded}
                    aria-controls={pillId}
                    className="relative size-14 shrink-0 cursor-pointer overflow-hidden rounded-full bg-navy-700/12 transition-transform duration-(--duration-base) ease-action hover:scale-106 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-green motion-reduce:transition-none"
                >
                    {avatar && <AtomImage media={avatar} alt="" fill sizes="56px" className="object-contain" />}
                </button>
            </div>
        </div>
    );
}
