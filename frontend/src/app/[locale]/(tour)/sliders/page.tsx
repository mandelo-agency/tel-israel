// frontend/src/app/[locale]/(tour)/sliders/page.tsx
//
// Showcase page for the slider system (Embla-powered, headless wrapper).
// Three archetypes on show, each with live demo + copy-markup via CopyCode:
//   §1  Line + arrows + progress — a peeking draggable card slider (TeamSlider).
//   §2  Stacked cross-fade  — invisible engine, two synced regions (text + image),
//       per-slide reveals that climb under mash (StackedSliderDemo).
//   §3  Split cross-fade — the same, MIRRORED (image left / text right), image reveals
//       with a left→right clip wipe instead of a fade (SplitStackedSliderDemo).
//   §4  iOS vertical picker — the SAME wrapper with axis:"y", a masked rail driving
//       a synced text panel + a tall hero image (VerticalPickerSlider).
//   §5  Composed bento — one slide-change index driving a whole fixed grid (BentoSlider).
// Further variants (headless per-slide-tween off scrollProgress, peek/breakpoint
// layouts, marquee + marquee-drag) land on this same page.
//
// Architecture on show:
//   - <SliderProvider> owns the Embla engine + broadcasts slide state over context.
//   - <SliderViewport> is the overflow-clip + flex track; cards are plain divs whose
//     `basis-*` controls how many peek (the headless "your CSS owns layout" pattern).
//   - <SliderNav> (prev/next + continuous progress bar) reads context — no refs, so
//     the classic null-ref-at-init nav bug can't occur.
//   - reInit on settledKey is baked into the provider, so seating is correct on first
//     load AND on navigate-away-and-back (the test the Flickity spike failed).
//
// Palette: indigo / rose / amber / emerald / sky on #0a0a0a. NO new colors.
// Page-transition contract: <main data-bg="#0a0a0a">. Manual prev/next from
// TOUR_STEPS (slug "sliders").

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { TourCornerNav } from "@/components/TourCornerNav";
import { CopyCode } from "@/components/tour-demos/CopyCode";
import { TeamSlider } from "@/components/tour-demos/TeamSlider";
import { StackedSliderDemo } from "@/components/tour-demos/StackedSliderDemo";
import { SplitStackedSliderDemo } from "@/components/tour-demos/SplitStackedSliderDemo";
import { VerticalPickerSlider } from "@/components/tour-demos/VerticalPickerSlider";
import { BentoSlider } from "@/components/tour-demos/BentoSlider";
import { ParallaxSlider } from "@/components/tour-demos/ParallaxSlider";
import { ScrollbarSlider } from "@/components/tour-demos/ScrollbarSlider";
import { PlatformSliderDemo } from "@/components/tour-demos/PlatformSliderDemo";
import { getPrev, getNext, getStep } from "@/lib/tour-steps";
import { notFound } from "next/navigation";

const SLUG = "sliders";

const SCROLLBAR_CODE = `const accents = ["bg-indigo-500", "bg-rose-500", "bg-amber-400 text-neutral-900", "bg-emerald-500", "bg-sky-500"];
const cards = Array.from({ length: 10 }, (_, i) => ({
  number: String(i + 1).padStart(2, "0"),
  accent: accents[i % accents.length],
}));

{/* The SECTION clips the bleed; the viewport stays container-width so the last
    card rests at the container edge, but cards can peek/bleed past during a drag. */}
<section className="container overflow-x-clip">
  <SliderProvider options={{ align: "start", containScroll: "trimSnaps", dragFree: true }}>
    <div className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-6">
        <h3 className="text-2xl font-medium text-white">Ten frames</h3>
      </div>

      {/* overflow-visible lets the peek bleed; the section above clips it */}
      <SliderViewport className="overflow-visible" trackClassName="gap-4">
        {cards.map((c) => (
          <article
            key={c.number}
            className="min-w-0 shrink-0 grow-0 basis-[58%] sm:basis-[34%] lg:basis-[22%]"
          >
            <div className={\`flex min-h-60 flex-col justify-between rounded-2xl p-6 text-white shadow-2xl \${c.accent}\`}>
              <span className="font-mono text-[0.65rem] uppercase tracking-widest opacity-60">Frame</span>
              <p className="font-mono text-5xl font-medium leading-none">{c.number}</p>
            </div>
          </article>
        ))}
      </SliderViewport>

      {/* Counter is step-based (re-renders on "select" only); the bar is continuous
          (style writes per frame, zero React state; built into SliderScrollbar). */}
      <div className="flex items-center gap-5">
        <SliderCounter />
        <SliderScrollbar className="flex-1" />
        <div className="flex shrink-0 items-center gap-3">
          <SliderPrev />
          <SliderNext />
        </div>
      </div>
    </div>
  </SliderProvider>
</section>`;

