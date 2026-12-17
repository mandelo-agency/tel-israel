"use client";

import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter } from "@/components/slider";

type Review = { quote: string; by: string };

// Recensies als slider: de Embla-engine uit de boilerplate, met prev/next en teller.
export function ReviewSlider({ reviews }: { reviews: readonly Review[] }) {
    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
            <SliderViewport trackClassName="gap-6 px-6">
                {reviews.map((review) => (
                    <figure
                        key={review.by}
                        className="flex min-w-0 shrink-0 grow-0 basis-[85%] flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-forest-800 p-7 md:basis-[40%]"
                    >
                        <blockquote className="leading-relaxed text-white/90">“{review.quote}”</blockquote>
                        <figcaption className="text-sm font-semibold text-sun">— {review.by}</figcaption>
                    </figure>
                ))}
            </SliderViewport>
            <div className="container mx-auto mt-8 flex items-center justify-between gap-6 px-6">
                <div className="flex items-center gap-3">
                    <SliderPrev className="rounded-full border border-white/20 p-3 text-white hover:border-white" />
                    <SliderNext className="rounded-full border border-white/20 p-3 text-white hover:border-white" />
                </div>
                <SliderCounter className="font-mono text-sm text-white/70" />
            </div>
        </SliderProvider>
    );
}
