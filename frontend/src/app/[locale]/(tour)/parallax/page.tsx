// frontend/src/app/[locale]/(tour)/parallax/page.tsx
//
// Showcase page for the data-parallax scroll lever. Three sections:
//
//   §1 AUTO — framed images, ABOVE THE FOLD (gap-proof on initial load), three
//      frames at increasing amount (1.2 / 1.8 / 2.5) to prove no-gap holds even
//      at extreme inflation.
//   §2 NUMERIC — free-floating color blocks at three speeds (0.7 / 1 / 1.4).
//   §3 FULL THROTTLE — parallax × pointer stress test: a full-bleed parallax
//      background image + scattered cards each combining scroll-parallax with a
//      different pointer lever. Proves the two input systems coexist.
//
// PARALLAX × POINTER — the rule that makes it work:
//   Scroll-parallax and the pointer levers magnetic/momentum/pointer-parallax
//   BOTH write x/y transforms → they CANNOT share one element. Put the pointer
//   lever on a CHILD inside a data-parallax WRAPPER. data-tilt is the exception:
//   it writes rotationX/Y only, so it's safe on the SAME element as data-parallax.
//
// Every CopyCode shows the real, complete markup for what the section demos.
//
// Palette: indigo / rose / amber on #0a0a0a. NO new colors.
// Page-transition contract: <main data-bg="#0a0a0a">. Manual prev/next from
// TOUR_STEPS (slug "parallax"). ScrollAnimationsProvider + PointerMotionProvider
// (both in the layout) wire everything.

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { TourCornerNav } from "@/components/TourCornerNav";
import { CopyCode } from "@/components/tour-demos/CopyCode";
import { getPrev, getNext, getStep } from "@/lib/tour-steps";
import { notFound } from "next/navigation";

const SLUG = "parallax";

const IMG = {
    indigo: "https://picsum.photos/seed/indigo/800/900",
    rose: "https://picsum.photos/seed/rose/800/900",
    amber: "https://picsum.photos/seed/amber/1600/1200",
};

