"use client";

import { SliderProvider, SliderViewport, SliderNav, SliderReveal } from "@/components/slider";

/**
 * SlideRevealDemo — the per-slide TEXT-REVEAL demo (the ⭐ slider intent).
 *
 * Proves the THIRD reveal trigger: slide-change. As each slide becomes active, its
 * heading word-rolls out of a mask and its body + meta fade up — using the SAME
 * reveal vocabulary as scroll/arrival (data-split, data-split-mask, data-translate-y,
 * data-opacity). NO new attributes. The only new thing is the trigger:
 *   • <SliderReveal/> mounted inside the provider = "fire reveals on slide-change".
 *   • data-slide-reveal on each slide = "my reveals fire when I'm active".
 *   • data-reveal on the children = "SliderReveal owns me" (a trigger-neutral marker,
 *     NOT data-scroll-animate/data-on-enter, so the global provider doesn't double-fire).
 *
 * Replays every activation by default (drag back and forth — it re-rolls), so the
 * trigger is self-evidently a slide-change trigger, not a one-time on-load reveal.
 *
 * START-STATE LAW: the body <p> and meta <span> ship opacity-0 (+ a translate) on the
 * element. The heading uses data-split-mask, which owns its start state internally —
 * so it gets NO manual start (the documented carve-out).
 *
 * Palette: indigo / rose / amber / emerald on #0a0a0a. min-h, never fixed h.
 */

type Slide = { eyebrow: string; title: string; body: string; bg: string };

const ITEMS: Slide[] = [
    {
        eyebrow: "01 — Strategy",
        title: "We start with the hard questions.",
        body: "Positioning, audience, and the one thing the site has to do. Everything visual follows from that.",
        bg: "bg-indigo-500",
    },
    {
        eyebrow: "02 — Design",
        title: "Then we make it unmistakably yours.",
        body: "A system, not a template — type, motion, and rhythm tuned until it could only be your brand.",
        bg: "bg-rose-500",
    },
    {
        eyebrow: "03 — Build",
        title: "Engineered to stay fast.",
        body: "Composed, accessible, and quick on every device — the polish holds up long after launch.",
        bg: "bg-amber-400 text-neutral-900",
    },
    {
        eyebrow: "04 — Launch",
        title: "And we hand you the keys.",
        body: "Content you control, motion that's documented, and a codebase your team can actually own.",
        bg: "bg-emerald-500",
    },
];

export function SlideRevealDemo() {
    return (
        <SliderProvider options={{ align: "center", containScroll: "trimSnaps" }}>
            <SliderReveal />

            <div className="flex select-none flex-col gap-8">
                <SliderViewport trackClassName="gap-4">
                    {ITEMS.map((s) => (
                        <article
                            key={s.eyebrow}
                            data-slide-reveal
                            className="min-w-0 shrink-0 grow-0 basis-full sm:basis-[86%] lg:basis-[68%]"
                        >
                            <div className={`flex min-h-[22rem] flex-col justify-end gap-4 overflow-hidden rounded-3xl p-10 shadow-2xl sm:min-h-[26rem] sm:p-14 ${s.bg}`}>
                                {/* eyebrow — fades up first */}
                                <span
                                    data-reveal
                                    data-translate-y="0px"
                                    data-opacity="1"
                                    data-duration="0.5"
                                    className="translate-y-3 font-mono text-[0.7rem] uppercase tracking-widest opacity-0"
                                >
                                    {s.eyebrow}
                                </span>

                                {/* headline — words rise out of a mask (owns its start state) */}
                                <h3
                                    data-reveal
                                    data-split="words"
                                    data-split-mask="true"
                                    data-duration="0.7"
                                    data-delay="0.08"
                                    data-stagger="0.06"
                                    className="text-3xl font-medium leading-tight sm:text-5xl"
                                >
                                    {s.title}
                                </h3>

                                {/* body — fades up last */}
                                <p
                                    data-reveal
                                    data-translate-y="0px"
                                    data-opacity="1"
                                    data-duration="0.6"
                                    data-delay="0.35"
                                    className="max-w-md translate-y-4 text-sm opacity-0 sm:text-base"
                                >
                                    {s.body}
                                </p>
                            </div>
                        </article>
                    ))}
                </SliderViewport>

                <SliderNav />
            </div>
        </SliderProvider>
    );
}
