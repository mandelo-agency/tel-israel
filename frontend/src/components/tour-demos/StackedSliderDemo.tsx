"use client";

import { SliderProvider, SliderViewport, SliderReveal, SliderProgress, SliderCounter, SliderPrev, SliderNext } from "@/components/slider";

/**
 * StackedSliderDemo — the headline slider archetype: an INVISIBLE Embla engine on
 * top drives a stack of full-bleed slides whose IMAGE + TEXT animate in place on
 * slide-change, two-sided (IN on arriving, OUT on leaving), climbing under mash.
 * THE BENOIST LENS.
 *
 * HOW IT'S WIRED:
 *   - Every slide is absolutely stacked (absolute inset-0) in one frame.
 *   - <SliderReveal/> mounted inside the provider = the slide-change trigger. On
 *     select it plays IN on the new slide's [data-reveal] targets and OUT on the
 *     leaving slide's, via GSAP (overwrite:false across slides => they climb).
 *   - <SliderViewport> with EMPTY full-height cells, opacity-0, absolutely covering
 *     the frame = the engine. Drag happens over the image but shows nothing; it only
 *     emits the index + drag physics.
 *   - <SliderNav> (arrows + continuous progress) drives the same engine.
 *
 * THE REVEAL VOCABULARY is the boilerplate's standard one — slide-change is just a
 * third trigger:
 *   - heading: data-split="words" + data-split-mask => words roll up out of a mask
 *     on IN, roll up-and-out on OUT (the inverse). Per-unit, interleaving across
 *     slides when you mash.
 *   - eyebrow + body: data-translate-y + data-opacity, ship their own opacity-0 +
 *     translate start state on the element. Exit auto-mirrors (drift up + fade).
 *   - image: data-reveal data-scale (drift) -- eases from a slight zoom to rest on
 *     IN, the active-state parallax that belongs to this archetype.
 *
 * Real CDN images (picsum, same source the parallax page uses). Palette accents on
 * #0a0a0a. min-h, never fixed h.
 */

const SLIDES = [
    {
        img: "https://picsum.photos/seed/benoist-one/1200/1500",
        eyebrow: "01 — Strategy",
        title: "We start with the hard questions",
        body: "Positioning, audience, and the one thing the site must do. Everything visual follows from that.",
        ring: "ring-indigo-500/40",
    },
    {
        img: "https://picsum.photos/seed/benoist-two/1200/1500",
        eyebrow: "02 — Design",
        title: "Then we make it unmistakably yours",
        body: "A system, not a template — type, motion and rhythm tuned until it could only be your brand.",
        ring: "ring-rose-500/40",
    },
    {
        img: "https://picsum.photos/seed/benoist-three/1200/1500",
        eyebrow: "03 — Build",
        title: "Engineered to stay fast",
        body: "Composed, accessible and quick on every device — the polish holds long after launch.",
        ring: "ring-amber-400/40",
    },
    {
        img: "https://picsum.photos/seed/benoist-four/1200/1500",
        eyebrow: "04 — Launch",
        title: "And we hand you the keys",
        body: "Content you control, motion that's documented, a codebase your team can actually own.",
        ring: "ring-emerald-500/40",
    },
];

export function StackedSliderDemo() {
    return (
        <SliderProvider options={{ loop: true, align: "start" }}>
            <SliderReveal stacked />

            <div className="mx-auto flex w-full max-w-5xl select-none flex-col gap-8">
                {/* Two synced regions: TEXT column (left) + IMAGE card (right). Both are
                    stacks of [data-slide-reveal] slides listening to the SAME index, so
                    everything moves together — the reference's parallel-lists pattern. */}
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.1fr]">
                    {/* ── OUTSIDE text region (left) ── */}
                    <div data-match-height className="relative">
                        {SLIDES.map((s) => (
                            <article key={s.eyebrow} data-slide-reveal className="absolute inset-0 flex flex-col justify-between py-2">
                                <div className="flex flex-col gap-4">
                                    <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.7" data-stagger="0" data-ease="power3.out" className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                                        {s.eyebrow}
                                    </span>

                                    <h3 data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="translate-y-4 text-3xl font-medium leading-tight text-white opacity-0 sm:text-4xl">
                                        {s.title}
                                    </h3>
                                </div>

                                <p data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[30ch] translate-y-4 text-sm text-white/60 opacity-0">
                                    {s.body}
                                </p>
                            </article>
                        ))}
                    </div>

                    {/* ── IMAGE card (right) — stacked images + an INSIDE caption that
                        also syncs. Invisible engine sits on top of THIS card. ── */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
                        {SLIDES.map((s) => (
                            <article key={s.eyebrow} data-slide-reveal className="absolute inset-0">
                                {/* image layer. Wrapper overhangs the frame by 1px (-inset-px) so the
                                    rounded clip never exposes a hairline. The image is `block` (NOT the
                                    default inline) — an inline <img> sits on the text baseline and leaves a
                                    few px of descender gap UNDER it, which is the dark strip that showed at
                                    the bottom of the card. block + h-full kills that gap. No transform on the
                                    image — transform is left entirely to GSAP's reveal. */}
                                <div className="absolute -inset-px overflow-hidden">
                                    <img src={s.img} alt="" data-reveal data-opacity="1" data-duration="0.9" data-ease="power2.out" className="block h-full w-full object-cover opacity-0" />
                                </div>
                            </article>
                        ))}

                        {/* invisible engine on top of the card — empty full-height cells, draggable */}
                        <SliderViewport className="absolute inset-0 z-10 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
                            {SLIDES.map((s) => (
                                <div key={s.eyebrow} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
                            ))}
                        </SliderViewport>
                    </div>
                </div>

                {/* Nav row: rolling counter → progress line (fills) → arrows. */}
                <div className="flex items-center gap-5">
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
