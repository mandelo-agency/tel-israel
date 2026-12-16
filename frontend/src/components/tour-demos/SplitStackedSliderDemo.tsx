"use client";

import { SliderProvider, SliderViewport, SliderReveal, SliderProgress, SliderCounter, SliderPrev, SliderNext } from "@/components/slider";

/**
 * SplitStackedSliderDemo — the stacked cross-fade archetype, MIRRORED: IMAGE on the
 * LEFT, TEXT on the RIGHT, with generous column spacing. Same invisible-engine +
 * slide-change-reveal wiring as StackedSliderDemo, with ONE deliberate difference:
 * the image reveals with a left→right CLIP WIPE (data-slide-layer + data-clip), NOT
 * an opacity fade. The arriving image wipes in over the previous one (which persists
 * underneath) and stays — newest on top, climbing under mash. (THE BENOIST LENS.)
 *
 * HOW IT'S WIRED (two synced [data-slide-reveal] regions, one shared index):
 *   - IMAGE region (left) carries data-slide-layer: each <img> ships its hidden START
 *     clip as an inline class `[clip-path:inset(0%_100%_0%_0%)]` (fully clipped from the
 *     RIGHT = nothing visible) and animates to data-clip="inset(0% 0% 0% 0%)" (open) —
 *     a left→right reveal. CLIP-ONLY: NEVER add data-opacity to a layer image, or you
 *     get disappear-then-appear instead of the wipe-over-the-top climb.
 *   - TEXT region (right) is the standard recipe: masked eyebrow (data-split lines +
 *     mask, owns its start) + heading & body translate-fade (ship opacity-0 +
 *     translate-y-4 on the element — THE #1 LAW).
 *   - The invisible <SliderViewport> (empty, opacity-0, basis-full cells) overlays the
 *     IMAGE so dragging the visible art drives the index but shows nothing.
 *
 * Palette accents on #0a0a0a. min-h, never fixed h.
 */

const SLIDES = [
    {
        img: "https://picsum.photos/seed/split-one/1200/1500",
        eyebrow: "01 — Discovery",
        title: "Start where the value is",
        body: "We map the audience and the single job the page must do before a pixel is placed.",
        ring: "ring-indigo-500/40",
    },
    {
        img: "https://picsum.photos/seed/split-two/1200/1500",
        eyebrow: "02 — Direction",
        title: "Shape a system, not a screen",
        body: "Type, colour, motion and rhythm tuned until the result could only be your brand.",
        ring: "ring-rose-500/40",
    },
    {
        img: "https://picsum.photos/seed/split-three/1200/1500",
        eyebrow: "03 — Delivery",
        title: "Built to stay fast",
        body: "Composed, accessible and quick on every device — the polish is structural.",
        ring: "ring-amber-400/40",
    },
    {
        img: "https://picsum.photos/seed/split-four/1200/1500",
        eyebrow: "04 — Handover",
        title: "We hand you the keys",
        body: "Content you control, motion that's documented, a codebase your team can own.",
        ring: "ring-emerald-500/40",
    },
];

export function SplitStackedSliderDemo() {
    return (
        <SliderProvider options={{ loop: true, align: "start" }}>
            <SliderReveal stacked />

            <div className="mx-auto flex w-full max-w-5xl select-none flex-col gap-8">
                {/* Two synced regions, MIRRORED: IMAGE (left) + TEXT (right), with a wide
                    column gap. Both are stacks of [data-slide-reveal] slides on the SAME index. */}
                <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
                    {/* ── IMAGE region (left) — LAYER mode, left→right clip wipe. The invisible
                        engine sits on top of THIS card. ── */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
                        {SLIDES.map((s) => (
                            <article key={s.eyebrow} data-slide-reveal data-slide-layer className="absolute inset-0">
                                {/* -inset-px so the rounded clip never exposes a hairline. block img
                                    kills the inline-baseline descender gap. NO transform / NO opacity on
                                    the image — the reveal is the clip wipe ONLY (data-clip). The inline
                                    [clip-path] class is the hidden START (clipped from the right); data-clip
                                    is the open END → a left→right wipe. */}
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

                        {/* invisible engine on top of the card — empty full-height cells, draggable.
                            z-20 keeps the drag handle ABOVE the layer images (whose z-index is now
                            BOUNDED to a single-digit band by liftLayer) and BELOW the site nav (z-50). */}
                        <SliderViewport className="absolute inset-0 z-20 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
                            {SLIDES.map((s) => (
                                <div key={s.eyebrow} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
                            ))}
                        </SliderViewport>
                    </div>

                    {/* ── TEXT region (right) — standard reveal recipe ── */}
                    <div data-match-height className="relative">
                        {SLIDES.map((s) => (
                            <article key={s.eyebrow} data-slide-reveal className="absolute inset-0 flex flex-col justify-between py-2">
                                <div className="flex flex-col gap-4">
                                    <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.7" data-stagger="0" data-ease="power3.out" className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                                        {s.eyebrow}
                                    </span>

                                    <h3 data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="translate-y-4 text-3xl font-medium leading-tight text-white opacity-0 sm:text-4xl">
                                        {s.title}
                                    </h3>
                                </div>

                                <p data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[30ch] translate-y-4 text-sm text-white/60 opacity-0">
                                    {s.body}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Nav row: rolling counter → progress line (fills) → arrows. */}
                <div className="flex items-center gap-5">
                    <SliderCounter />
                    <SliderProgress className="flex-1" />
                    <div className="flex shrink-0 items-center gap-3">
                        <SliderPrev />
                        <SliderNext />
                    </div>
                </div>
            </div>
        </SliderProvider>
    );
}
