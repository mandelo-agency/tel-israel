"use client";

import { useState } from "react";
import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter, useSliderContext } from "@/components/slider";
import { cn } from "@/lib/utils";
import { sliderNavButton } from "./slider-styles";

type VideoBase = { eyebrow: string; headline: string; caption: string; poster: string };

export type VideoSlide =
    | (VideoBase & { kind: "vimeo"; vimeoId: string })
    | (VideoBase & { kind: "link"; href: string });

const playIcon = (
    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
    </svg>
);

// Pil rechtsboven: witte pil met tekst en een oranje ronde play-knop.
const playPill =
    "absolute right-5 top-5 z-10 flex cursor-pointer items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-5 text-sm font-semibold text-tel-night transition-transform duration-300 hover:scale-105 md:right-8 md:top-8 md:text-base";

const playCircle = "flex size-10 shrink-0 items-center justify-center rounded-full bg-tel-orange text-white md:size-11";

// Kleine, subtiele thumbnails als navigatie onder de slide. De actieve krijgt een oranje rand.
function VideoThumbs({ slides }: { slides: readonly VideoSlide[] }) {
    const { selectedIndex, scrollTo } = useSliderContext();
    return (
        <div className="absolute bottom-0 left-5 z-10 flex translate-y-1/2 gap-2 md:left-8">
            {slides.map((slide, i) => {
                const active = i === selectedIndex;
                return (
                    <button
                        key={slide.headline}
                        type="button"
                        onClick={() => scrollTo(i)}
                        aria-label={`Ga naar ${slide.headline}`}
                        aria-current={active ? "true" : undefined}
                        className={cn(
                            "size-9 cursor-pointer overflow-hidden rounded-full border-2 bg-tel-night transition-opacity duration-300 md:size-10",
                            active ? "border-tel-orange opacity-100" : "border-white opacity-60 hover:opacity-100",
                        )}
                    >
                        {slide.poster && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={slide.poster} alt="" draggable={false} className="h-full w-full object-cover" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}

// Video's als slider: een thumbnail met de tekst erop. Pas na een klik start de video.
// Vimeo speelt inline af; de Facebook-delen openen in een nieuw tabblad.
export function VideoSlider({ slides }: { slides: readonly VideoSlide[] }) {
    const [playing, setPlaying] = useState<number | null>(null);

    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
          <div className="tel-wrap">
            <div className="relative">
                <SliderViewport className="overflow-visible" trackClassName="gap-6">
                    {slides.map((slide, i) => (
                        <article
                            key={slide.headline}
                            className="relative aspect-video min-w-0 shrink-0 grow-0 basis-[88%] overflow-hidden bg-tel-night md:basis-[64%]"
                        >
                            {playing === i && slide.kind === "vimeo" ? (
                                <iframe
                                    className="absolute inset-0 h-full w-full"
                                    src={`https://player.vimeo.com/video/${slide.vimeoId}?autoplay=1`}
                                    title={slide.headline}
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <>
                                    {slide.poster && (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={slide.poster} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full select-none object-cover" />
                                    )}
                                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-tel-night via-tel-night/50 to-tel-night/10" />

                                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 pb-14 text-white md:p-10 md:pb-16">
                                        <span className="inline-flex w-fit items-center rounded-full bg-tel-orange px-3 py-1 text-sm font-semibold text-white">{slide.eyebrow}</span>
                                        <h3 className="font-heading text-3xl leading-[1.05] md:text-5xl">{slide.headline}</h3>
                                        <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base">{slide.caption}</p>
                                    </div>

                                    {slide.kind === "vimeo" ? (
                                        <button type="button" onClick={() => setPlaying(i)} aria-label={`Speel ${slide.headline} af`} className={playPill}>
                                            <span className={playCircle}>{playIcon}</span>
                                            Speel video af
                                        </button>
                                    ) : (
                                        <a
                                            href={slide.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${slide.headline} bekijken op Facebook`}
                                            className={playPill}
                                        >
                                            <span className={playCircle}>{playIcon}</span>
                                            Bekijk op Facebook
                                        </a>
                                    )}
                                </>
                            )}
                        </article>
                    ))}
                </SliderViewport>
                <VideoThumbs slides={slides} />
            </div>

            <div className="mt-20 flex items-center justify-between gap-6">
                <SliderCounter className="font-mono text-sm text-tel-grey-700" />
                <div className="flex gap-px">
                    <SliderPrev className={sliderNavButton} />
                    <SliderNext className={sliderNavButton} />
                </div>
            </div>
          </div>
        </SliderProvider>
    );
}
