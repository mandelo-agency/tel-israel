"use client";

import { useEffect, useRef } from "react";
import {
    SliderProvider,
    SliderViewport,
    SliderReveal,
    SliderCounter,
    SliderPrev,
    SliderNext,
    useSliderContext,
} from "@/components/slider";

/**
 * VerticalPickerSlider — the iOS-style VERTICAL picker archetype.
 *
 * Same headless wrapper, ONE option flipped: `axis: "y"` makes Embla translate the
 * track up/down instead of left/right. Composed as a THREE-COLUMN editorial spread:
 *   - COL 1 — the THUMBNAIL RAIL (the visible engine). A STATIC centre FRAME (a
 *     viewfinder / "camera") is pinned in the middle of the window and never moves; the
 *     image-tile cards slide UP through it and the active one eases to rest INSIDE it.
 *     Each card "develops" as it enters the frame: dim + grayscale + smaller at the
 *     edges → full colour + full size in the centre. That develop is DISTANCE-BASED
 *     (not a binary active flag), so it's smooth through a drag — driven by a LOCAL rAF
 *     reading each card's rect vs the window centre, writing styles straight to the DOM.
 *     NO per-frame React state (handoff §3d) — the provider's `scroll` subscription was
 *     removed for exactly this reason; we read positions locally instead.
 *   - COL 2 — the synced TEXT detail (a [data-slide-reveal] stacked region) + nav.
 *   - COL 3 — the COMPOSED cluster (a fixed bento driven by the SAME index): a tall
 *     hero, more images and two colour stat blocks. Image cells are LAYER mode
 *     (data-slide-layer) — each arriving image WIPES in behind a clip-path mask and
 *     PERSISTS, newest on top. Stat cells are transparent [data-slide-reveal] articles
 *     with colour on the cell WRAPPER (handoff §3c) so the figure rolls cleanly. This
 *     fills what used to be dead space and folds the old standalone bento in here.
 *   THE BENOIST LENS: two-sided, interruptible, climbing under a fast spin.
 *
 * WHY <SliderReveal stacked />: the [data-slide-reveal] slides are the TEXT detail's +
 * the cluster's cells' — the rail rows are plain (no reveal markers), so SliderReveal
 * never touches them. Image regions carry data-slide-layer (layer), stat regions swap.
 *
 * Palette: indigo / rose / amber / emerald / sky on #0a0a0a. min-h, never fixed h
 * (the rail viewport's fixed height is the ONE deliberate exception — a picker window
 * must clip to a set number of visible rows).
 */

const ITEMS = [
    {
        label: "Strategy",
        index: "01",
        title: "Find the one true north",
        body: "Positioning, audience and the single job the site must do. Every pixel after this is downstream of the answer.",
        dot: "bg-indigo-500",
        frame: "ring-indigo-400",
        tick: "text-indigo-400",
        stat: "01",
        statLabel: "north star",
        statBg: "bg-indigo-500",
        img: "https://picsum.photos/seed/picker-one/900/1100",
        imgWide: "https://picsum.photos/seed/picker-one-wide/1000/700",
        imgWideB: "https://picsum.photos/seed/picker-one-wb/1000/700",
        imgTall: "https://picsum.photos/seed/picker-one-tall/700/1100",
    },
    {
        label: "Design",
        index: "02",
        title: "Make it unmistakably yours",
        body: "A living system — type, colour, motion and rhythm — tuned until the result could only be your brand and no one else's.",
        dot: "bg-rose-500",
        frame: "ring-rose-400",
        tick: "text-rose-400",
        stat: "12",
        statLabel: "components shipped",
        statBg: "bg-rose-500",
        img: "https://picsum.photos/seed/picker-two/900/1100",
        imgWide: "https://picsum.photos/seed/picker-two-wide/1000/700",
        imgWideB: "https://picsum.photos/seed/picker-two-wb/1000/700",
        imgTall: "https://picsum.photos/seed/picker-two-tall/700/1100",
    },
    {
        label: "Motion",
        index: "03",
        title: "Movement with meaning",
        body: "Interruptible, two-sided animation that reacts to the visitor. Never decoration for its own sake — always a cue.",
        dot: "bg-amber-400",
        frame: "ring-amber-300",
        tick: "text-amber-300",
        stat: "60",
        statLabel: "fps, interruptible",
        statBg: "bg-amber-400",
        img: "https://picsum.photos/seed/picker-three/900/1100",
        imgWide: "https://picsum.photos/seed/picker-three-wide/1000/700",
        imgWideB: "https://picsum.photos/seed/picker-three-wb/1000/700",
        imgTall: "https://picsum.photos/seed/picker-three-tall/700/1100",
    },
    {
        label: "Build",
        index: "04",
        title: "Engineered to stay fast",
        body: "Composed, accessible and quick on every device. The polish is structural, so it holds long after the launch buzz fades.",
        dot: "bg-emerald-500",
        frame: "ring-emerald-400",
        tick: "text-emerald-400",
        stat: "98",
        statLabel: "Lighthouse score",
        statBg: "bg-emerald-500",
        img: "https://picsum.photos/seed/picker-four/900/1100",
        imgWide: "https://picsum.photos/seed/picker-four-wide/1000/700",
        imgWideB: "https://picsum.photos/seed/picker-four-wb/1000/700",
        imgTall: "https://picsum.photos/seed/picker-four-tall/700/1100",
    },
    {
        label: "Launch",
        index: "05",
        title: "We hand you the keys",
        body: "Content you control, motion that's documented, a codebase your own team can read, extend and actually own.",
        dot: "bg-sky-500",
        frame: "ring-sky-400",
        tick: "text-sky-400",
        stat: "00",
        statLabel: "lock-in, ever",
        statBg: "bg-sky-500",
        img: "https://picsum.photos/seed/picker-five/900/1100",
        imgWide: "https://picsum.photos/seed/picker-five-wide/1000/700",
        imgWideB: "https://picsum.photos/seed/picker-five-wb/1000/700",
        imgTall: "https://picsum.photos/seed/picker-five-tall/700/1100",
    },
];

