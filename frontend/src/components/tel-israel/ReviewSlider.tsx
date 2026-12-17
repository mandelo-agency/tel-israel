"use client";

import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter } from "@/components/slider";

type Review = { quote: string; by: string };

// Recensies als slider op de donkerblauwe band: witte kaarten met grote quote-glyph,
// de Embla-engine uit de boilerplate, prev/next en teller.
export function ReviewSlider({ reviews }: { reviews: readonly Review[] }) {
    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
          <div className="tel-wrap">
            <SliderViewport className="overflow-visible" trackClassName="gap-6">
                {reviews.map((review) => (
                    <figure
                        key={review.by}
                        className="relative flex min-w-0 shrink-0 grow-0 basis-[86%] flex-col gap-6 overflow-hidden rounded-3xl bg-white p-8 text-tel-night shadow-2xl md:basis-[44%] md:p-10"
                    >
                        <span aria-hidden className="font-heading text-7xl leading-none text-tel-orange">“</span>
                        <blockquote className="relative font-heading text-2xl leading-snug md:text-[1.7rem]">{review.quote}</blockquote>
                        <figcaption className="relative mt-auto flex items-center gap-3 pt-4">
                            <span aria-hidden className="h-px w-8 bg-tel-orange" />
                            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-tel-blue">{review.by}</span>
                        </figcaption>
                    </figure>
                ))}
            </SliderViewport>
            <div className="mt-10 flex items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                    <SliderPrev className="rounded-full border border-white/30 p-3 text-white hover:border-white" />
                    <SliderNext className="rounded-full border border-white/30 p-3 text-white hover:border-white" />
                </div>
                <SliderCounter className="font-mono text-sm text-white/70" />
            </div>
          </div>
        </SliderProvider>
    );
}
