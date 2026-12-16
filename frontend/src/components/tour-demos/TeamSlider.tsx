"use client";

import { SliderProvider, SliderViewport, SliderProgress, SliderProgressRing, SliderCounter, SliderPrev, SliderNext } from "@/components/slider";

/**
 * TeamSlider — the first concrete consumer of the headless slider wrapper.
 *
 * This is the "line + arrows + progress" pattern (the shape of the old Swiper
 * TeamSlider, rebuilt on our Embla wrapper): a title row, a peeking multi-card
 * track, and a continuous progress bar + prev/next arrows underneath.
 *
 * Note what this component does NOT do: it never touches Embla, never holds a ref,
 * never wires nav. It composes <SliderProvider> + <SliderViewport> + <SliderNav>
 * and writes the card markup. Layout (how many cards peek) is pure Tailwind on the
 * slides via `basis-*` — the headless pattern.
 *
 * Palette: indigo / rose / amber / emerald / sky on #0a0a0a (the house demo palette).
 * min-h on the cards, never fixed h, so content can't clip.
 */

const MEMBERS = [
    { name: "Ava Petersen", role: "Creative Director", accent: "bg-indigo-500" },
    { name: "Liam de Vries", role: "Lead Engineer", accent: "bg-rose-500" },
    { name: "Noor Jansen", role: "Motion Designer", accent: "bg-amber-400 text-neutral-900" },
    { name: "Sem Bakker", role: "Strategy", accent: "bg-emerald-500" },
    { name: "Yuki Tanaka", role: "Art Direction", accent: "bg-sky-500" },
    { name: "Mara Cohen", role: "Producer", accent: "bg-indigo-500" },
];

export function TeamSlider() {
    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
            <div className="flex flex-col gap-8">
                <div className="flex items-end justify-between gap-6">
                    <h3 className="text-2xl font-medium text-white">The team</h3>
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">Drag · or use the arrows</span>
                </div>

                <SliderViewport className="overflow-visible" trackClassName="gap-4">
                    {MEMBERS.map((m) => (
                        <article
                            key={m.name}
                            className="min-w-0 shrink-0 grow-0 basis-[78%] sm:basis-[46%] lg:basis-[31%]"
                        >
                            <div className={`flex min-h-72 flex-col justify-end rounded-2xl p-6 text-white shadow-2xl ${m.accent}`}>
                                <p className="text-lg font-medium">{m.name}</p>
                                <p className="mt-1 text-sm opacity-80">{m.role}</p>
                            </div>
                        </article>
                    ))}
                </SliderViewport>

                {/* Nav row: ring (far left) → rolling counter → progress line (fills) → arrows. */}
                <div className="flex items-center gap-5">
                    <SliderProgressRing />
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