/**
 * PickerRow — ONE rail row. Carries `data-picker-card` so the parent's rAF (in
 * VerticalPickerSlider) can write distance-based develop styles (transform / opacity /
 * filter) straight to its DOM — NO React state, NO class-based active/inactive flag,
 * NO CSS transition fighting the rAF. That's the THE BENOIST LENS at work: distance-
 * based and smooth through a drag, not binary. Plain div (no data-slide-reveal) so it
 * stays part of the visible engine track and SliderReveal never touches it. The active
 * coloured ring lives on the STATIC CenterFrame (sibling), not on the card itself.
 */
function PickerRow({ item }: { item: (typeof ITEMS)[number] }) {
    return (
        <div className="min-h-0 shrink-0 grow-0 basis-1/3 px-3 py-3">
            <div
                data-picker-card
                className="relative h-full overflow-hidden rounded-2xl ring-1 ring-white/10"
                style={{ willChange: "transform, opacity, filter" }}
            >
                <img src={item.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className={`absolute left-3 top-3 size-2.5 rounded-full ${item.dot}`} />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4">
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/60">{item.index}</span>
                    <span className="text-xl font-medium leading-none text-white">{item.label}</span>
                </div>
            </div>
        </div>
    );
}

/**
 * CenterFrame — a STATIC thin coloured ring pinned to the centre of the rail window.
 * Never moves; cards slide and the active one rests INSIDE it (Embla align:"center").
 * pointer-events-none so it never eats the drag. Ring colour tracks the active slide
 * with a smooth `transition-colors`. The ring is intentionally minimal — no corner
 * ticks, no double ring on the card itself — the card carries only a subtle base ring.
 */
function CenterFrame() {
    const { selectedIndex } = useSliderContext();
    const it = ITEMS[selectedIndex] ?? ITEMS[0];
    return (
        <div className="pointer-events-none absolute inset-x-2 top-1/2 z-20 h-1/3 -translate-y-1/2">
            <div className={`relative my-2 h-[calc(100%-1rem)] rounded-2xl ring-1 transition-colors duration-500 ${it.frame}`} />
        </div>
    );
}

export function VerticalPickerSlider() {
    const rootRef = useRef<HTMLDivElement | null>(null);

    // THE BENOIST LENS rail develop — a single rAF reads each card's rect-vs-centre
    // and writes transform / opacity / grayscale straight to the DOM. Smoothstep so
    // there's no flat zone at the centre and the falloff is fluid. NO React state
    // (§3d) — 5 elements measured per frame is microscopic. Auto-handles drag, snap
    // and resize because rects are read fresh every frame.
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        let raf = 0;
        const tick = () => {
            const viewport = root.querySelector<HTMLElement>("[data-picker-viewport]");
            if (viewport) {
                const vRect = viewport.getBoundingClientRect();
                const centreY = vRect.top + vRect.height / 2;
                const halfH = vRect.height / 2;
                const cards = root.querySelectorAll<HTMLElement>("[data-picker-card]");
                cards.forEach((card) => {
                    const r = card.getBoundingClientRect();
                    const cy = r.top + r.height / 2;
                    const d = Math.min(1, Math.abs(cy - centreY) / halfH);
                    // smoothstep: t = d²(3 - 2d) — fluid falloff, no plateau
                    const t = d * d * (3 - 2 * d);
                    card.style.transform = `scale(${(1 - t * 0.22).toFixed(3)})`;
                    card.style.opacity = (1 - t * 0.72).toFixed(3);
                    card.style.filter = `grayscale(${Math.round(t * 100)}%)`;
                });
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <SliderProvider options={{ axis: "y", loop: true, align: "center", containScroll: false }}>
            <SliderReveal stacked />

            {/* THREE-COLUMN editorial spread on a clean 12-COL grid (Eugene's house
               grid — no arbitrary fr/rem column tracks): rail col-span-2 │ text
               col-span-4 │ bento col-span-6 → sums to 12. */}
            <div ref={rootRef} className="grid grid-cols-1 items-stretch gap-x-10 gap-y-8 lg:grid-cols-12">
                {/* ── COL 1 (col-span-2): the IMAGE-TILE picker rail (the visible engine) ──
                    data-picker-viewport is the rect the rAF measures cards against. */}
                <div
                    data-picker-viewport
                    className="relative lg:col-span-2"
                    style={{
                        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%)",
                        maskImage: "linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%)",
                    }}
                >
                    <SliderViewport
                        className="h-full min-h-[28rem] cursor-grab active:cursor-grabbing"
                        trackClassName="h-full min-h-[28rem] flex-col"
                    >
                        {ITEMS.map((it) => (
                            <PickerRow key={it.label} item={it} />
                        ))}
                    </SliderViewport>

                    {/* the STATIC centre viewfinder — overlays the centre row. Inside the
                        relative col so it pins to the rail; pointer-events-none so it never
                        eats the drag. (It sits over the mask but is thin enough not to fade.) */}
                    <CenterFrame />
                </div>

                {/* ── COL 2 (col-span-4): synced TEXT detail + nav beneath ── */}
                <div className="flex min-w-0 flex-col gap-8 lg:col-span-4">
                    <div data-match-height className="relative flex-1">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal className="absolute inset-0 flex flex-col justify-between gap-6 py-2">
                                <div className="flex flex-col gap-5">
                                    <span
                                        data-reveal
                                        data-split="lines"
                                        data-split-mask="true"
                                        data-duration="0.6"
                                        data-stagger="0"
                                        data-ease="power3.out"
                                        className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50"
                                    >
                                        {it.index} — {it.label}
                                    </span>

                                    <h3
                                        data-reveal
                                        data-translate-y="0px"
                                        data-opacity="1"
                                        data-duration="0.6"
                                        className="h1 max-w-[12ch] translate-y-4 font-medium leading-[1.02] text-white opacity-0"
                                    >
                                        {it.title}
                                    </h3>
                                </div>

                                <p
                                    data-reveal
                                    data-translate-y="0px"
                                    data-opacity="1"
                                    data-duration="0.5"
                                    data-delay="0.1"
                                    className="max-w-[46ch] translate-y-4 text-sm leading-relaxed text-white/60 opacity-0"
                                >
                                    {it.body}
                                </p>
                            </article>
                        ))}
                    </div>

                    <div className="flex shrink-0 items-center gap-5">
                        <SliderPrev />
                        <SliderCounter />
                        <SliderNext />
                    </div>
                </div>

                {/* ── COL 3 (col-span-6): the COMPOSED bento — a 4-COL × 4-ROW grid,
                    every cell EXPLICITLY placed via col-start/row-start + col-span/
                    row-span (NO auto-flow guessing — the cause of the previous mess).
                    Layout (4 cols wide, 4 rows tall):
                        r1: [statNew 1×1] [hero 2×2 (cols 2-3, rows 1-2)] [rose 1×2 (col 4)]
                        r2: [imgNew 1×3 (col 1, rows 2-4)]
                        r3: [05 1×1]    [clouds 2×1 (cols 3-4, row 3)]
                        r4: [wave 3×1 (cols 2-4, row 4)]
                    Image cells = LAYER (data-slide-layer, clip-wipe, NO fade); stat
                    cells = transparent [data-slide-reveal] articles + colour on the
                    WRAPPER (§3c) so the figure rolls cleanly. */}
                <div className="relative hidden min-h-[34rem] grid-cols-4 grid-rows-4 gap-3 lg:grid lg:col-span-6 lg:h-full lg:min-h-[42rem]">
                    {/* statNew — short colour stat (NEW), c1 r1. Amber accent, black
                        text. Transparent articles, colour on WRAPPER (§3c). */}
                    <div className="relative col-start-1 row-start-1 col-span-1 row-span-1 overflow-hidden rounded-3xl bg-amber-400">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal className="absolute inset-0 flex flex-col justify-between p-4">
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.6"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="font-mono text-[0.6rem] uppercase tracking-widest text-black/60"
                                >
                                    phase
                                </span>
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.6"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="text-3xl font-medium leading-tight text-black"
                                >
                                    {it.index}
                                </span>
                            </article>
                        ))}
                    </div>

                    {/* imgNew — tall image (NEW), c1 r2-4. LAYER, vertical wipe. */}
                    <div className="relative col-start-1 row-start-2 col-span-1 row-span-3 overflow-hidden rounded-3xl bg-neutral-900">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal data-slide-layer className="absolute inset-0">
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={it.imgTall}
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

                    {/* hero — big image, c2-3 r1-2. LAYER, vertical wipe. */}
                    <div className="relative col-start-2 row-start-1 col-span-2 row-span-2 overflow-hidden rounded-3xl bg-neutral-900">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal data-slide-layer className="absolute inset-0">
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={it.img}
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

                    {/* statRose — big colour stat, c4 r1-2. Rose accent, white-on-colour. */}
                    <div className="relative col-start-4 row-start-1 col-span-1 row-span-2 overflow-hidden rounded-3xl bg-rose-500">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal className="absolute inset-0 flex flex-col justify-between p-5">
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.7"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="text-6xl font-medium leading-tight text-white"
                                >
                                    {it.stat}
                                </span>
                                <span
                                    data-reveal
                                    data-translate-y="0px"
                                    data-opacity="1"
                                    data-duration="0.5"
                                    data-delay="0.1"
                                    className="max-w-[14ch] translate-y-3 font-mono text-[0.65rem] uppercase leading-snug tracking-widest text-white/80 opacity-0"
                                >
                                    {it.statLabel}
                                </span>
                            </article>
                        ))}
                    </div>

                    {/* statIndigo — small colour stat, c2 r3. Indigo accent. */}
                    <div className="relative col-start-2 row-start-3 col-span-1 row-span-1 overflow-hidden rounded-3xl bg-indigo-500">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal className="absolute inset-0 flex flex-col justify-between p-4">
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.6"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="font-mono text-[0.6rem] uppercase tracking-widest text-white/70"
                                >
                                    step
                                </span>
                                <span
                                    data-reveal
                                    data-split="lines"
                                    data-split-mask="true"
                                    data-duration="0.6"
                                    data-stagger="0"
                                    data-ease="power3.out"
                                    className="text-3xl font-medium leading-tight text-white"
                                >
                                    {it.index}
                                </span>
                            </article>
                        ))}
                    </div>

                    {/* clouds — wide image, c3-4 r3. LAYER, vertical wipe. */}
                    <div className="relative col-start-3 row-start-3 col-span-2 row-span-1 overflow-hidden rounded-3xl bg-neutral-900">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal data-slide-layer className="absolute inset-0">
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={it.imgWide}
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

                    {/* wave — wide footer image, c2-4 r4. LAYER, vertical wipe. */}
                    <div className="relative col-start-2 row-start-4 col-span-3 row-span-1 overflow-hidden rounded-3xl bg-neutral-900">
                        {ITEMS.map((it) => (
                            <article key={it.label} data-slide-reveal data-slide-layer className="absolute inset-0">
                                <div className="absolute -inset-px overflow-hidden">
                                    <img
                                        src={it.imgWideB}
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
                </div>
            </div>
        </SliderProvider>
    );
}
