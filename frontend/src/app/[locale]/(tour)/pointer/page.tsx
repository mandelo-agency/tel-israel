// frontend/src/app/[locale]/(tour)/pointer/page.tsx
//
// Showcase page for the pointer-motion lever family. Plain colored blocks — NO
// images — so the focus is the motion. Each section: a heading that explains the
// effect in plain words, a live demo, then a <CopyCode> with the exact markup.
// You should understand each lever from the demo alone, without reading code.
//
// Four levers: parallax, magnetic, tilt, momentum (throw-on-pass-through).
// Per-unit sections (5: per-path momentum, 6: per-char magnetic/tilt) show the
// one-word auto-detection on <svg> paths and data-split characters.
// Palette: indigo / rose / amber / emerald / sky on #0a0a0a (the demo house style).
//
// OVERLAY-PROOF NOTE: section 1 places the heading ON TOP of the drifting blocks
// with pointer-events:none — the motion keeps tracking through it.
//
// Touch devices: every lever here is off by default (no hover). The page still
// renders; the blocks just sit still. data-pointer-touch would force one on.
//
// Page-transition contract: <main data-bg="#0a0a0a">. Manual prev/next from
// TOUR_STEPS (slug "pointer"). PointerMotionProvider (in the layout) wires it all.

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { TourCornerNav } from "@/components/TourCornerNav";
import { CopyCode } from "@/components/tour-demos/CopyCode";
import { getPrev, getNext, getStep } from "@/lib/tour-steps";
import { notFound } from "next/navigation";

const SLUG = "pointer";

