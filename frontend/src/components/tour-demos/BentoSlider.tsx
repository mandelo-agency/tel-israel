"use client";

import { SliderProvider, SliderViewport, SliderReveal, SliderCounter, SliderPrev, SliderNext } from "@/components/slider";

/**
 * BentoSlider — the ADVANCED showcase: one slide-change index driving a whole
 * composition of cells at once, using ONLY the existing reveal levers.
 *
 * THE IDEA (kept deliberately simple — it's a boilerplate): the bento grid is a
 * FIXED stage. The three cells never move, never re-tile. What changes is the
 * CONTENT inside each cell as the index advances, and each cell reveals its new
 * content with a lever you already know:
 *   - IMAGE cells  → data-slide-layer + data-clip — the SAME clip-wipe as the §3
 *     hero: the new image wipes in OVER the previous one, which persists underneath.
 *     Nothing fades out, nothing disappears-then-appears. Fluid, climbing. (BENOIST.)
 *   - STAT cell    → data-split="lines" data-split-mask — the figure rolls up out of
 *     its own mask as ONE fluid line (NOT per-char), exactly like the eyebrow. The cell
 *     stays put; only the number changes.
 *   - The captions → data-translate-y + data-opacity (the content-block reveal).
 *
 * Each cell is its OWN [data-slide-reveal] region (SliderReveal groups slides by
 * parent and fires the matching index in EVERY region together). One <SliderReveal
 * stacked /> drives all three under one shared index — no new vocabulary, no per-cell
 * wiring, no bespoke data model. Just three small stacks of slide-versions.
 *
 * Layout: left = one TALL image cell; right = a STAT cell on top + one image cell
 * below. Asymmetric, calm, restrained — the mechanic is the star, not the chrome.
 *
 * Palette: indigo accent on #0a0a0a (consistent with the rest of the page). min-h.
 */

const SLIDES = [
    {
        index: "01",
        label: "Reach",
        statBg: "bg-indigo-500",
        stat: "92",
        statCaption: "clarity score after the positioning sprint",
        imgTall: "https://picsum.photos/seed/bento-tall-1/900/1200",
        imgWide: "https://picsum.photos/seed/bento-wide-1/1000/700",
    },
    {
        index: "02",
        label: "Craft",
        statBg: "bg-indigo-500",
        stat: "60",
        statCaption: "frames per second, interruptible and two-sided",
        imgTall: "https://picsum.photos/seed/bento-tall-2/900/1200",
        imgWide: "https://picsum.photos/seed/bento-wide-2/1000/700",
    },
    {
        index: "03",
        label: "Ship",
        statBg: "bg-indigo-500",
        stat: "98",
        statCaption: "Lighthouse performance, structural not cosmetic",
        imgTall: "https://picsum.photos/seed/bento-tall-3/900/1200",
        imgWide: "https://picsum.photos/seed/bento-wide-3/1000/700",
    },
];

export function BentoSlider() {
    return (
        <SliderProvider options={{ loop: true, align: "start" }}>
            <SliderReveal stacked />

            {/* Two-column spread: the fixed BENTO grid | a slim caption + nav.
                items-stretch matches the caption column to the grid height. */}
            <div className="grid grid-cols-1 items-stretch gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
                {/* ── the FIXED bento grid — 3 cells, positions never change ──
                    Left: one tall image cell (spans both rows).
                    Right column: stat cell on top, wide image cell below. */}
                <div className="relative grid min-h-[26rem] grid-cols-2 grid-rows-2 gap-3 lg:min-h-[34rem]">
                    {/* CELL A — tall image (left, both rows). Its own layer region. */}
                    <div className="relative col-start-1 row-span-2 overflow-hidden rounded-3xl bg-neutral-900">
                        {SLIDES.map((s) => (
                            <article key={s.index} data-slide-reveal data-slide-layer className="absolute inset-0">
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={s.imgTall}
                                        alt=""
                                        data-reveal
                                        data-clip="inset(0% 0% 0% 0%)"
                                        data-duration="0.8"
                                        data-ease="power3.out"
                                        className="block h-full w-full object-cover [clip-path:inset(100%_0%_0%_0%)]"
                                    />
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* CELL B — stat (top-right). The COLOUR + rounding live on this CELL
                        WRAPPER (one static panel), NOT on the articles. The three stacked
                        articles are TRANSPARENT — same as §3's text articles — so the leaving
                        slide's text rolls VISIBLY up-and-out while the arriving one rolls in.
                        (Putting bg on each article paints an opaque block over the leaving
                        text mid-roll → "it just disappears / appears as a panel" — that was
                        the bug. See handoff §3c.) */}
                    <div className="relative col-start-2 row-start-1 overflow-hidden rounded-3xl bg-indigo-500">
                        {SLIDES.map((s) => (
                            <article key={s.index} data-slide-reveal className="absolute inset-0 flex flex-col justify-between p-6">
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.7"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="font-mono text-[0.7rem] uppercase tracking-widest text-black/60"
                                >
                                    {s.index} — {s.label}
                                </span>
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.7"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="text-6xl font-medium leading-tight text-black"
                                >
                                    {s.stat}
                                </span>
                            </article>
                        ))}
                    </div>

                    {/* CELL C — wide image (bottom-right). Same layer clip-wipe as Cell A. */}
                    <div className="relative col-start-2 row-start-2 overflow-hidden rounded-3xl bg-neutral-900">
                        {SLIDES.map((s) => (
                            <article key={s.index} data-slide-reveal data-slide-layer className="absolute inset-0">
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={s.imgWide}
                                        alt=""
                                        data-reveal
                                        data-clip="inset(0% 0% 0% 0%)"
                                        data-duration="0.8"
                                        data-ease="power3.out"
                                        className="block h-full w-full object-cover [clip-path:inset(0%_0%_100%_0%)]"
                                    />
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* invisible engine — empty full-size cells on top, drives the index by
                        drag without showing anything (the "invisible engine" pattern). It
                        overlays the WHOLE grid so a drag anywhere advances all cells. */}
                    <SliderViewport
                        className="absolute inset-0 z-10 h-full cursor-grab opacity-0 active:cursor-grabbing"
                        trackClassName="h-full"
                    >
                        {SLIDES.map((s) => (
                            <div key={s.index} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
                        ))}
                    </SliderViewport>
                </div>

                {/* ── caption + nav column ── */}
                <div className="flex min-w-0 flex-col justify-between gap-8 py-2">
                    <div className="flex flex-col gap-5">
                        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/40">One index, every cell</span>
                        <p className="max-w-[34ch] text-sm leading-relaxed text-white/60">
                            The grid is fixed. Pick a slide — drag the panel or use the arrows — and every cell reveals its new content at once on the same index: the images wipe in over the last (never fading out), the figure rolls up out of its mask. Same levers as the rest of the page, composed.
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-5">
                        <SliderPrev />
                        <SliderCounter />
                        <SliderNext />
                    </div>
                </div>
            </div>
        </SliderProvider>
    );
}