const PLATFORM_CODE = `{/* Tab bar with ONE travelling pill, two-way-synced to a stacked split slider.
    The slider's selectedIndex is the single source of truth: tabs read it for the
    pill and write it via scrollTo; drag, arrows and counter ride the same index. */}
function PlatformTabs({ tabs }) {
  const { selectedIndex, scrollTo } = useSliderContext();
  const barRef = useRef(null);
  const btnRefs = useRef([]);
  const [pill, setPill] = useState(null);

  // ONE travelling pill: measure the active label, slide + resize to it.
  useLayoutEffect(() => {
    const measure = () => {
      const btn = btnRefs.current[selectedIndex];
      if (!btn) return;
      setPill({ x: btn.offsetLeft, w: btn.offsetWidth });
    };
    measure();
    const bar = barRef.current;
    const ro = bar && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (bar && ro) ro.observe(bar);
    return () => ro?.disconnect();
  }, [selectedIndex]);

  return (
    <div className="flex max-w-full justify-center overflow-x-auto">
      <div ref={barRef} className="relative inline-flex items-center rounded-full border border-white/20 p-2">
        {pill && <div aria-hidden className="absolute inset-y-2 left-0 rounded-full bg-white motion-safe:transition-[transform,width] motion-safe:duration-300 motion-safe:ease-out" style={{ transform: \`translateX(\${pill.x}px)\`, width: pill.w }} />}
        {tabs.map((tab, i) => (
          <button
            key={tab}
            ref={(el) => { btnRefs.current[i] = el; }}
            type="button"
            aria-pressed={i === selectedIndex}
            onClick={() => scrollTo(i)}
            className={\`relative z-10 whitespace-nowrap rounded-full px-2.5 py-2 text-xs sm:px-5 sm:text-sm motion-safe:transition-colors motion-safe:duration-300 \${i === selectedIndex ? "text-neutral-900" : "text-white/70"}\`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}

<SliderProvider options={{ loop: true, align: "start" }}>
  <SliderReveal stacked />

  <div className="flex flex-col gap-10">
    <PlatformTabs tabs={slides.map((s) => s.tab)} />

    <div className="mx-auto grid w-full max-w-5xl select-none grid-cols-1 items-center gap-10 text-left md:grid-cols-[1fr_1.1fr] md:gap-16">
      {/* TEXT region (left) + nav cluster at the bottom of the column */}
      <div className="flex min-w-0 flex-col gap-8">
        <div className="relative flex-1" data-match-height="">
          {slides.map((s) => (
            <article key={s.tab} data-slide-reveal className="absolute inset-0 flex flex-col gap-6 py-2">
              <div className="flex flex-col gap-4">
                <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.7" data-stagger="0" data-ease="power3.out" className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                  {s.eyebrow}
                </span>
                <h4 data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[16ch] translate-y-4 text-2xl font-medium leading-tight text-white opacity-0 sm:text-3xl">
                  {s.title}
                </h4>
              </div>
              <p data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" className="max-w-[42ch] translate-y-4 text-sm leading-relaxed text-white/60 opacity-0">
                {s.body}
              </p>
              {/* Reveal attrs on the WRAPPER, never on the Button (CSS transition vs GSAP). */}
              <div data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" data-delay="0.1" className="translate-y-4 opacity-0">
                <Button type="button" variant="outline" className="h-12 w-fit gap-2 rounded-full border-white/20 bg-transparent px-8 text-lg text-white hover:bg-white/10 hover:text-white">
                  Read more
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-5">
          <SliderPrev />
          <SliderCounter />
          <SliderNext />
        </div>
      </div>

      {/* IMAGE region (right): LAYER mode, left-to-right clip wipe + invisible engine */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
        {slides.map((s) => (
          <article key={s.tab} data-slide-reveal data-slide-layer className="absolute inset-0">
            <div className="absolute -inset-px overflow-hidden">
              <img src={s.img} alt="" data-reveal data-clip="inset(0% 0% 0% 0%)" data-duration="0.9" data-ease="power3.out" className="block h-full w-full object-cover [clip-path:inset(0%_100%_0%_0%)]" />
            </div>
          </article>
        ))}

        <SliderViewport className="absolute inset-0 z-20 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
          {slides.map((s) => (
            <div key={s.tab} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
          ))}
        </SliderViewport>
      </div>
    </div>
  </div>
</SliderProvider>`;