export default function Page() {
    const step = getStep(SLUG);
    if (!step) notFound();
    const prev = getPrev(SLUG);
    const next = getNext(SLUG);

    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            <TourCornerNav current={SLUG} />
            {/* ── Section 1 — PARALLAX ─────────────────────────────────────── */}
            <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden">
                <div data-pointer-parallax data-parallax-depth="0.06" data-parallax-channel="slow" data-parallax-tilt="6" className="absolute left-[10%] top-[20%] h-40 w-32 rounded-xl bg-indigo-500/80 shadow-2xl" />
                <div data-pointer-parallax data-parallax-depth="0.12" data-parallax-channel="med" data-parallax-tilt="10" className="absolute right-[12%] top-[26%] h-52 w-40 rounded-xl bg-rose-500/80 shadow-2xl" />
                <div data-pointer-parallax data-parallax-depth="0.18" data-parallax-channel="fast" data-parallax-tilt="14" className="absolute bottom-[26%] left-[46%] h-36 w-44 rounded-xl bg-amber-400/80 shadow-2xl" />

                <div className="pointer-events-none relative z-10 max-w-2xl px-6 text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">Step 5 · Pointer motion</span>
                    <h1 className="h1 mt-4">Motion that follows the cursor.</h1>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                        Move your mouse — the blocks drift and tilt toward it at different depths. This heading sits on top with <code className="font-mono">pointer-events:none</code>, yet the motion never breaks: one global pointer, no per-element hover.
                    </p>
                    <span className="mt-10 block font-mono text-[0.65rem] uppercase tracking-widest text-white/40">Scroll ↓</span>
                </div>

                <div className="relative z-10 mt-10 flex w-full justify-center px-6">
                    <CopyCode
                        label="data-pointer-parallax"
                        code={`<div\n  data-pointer-parallax\n  data-parallax-depth="0.06"\n  data-parallax-channel="slow"\n  data-parallax-tilt="6"\n  className="absolute left-[10%] top-[20%] h-40 w-32 rounded-xl bg-indigo-500/80 shadow-2xl"\n/>\n<div\n  data-pointer-parallax\n  data-parallax-depth="0.12"\n  data-parallax-channel="med"\n  data-parallax-tilt="10"\n  className="absolute right-[12%] top-[26%] h-52 w-40 rounded-xl bg-rose-500/80 shadow-2xl"\n/>\n<div\n  data-pointer-parallax\n  data-parallax-depth="0.18"\n  data-parallax-channel="fast"\n  data-parallax-tilt="14"\n  className="absolute bottom-[26%] left-[46%] h-36 w-44 rounded-xl bg-amber-400/80 shadow-2xl"\n/>`}
                    />
                </div>
            </section>

            {/* ── Section 2 — MAGNETIC ─────────────────────────────────────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-12 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">data-magnetic</span>
                    <h2 className="h2 mt-4">Pulled toward the cursor.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">Approach a block — it leans toward your cursor within its radius, then springs back when you leave. Strength sets how far it travels; radius sets how close you need to be.</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-10">
                    <div data-magnetic data-magnetic-strength="0.9" data-magnetic-radius="220" className="flex h-28 w-28 items-center justify-center rounded-full bg-indigo-500 font-mono text-xs">pull</div>
                    <div data-magnetic data-magnetic-strength="1.2" data-magnetic-radius="260" className="flex h-32 w-32 items-center justify-center rounded-2xl bg-rose-500 font-mono text-xs">stronger</div>
                    <div data-magnetic data-magnetic-strength="0.6" data-magnetic-radius="180" className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-400 font-mono text-xs text-neutral-900">subtle</div>
                </div>
                <CopyCode
                    label="data-magnetic"
                    code={`<div\n  data-magnetic\n  data-magnetic-strength="0.4"\n  data-magnetic-radius="140"\n  className="flex h-28 w-28 items-center justify-center rounded-full bg-indigo-500 font-mono text-xs"\n>\n  pull\n</div>\n<div\n  data-magnetic\n  data-magnetic-strength="0.6"\n  data-magnetic-radius="180"\n  className="flex h-32 w-32 items-center justify-center rounded-2xl bg-rose-500 font-mono text-xs"\n>\n  stronger\n</div>\n<div\n  data-magnetic\n  data-magnetic-strength="0.25"\n  data-magnetic-radius="100"\n  className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-400 font-mono text-xs text-neutral-900"\n>\n  subtle\n</div>`}
                />
            </section>

            {/* ── Section 3 — TILT ─────────────────────────────────────────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-12 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">data-tilt</span>
                    <h2 className="h2 mt-4">Cards that tilt in 3D.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">Each card tilts based on where the cursor sits over it — full at center, easing to flat just past the edges. The angle is yours to set.</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-10" style={{ perspective: "1000px" }}>
                    <div data-tilt data-tilt-max="14" className="h-56 w-44 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-2xl" />
                    <div data-tilt data-tilt-max="20" className="h-56 w-44 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-700 shadow-2xl" />
                    <div data-tilt data-tilt-max="10" className="h-56 w-44 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-2xl" />
                </div>
                <CopyCode
                    label="data-tilt"
                    code={`{/* parent supplies the CSS perspective */}\n<div style={{ perspective: "1000px" }} className="flex flex-wrap gap-10">\n  <div\n    data-tilt\n    data-tilt-max="14"\n    className="h-56 w-44 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-2xl"\n  />\n  <div\n    data-tilt\n    data-tilt-max="20"\n    className="h-56 w-44 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-700 shadow-2xl"\n  />\n  <div\n    data-tilt\n    data-tilt-max="10"\n    className="h-56 w-44 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-2xl"\n  />\n</div>`}
                />
            </section>

            {/* ── Section 4 — MOMENTUM (throw-on-pass-through) ─────────────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-12 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">data-momentum</span>
                    <h2 className="h2 mt-4">Flick them as you sweep past.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">Sweep your cursor quickly across these blocks. Each one is thrown in the direction you moved — with a spin from the angle of your swipe — then glides back to rest. The faster the sweep, the harder the throw.</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-10">
                    <div data-momentum className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-indigo-500 font-mono text-xs shadow-2xl">sweep me</div>
                    <div data-momentum data-momentum-strength="16" className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-rose-500 font-mono text-xs shadow-2xl">harder</div>
                    <div data-momentum data-momentum-rotation="0" className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-amber-400 font-mono text-xs text-neutral-900 shadow-2xl">no spin</div>

                    {/* Overlay-proof proof: the label sits ON TOP with pointer-events:none.
                        The block underneath still gets thrown when you sweep through —
                        the exact case where a decorative element over the target used to
                        kill the motion. Global cursor + per-frame rect, never a DOM hover. */}
                    <div className="relative">
                        <div data-momentum data-momentum-strength="5" className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-emerald-500 shadow-2xl" />
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-center font-mono text-xs leading-snug text-neutral-900">
                            label on top
                            <br />
                            (still throws)
                        </span>
                    </div>
                </div>

                <p className="-mt-6 max-w-xl text-xs text-white/50">
                    The green block has a label layered over it with <code className="font-mono">pointer-events:none</code>. Sweep through it — it still flings. A decorative element sitting on top no longer swallows the motion.
                </p>
                <CopyCode
                    label="data-momentum"
                    code={`<div\n  data-momentum\n  className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-indigo-500 font-mono text-xs shadow-2xl"\n>\n  sweep me\n</div>\n<div\n  data-momentum\n  data-momentum-strength="6"\n  className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-rose-500 font-mono text-xs shadow-2xl"\n>\n  harder\n</div>\n<div\n  data-momentum\n  data-momentum-rotation="0"\n  className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-amber-400 font-mono text-xs text-neutral-900 shadow-2xl"\n>\n  no spin\n</div>\n\n{/* overlay-proof: label on top with pointer-events:none, block still throws */}\n<div className="relative">\n  <div\n    data-momentum\n    data-momentum-strength="5"\n    className="flex min-h-40 w-40 items-center justify-center rounded-2xl bg-emerald-500 shadow-2xl"\n  />\n  <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-center font-mono text-xs text-neutral-900">\n    label on top\n  </span>\n</div>`}
                />
            </section>

            {/* ── Section 5 — PER-PATH MOMENTUM (one word, auto-detected) ──── */}
            <section className="relative flex min-h-svh flex-col items-center justify-center gap-8">
                <div className="max-w-2xl text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">data-momentum · per-path</span>
                    <h2 className="h2 mt-4">One attribute on the SVG. Every path throws on its own.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">Put <code className="font-mono">data-momentum</code> on an <code className="font-mono">&lt;svg&gt;</code> and each <code className="font-mono">&lt;path&gt;</code> is flung independently as you sweep through it — spinning around its own centre, then gliding back. No per-shape wiring; the lever auto-detects the paths. <code className="font-mono">overflow-visible</code> lets thrown shapes escape the viewBox; <code className="font-mono">data-momentum-whole</code> would throw the whole SVG as one unit instead.</p>
                </div>
                <svg data-momentum data-momentum-strength="12" data-momentum-rotation="35" viewBox="0 0 700 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60vw] max-w-3xl overflow-visible">
                    {/* circle (as path so per-unit momentum picks it up) */}
                    <path d="M 50 20 A 30 30 0 1 1 49.99 20 Z" fill="#6366f1" />
                    {/* triangle */}
                    <path d="M 150 80 L 180 20 L 210 80 Z" fill="#f43f5e" />
                    {/* square (as path so per-unit momentum picks it up) */}
                    <path d="M 270 20 L 330 20 L 330 80 L 270 80 Z" fill="#fbbf24" />
                    {/* hexagon */}
                    <path d="M 390 20 L 420 35 L 420 65 L 390 80 L 360 65 L 360 35 Z" fill="#10b981" />
                    {/* star */}
                    <path d="M 490 20 L 500 45 L 525 45 L 505 60 L 515 85 L 490 70 L 465 85 L 475 60 L 455 45 L 480 45 Z" fill="#0ea5e9" />
                    {/* plus */}
                    <path d="M 580 20 L 605 20 L 605 40 L 625 40 L 625 60 L 605 60 L 605 80 L 580 80 L 580 60 L 560 60 L 560 40 L 580 40 Z" fill="#a855f7" />
                    {/* diamond */}
                    <path d="M 670 20 L 700 50 L 670 80 L 640 50 Z" fill="#ec4899" />
                </svg>
                <CopyCode
                    label="data-momentum (per-path SVG)"
                    code={`{/* One word on the <svg>. Each <path> throws independently. */}\n{/* overflow-visible so thrown shapes aren't clipped to the viewBox. */}\n<svg\n  data-momentum\n  data-momentum-strength="2"\n  viewBox="0 0 700 100"\n  className="w-[60vw] max-w-3xl overflow-visible"\n>\n  {/* every shape is a <path> so the lever auto-detects each one */}\n  <path d="M 50 20 A 30 30 0 1 1 49.99 20 Z" fill="#6366f1" />\n  <path d="M 150 80 L 180 20 L 210 80 Z" fill="#f43f5e" />\n  <path d="M 270 20 L 330 20 L 330 80 L 270 80 Z" fill="#fbbf24" />\n  {/* …more <path>s, each thrown independently … */}\n</svg>`}
                />
            </section>

            {/* ── Section 6 — PER-UNIT MAGNETIC + TILT (split chars) ───────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-16 py-32 text-center">
                <div className="max-w-2xl">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50">data-magnetic · data-tilt · per-unit</span>
                    <h2 className="h2 mt-4">Every letter reacts on its own.</h2>
                    <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">The same per-unit auto-detection works on text. Add <code className="font-mono">data-split</code> and each character becomes its own reactive unit — pulled toward your cursor (magnetic) or tilting in 3D (tilt). One attribute on the heading; the lever splits and wires every letter.</p>
                </div>

                <div className="flex flex-col items-center gap-12">
                    <div>
                        <span className="mb-4 block font-mono text-[0.65rem] uppercase tracking-widest text-white/40">magnetic · per char</span>
                        <h3 data-magnetic data-magnetic-strength="1.1" data-magnetic-radius="160" data-split="chars" className="display text-indigo-400">MAGNETIC</h3>
                    </div>
                    <div>
                        <span className="mb-4 block font-mono text-[0.65rem] uppercase tracking-widest text-white/40">tilt · per char</span>
                        <h3 data-tilt data-tilt-max="55" data-split="chars" style={{ perspective: "300px" }} className="display text-rose-400">PARALLAX</h3>
                    </div>
                    <div>
                        <span className="mb-4 block font-mono text-[0.65rem] uppercase tracking-widest text-white/40">momentum · per char (sweep through)</span>
                        <h3 data-momentum data-momentum-strength="3" data-split="chars" className="display overflow-visible text-amber-400">SWEEP</h3>
                    </div>
                </div>

                <CopyCode
                    label="data-magnetic / data-tilt (per-char via data-split)"
                    code={`{/* magnetic: each letter pulled toward the cursor */}\n<h3\n  data-magnetic\n  data-magnetic-strength="0.5"\n  data-magnetic-radius="90"\n  data-split="chars"\n  className="display text-indigo-400"\n>\n  MAGNETIC\n</h3>\n\n{/* tilt: each letter tilts in 3D — perspective goes on the SPLIT element\n   (the <h3>), because the char spans are its direct children */}\n<h3\n  data-tilt\n  data-tilt-max="55"\n  data-split="chars"\n  style={{ perspective: "300px" }}\n  className="display text-rose-400"\n>\n  PARALLAX\n</h3>\n\n{/* momentum: each letter thrown as you sweep through */}\n<h3\n  data-momentum\n  data-momentum-strength="3"\n  data-split="chars"\n  className="display overflow-visible text-amber-400"\n>\n  SWEEP\n</h3>`}
                />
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
