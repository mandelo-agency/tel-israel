"use client";

import { useState } from "react";
import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter, useSliderContext } from "@/components/slider";
import { cn } from "@/lib/utils";

type VideoBase = { eyebrow: string; headline: string; caption: string; poster: string };

export type VideoSlide =
    | (VideoBase & { kind: "vimeo"; vimeoId: string })
    | (VideoBase & { kind: "link"; href: string });

const playIcon = (
    <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
    </svg>
);

const playButton =
    "absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-tel-orange text-white shadow-xl transition-transform duration-500 hover:scale-110";

const navButton = "size-14 rounded-none border-0 bg-tel-night text-white hover:bg-tel-orange hover:text-white";

// Thumbnails als navigatie: ronde miniaturen die over de onderrand van de slide steken.
// De actieve krijgt een oranje ring.
function VideoThumbs({ slides }: { slides: readonly VideoSlide[] }) {
    const { selectedIndex, scrollTo } = useSliderContext();
    return (
        <div className="absolute bottom-0 left-6 z-10 flex translate-y-1/2 gap-3 md:left-10">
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
                            "size-16 cursor-pointer overflow-hidden rounded-full ring-4 transition duration-300 md:size-20",
                            active ? "scale-105 ring-tel-orange" : "opacity-80 ring-white hover:opacity-100",
                        )}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={slide.poster} alt="" draggable={false} className="h-full w-full object-cover" />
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
            <div className="mb-6 flex justify-end gap-px">
                <SliderPrev className={navButton} />
                <SliderNext className={navButton} />
            </div>

            <div className="relative">
                <SliderViewport className="overflow-clip" trackClassName="gap-6">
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
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={slide.poster} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full select-none object-cover" />
                                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-tel-night via-tel-night/50 to-tel-night/10" />

                                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 pb-14 text-white md:p-10 md:pb-16">
                                        <span className="inline-flex w-fit items-center rounded-full bg-tel-orange px-3 py-1 text-sm font-semibold text-white">{slide.eyebrow}</span>
                                        <h3 className="font-heading text-3xl leading-[1.05] md:text-5xl">{slide.headline}</h3>
                                        <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base">{slide.caption}</p>
                                    </div>

                                    {slide.kind === "vimeo" ? (
                                        <button
                                            type="button"
                                            onClick={() => setPlaying(i)}
                                            aria-label={`Speel ${slide.headline} af`}
                                            className={cn(playButton, "cursor-pointer")}
                                        >
                                            {playIcon}
                                        </button>
                                    ) : (
                                        <a
                                            href={slide.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${slide.headline} bekijken op Facebook`}
                                            className={playButton}
                                        >
                                            {playIcon}
                                        </a>
                                    )}
                                </>
                            )}
                        </article>
                    ))}
                </SliderViewport>
                <VideoThumbs slides={slides} />
            </div>

            <div className="mt-20 flex justify-end">
                <SliderCounter className="font-mono text-sm text-tel-grey-700" />
            </div>
          </div>
        </SliderProvider>
    );
}
