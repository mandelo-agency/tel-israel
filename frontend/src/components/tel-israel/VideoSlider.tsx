"use client";

import { useState } from "react";
import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter } from "@/components/slider";

type VideoBase = { eyebrow: string; headline: string; caption: string; poster: string };

export type VideoSlide =
    | (VideoBase & { kind: "vimeo"; vimeoId: string })
    | (VideoBase & { kind: "link"; href: string });

const playIcon = (
    <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
    </svg>
);

// Video's als slider: een thumbnail met de tekst erop. Pas na een klik start de video.
// Vimeo speelt inline af; de Facebook-delen openen in een nieuw tabblad.
export function VideoSlider({ slides }: { slides: readonly VideoSlide[] }) {
    const [playing, setPlaying] = useState<number | null>(null);

    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
          <div className="tel-wrap">
            <SliderViewport className="overflow-visible" trackClassName="gap-6">
                {slides.map((slide, i) => (
                    <article
                        key={slide.eyebrow}
                        className="relative aspect-video min-w-0 shrink-0 grow-0 basis-[88%] overflow-hidden rounded-2xl bg-tel-night shadow-2xl md:basis-[64%]"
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

                                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white md:p-10">
                                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-tel-orange">{slide.eyebrow}</span>
                                    <h3 className="font-heading text-3xl leading-[1.05] md:text-5xl">{slide.headline}</h3>
                                    <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base">{slide.caption}</p>
                                </div>

                                {slide.kind === "vimeo" ? (
                                    <button
                                        type="button"
                                        onClick={() => setPlaying(i)}
                                        aria-label={`Speel ${slide.headline} af`}
                                        className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-tel-orange text-white shadow-xl transition-transform duration-500 hover:scale-110"
                                    >
                                        {playIcon}
                                    </button>
                                ) : (
                                    <a
                                        href={slide.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${slide.headline} bekijken op Facebook`}
                                        className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-tel-orange text-white shadow-xl transition-transform duration-500 hover:scale-110"
                                    >
                                        {playIcon}
                                    </a>
                                )}
                            </>
                        )}
                    </article>
                ))}
            </SliderViewport>

            <div className="mt-8 flex items-center justify-between gap-6">
                <SliderCounter className="font-mono text-sm text-tel-grey-700" />
                <div className="flex items-center gap-3">
                    <SliderPrev className="rounded-full border border-tel-night/20 p-3 text-tel-night hover:border-tel-night" />
                    <SliderNext className="rounded-full border border-tel-night/20 p-3 text-tel-night hover:border-tel-night" />
                </div>
            </div>
          </div>
        </SliderProvider>
    );
}