const TEAM_SLIDER_CODE = `{/* The SECTION clips the bleed; the viewport stays container-width so the last
    card rests at the container edge, but cards can peek/bleed past during a drag. */}
<section className="container overflow-x-clip">
  <SliderProvider options={{ align: "start", containScroll: "trimSnaps" }}>
    <div className="flex flex-col gap-8">
      <div className="flex items-end justify-between gap-6">
        <h3 className="text-2xl font-medium text-white">The team</h3>
      </div>

      {/* overflow-visible lets the peek bleed; the section above clips it */}
      <SliderViewport className="overflow-visible" trackClassName="gap-4">
        {members.map((m) => (
          <article
            key={m.name}
            className="min-w-0 shrink-0 grow-0 basis-[78%] sm:basis-[46%] lg:basis-[31%]"
          >
            <div className="flex min-h-72 flex-col justify-end rounded-2xl bg-indigo-500 p-6 text-white shadow-2xl">
              <p className="text-lg font-medium">{m.name}</p>
              <p className="mt-1 text-sm opacity-80">{m.role}</p>
            </div>
          </article>
        ))}
      </SliderViewport>

      <SliderNav />
    </div>
  </SliderProvider>
</section>`;

const STACKED_CODE = `{/* Two synced REGIONS (text + image) stacked at inset-0. One invisible Embla
    engine on top drives the index; SliderReveal fires per-slide reveals. */}
<SliderProvider options={{ loop: true, align: "start" }}>
  <SliderReveal stacked />

  <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.1fr]">
    {/* text region */}
    <div className="relative min-h-[16rem] md:min-h-[22rem]">
      {slides.map((s) => (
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

    {/* image region + the invisible engine on top of the card */}
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
      {slides.map((s) => (
        <article key={s.eyebrow} data-slide-reveal className="absolute inset-0">
          <div className="absolute -inset-px overflow-hidden">
            <img src={s.img} alt="" data-reveal data-opacity="1" data-duration="0.9" data-ease="power2.out" className="block h-full w-full object-cover opacity-0" />
          </div>
        </article>
      ))}

      <SliderViewport className="absolute inset-0 z-10 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
        {slides.map((s) => (
          <div key={s.eyebrow} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
        ))}
      </SliderViewport>
    </div>
  </div>

  <div className="mt-8 flex items-center gap-5">
    <SliderCounter />
    <SliderProgress className="flex-1" />
    <div className="flex shrink-0 items-center gap-3"><SliderPrev /><SliderNext /></div>
  </div>
</SliderProvider>`;

