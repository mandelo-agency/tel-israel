"use client";

import { SliderProvider, SliderViewport, SliderPrev, SliderNext, SliderCounter } from "@/components/slider";

type VideoSlide =
    | { kind: "vimeo"; vimeoId: string; title: string; caption: string }
    | { kind: "link"; href: string; image: string; title: string; caption: string };

// Video's als slider: de Embla-engine uit de boilerplate, met prev/next en teller.
// Eerste slide is de Vimeo-video; de overige delen openen op Facebook.
export function VideoSlider({ slides }: { slides: readonly VideoSlide[] }) {
    return (
        <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
            <SliderViewport trackClassName="gap-6 px-6">
                {slides.map((slide) => (
                    <figure
                        key={slide.title}
                        className="flex min-w-0 shrink-0 grow-0 basis-[88%] flex-col gap-4 md:basis-[62%]"
                    >
                        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-tel-night shadow-xl">
                            {slide.kind === "vimeo" ? (
                                <iframe
                                    className="absolute inset-0 h-full w-full"
                                    src={`https://player.vimeo.com/video/${slide.vimeoId}`}
                                    title={slide.title}
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <a
                                    href={slide.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group absolute inset-0 block"
                                    aria-label={`${slide.title} bekijken op Facebook`}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={slide.image}
                                        alt=""
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute inset-0 flex items-center justify-center bg-tel-night/30 transition-colors group-hover:bg-tel-night/10">
                                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tel-orange text-white shadow-lg transition-transform group-hover:scale-110">
                                            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </span>
                                    </span>
                                </a>
                            )}
                        </div>
                        <figcaption className="flex items-baseline justify-between gap-4 text-sm">
                            <span className="font-semibold text-tel-night">{slide.title}</span>
                            <span className="text-tel-grey-700">{slide.caption}</span>
                        </figcaption>
                    </figure>
                ))}
            </SliderViewport>
            <div className="container mx-auto mt-8 flex items-center justify-between gap-6 px-6">
                <div className="flex items-center gap-3">
                    <SliderPrev className="rounded-full border border-tel-night/20 p-3 text-tel-night hover:border-tel-night" />
                    <SliderNext className="rounded-full border border-tel-night/20 p-3 text-tel-night hover:border-tel-night" />
                </div>
                <SliderCounter className="font-mono text-sm text-tel-grey-700" />
            </div>
        </SliderProvider>
    );
}

export type { VideoSlide };
