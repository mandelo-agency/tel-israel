// frontend/src/app/[locale]/(tour)/split-text/page.tsx
//
// Dedicated showcase page for the data-split lever. Breaks out of the
// shared TourStep shell because split-text is a richer system than the
// other tour topics — it deserves vertical space, multiple sections, and
// the chance to demonstrate all three trigger modes (on-enter, scroll-
// animate, scrub) on real-sized headlines.
//
// Three sections, top to bottom:
//   1. HERO — on-enter masked rise. Fires as the page-transition curtain
//      settles, so landing on this page = headline rises into view
//      immediately. Demonstrates the canonical "first paint" use case.
//   2. SCROLL VARIANTS — chars / words / lines, each tied to scroll-into-view
//      (data-scroll-animate). Demonstrates how the same lever composes with
//      any of the existing trigger primitives.
//   3. SCRUB — text reveal LINKED to scroll position (data-scrub). Scroll
//      through the section, characters appear proportional to progress.
//      The most cinematic variant; eats more vertical space by design.
//
// Page-transition contract: <main data-bg="#ffffff"> on the root, matching
// the other light-bg tour steps so transitions stay smooth.
//
// Navigation: rendered manually using TOUR_STEPS from tour-steps.ts (split-text
// is registered there as step 4), so prev/next still wire to the rest of the
// tour without TourStep doing it for us.

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { getPrev, getNext, getStep } from "@/lib/tour-steps";
import { notFound } from "next/navigation";

export default function Page() {
    const step = getStep("split-text");
    if (!step) notFound();
    const prev = getPrev("split-text");
    const next = getNext("split-text");

    return (
        <main data-bg="#ffffff" className="bg-white text-neutral-900">
            {/* ── Section 1 — HERO (on-enter masked rise) ───────────────── */}
            <section className="container flex min-h-svh flex-col items-center justify-center gap-8 py-24 text-center">
                <span
                    data-on-enter-now
                    data-opacity="1"
                    data-translate-y="0px"
                    data-duration="0.8"
                    className="font-mono text-xs uppercase tracking-widest text-neutral-500 opacity-0"
                    style={{ transform: "translateY(20px)" }}
                >
                    Step 4 · Split text
                </span>

                <h1
                    data-on-enter
                    data-split="lines"
                    data-split-mask="true"
                    data-duration="0.9"
                    className="h1 max-w-4xl"
                >
                    Type that arrives a line at a time, a word at a time, a character at a time.
                </h1>

                <p
                    data-on-enter
                    data-opacity="1"
                    data-translate-y="0px"
                    data-duration="0.7"
                    data-delay="0.4"
                    className="max-w-xl text-base text-neutral-600 opacity-0"
                    style={{ transform: "translateY(20px)" }}
                >
                    One attribute splits the text. A second turns it into a masked rise. The
                    rest of the animation vocabulary keeps working — stagger, duration, ease,
                    and the three trigger modes you already know.
                </p>

                <span
                    data-on-enter
                    data-opacity="1"
                    data-duration="0.6"
                    data-delay="0.7"
                    className="mt-4 font-mono text-[0.65rem] uppercase tracking-widest text-neutral-400 opacity-0"
                >
                    Scroll ↓
                </span>
            </section>

            {/* ── Section 2 — SCROLL-INTO-VIEW VARIANTS ──────────────────── */}
            <section className="container flex flex-col gap-32 py-32">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                        Variants
                    </span>
                    <h2
                        data-scroll-animate
                        data-split="lines"
                        data-split-mask="true"
                        data-duration="0.8"
                        className="h2 mt-4"
                    >
                        Three ways to split a line.
                    </h2>
                </div>

                {/* CHARS */}
                <div className="flex flex-col items-center gap-6 text-center">
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-neutral-400">
                        data-split=&quot;chars&quot;
                    </span>
                    <h3
                        data-scroll-animate
                        data-split="chars"
                        data-split-mask="true"
                        data-duration="0.7"
                        className="h2"
                    >
                        Character by character.
                    </h3>
                    <p className="max-w-xl text-sm text-neutral-600">
                        Best for short, punchy lines — display headlines, hero CTAs, slogans.
                        Each character is its own animated unit, so the stagger cascade is
                        granular and dramatic.
                    </p>
                </div>

                {/* WORDS */}
                <div className="flex flex-col items-center gap-6 text-center">
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-neutral-400">
                        data-split=&quot;words&quot;
                    </span>
                    <h3
                        data-scroll-animate
                        data-split="words"
                        data-split-mask="true"
                        data-duration="0.8"
                        className="h2"
                    >
                        Word by word, reading naturally.
                    </h3>
                    <p className="max-w-xl text-sm text-neutral-600">
                        The sweet spot for body subheads — readable, paced, intentional. The
                        eye tracks the cascade as if following a sentence being spoken.
                    </p>
                </div>

                {/* LINES */}
                <div className="flex flex-col items-center gap-6 text-center">
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest text-neutral-400">
                        data-split=&quot;lines&quot;
                    </span>
                    <h3
                        data-scroll-animate
                        data-split="lines"
                        data-split-mask="true"
                        data-duration="0.9"
                        className="h2 max-w-3xl"
                    >
                        Line by line — the workhorse of editorial reveals, lifting paragraph-shaped headlines into view.
                    </h3>
                    <p className="max-w-xl text-sm text-neutral-600">
                        Long-form headlines and editorial intros. Each rendered line is a
                        unit, so the rhythm matches how the text actually wraps on screen.
                    </p>
                </div>
            </section>

            {/* ── Section 3 — SCRUB VARIANT ──────────────────────────────── */}
            <section className="bg-neutral-950 text-white">
                <div className="container py-32">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                            Scrub variant
                        </span>
                        <h2
                            data-scroll-animate
                            data-split="lines"
                            data-split-mask="true"
                            data-duration="0.8"
                            className="h2 mt-4"
                        >
                            Or tie the reveal directly to scroll.
                        </h2>
                        <p className="mx-auto mt-6 max-w-xl text-sm text-white/60">
                            <code className="font-mono">data-scrub=&quot;1&quot;</code> links the
                            stagger to scroll position. Scroll slowly — each character reveals
                            in step with your finger.
                        </p>
                    </div>
                </div>

                {/* Tall scrub stage — extra height gives the scrub room to breathe.
                    data-stagger spreads the reveal across the full scroll range; data-scrub
                    binds it to scroll position with 1s smoothing for a silky feel. */}
                <div className="container min-h-[120vh] flex items-center justify-center pb-32">
                    <h2
                        data-scroll-animate
                        data-split="chars"
                        data-split-mask="true"
                        data-scrub="1"
                        data-start="top 90%"
                        data-end="bottom 30%"
                        data-stagger="0.08"
                        className="h1 max-w-4xl text-center"
                    >
                        SCROLL TO REVEAL
                    </h2>
                </div>
            </section>

            {/* ── Footer nav (mirrors TourStep's prev/next pattern) ──────── */}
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
