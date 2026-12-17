"use client";

import { SliderProvider, SliderViewport, SliderReveal, SliderProgress, SliderCounter, SliderPrev, SliderNext } from "@/components/slider";

type VideoBase = { eyebrow: string; headline: string; caption: string };

export type VideoSlide =
    | (VideoBase & { kind: "vimeo"; vimeoId: string })
    | (VideoBase & { kind: "link"; href: string; image: string });

// Video's in de stacked slider uit het thema (StackedSliderDemo): tekst links, frame rechts.
// Wisselen gaat met de pijlen of de voortgangsbalk. De engine ligt over het frame heen,
// maar met pointer-events uit, zodat de video zelf bedienbaar blijft.
export function VideoSlider({ slides }: { slides: readonly VideoSlide[] }) {
    return (
        <SliderProvider options={{ loop: true, align: "start" }}>
            <SliderReveal stacked />

            <div className="container mx-auto flex w-full select-none flex-col gap-10 px-6">
                <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_1.5fr]">
                    {/* Tekst-kolom: per slide eyebrow, kop en onderschrift */}
                    <div className="relative min-h-56">
                        {slides.map((slide) => (
                            <article key={slide.eyebrow} data-slide-reveal className="absolute inset-0 flex flex-col justify-between gap-8">
                                <div className="flex flex-col gap-4">
                                    <span
                                        data-reveal
                                        data-split="lines"
                                        data-split-mask="true"
                                        data-duration="0.7"
                                        data-stagger="0"
                                        data-ease="power3.out"
                                        className="font-mono text-xs uppercase tracking-[0.2em] text-tel-orange"
                                    >
                                        {slide.eyebrow}
                                    </span>
                                    <h3 data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="translate-y-4 font-heading text-4xl leading-[1.05] text-tel-night opacity-0 md:text-5xl">
                                        {slide.headline}
                                    </h3>
                                </div>
                                <p data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[34ch] translate-y-4 text-base leading-relaxed text-tel-grey-700 opacity-0">
                                    {slide.caption}
                                </p>
                            </article>
                        ))}
                    </div>

                    {/* Frame-kolom: de video of de afbeelding van het deel */}
                    <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-tel-night shadow-2xl ring-1 ring-tel-night/10">
                        {slides.map((slide) => (
                            <article key={slide.eyebrow} data-slide-reveal className="absolute inset-0">
                                {slide.kind === "vimeo" ? (
                                    <div className="absolute -inset-px overflow-hidden">
                                        <iframe
                                            data-reveal
                                            data-opacity="1"
                                            data-duration="0.9"
                                            data-ease="power2.out"
                                            className="absolute inset-0 h-full w-full opacity-0"
                                            src={`https://player.vimeo.com/video/${slide.vimeoId}`}
                                            title={slide.headline}
                                            allow="autoplay; fullscreen; picture-in-picture"
                                            allowFullScreen
                                        />
                                    </div>
                                ) : (
                                    <a
                                        data-reveal
                                        data-opacity="1"
                                        data-duration="0.9"
                                        data-ease="power2.out"
                                        href={slide.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${slide.headline} bekijken op Facebook`}
                                        className="group absolute -inset-px block overflow-hidden opacity-0"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={slide.image} alt="" loading="lazy" className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-tel-night/70 via-tel-night/10 to-transparent">
                                            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-tel-orange text-white shadow-xl transition-transform duration-500 group-hover:scale-110">
                                                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </span>
                                        </span>
                                    </a>
                                )}
                            </article>
                        ))}

                        {/* Engine: leeg, over het frame heen, zonder muisinteractie */}
                        <SliderViewport className="pointer-events-none absolute inset-0 z-10 h-full opacity-0" trackClassName="h-full">
                            {slides.map((slide) => (
                                <div key={slide.eyebrow} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
                            ))}
                        </SliderViewport>
                    </div>
                </div>

                {/* Navigatie: teller → voortgang → pijlen */}
                <div className="flex items-center gap-5">
                    <SliderCounter className="font-mono text-sm text-tel-grey-700" />
                    <SliderProgress className="flex-1" />
                    <div className="flex shrink-0 items-center gap-3">
                        <SliderPrev className="rounded-full border border-tel-night/20 p-3 text-tel-night hover:border-tel-night" />
                        <SliderNext className="rounded-full border border-tel-night/20 p-3 text-tel-night hover:border-tel-night" />
                    </div>
                </div>
            </div>
        </SliderProvider>
    );
}