export default function Page() {
    const step = getStep(SLUG);
    if (!step) notFound();
    const prev = getPrev(SLUG);
    const next = getNext(SLUG);

    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <TourCornerNav current={SLUG} />
            {/* ── Section 1 — AUTO (framed images, above the fold, extreme amounts) ── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">Step {step.step} · Parallax</span>
                    <h1 className="h1 mt-4">Image parallax you never fight.</h1>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        Put <code className="font-mono">data-parallax=&quot;auto&quot;</code> on an image inside an <code className="font-mono">overflow-hidden</code> frame and it just works — the lever measures the frame and moves the image only within its slack, so an empty edge can <span className="text-white">never</span> appear. Push <code className="font-mono">data-parallax-amount</code> as high as you like; it stays gap-proof.
                    </p>
                    <span className="mt-10 block font-mono text-[0.65rem] uppercase tracking-widest text-white/40">Scroll ↓</span>
                </div>

                <div className="flex w-full flex-wrap items-start justify-center gap-8">
                    <figure className="flex flex-col items-center gap-3">
                        <picture className="relative block w-56 overflow-hidden rounded-2xl bg-[#111111] aspect-[310/300] shadow-2xl ring-1 ring-indigo-500/40">
                            <img src={IMG.indigo} alt="" data-parallax="auto" data-parallax-amount="1.2" className="absolute inset-0 h-full w-full object-cover" />
                        </picture>
                        <figcaption className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">amount 1.2 · subtle</figcaption>
                    </figure>
                    <figure className="flex flex-col items-center gap-3">
                        <picture className="relative block w-56 overflow-hidden rounded-2xl bg-[#111111] aspect-[310/300] shadow-2xl ring-1 ring-rose-500/40">
                            <img src={IMG.rose} alt="" data-parallax="auto" data-parallax-amount="1.8" className="absolute inset-0 h-full w-full object-cover" />
                        </picture>
                        <figcaption className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">amount 1.8 · bold</figcaption>
                    </figure>
                    <figure className="flex flex-col items-center gap-3">
                        <picture className="relative block w-56 overflow-hidden rounded-2xl bg-[#111111] aspect-[310/300] shadow-2xl ring-1 ring-amber-400/40">
                            <img src={IMG.amber} alt="" data-parallax="auto" data-parallax-amount="2.5" className="absolute inset-0 h-full w-full object-cover" />
                        </picture>
                        <figcaption className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">amount 2.5 · extreme</figcaption>
                    </figure>
                </div>

                <CopyCode
                    label="data-parallax=&quot;auto&quot; — all three frames"
                    code={`{/* the IMG gets data-parallax; the frame stays put and clips it — no gap at any amount */}\n<picture className="relative block w-56 aspect-[310/300] overflow-hidden rounded-2xl bg-[#111]">\n  <img src="/a.jpg" alt="" data-parallax="auto" data-parallax-amount="1.2" className="absolute inset-0 h-full w-full object-cover" />\n</picture>\n<picture className="relative block w-56 aspect-[310/300] overflow-hidden rounded-2xl bg-[#111]">\n  <img src="/b.jpg" alt="" data-parallax="auto" data-parallax-amount="1.8" className="absolute inset-0 h-full w-full object-cover" />\n</picture>\n<picture className="relative block w-56 aspect-[310/300] overflow-hidden rounded-2xl bg-[#111]">\n  <img src="/c.jpg" alt="" data-parallax="auto" data-parallax-amount="2.5" className="absolute inset-0 h-full w-full object-cover" />\n</picture>`}
                />
            </section>

            {/* ── Section 2 — NUMERIC (free blocks) ────────────────────────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">data-parallax (numeric)</span>
                    <h2 className="h2 mt-4">Or a speed, on any element.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        For free-standing elements — boxes, cards, headings — give <code className="font-mono">data-parallax</code> a number. Below <span className="font-mono">1</span> it drifts slower (further away); above <span className="font-mono">1</span> it races ahead (closer). Watch the three pull apart.
                    </p>
                </div>

                <div className="flex w-full flex-wrap items-center justify-center gap-10">
                    <figure className="flex flex-col items-center gap-3">
                        <div data-parallax="0.7" className="h-48 w-40 rounded-2xl bg-indigo-500 shadow-2xl" />
                        <figcaption className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">0.7 · slower</figcaption>
                    </figure>
                    <figure className="flex flex-col items-center gap-3">
                        <div data-parallax="1" className="h-48 w-40 rounded-2xl bg-rose-500 shadow-2xl" />
                        <figcaption className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">1 · normal</figcaption>
                    </figure>
                    <figure className="flex flex-col items-center gap-3">
                        <div data-parallax="1.4" className="h-48 w-40 rounded-2xl bg-amber-400 shadow-2xl" />
                        <figcaption className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">1.4 · faster</figcaption>
                    </figure>
                </div>

                <CopyCode
                    label="data-parallax (numeric) — all three blocks"
                    code={`{/* free-floating elements — each moves at its own speed. below 1 = slower, above 1 = faster, 1 = no-op */}\n<div data-parallax="0.7" className="h-48 w-40 rounded-2xl bg-indigo-500" />\n<div data-parallax="1"   className="h-48 w-40 rounded-2xl bg-rose-500" />\n<div data-parallax="1.4" className="h-48 w-40 rounded-2xl bg-amber-400" />`}
                />
            </section>

            {/* ── Section 3 — FULL-THROTTLE: parallax × pointer stress test ── */}
            {/* Tall section. A full-bleed BACKGROUND IMAGE parallaxes (auto, slow)
                behind everything. On top, scattered cards each combine SCROLL-
                parallax with a different POINTER lever — proving the two input
                systems coexist.

                KEY ARCHITECTURE (why it doesn't fight): scroll-parallax and the
                pointer levers magnetic/momentum/pointer-parallax BOTH write x/y, so
                they can't share one element — they go on a CHILD inside a
                data-parallax WRAPPER. data-tilt writes rotationX/Y only, so it's
                safe on the SAME element as data-parallax (shown as card 3). */}
            <section className="relative min-h-[260vh] overflow-hidden border-t border-white/5">
                {/* Full-bleed parallax background (slow drift, behind everything). */}
                <picture className="pointer-events-none absolute inset-0 block overflow-hidden">
                    <img src={IMG.amber} alt="" data-parallax="auto" data-parallax-amount="1.3" className="absolute inset-0 h-full w-full object-cover opacity-20" />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-neutral-950/60" />

                <div className="container relative pt-32 text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">Full throttle</span>
                    <h2 className="h2 mt-4">Scroll parallax × cursor motion, together.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/70">
                        The background image parallaxes as you scroll. Every card below also parallaxes with scroll <span className="text-white">and</span> reacts to your cursor — a different pointer lever on each. Scroll past, then move your mouse over them. It all composes.
                    </p>
                </div>

                {/* Card 1 — scroll-parallax wrapper + MAGNETIC child */}
                <div data-parallax="0.6" className="absolute left-[10%] top-[34%]">
                    <div data-magnetic data-magnetic-strength="0.5" data-magnetic-radius="180" className="flex h-40 w-40 items-center justify-center rounded-2xl bg-indigo-500 px-4 text-center font-mono text-xs shadow-2xl">parallax + magnetic</div>
                </div>

                {/* Card 2 — scroll-parallax wrapper + MOMENTUM child */}
                <div data-parallax="1.3" className="absolute right-[12%] top-[40%]">
                    <div data-momentum data-momentum-strength="40" className="flex h-40 w-40 items-center justify-center rounded-2xl bg-rose-500 px-4 text-center font-mono text-xs shadow-2xl">parallax + momentum</div>
                </div>

                {/* Card 3 — SAME ELEMENT: scroll-parallax + TILT (the safe combo) */}
                <div className="absolute left-[16%] top-[60%]" style={{ perspective: "1000px" }}>
                    <div data-parallax="0.85" data-tilt data-tilt-max="18" className="flex h-44 w-56 items-center justify-center rounded-2xl bg-amber-400 px-4 text-center font-mono text-xs text-neutral-900 shadow-2xl">parallax + tilt · same element</div>
                </div>

                {/* Card 4 — scroll-parallax wrapper + POINTER-PARALLAX child (cursor drift) */}
                <div data-parallax="1.15" className="absolute right-[16%] top-[64%]">
                    <div data-pointer-parallax data-parallax-depth="0.15" data-parallax-tilt="10" className="flex h-40 w-40 items-center justify-center rounded-2xl bg-indigo-500/90 px-4 text-center font-mono text-xs shadow-2xl">parallax + cursor drift</div>
                </div>

                {/* Card 5 — TRIPLE-STACK stress test (the ultimate combo). THREE transform-
                    writers, each on its OWN element so none collide:
                      • OUTERMOST div = data-momentum → sweep across it and the whole card is
                        thrown, then glides back.
                      • MIDDLE div = data-parallax="0.7" → the card drifts up the page on scroll.
                      • INNER img = data-parallax="auto" → the image swipes inside its frame.
                    This is the channel law paying off: momentum (x/y) + scroll-parallax (y) +
                    auto-parallax (y on a different element) all coexist BECAUSE each lives on a
                    separate element. Put two x/y-writers on ONE element and they'd fight. */}
                <div data-momentum data-momentum-strength="35" className="absolute left-[46%] top-[72%]">
                    <div data-parallax="0.7">
                        <picture className="relative block w-48 overflow-hidden rounded-2xl bg-[#111111] aspect-[310/300] shadow-2xl ring-1 ring-rose-500/30">
                            <img src={IMG.rose} alt="" data-parallax="auto" data-parallax-amount="1.6" className="absolute inset-0 h-full w-full object-cover" />
                        </picture>
                    </div>
                </div>

                {/* Cards 6 & 7 — STANDALONE momentum (no parallax wrapper). Sweep your
                    cursor across them and they're flung in the swipe direction, then
                    glide back. Plain data-momentum, same as the pointer page — here so
                    you can test the throw on its own inside this scene. */}
                <div data-momentum className="absolute left-[8%] top-[48%] flex h-36 w-36 items-center justify-center rounded-2xl bg-amber-400 px-4 text-center font-mono text-xs text-neutral-900 shadow-2xl">momentum · sweep me</div>
                <div data-momentum data-momentum-strength="50" className="absolute right-[8%] top-[66%] flex h-36 w-36 items-center justify-center rounded-2xl bg-rose-500 px-4 text-center font-mono text-xs shadow-2xl">momentum · harder</div>

                {/* CopyCode — anchored near the bottom of the tall section with a small
                    absolute box. NOT a pt-[170vh] spacer (that blanketed the scattered
                    cards and ate their pointer events — the momentum cards never got the
                    sweep). The section is tall enough (260vh) that bottom-16 clears every
                    card, so nothing overlaps their hit area. */}
                <div className="absolute inset-x-0 bottom-16 flex justify-center px-6">
                    <CopyCode
                        label="parallax × pointer — the real patterns"
                        code={`{/* full-bleed background image, slow scroll-parallax behind everything */}\n<picture className="pointer-events-none absolute inset-0 overflow-hidden">\n  <img src="/bg.jpg" alt="" data-parallax="auto" data-parallax-amount="1.3" className="absolute inset-0 h-full w-full object-cover opacity-20" />\n</picture>\n\n{/* pointer levers that write x/y (magnetic / momentum / pointer-parallax)\n   go on a CHILD inside a data-parallax wrapper — two transform contexts */}\n<div data-parallax="0.6">\n  <div data-magnetic data-magnetic-strength="0.5">parallax + magnetic</div>\n</div>\n<div data-parallax="1.3">\n  <div data-momentum data-momentum-strength="40">parallax + momentum</div>\n</div>\n<div data-parallax="1.15">\n  <div data-pointer-parallax data-parallax-depth="0.15" data-parallax-tilt="10">parallax + cursor drift</div>\n</div>\n\n{/* data-tilt writes rotationX/Y only → safe on the SAME element as data-parallax */}\n<div style={{ perspective: "1000px" }}>\n  <div data-parallax="0.85" data-tilt data-tilt-max="18">parallax + tilt · same element</div>\n</div>\n\n{/* standalone momentum — no wrapper, just sweep across it */}\n<div data-momentum>momentum · sweep me</div>\n<div data-momentum data-momentum-strength="50">momentum · harder</div>`}
                    />
                </div>
            </section>

            {/* ── Footer nav ───────────────────────────────────────────────── */}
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
