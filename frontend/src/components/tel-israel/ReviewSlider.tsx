"use client";

import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter, useSliderContext } from "@/components/slider";
import { cn } from "@/lib/utils";

type Review = { quote: string; by: string };

const badgeColors = ["bg-tel-orange text-white", "bg-tel-blue text-white", "bg-tel-red text-white", "bg-tel-grey text-tel-night"];

const navButton = "size-14 rounded-none border-0 bg-white/10 text-white hover:bg-tel-orange hover:text-white";

// Bovenaan: een pil per bron. De actieve pil is wit, de rest is transparant met een dunne rand.
function ReviewTabs({ reviews }: { reviews: readonly Review[] }) {
    const { selectedIndex, scrollTo } = useSliderContext();
    return (
        <div className="mb-10 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {reviews.map((review, i) => {
                const active = i === selectedIndex;
                return (
                    <button
                        key={review.by}
                        type="button"
                        onClick={() => scrollTo(i)}
                        aria-current={active ? "true" : undefined}
                        className={cn(
                            "flex shrink-0 cursor-pointer items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-5 text-left text-sm transition duration-300",
                            active ? "border-white bg-white text-tel-night" : "border-white/25 text-white/80 hover:border-white hover:text-white",
                        )}
                    >
                        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full font-heading text-lg", badgeColors[i % badgeColors.length])}>
                            {review.by.charAt(0)}
                        </span>
                        <span className="max-w-56 truncate">{review.by}</span>
                    </button>
                );
            })}
        </div>
    );
}

// Recensies als slider op de donkerblauwe band: links het boek, rechts de quote in een blauwe kaart.
// Eén recensie per keer; de viewport knipt de volgende slide af binnen de tel-wrap.
export function ReviewSlider({ reviews }: { reviews: readonly Review[] }) {
    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
          <div className="tel-wrap">
            <ReviewTabs reviews={reviews} />

            <SliderViewport className="overflow-clip" trackClassName="gap-6">
                {reviews.map((review, i) => (
                    <figure
                        key={review.by}
                        className="grid min-w-0 shrink-0 grow-0 basis-full overflow-hidden md:grid-cols-[5fr_7fr]"
                    >
                        <div className="relative min-h-80 overflow-hidden bg-white md:min-h-[28rem]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/tel-israel/Tel-Israel_stripboek.png" alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full select-none object-contain p-10" />
                            <figcaption className="absolute inset-x-6 bottom-6 flex items-center gap-4 bg-white p-4 text-tel-night shadow-xl">
                                <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-full font-heading text-xl", badgeColors[i % badgeColors.length])}>
                                    {review.by.charAt(0)}
                                </span>
                                <span className="min-w-0 font-semibold leading-snug">{review.by}</span>
                            </figcaption>
                        </div>

                        <div className="relative flex flex-col justify-center gap-6 bg-gradient-to-br from-[#8ecbff] via-tel-blue to-tel-blue-700 p-8 text-white md:p-14">
                            <span aria-hidden className="font-heading text-8xl leading-none text-white/60">“</span>
                            <blockquote className="font-heading text-2xl leading-snug md:text-[2rem] md:leading-snug">{review.quote}</blockquote>
                        </div>
                    </figure>
                ))}
            </SliderViewport>

            <div className="mt-10 flex items-center justify-between gap-6">
                <SliderCounter className="font-mono text-sm text-white/70" />
                <div className="flex gap-px">
                    <SliderPrev className={navButton} />
                    <SliderNext className={navButton} />
                </div>
            </div>
          </div>
        </SliderProvider>
    );
}