const SPLIT_CODE = `{/* Same stacked cross-fade, MIRRORED: IMAGE left, TEXT right, wide column gap. The
    image reveals with a left→right CLIP WIPE (data-slide-layer + data-clip), NOT a fade. */}
<SliderProvider options={{ loop: true, align: "start" }}>
  <SliderReveal stacked />

  <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
    {/* IMAGE region (left) + the invisible engine on top of the card */}
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
      {slides.map((s) => (
        <article key={s.eyebrow} data-slide-reveal data-slide-layer className="absolute inset-0">
          <div className="absolute -inset-px overflow-hidden">
            {/* inline [clip-path] = hidden START (clipped from the RIGHT); data-clip is the
                open END → a left→right wipe. NO data-opacity on a layer image. */}
            <img src={s.img} alt="" data-reveal data-clip="inset(0% 0% 0% 0%)" data-duration="0.9" data-ease="power3.out" className="block h-full w-full object-cover [clip-path:inset(0%_100%_0%_0%)]" />
          </div>
        </article>
      ))}

      <SliderViewport className="absolute inset-0 z-10 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
        {slides.map((s) => (
          <div key={s.eyebrow} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
        ))}
      </SliderViewport>
    </div>

    {/* TEXT region (right) */}
    <div className="relative min-h-[16rem] md:min-h-[22rem]">
      {slides.map((s) => (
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
  </div>

  <div className="mt-8 flex items-center gap-5">
    <SliderCounter />
    <SliderProgress className="flex-1" />
    <div className="flex shrink-0 items-center gap-3"><SliderPrev /><SliderNext /></div>
  </div>
</SliderProvider>`;

const VPICKER_CODE = `{/* iOS vertical picker as a THREE-COLUMN editorial spread: a beefy thumbnail RAIL
    (col 1, the visible engine) | synced TEXT + nav (col 2) | tall HERO IMAGE (col 3).
    ONE option flipped (axis:"y") makes the rail vertical; three synced regions, one
    shared index. */}
<SliderProvider options={{ axis: "y", loop: true, align: "center", containScroll: false }}>
  <SliderReveal stacked />

  <div className="grid grid-cols-1 items-stretch gap-x-10 gap-y-8 lg:grid-cols-[14rem_1fr_minmax(0,22rem)]">
    {/* COL 1: the THUMBNAIL picker rail (the visible engine) — gradient-masked window.
        Each row is a real thumbnail + index + label so the reel has weight. */}
    <div
      className="relative"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
      }}
    >
      <SliderViewport className="h-full min-h-[24rem] cursor-grab active:cursor-grabbing" trackClassName="h-full min-h-[24rem] flex-col">
        {items.map((it) => (
          <div key={it.label} className="min-h-0 shrink-0 grow-0 basis-1/2 py-1.5">
            <div className="flex h-full items-center gap-4">
              <div className="relative h-full w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10">
                <img src={it.img} alt="" className="h-full w-full object-cover" />
                <span className={\`absolute left-2 top-2 size-2 rounded-full \${it.dot}\`} />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/40">{it.index}</span>
                <span className="truncate text-2xl font-medium text-white">{it.label}</span>
              </div>
            </div>
          </div>
        ))}
      </SliderViewport>
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-1/2 -translate-y-1/2 rounded-2xl bg-white/[0.03] ring-1 ring-inset ring-white/15" />
    </div>

    {/* COL 2: synced TEXT detail + nav beneath — heading + body BOTH translate-fade */}
    <div className="flex min-w-0 flex-col gap-8">
      <div className="relative min-h-[18rem] flex-1">
        {items.map((it) => (
          <article key={it.label} data-slide-reveal className="absolute inset-0 flex flex-col justify-between gap-6 py-2">
            <div className="flex flex-col gap-5">
              <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.6" data-stagger="0" data-ease="power3.out" className="font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                {it.index} — {it.label}
              </span>
              <h3 data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.6" className="h1 max-w-[12ch] translate-y-4 font-medium leading-[1.02] text-white opacity-0">
                {it.title}
              </h3>
            </div>
            <p data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" data-delay="0.1" className="max-w-[46ch] translate-y-4 text-sm leading-relaxed text-white/60 opacity-0">
              {it.body}
            </p>
          </article>
        ))}
      </div>
      <div className="flex shrink-0 items-center gap-6">
        <div className="flex shrink-0 items-center gap-3"><SliderPrev /><SliderNext /></div>
        <SliderProgress className="flex-1" />
        <SliderCounter />
      </div>
    </div>

    {/* COL 3: the tall HERO IMAGE, full column height. LAYER mode (data-slide-layer):
        each arriving image WIPES in over the stack via clip-path (clip-only, NO fade)
        and STAYS; newest on top, rapid picks add climbing layers. */}
    <div className="relative hidden aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-900 ring-1 ring-white/10 lg:block lg:aspect-auto lg:h-full">
      {items.map((it) => (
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
  </div>
</SliderProvider>`;

