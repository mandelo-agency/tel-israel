"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useSliderContext } from "./use-slider";

/**
 * SliderScrollbar — a native-style horizontal scrollbar for the slider: a thin
 * track + a draggable thumb (the Embla "Scroll Bar" archetype, rebuilt on our
 * headless wrapper).
 *
 * Reads everything from context like SliderNav — NO props from the consumer, NO
 * refs handed to the engine. Three behaviours:
 *  - the thumb's WIDTH is the viewport's share of the total track content (the
 *    native-scrollbar proportion), re-measured whenever Embla re-measures;
 *  - the thumb's POSITION mirrors api.scrollProgress() live;
 *  - DRAGGING the thumb scrubs the slider 1:1 under the pointer, and CLICKING
 *    the empty track glides to the nearest snap.
 *
 * PERFORMANCE (§3d): Embla's "scroll" event fires every animation frame, so the
 * thumb is positioned by writing style.transform straight to the DOM inside the
 * handler — NEVER React state. The provider deliberately broadcasts no continuous
 * scrollProgress; like SliderProgress's continuous mode, this component owns its
 * own local subscription. The only state-driven bits are the aria-value attrs,
 * which read selectedIndex (step-based, "select" only — the provider already
 * re-renders for that).
 *
 * THE SCRUB: dragging maps pointer-x → progress → an absolute engine position
 * via Embla's own limit (position = limit.max − progress × limit.length — the
 * exact inverse of api.scrollProgress()). scrollBody duration is zeroed for the
 * drag so the track tracks the finger with no spring lag, then restored on
 * release, where a non-dragFree slider settles onto the nearest snap. (THE
 * BENOIST LENS: the click-jump glides via api.scrollTo — nothing teleports.)
 */
export function SliderScrollbar({ className }: { className?: string }) {
    const { api, selectedIndex, slideCount, scrollPrev, scrollNext } = useSliderContext();
    const trackRef = useRef<HTMLDivElement | null>(null);
    const thumbRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!api) return;
        const track = trackRef.current;
        const thumb = thumbRef.current;
        if (!track || !thumb) return;

        const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

        // Cached layout (re-read only on measure, not per scroll frame).
        let trackWidth = 0;
        let thumbWidth = 0;
        let dragging = false;
        // Pointer-x offset INSIDE the thumb at grab time, so the thumb drags from
        // where it was grabbed instead of snapping its centre under the pointer.
        let grabOffset = 0;

        // Per-frame writer: progress → translateX, straight to the style. No state.
        const paint = () => {
            const progress = clamp01(api.scrollProgress());
            thumb.style.transform = `translateX(${progress * (trackWidth - thumbWidth)}px)`;
        };

        // Thumb width = viewport ÷ total content (floored so it never vanishes on
        // long tracks, capped at 1 when nothing overflows). Embla re-measures on
        // reInit/resize; we re-measure with it.
        const measure = () => {
            const content = api.containerNode().scrollWidth;
            const viewport = api.rootNode().offsetWidth;
            const ratio = content > 0 ? Math.min(1, Math.max(0.08, viewport / content)) : 1;
            thumb.style.width = `${ratio * 100}%`;
            trackWidth = track.offsetWidth;
            thumbWidth = thumb.offsetWidth;
            paint();
        };

        // Scrub to an absolute progress with zero spring, so the track follows the
        // pointer 1:1. limit.max − p·length is the inverse of api.scrollProgress().
        const scrubTo = (progress: number) => {
            const engine = api.internalEngine();
            const target = engine.limit.max - clamp01(progress) * engine.limit.length;
            engine.scrollBody.useBaseFriction().useDuration(0);
            engine.scrollTo.distance(target - engine.target.get(), false);
        };

        const onPointerDown = (e: PointerEvent) => {
            e.preventDefault();
            const thumbRect = thumb.getBoundingClientRect();
            if (e.clientX >= thumbRect.left && e.clientX <= thumbRect.right) {
                // Grab the thumb → live scrub until release.
                dragging = true;
                grabOffset = e.clientX - thumbRect.left;
                track.setPointerCapture(e.pointerId);
            } else {
                // Click the empty track → glide to the nearest snap for that spot.
                const trackRect = track.getBoundingClientRect();
                const range = trackRect.width - thumbWidth;
                const progress = range > 0 ? clamp01((e.clientX - trackRect.left - thumbWidth / 2) / range) : 0;
                const snaps = api.scrollSnapList();
                let nearest = 0;
                snaps.forEach((snap, i) => {
                    if (Math.abs(snap - progress) < Math.abs(snaps[nearest] - progress)) nearest = i;
                });
                api.scrollTo(nearest);
            }
        };

        const onPointerMove = (e: PointerEvent) => {
            if (!dragging) return;
            const trackRect = track.getBoundingClientRect();
            const range = trackRect.width - thumbWidth;
            scrubTo(range > 0 ? (e.clientX - trackRect.left - grabOffset) / range : 0);
        };

        const onPointerUp = () => {
            if (!dragging) return;
            dragging = false;
            // Restore the spring, then let a snapping slider settle on the nearest
            // snap; a dragFree slider rests wherever the thumb left it.
            const engine = api.internalEngine();
            engine.scrollBody.useBaseFriction().useBaseDuration();
            if (!engine.options.dragFree) api.scrollTo(api.selectedScrollSnap());
        };

        measure();
        api.on("scroll", paint);
        api.on("reInit", measure);
        api.on("resize", measure);
        track.addEventListener("pointerdown", onPointerDown);
        track.addEventListener("pointermove", onPointerMove);
        track.addEventListener("pointerup", onPointerUp);
        track.addEventListener("pointercancel", onPointerUp);

        return () => {
            api.off("scroll", paint);
            api.off("reInit", measure);
            api.off("resize", measure);
            track.removeEventListener("pointerdown", onPointerDown);
            track.removeEventListener("pointermove", onPointerMove);
            track.removeEventListener("pointerup", onPointerUp);
            track.removeEventListener("pointercancel", onPointerUp);
        };
    }, [api]);

    return (
        // The h-4 row is the HIT AREA (a 1px line is undraggable); the visible rail
        // stays hairline-thin to match SliderProgress's language. touch-none so a
        // touch scrub drives the thumb instead of scrolling the page.
        <div
            ref={trackRef}
            role="scrollbar"
            aria-orientation="horizontal"
            aria-label="Slider scroll bar"
            aria-valuemin={0}
            aria-valuemax={Math.max(slideCount - 1, 0)}
            aria-valuenow={Math.min(selectedIndex, Math.max(slideCount - 1, 0))}
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    scrollPrev();
                }
                if (e.key === "ArrowRight") {
                    e.preventDefault();
                    scrollNext();
                }
            }}
            className={cn(
                "group relative flex h-4 w-full cursor-pointer touch-none select-none items-center rounded-full outline-none focus-visible:ring-1 focus-visible:ring-white/30",
                className
            )}
        >
            <div className="h-px w-full bg-white/15" />
            <div
                ref={thumbRef}
                className="absolute inset-y-0 left-0 my-auto h-[3px] cursor-grab rounded-full bg-white/80 transition-[height,background-color] duration-200 group-hover:h-[5px] group-hover:bg-white"
                style={{ width: "0%" }}
            />
        </div>
    );
}
