// frontend/src/app/[locale]/(tour)/split-text/page.tsx
//
// Showcase page for the data-split lever. All-dark (#0a0a0a), matching the
// pointer-motion showcase rhythm: ONE screen per section, demo + CopyCode
// together, no dead voids, no sticky-that-outlasts-the-motion.
// Palette accents: indigo / rose / amber / emerald / sky.
//
// RHYTHM (mirrors pointer/page.tsx — the page Eugene likes):
//   • Each section is min-h-svh, centered. One idea per screen.
//   • Demo headline → one-line blurb → CopyCode, in a tight stack. CopyCode
//     always sits directly beneath the text it documents (§1b).
//   • NO huge gap-32 stacks, NO tall empty tracks. Content fills its screen.
//
// SECTIONS:
//   1. HERO        — on-enter masked rise (lines + mask), full screen.
//   2. CHARS       — de-blur + rise (data-blur-from, unmasked, indigo).
//   3. WORDS       — masked rise, word stagger (rose).
//   4. LINES       — masked rise, the workhorse (amber).
//   5. SCRUB       — normal one-screen section; chars scrub in as the headline
//                    crosses the viewport (data-scrub, start "top 80%" → "top 30%").
//   6. SHOWPIECE   — the closer: big spaced caps, skewX lean + blur-from + X
//                    slide, scrubbed in as you scroll into it. Resolves upright + sharp.
//   7. Footer nav.
//
// Page-transition contract: <main data-bg="#0a0a0a">. Manual prev/next from
// TOUR_STEPS (split-text is step 4).

import { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { TourCornerNav } from "@/components/TourCornerNav";
import { CopyCode } from "@/components/tour-demos/CopyCode";
import { getPrev, getNext, getStep } from "@/lib/tour-steps";
import { notFound } from "next/navigation";

// One demo = one screen. Label → live headline → blurb → CopyCode, centered,
// tight. Mirrors the pointer page's section shape so the whole tour feels one.
function DemoScreen({ accent, label, children, blurb, code, codeLabel }: { accent: string; label: string; children: ReactNode; blurb: string; code: string; codeLabel: string }) {
    return (
        <section className="container flex min-h-svh flex-col items-center justify-center gap-7 border-t border-white/10 py-24 text-center">
            <span className={`font-mono text-[0.7rem] uppercase tracking-widest ${accent}`}>{label}</span>
            {children}
            <p className="max-w-xl text-sm leading-relaxed text-white/55">{blurb}</p>
            <div className="mt-2 w-full max-w-2xl">
                <CopyCode label={codeLabel} code={code} />
            </div>
        </section>
    );
}

export default function Page() {
    const step = getStep("split-text");
    if (!step) notFound();
    const prev = getPrev("split-text");
    const next = getNext("split-text");

    return (
        <main data-bg="#0a0a0a" className="bg-neutral-950 text-white">
            {/* Top-left nav: Home + Steps dropdown (shared CornerNav). This breakout
                page isn't rendered through TourStep, so it includes the nav itself. */}
            <TourCornerNav current="split-text" />

            {/* ── 1 · HERO (on-enter masked rise) ───────────────────────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-8 py-24 text-center">
                <span data-on-enter-now data-opacity="1" data-translate-y="0px" data-duration="0.8" className="font-mono text-xs uppercase tracking-widest text-white/50 opacity-0" style={{ transform: "translateY(20px)" }}>
                    Step 4 · Split text
                </span>

                <h1 data-on-enter-now data-split="lines" data-split-mask="true" data-duration="0.9" data-first-load-delay="1.5" data-delay="0" className="h1 max-w-4xl">
                    Type that arrives a line at a time, a word at a time, a character at a time.
                </h1>

                <p data-on-enter data-opacity="1" data-translate-y="0px" data-duration="0.7" data-delay="0.4" className="max-w-xl text-base text-white/60 opacity-0" style={{ transform: "translateY(20px)" }}>
                    That headline didn&apos;t just appear — it timed its entrance against the page loader. There are two ways to do that:
                </p>

                {/* Each box uses the trigger it describes — the demo IS the lesson.
                    On hard refresh the LEFT box arrives while the loader is still
                    leaving (data-on-enter-now); the RIGHT box waits until it's gone
                    (data-on-enter). Each owns its own start state (opacity-0 + offset). */}
                <div className="grid w-full max-w-2xl gap-4 text-left sm:grid-cols-2">
                    <div data-on-enter-now data-opacity="1" data-translate-y="0px" data-duration="0.7" data-first-load-delay="1.7" className="rounded-xl border border-indigo-500/30 bg-white/5 p-5 opacity-0" style={{ transform: "translateY(24px)" }}>
                        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-indigo-400">data-on-enter-now</span>
                        <p className="mt-2 text-sm leading-relaxed text-white/70">
                            This box animated in <em>while the loader was still leaving</em> — the motion overlaps the loader, so you catch it mid-move. The headline above used this.
                        </p>
                    </div>
                    <div data-on-enter data-opacity="1" data-translate-y="0px" data-duration="0.7" className="rounded-xl border border-emerald-500/30 bg-white/5 p-5 opacity-0" style={{ transform: "translateY(24px)" }}>
                        <span className="font-mono text-[0.7rem] uppercase tracking-widest text-emerald-400">data-on-enter</span>
                        <p className="mt-2 text-sm leading-relaxed text-white/70">
                            This box waited until <em>the loader was completely gone</em>, then animated onto a clean page. The sentence above used it too.
                        </p>
                    </div>
                </div>

                <Link href="/preloader" data-bg="#000000" data-on-enter data-opacity="1" data-duration="0.7" data-delay="0.6" className="group flex w-full max-w-2xl items-center justify-between rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-left no-underline opacity-0 transition hover:border-white/30 hover:bg-white/[0.06]">
                    <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-white/40">More on the loader timing</span>
                        <span className="text-sm font-medium text-white/90">See the Preloader step</span>
                    </div>
                    <span className="text-white/60 transition-transform group-hover:translate-x-1">→</span>
                </Link>

                <span data-on-enter data-opacity="1" data-duration="0.6" data-delay="0.7" className="mt-2 font-mono text-[0.65rem] uppercase tracking-widest text-white/40 opacity-0">
                    Scroll ↓
                </span>

                <div className="mt-6 w-full max-w-2xl">
                    <CopyCode label="data-on-enter-now / data-on-enter — first-load reveal" code={`{/* DURING the preloader curtain — masked split, first-load delay */}\n<h1\n  data-on-enter-now\n  data-split="lines"\n  data-split-mask="true"\n  data-duration="0.9"\n  data-first-load-delay="1.5"\n  className="h1 max-w-4xl"\n>\n  Type that arrives a line at a time, a word at a time, a character at a time.\n</h1>\n\n{/* AFTER the curtain clears — fades up on its own delay */}\n<p\n  data-on-enter\n  data-opacity="1"\n  data-translate-y="0px"\n  data-duration="0.7"\n  data-delay="0.4"\n  className="max-w-xl text-base text-white/60 opacity-0"\n  style={{ transform: "translateY(20px)" }}\n>\n  One attribute splits the text…\n</p>`} />
                </div>
            </section>

            {/* ── 2 · CHARS — de-blur + rise (unmasked, full vocabulary) ── */}
            <DemoScreen accent="text-indigo-400" label='data-split="chars" · de-blur' blurb="Best for short, punchy lines — display headlines, hero CTAs, slogans. Each character de-blurs and rises as its own unit, so the cascade is granular and cinematic." codeLabel='data-split="chars" — de-blur + rise' code={`<h3\n  data-scroll-animate\n  data-split="chars"\n  data-start="top 80%"\n  data-blur-from="12px"\n  data-translate-y="40px"\n  data-duration="0.9"\n  data-stagger="0.02"\n  className="h1"\n>\n  Character by character.\n</h3>`}>
                <h3 data-scroll-animate data-split="chars" data-start="top 80%" data-blur-from="12px" data-translate-y="40px" data-duration="0.9" data-stagger="0.02" className="h1">
                    Character by character.
                </h3>
            </DemoScreen>

            {/* ── 3 · WORDS — masked rise with word-level stagger ───────── */}
            <DemoScreen accent="text-rose-400" label='data-split="words" · masked rise' blurb="The sweet spot for subheads. Each word rises behind a mask at a staggered beat — readable, paced, intentional. The eye tracks the cascade like a sentence being spoken." codeLabel='data-split="words" — masked rise' code={`<h3\n  data-scroll-animate\n  data-split="words"\n  data-split-mask="true"\n  data-duration="0.8"\n  data-stagger="0.06"\n  className="h1 max-w-3xl"\n>\n  Word by word, rising into place.\n</h3>`}>
                <h3 data-scroll-animate data-split="words" data-start="top 80%" data-split-mask="true" data-duration="0.8" data-stagger="0.06" className="h1 max-w-3xl">
                    Word by word, rising into place.
                </h3>
            </DemoScreen>

            {/* ── 4 · LINES — clean masked rise (the workhorse) ─────────── */}
            <DemoScreen accent="text-amber-400" label='data-split="lines" · masked rise' blurb="Long-form headlines and editorial intros. The mask clips each line so it rises cleanly from below — the canonical, safe default for multi-line text." codeLabel='data-split="lines" — masked rise' code={`<h3\n  data-scroll-animate\n  data-split="lines"\n  data-split-mask="true"\n  data-duration="0.9"\n  className="h2 max-w-3xl"\n>\n  Line by line — the workhorse of editorial reveals,\n  lifting paragraph-shaped headlines into view.\n</h3>`}>
                <h3 data-scroll-animate data-split="lines" data-start="top 80%" data-split-mask="true" data-duration="0.9" className="h2 max-w-3xl">
                    Line by line — the workhorse of editorial reveals, lifting paragraph-shaped headlines into view.
                </h3>
            </DemoScreen>

            {/* ── 5 · SCRUB — normal one-screen section, reveal tied to scroll ──
                No pin, no tall track. The headline scrubs its characters in as it
                scrolls through the viewport: start when it enters (top 80%), finish
                when it reaches center (top 30%). Same one-screen rhythm as the rest. */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-7 border-t border-white/10 py-24 text-center">
                <span className="font-mono text-[0.7rem] uppercase tracking-widest text-emerald-400">data-scrub · scroll-linked</span>
                <h2 data-scroll-animate data-split="chars" data-split-mask="true" data-scrub="1" data-start="top 80%" data-end="top 30%" data-stagger="0.05" className="h1 max-w-4xl">
                    Scroll reveals me, one character at a time.
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-white/55">
                    <code className="font-mono text-emerald-400">data-scrub</code> links the cascade to scroll position — each character reveals in step with your scroll instead of on a timer. Scroll up and down over it to scrub the reveal back and forth.
                </p>
                <div className="mt-2 w-full max-w-2xl">
                    <CopyCode label="data-scrub — scroll-linked reveal" code={`<h2\n  data-scroll-animate\n  data-split="chars"\n  data-split-mask="true"\n  data-scrub="1"\n  data-start="top 80%"\n  data-end="top 30%"\n  data-stagger="0.05"\n  className="h1 max-w-4xl"\n>\n  Scroll reveals me, one character at a time.\n</h2>`} />
                </div>
            </section>

            {/* ── 6 · SHOWPIECE — the cinematic closer ─────────────────────
                Big spaced caps. Each letter leans on X (data-skew-from, italic-
                style), softens (data-blur-from), and slides in on X. Scrubbed in
                as you scroll into it — the cascade resolves upright + sharp. */}
            <section className="border-t border-white/10 bg-neutral-950">
                <div className="flex min-h-svh flex-col items-center justify-center gap-10 overflow-hidden py-24 text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-sky-400">The showpiece</span>

                    <h2 data-scroll-animate data-split="chars" data-skew-from="18" data-blur-from="18px" data-translate-x="60px" data-scrub="1.2" data-start="top 80%" data-end="top 30%" data-stagger="0.06" className="container text-[clamp(3rem,12vw,9rem)] font-black uppercase leading-[0.95] tracking-[0.02em]">
                        Made to move.
                    </h2>

                    <p className="max-w-xl text-sm leading-relaxed text-white/50">
                        One element. <code className="font-mono text-sky-400">data-skew-from</code> leans each letter, <code className="font-mono text-rose-400">data-blur-from</code> softens it, and <code className="font-mono text-indigo-400">data-scrub</code> ties the cascade to your scroll — resolving upright and sharp.
                    </p>

                    <div className="w-full max-w-2xl">
                        <CopyCode label="data-skew-from + data-blur-from + scrub — the cinematic reveal" code={`<h2\n  data-scroll-animate\n  data-split="chars"\n  data-skew-from="18"\n  data-blur-from="18px"\n  data-translate-x="60px"\n  data-scrub="1.2"\n  data-start="top 80%"\n  data-end="top 30%"\n  data-stagger="0.06"\n  className="text-[clamp(3rem,12vw,9rem)] font-black uppercase leading-[0.95] tracking-[0.02em]"\n>\n  Made to move.\n</h2>`} />
                    </div>
                </div>
            </section>

            {/* ── 7 · Footer nav (mirrors TourStep's prev/next pattern) ─── */}
            <section className="container flex items-center justify-center gap-6 border-t border-white/10 py-16">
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