const BENTO_CODE = `{/* ADVANCED: one slide-change index driving a whole composition. The bento grid is
    a FIXED stage — 3 cells, positions never change. Only the CONTENT inside each cell
    changes per slide, each revealing with a lever you already know. Each cell is its
    OWN [data-slide-reveal] region; one <SliderReveal stacked /> fires all three on the
    same index. */}
<SliderProvider options={{ loop: true, align: "start" }}>
  <SliderReveal stacked />

  <div className="grid grid-cols-1 items-stretch gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
    {/* the FIXED bento grid */}
    <div className="relative grid min-h-[26rem] grid-cols-2 grid-rows-2 gap-3 lg:min-h-[34rem]">
      {/* CELL A — tall image (left, both rows). LAYER mode: the new image wipes in
          OVER the previous one (clip-only, no fade), which persists underneath. */}
      <div className="relative col-start-1 row-span-2 overflow-hidden rounded-3xl bg-neutral-900">
        {slides.map((s) => (
          <article key={s.index} data-slide-reveal data-slide-layer className="absolute inset-0">
            <div className="absolute -inset-px overflow-hidden">
              <img src={s.imgTall} alt="" data-reveal data-clip="inset(0% 0% 0% 0%)" data-duration="0.8" data-ease="power3.out" className="block h-full w-full object-cover [clip-path:inset(100%_0%_0%_0%)]" />
            </div>
          </article>
        ))}
      </div>

      {/* CELL B — stat (top-right). Solid accent. Eyebrow + figure roll up out of a
          mask (data-split-mask); caption is the content-block reveal. The figure
          changes per slide and rolls in place. */}
      <div className="relative col-start-2 row-start-1 overflow-hidden rounded-3xl">
        {slides.map((s) => (
          <article key={s.index} data-slide-reveal className="absolute inset-0 flex flex-col justify-between bg-indigo-500 p-6">
            <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.6" data-stagger="0" data-ease="power3.out" className="font-mono text-[0.7rem] uppercase tracking-widest text-black/60">
              {s.index} — {s.label}
            </span>
            <div className="flex flex-col gap-2">
              <span data-reveal data-split="lines" data-split-mask="true" data-duration="0.6" data-stagger="0" data-ease="power3.out" className="text-6xl font-medium leading-none text-black">
                {s.stat}
              </span>
              <span data-reveal data-translate-y="0px" data-opacity="1" data-duration="0.5" data-delay="0.1" className="max-w-[22ch] translate-y-4 text-[0.8rem] leading-snug text-black/70 opacity-0">
                {s.statCaption}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* CELL C — wide image (bottom-right). Same layer clip-wipe as Cell A. */}
      <div className="relative col-start-2 row-start-2 overflow-hidden rounded-3xl bg-neutral-900">
        {slides.map((s) => (
          <article key={s.index} data-slide-reveal data-slide-layer className="absolute inset-0">
            <div className="absolute -inset-px overflow-hidden">
              <img src={s.imgWide} alt="" data-reveal data-clip="inset(0% 0% 0% 0%)" data-duration="0.8" data-ease="power3.out" className="block h-full w-full object-cover [clip-path:inset(0%_0%_100%_0%)]" />
            </div>
          </article>
        ))}
      </div>

      {/* invisible engine — empty full-size cells over the WHOLE grid, drives the index
          by drag without showing anything. */}
      <SliderViewport className="absolute inset-0 z-10 h-full cursor-grab opacity-0 active:cursor-grabbing" trackClassName="h-full">
        {slides.map((s) => (
          <div key={s.index} className="h-full min-w-0 shrink-0 grow-0 basis-full" />
        ))}
      </SliderViewport>
    </div>

    {/* caption + nav column */}
    <div className="flex min-w-0 flex-col justify-between gap-8 py-2">
      <div className="flex flex-col gap-5">
        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/40">One index, every cell</span>
        <p className="max-w-[34ch] text-sm leading-relaxed text-white/60">The grid is fixed; only the content inside each cell changes, all on one index.</p>
      </div>
      <div className="flex shrink-0 items-center gap-5"><SliderPrev /><SliderCounter /><SliderNext /></div>
    </div>
  </div>
</SliderProvider>`;

