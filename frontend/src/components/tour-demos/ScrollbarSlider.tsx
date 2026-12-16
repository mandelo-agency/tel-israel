"use client";

import { SliderProvider, SliderViewport, SliderScrollbar, SliderCounter, SliderPrev, SliderNext } from "@/components/slider";

/**
 * ScrollbarSlider — the "draggable scroll bar" pattern (the Embla Scroll Bar
 * example, rebuilt on our headless wrapper): a peeking numbered-card track with
 * a native-style scrollbar underneath — thumb width is the viewport's share of
 * the content, dragging it scrubs the slider 1:1, clicking the track glides to
 * the nearest snap.
 *
 * Like TeamSlider, note what this component does NOT do: it never touches Embla,
 * never holds a ref, never wires the bar. It composes <SliderProvider> +
 * <SliderViewport> + the nav pieces; SliderScrollbar reads the same context the
 * arrows do. Layout (how many cards peek) is pure Tailwind via `basis-*`.
 *
 * Palette: indigo / rose / amber / emerald / sky on #0a0a0a (the house demo
 * palette). min-h on the cards, never fixed h.
 */

const ACCENTS = [
    "bg-indigo-500",
    "bg-rose-500",
    "bg-amber-400 text-neutral-900",
    "bg-emerald-500",
    "bg-sky-500",
];

const CARDS = Array.from({ length: 10 }, (_, i) => ({
    number: String(i + 1).padStart(2, "0"),
    accent: ACCENTS[i % ACCENTS.length],
}));

export function ScrollbarSlider() {
    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps", dragFree: true }}>
            <div className="flex flex-col gap-8">
                <div className="flex items-end justify-between gap-6">
                    <h3 className="text-2xl font-medium text-white">Ten frames</h3>
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">Drag the cards · or the bar</span>
                </div>

                <SliderViewport className="overflow-visible" trackClassName="gap-4">
                    {CARDS.map((c) => (
                        <article
                            key={c.number}
                            className="min-w-0 shrink-0 grow-0 basis-[58%] sm:basis-[34%] lg:basis-[22%]"
                        >
                            <div className={`flex min-h-60 flex-col justify-between rounded-2xl p-6 text-white shadow-2xl ${c.accent}`}>
                                <span className="font-mono text-[0.65rem] uppercase tracking-widest opacity-60">Frame</span>
                                <p className="font-mono text-5xl font-medium leading-none">{c.number}</p>
                            </div>
                        </article>
                    ))}
                </SliderViewport>

                {/* Controls row: rolling counter (step-based, "select" only) → the
                    draggable bar (continuous, per-frame style writes) → arrows. */}
                <div className="flex items-center gap-5">
                    <SliderCounter />
                    <SliderScrollbar className="flex-1" />
                    <div className="flex shrink-0 items-center gap-3">
                        <SliderPrev />
                        <SliderNext />
                    </div>
                </div>
            </div>
        </SliderProvider>
    );
}
