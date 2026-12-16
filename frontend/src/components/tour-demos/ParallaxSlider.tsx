"use client";

import {
    SliderProvider,
    SliderViewport,
    SliderParallax,
    SliderPrev,
    SliderNext,
    SliderCounter,
    SliderProgress,
} from "@/components/slider";

/**
 * ParallaxSlider — the full-bleed Embla-style parallax hero.
 *
 * Wide slides (basis-[82%]) on a centred + looping engine; each slide's image
 * lives inside a [data-parallax-layer] and is rendered WIDER than the layer so
 * <SliderParallax /> can translate it as the carousel scrolls. The visible effect:
 * the slide moves as you drag, and the image inside it "lags" behind — the speed
 * difference reads as depth.
 *
 * Mechanics:
 *   - One <SliderParallax /> mounted inside the provider — it subscribes to
 *     Embla's scroll/slidesInView/reInit events and writes inline translateX to
 *     each slide's [data-parallax-layer] element. ZERO React state per frame.
 *   - Image is `w-[130%] -translate-x-[15%]` so it's centred when the layer is
 *     at translate 0%, and the layer can travel ±15% before any edge shows.
 *   - The section that hosts this demo breaks out of the container via the
 *     `w-screen left-1/2 -translate-x-1/2` full-bleed escape — a SINGLE
 *     viewport-wide slider doesn't have the multi-column scatter risk that
 *     full-bleeding a 3-column grid does, so it's safe here.
 *
 * THE BENOIST LENS at full scale: drag and the slide AND the image inside it
 * move together — but at DIFFERENT speeds. Two-sided (works either direction),
 * interruptible (the per-frame `scroll` handler always reads the live progress,
 * never a tween in flight), and fluid under a mash because there's no animation
 * to interrupt — just a direct mapping from scroll progress to transform.
 */

const SLIDES = [
    {
        eyebrow: "01 — Strategy",
        title: "Find the one true north",
        body: "Positioning, audience and the single job the site must do. Every pixel after this is downstream of the answer.",
        img: "https://picsum.photos/seed/parallax-one/2000/1200",
    },
    {
        eyebrow: "02 — Design",
        title: "Make it unmistakably yours",
        body: "A living system — type, colour, motion and rhythm — tuned until the result could only be your brand and no one else's.",
        img: "https://picsum.photos/seed/parallax-two/2000/1200",
    },
    {
        eyebrow: "03 — Motion",
        title: "Movement with meaning",
        body: "Interruptible, two-sided animation that reacts to the visitor. Never decoration for its own sake — always a cue.",
        img: "https://picsum.photos/seed/parallax-three/2000/1200",
    },
    {
        eyebrow: "04 — Build",
        title: "Engineered to stay fast",
        body: "Composed, accessible and quick on every device. The polish is structural, so it holds long after the launch buzz fades.",
        img: "https://picsum.photos/seed/parallax-four/2000/1200",
    },
    {
        eyebrow: "05 — Launch",
        title: "We hand you the keys",
        body: "Content you control, motion that's documented, a codebase your own team can read, extend and actually own.",
        img: "https://picsum.photos/seed/parallax-five/2000/1200",
    },
];

export function ParallaxSlider() {
    return (
        <SliderProvider options={{ loop: true, align: "center", containScroll: false, dragFree: true }}>
            <SliderParallax factor={0.22} />

            {/* THE LOOP-SEAM GAP TRICK (Embla's documented pattern): spacing lives on
                each slide as `pl-*`, NOT on the track as `gap-*`. CSS gap is computed
                between DOM-adjacent elements only — so when Embla wraps slide 5 → 1
                via translate, the flexbox doesn't emit a gap there. Padding on the
                slide itself travels with the slide through the wrap, so the spacing
                appears at EVERY seam, including last↔first. The track gets a matching
                negative margin so the first slide isn't visually offset. */}
            <SliderViewport className="cursor-grab active:cursor-grabbing" trackClassName="-ml-4 lg:-ml-6">
                {SLIDES.map((s) => (
                    <article
                        key={s.title}
                        className="min-w-0 shrink-0 grow-0 basis-[88%] pl-4 md:basis-[82%] lg:pl-6"
                    >
                        {/* the visible card — padding on the parent (article) creates the
                            seam-aware gap; the card itself is opaque and rounded */}
                        <div className="relative overflow-hidden rounded-3xl bg-neutral-900">
                            {/* parallax layer — SliderParallax translates this element */}
                            <div data-parallax-layer className="absolute inset-0">
                                {/* image is 130% wide and pre-offset by -15% so it's
                                    centred at translate 0% and can travel ±15% either
                                    way before exposing an edge */}
                                <img
                                    src={s.img}
                                    alt=""
                                    className="block h-full w-[130%] max-w-none -translate-x-[15%] object-cover"
                                    draggable={false}
                                />
                            </div>

                            {/* darken-from-bottom for legible caption */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                            {/* caption — LEFT-aligned (the hosting section is text-center,
                                so we explicitly reset here) */}
                            <div className="relative z-10 flex min-h-[70svh] flex-col justify-end p-8 text-left md:p-12 lg:p-16">
                                <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/70">{s.eyebrow}</span>
                                <h3 className="mt-4 max-w-[18ch] text-3xl font-medium leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                                    {s.title}
                                </h3>
                                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 lg:text-base">{s.body}</p>
                            </div>
                        </div>
                    </article>
                ))}
            </SliderViewport>

            {/* nav row, centred under the slider, kept inside the container's edges via the
                wrapper section's own padding (the slider above is full-bleed; the nav is not).
                Progress bar uses CONTINUOUS mode — follows the finger live under dragFree. */}
            <div className="mx-auto mt-10 flex w-full max-w-3xl items-center gap-5 px-6 lg:px-12">
                <SliderPrev />
                <SliderCounter />
                <SliderProgress className="flex-1" continuous />
                <SliderNext />
            </div>
        </SliderProvider>
    );
}