const PARALLAX_CODE = `{/* FULL-BLEED parallax hero. dragFree + loop + centred slides (~82%).
    LOOP-SEAM GAP TRICK: spacing lives on each slide as pl-* (NOT on the track as
    gap-*). CSS gap is computed between DOM-adjacent elements only — so when Embla
    wraps slide 5 → 1 via translate, gap-* doesn't emit a gap at the wrap. Padding
    on the slide itself travels with the slide through the loop, so the spacing
    appears at EVERY seam, including last↔first. Negative margin on the track
    compensates the first slide's offset. */}
<div className="relative left-1/2 w-screen -translate-x-1/2">
  <SliderProvider options={{ loop: true, align: "center", containScroll: false, dragFree: true }}>
    <SliderParallax factor={0.22} />

    <SliderViewport className="cursor-grab active:cursor-grabbing" trackClassName="-ml-4 lg:-ml-6">
      {slides.map((s) => (
        <article
          key={s.title}
          className="min-w-0 shrink-0 grow-0 basis-[88%] pl-4 md:basis-[82%] lg:pl-6"
        >
          {/* visible card — padding on the article creates the seam-aware gap;
              this inner div is the opaque rounded card. */}
          <div className="relative overflow-hidden rounded-3xl bg-neutral-900">
            {/* parallax layer — SliderParallax translates THIS element. The image
                is 130% wide + pre-offset -15% so it's centred at translate 0%
                and has ±15% travel room before exposing an edge. */}
            <div data-parallax-layer className="absolute inset-0">
              <img
                src={s.img}
                alt=""
                className="block h-full w-[130%] max-w-none -translate-x-[15%] object-cover"
                draggable={false}
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* caption is text-left even if the hosting section is text-center */}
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

    {/* nav stays inside its own padding — only the slider above is full-bleed.
        SliderProgress uses CONTINUOUS mode — follows the finger live under dragFree. */}
    <div className="mx-auto mt-10 flex w-full max-w-3xl items-center gap-5 px-6 lg:px-12">
      <SliderPrev /><SliderCounter /><SliderProgress className="flex-1" continuous /><SliderNext />
    </div>
  </SliderProvider>
</div>`;

