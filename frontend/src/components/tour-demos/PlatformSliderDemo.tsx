"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { SliderProvider, SliderViewport, SliderReveal, SliderCounter, SliderPrev, SliderNext, useSliderContext } from "@/components/slider";
import { Button } from "@/components/ui/button";

/**
 * PlatformSliderDemo — the "Partner Platform" pattern (proven on Companial,
 * Figma 1:810): a tab bar with ONE moving pill, two-way-synced to a stacked
 * split slider. The slider's selectedIndex is the single source of truth — tabs
 * read it for the pill and write it via scrollTo; drag, arrows and counter all
 * ride the same index.
 *
 * The slide area is the SplitStackedSliderDemo recipe MIRRORED (text left, image
 * right): the image region is LAYER mode (left→right clip wipe, clip-only, never
 * opacity) with the invisible engine overlaid on the card; the text region is the
 * standard masked-eyebrow + translate-fade recipe; the nav cluster sits at the
 * bottom of the text column (the VerticalPickerSlider placement).
 */

const SLIDES = [
    {
        tab: "For Studios",
        eyebrow: "01 — For Studios",
        title: "One pattern, every audience",
        body: "Tabs, drag, arrows and counter all read the same index. Pick a lane and the pill travels with you.",
        img: "https://picsum.photos/seed/platform-one/1200/1500",
    },
    {
        tab: "For Startups",
        eyebrow: "02 — For Startups",
        title: "Switch context without losing flow",
        body: "The text swaps in place while the image wipes over the last one — newest on top, nothing jumps.",
        img: "https://picsum.photos/seed/platform-two/1200/1500",
    },
    {
        tab: "For Teams",
        eyebrow: "03 — For Teams",
        title: "Composed from proven pieces",
        body: "Split layout from SplitStackedSliderDemo, the nav cluster from VerticalPickerSlider, a travelling pill on top. No new engine code.",
        img: "https://picsum.photos/seed/platform-three/1200/1500",
    },
];

function PlatformTabs() {
    const { selectedIndex, scrollTo } = useSliderContext();
    const barRef = useRef<HTMLDivElement | null>(null);
    const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

    // One travelling pill: measure the active label, slide + resize to it. The
    // ResizeObserver re-measures when font load / viewport change shifts the labels.
    useLayoutEffect(() => {
        const measure = () => {
            const btn = btnRefs.current[selectedIndex];
            if (!btn) return;
            setPill({ x: btn.offsetLeft, w: btn.offsetWidth });
        };
        measure();
        const bar = barRef.current;
        const ro = bar && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
        if (bar && ro) ro.observe(bar);
        return () => ro?.disconnect();
    }, [selectedIndex]);

    return (
        <div className="flex max-w-full justify-center overflow-x-auto">
            <div ref={barRef} className="relative inline-flex items-center rounded-full border border-white/20 p-2">
                {pill && <div aria-hidden className="absolute inset-y-2 left-0 rounded-full bg-white motion-safe:transition-[transform,width] motion-safe:duration-300 motion-safe:ease-out" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />}
                {SLIDES.map((s, i) => (
                    <Fragment key={s.tab}>
                        <button
                            ref={(el) => {
                                btnRefs.current[i] = el;
                            }}
                            type="button"
                            aria-pressed={i === selectedIndex}
                            onClick={() => scrollTo(i)}
                            className={`relative z-10 whitespace-nowrap rounded-full px-2.5 py-2 text-xs sm:px-5 sm:text-sm motion-safe:transition-colors motion-safe:duration-300 ${i === selectedIndex ? "text-neutral-900" : "text-white/70"}`}
                        >
                            {s.tab}
                        </button>
                    </Fragment>
                ))}
            </div>
        </div>
    );
}

export function PlatformSliderDemo() {
    return (
        <SliderProvider options={{ loop: true, align: "start" }}>
            <SliderReveal stacked />

            <div className="flex flex-col gap-10">
                <PlatformTabs />

                {/* Two synced regions, the SplitStackedSliderDemo mirror: TEXT (left) +
                    IMAGE (right). Both are stacks of [data-slide-reveal] slides on the
                    SAME index the tabs read/write. */}
                <div className="mx-auto grid w-full max-w-5xl select-none grid-cols-1 items-center gap-10 text-left md:grid-cols-[1fr_1.1fr] md:gap-16">
                    {/* ── TEXT region (left) — standard reveal recipe + the nav cluster ── */}
                    <div className="flex min-w-0 flex-col gap-8">
                        <div className="relative flex-1" data-match-height="">
                            {SLIDES.map((s) => (
                                <article key={s.tab} data-slide-reveal className="absolute inset-0 flex flex-col gap-6 py-2">
                                    <div className="flex flex-col gap-4">
                                        <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.7" data-stagger="0" data-ease="power3.out" className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                                            {s.eyebrow}
                                        </span>

                                        <h4 data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[16ch] translate-y-4 text-2xl font-medium leading-tight text-white opacity-0 sm:text-3xl">
                                            {s.title}
                                        </h4>
                                    </div>

                                    <p data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[42ch] translate-y-4 text-sm leading-relaxed text-white/60 opacity-0">
                                        {s.body}
                                    </p>

                                    {/* Reveal attrs live on the WRAPPER, never on the Button —
                                        its own CSS transition fights the GSAP tween. (No `xl` size
                                        variant in this package's Button, so the pill sizing rides
                                        the className.) */}
                                    <div data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" data-delay="0.1" className="translate-y-4 opacity-0">
                                        <Button type="button" variant="outline" className="h-12 w-fit gap-2 rounded-full border-white/20 bg-transparent px-8 text-lg text-white hover:bg-white/10 hover:text-white">
                                            Read more
                                        </Button>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="flex shrink-0 items-center gap-5">
                            <SliderPrev />
                            <SliderCounter />
                            <SliderNext />
                        </div>
                    </div>

                    {/* ── IMAGE region (right) — LAYER mode, left→right clip wipe. The
                        invisible engine sits on top of THIS card. ── */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
                        {SLIDES.map((s) => (
                            <article key={s.tab} data-slide-reveal data-slide-layer className="absolute inset-0">
                                {/* -inset-px so the rounded clip never exposes a hairline. The inline
                                    [clip-path] class is the hidden START (clipped from the right);
                                    data-clip is the open END → a left→right wipe. CLIP-ONLY — never
                                    add data-opacity to a layer image. */}
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={s.img}
                                        alt=""
                                        data-reveal
                                        data-clip="inset(0% 0% 0% 0%)"
                                        data-duration="0.9"
                                        data-ease="power3.out"
                                        className="block h-full w-full object-cover [clip-path:inset(0%_100%_0%_0%)]"
                                    />
                                </div>
                            </article>
                        ))}

                        {/* invisible engine on top of the card — empty full-height cells,
                            draggable. z-20 keeps the drag handle above the bounded layer z's. */}
                        <SliderViewport className="absolute inset-0 z-20 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
                            {SLIDES.map((s) => (
                                <div key={s.tab} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
                            ))}
                        </SliderViewport>
                    </div>
                </div>
            </div>
        </SliderProvider>
    );
}