export default function Page() {
    const step = getStep(SLUG);
    if (!step) notFound();
    const prev = getPrev(SLUG);
    const next = getNext(SLUG);

    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <TourCornerNav current={SLUG} />
            {/* ── Intro ── */}
            <section className="container flex min-h-[60svh] flex-col items-center justify-center gap-6 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">Step {step.step} · Sliders</span>
                    <h1 className="h1 mt-4">Sliders you compose, not configure.</h1>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        One headless engine. You write the markup and the CSS; the wrapper handles drag, snapping, transition-safe seating, and a continuous progress bar. The arrows and bar read slide state from context, so there are no fragile refs to wire.
                    </p>
                    <p className="mx-auto mt-4 max-w-xl text-sm text-white/50">
                        The engine is <a href="https://www.embla-carousel.com/docs" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-white/80">Embla</a> — lightweight, dependency-free, MIT, and headless by design (it moves the track; your markup and CSS own everything visible). Our wrapper adds the React context, the page-transition-safe re-measure, and the progress bar on top. To tune behaviour, reach for Embla&apos;s <a href="https://www.embla-carousel.com/docs/api/options" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-white/80">options</a> (loop, align, dragFree, autoplay plugins) via the <code className="font-mono">options</code> prop on <code className="font-mono">SliderProvider</code>; the <a href="https://www.embla-carousel.com/docs/get-started/react" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-white/80">React setup docs</a> show the underlying hook.
                    </p>
                    <span className="mt-10 block font-mono text-[0.65rem] uppercase tracking-widest text-white/40">Scroll ↓</span>
                </div>
            </section>

            {/* ── §1 — Line + arrows + progress (the TeamSlider pattern) ── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center overflow-x-clip">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§1 · Line + arrows + progress</span>
                    <h2 className="h2 mt-4">A peeking card slider with a live progress line.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        Drag it, or use the arrows. The bar fills continuously as you scroll — it&apos;s Embla&apos;s scroll progress, not a stepped indicator. The cards peek because each slide is <code className="font-mono">basis-[31%]</code> at desktop; change that one class to change how many show. The arrows disable at the ends.
                    </p>
                </div>

                <div className="w-full text-left">
                    <TeamSlider />
                </div>

                <CopyCode code={TEAM_SLIDER_CODE} label="TeamSlider.tsx" />
            </section>

            {/* ── §2 — Stacked cross-fade (the invisible-engine archetype) ── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§2 · Stacked cross-fade</span>
                    <h2 className="h2 mt-4">Invisible engine, content that reveals in place.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        Drag over the image, or use the arrows. The track on top is transparent and empty — it only drives the index; the image and the text wipe in place underneath. Heading words roll up out of a mask, body and eyebrow translate-fade, and the leaving slide plays the <em>inverse</em> on its way out. Mash the arrows and the reveals stack and climb instead of restarting — that&apos;s GSAP, not CSS transitions.
                    </p>
                </div>

                <div className="w-full text-left">
                    <StackedSliderDemo />
                </div>

                <CopyCode code={STACKED_CODE} label="StackedSliderDemo.tsx" />
            </section>

            {/* ── §3 — Split: image-left / text-right, image clip-wipe (SplitStackedSliderDemo) ── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§3 · Split cross-fade</span>
                    <h2 className="h2 mt-4">Image left, text right — the image wipes in.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        The same invisible-engine pattern as above, mirrored — image on the left, copy on the right, with room to breathe between them. The difference is the image: instead of fading, it&apos;s <em>masked</em>, wiping in left-to-right behind a clip-path while the previous one stays underneath. Drag the image or use the arrows.
                    </p>
                </div>

                <div className="w-full text-left">
                    <SplitStackedSliderDemo />
                </div>

                <CopyCode code={SPLIT_CODE} label="SplitStackedSliderDemo.tsx" />
            </section>

            {/* ── §4 — iOS vertical picker (axis:y) ── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§4 · iOS vertical picker</span>
                    <h2 className="h2 mt-4">Same engine, one axis flipped.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        The exact same wrapper with <code className="font-mono">axis: &quot;y&quot;</code> becomes a vertical reel, composed as a three-column spread: a beefy thumbnail rail you drag, a big synced heading and copy, and a composed bento of images and colour stats. Spin the rail — drag it, or use the arrows — and all of it reveals the matching slide: the text translate-fades in, the images wipe in behind a clip-path mask and stay, so fast picks add climbing layers. One shared index drives everything. The rail&apos;s edges dissolve through a gradient mask for the iOS-picker feel, and it loops endlessly — no new engine, no new vocabulary.
                    </p>
                </div>

                <div className="w-full text-left">
                    <VerticalPickerSlider />
                </div>

                <CopyCode code={VPICKER_CODE} label="VerticalPickerSlider.tsx" />
            </section>

            {/* ── §5 — Layer-mode bento (the slide-change-driven grid) ── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§5 · Composed bento</span>
                    <h2 className="h2 mt-4">One index drives a whole grid.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        The advanced move: a fixed bento grid where one slide-change index drives every cell at once. The grid never re-tiles — only the content inside each cell changes. Drag the panel or use the arrows: the images wipe in over the last (never fading out, the way the §4 hero does), and the figure rolls up out of its mask. Same levers as everywhere else, just composed.
                    </p>
                </div>

                <div className="w-full text-left">
                    <BentoSlider />
                </div>

                <CopyCode code={BENTO_CODE} label="BentoSlider.tsx" />
            </section>

            {/* ── §6 — Full-bleed parallax hero (Embla-style) ── */}
            <section className="flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="container max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§6 · Full-bleed parallax</span>
                    <h2 className="h2 mt-4">A slow image inside a fast slide.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        The same engine again, full viewport width. Each slide&apos;s image lives in a <code className="font-mono">[data-parallax-layer]</code> and is rendered wider than the slide; as you drag, <code className="font-mono">SliderParallax</code> writes a <code className="font-mono">translateX</code> straight to the DOM so the image lags the slide. Two-sided, interruptible, and zero React state — the per-frame subscription bypasses the render cycle entirely.
                    </p>
                </div>

                {/* FULL-BLEED: the SINGLE-slider exception to "stay in the container".
                    A viewport-wide hero slider has no multi-column scatter risk — unlike
                    §4's three-track grid, which is why §4 stays contained. */}
                <div className="relative left-1/2 w-screen -translate-x-1/2">
                    <ParallaxSlider />
                </div>

                <div className="container flex justify-center">
                    <CopyCode code={PARALLAX_CODE} label="ParallaxSlider.tsx" />
                </div>
            </section>

            {/* §7: Draggable scroll bar (the native-scrollbar pattern) */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center overflow-x-clip">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§7 · Scroll bar</span>
                    <h2 className="h2 mt-4">A scrollbar you can grab.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        The same peeking track as §1, steered like a native scrollbar, and set to <code className="font-mono">dragFree</code> so a flick coasts with momentum instead of snapping. The thumb&apos;s width is the viewport&apos;s share of the whole track; drag it and the cards scrub 1:1 under your pointer; click the empty rail and the slider glides there. It works the other way too: drag the cards and the thumb follows every frame, written straight to the DOM, never through React state.
                    </p>
                </div>

                <div className="w-full text-left">
                    <ScrollbarSlider />
                </div>

                <CopyCode code={SCROLLBAR_CODE} label="ScrollbarSlider.tsx" />
            </section>

            {/* §8: Platform tabs (travelling pill + split clip-wipe) */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">§8 · Platform tabs</span>
                    <h2 className="h2 mt-4">Tabs and arrows, one index.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        A tab bar whose single pill <em>travels</em>: it slides to the active label and resizes to its width, never three toggled pills. Below it, the §3 split mirrored: text reveals in place on the left while the image wipes in left-to-right over the last one on the right, and the nav cluster sits at the bottom of the text column. Tabs, arrows, counter and dragging the image are all two-way synced through the slider&apos;s own index; there is only one source of truth.
                    </p>
                </div>

                <div className="w-full text-left">
                    <PlatformSliderDemo />
                </div>

                <CopyCode code={PLATFORM_CODE} label="PlatformSliderDemo.tsx" />
            </section>

            {/* ── Footer nav (matches the other tour pages: href from slug + data-bg) ── */}
            <section className="container flex items-center justify-center gap-6 py-16">
                {prev ? (
                    <Button asChild variant="ghost">
                        <Link href={`/${prev.slug}`} data-bg={prev.bg}>
                            ← {prev.label}
                        </Link>
                    </Button>
                ) : null}
                {next ? (
                    <Button asChild>
                        <Link href={`/${next.slug}`} data-bg={next.bg}>
                            {next.label} →
                        </Link>
                    </Button>
                ) : (
                    <Button asChild>
                        <Link href="/" data-bg="#ffffff">
                            Finish →
                        </Link>
                    </Button>
                )}
            </section>
        </main>
    );
}
