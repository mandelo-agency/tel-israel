"use client";

// frontend/src/components/tour-demos/AnimationsDemo.tsx
//
// THE 2ND DOCUMENTED EXCEPTION to the data-attribute-only rule.
// See frontend/ANIMATIONS.md — like the Preloader, this is a self-contained
// teaching widget that needs imperative meta-controls (per-scene replay,
// scrub comparison) which the data-attribute system isn't designed for.
// Bare GSAP is allowed *inside this file only*.
//
// IMPORTANT: the patterns this demo TEACHES (via the toggleable "show code"
// snippets) are 100% data-attribute. The widget's internal mechanics use
// bare GSAP; the public API a developer would copy stays pure.
//
// Three scenes:
//   1. Stagger reveal     — play-once timeline, replay button
//   2. Scrub comparison   — PURE data-attribute scrub (no button; scroll IS the input)
//   3. Composed reveal    — multi-tween play-once timeline, replay button

import { useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { Link } from "@/i18n/navigation";
import { gsap } from "@/lib/gsap-config";

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// View-more card for the split-text scene. Sits at the bottom of scene 4
// pointing users at the dedicated tour page where split-text has its own
// showcase (hero on-enter, scroll variants, scrub variant). i18n Link so
// the route resolves under the user's current locale.
function SplitTextViewMore() {
    return (
        <Link
            href="/split-text"
            data-bg="#ffffff"
            className="group flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 no-underline transition hover:border-white/30 hover:bg-white/[0.06]"
        >
            <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[0.6rem] uppercase tracking-widest text-white/40">
                    More on this lever
                </span>
                <span className="text-sm font-medium text-white/90">
                    See split-text on its own page
                </span>
            </div>
            <span className="text-white/60 transition-transform group-hover:translate-x-1">→</span>
        </Link>
    );
}

// ────────────────────────────────────────────────────────────────────────────
// Public component
// ────────────────────────────────────────────────────────────────────────────

export function AnimationsDemo() {
    return (
        <div className="w-full max-w-xl rounded-xl border border-white/15 bg-white/5 p-6 text-left">
            <p className="mb-6 text-sm text-white/70">
                <span className="font-mono text-xs uppercase tracking-widest">Demo — </span>
                four scenes built from the same data-attribute vocabulary. Toggle the snippets to see what a developer actually writes.
            </p>

            <div className="flex flex-col gap-10">
                <SceneStagger />
                <SceneScrub />
                <SceneComposed />
                <SceneSplitText />
            </div>
        </div>
    );
}

// ────────────────────────────────────────────────────────────────────────────
// Scene 1 — Stagger reveal
// ────────────────────────────────────────────────────────────────────────────

const STAGGER_CODE = `<div
  data-scroll-animate
  data-stagger="0.08"
  data-opacity="1"
  data-translate-y="0px"
  data-duration="0.6"
>
  {/* every child cascades in */}
  <div className="opacity-0 translate-y-[30px]">item</div>
  <div className="opacity-0 translate-y-[30px]">item</div>
  <div className="opacity-0 translate-y-[30px]">item</div>
</div>`;

const BAR_HEIGHTS = [60, 95, 75, 110, 45, 85, 70];

function SceneStagger() {
    const sceneRef = useRef<HTMLDivElement>(null);
    const tl = useRef<gsap.core.Timeline | null>(null);
    const [showCode, setShowCode] = useState(false);

    useGSAP(
        () => {
            if (!sceneRef.current) return;
            const bars = sceneRef.current.querySelectorAll<HTMLElement>("[data-bar]");
            if (bars.length === 0) return;

            if (prefersReducedMotion()) {
                gsap.set(bars, { opacity: 1, y: 0, scale: 1 });
                return;
            }

            tl.current = gsap.timeline({
                scrollTrigger: { trigger: sceneRef.current, start: "top 80%", toggleActions: "play none none none" },
            });
            tl.current.to(bars, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.55,
                ease: "power2.out",
                stagger: 0.08,
            });
        },
        { scope: sceneRef }
    );

    return (
        <SceneWrapper
            number={1}
            title="Stagger reveal"
            caption="Children cascade in with a small delay between each — the classic 'list lands one-after-another' pattern."
            onReplay={() => tl.current?.restart()}
            showCode={showCode}
            onToggleCode={() => setShowCode((v) => !v)}
            code={STAGGER_CODE}
        >
            <div ref={sceneRef} className="flex h-32 items-end justify-between gap-2 px-1">
                {BAR_HEIGHTS.map((h, i) => (
                    <div
                        key={i}
                        data-bar
                        className="flex-1 rounded-sm bg-white/80 opacity-0"
                        style={{ height: `${h}px`, transform: "translateY(30px) scale(0.9)" }}
                    />
                ))}
            </div>
        </SceneWrapper>
    );
}

// ────────────────────────────────────────────────────────────────────────────
// Scene 2 — Scrub comparison (PURE data-attribute — eats the dog food)
// ────────────────────────────────────────────────────────────────────────────

const SCRUB_CODE = `{/* locked instantly to scroll position */}
<div
  data-scroll-animate
  data-trigger-parent
  data-scrub="true"
  data-scale-x="1"
  style={{ transform: "scaleX(0)" }}
/>

{/* 1-second smoothing — silky lag */}
<div
  data-scroll-animate
  data-trigger-parent
  data-scrub="1"
  data-scale-x="1"
  style={{ transform: "scaleX(0)" }}
/>`;

function SceneScrub() {
    const [showCode, setShowCode] = useState(false);

    return (
        <SceneWrapper
            number={2}
            title="Scrub comparison"
            caption='Both bars are scroll-linked. Top is scrub="true" (instant). Bottom is scrub="1" (1s smoothing). Scroll up and down through this scene to feel the difference.'
            showCode={showCode}
            onToggleCode={() => setShowCode((v) => !v)}
            code={SCRUB_CODE}
        >
            <div className="space-y-4 py-2">
                <ScrubBar label='scrub: "true"' scrub="true" />
                <ScrubBar label='scrub: "1"' scrub="1" />
                <p className="pt-1 text-center font-mono text-[0.65rem] uppercase tracking-widest text-white/40">
                    ↕ scroll to scrub
                </p>
            </div>
        </SceneWrapper>
    );
}

function ScrubBar({ label, scrub }: { label: string; scrub: string }) {
    return (
        <div className="flex items-center gap-3">
            <span className="w-24 shrink-0 font-mono text-[0.65rem] uppercase tracking-widest text-white/50">{label}</span>
            <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                    data-scroll-animate
                    data-trigger-parent
                    data-scrub={scrub}
                    data-scale-x="1"
                    data-start="top 90%"
                    data-end="bottom 10%"
                    className="absolute inset-0 origin-left bg-white"
                    style={{ transform: "scaleX(0)" }}
                />
            </div>
        </div>
    );
}

// ────────────────────────────────────────────────────────────────────────────
// Scene 3 — Composed reveal
// ────────────────────────────────────────────────────────────────────────────

const COMPOSED_CODE = `{/* each piece declares its own delay + ease.
    layered together, they read as ONE intentional arrival. */}
<div data-on-enter data-opacity="1" data-duration="0.8">…bg</div>
<div data-on-enter data-opacity="1" data-translate-y="0px" data-delay="0.2">…tagline</div>
<div data-on-enter data-opacity="1" data-translate-y="0px" data-delay="0.35">…headline</div>
<div data-on-enter data-opacity="1" data-translate-y="0px" data-delay="0.5">…subtitle</div>
<div data-on-enter data-opacity="1" data-scale="1" data-delay="0.65" data-ease="back.out(1.7)">…cta</div>`;

function SceneComposed() {
    const sceneRef = useRef<HTMLDivElement>(null);
    const tl = useRef<gsap.core.Timeline | null>(null);
    const [showCode, setShowCode] = useState(false);

    useGSAP(
        () => {
            const root = sceneRef.current;
            if (!root) return;
            const bg = root.querySelector("[data-c-bg]");
            const tagline = root.querySelector("[data-c-tagline]");
            const headline = root.querySelector("[data-c-headline]");
            const sub = root.querySelector("[data-c-sub]");
            const cta = root.querySelector("[data-c-cta]");
            const targets = [bg, tagline, headline, sub, cta].filter(Boolean) as Element[];
            if (targets.length === 0) return;

            if (prefersReducedMotion()) {
                gsap.set(targets, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" });
                return;
            }

            tl.current = gsap.timeline({
                scrollTrigger: { trigger: root, start: "top 80%", toggleActions: "play none none none" },
            });
            tl.current
                .to(bg, { opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power2.out" })
                .to(tagline, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.4")
                .to(headline, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.25")
                .to(sub, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.35")
                .to(cta, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, "-=0.2");
        },
        { scope: sceneRef }
    );

    return (
        <SceneWrapper
            number={3}
            title="Composed reveal"
            caption="One intentional moment built from several tweens — each piece has its own delay and ease, layering into a single arrival."
            onReplay={() => tl.current?.restart()}
            showCode={showCode}
            onToggleCode={() => setShowCode((v) => !v)}
            code={COMPOSED_CODE}
        >
            <div ref={sceneRef} className="relative h-40 overflow-hidden rounded-lg">
                <div
                    data-c-bg
                    className="absolute inset-0 bg-gradient-to-br from-violet-500/40 via-fuchsia-500/30 to-cyan-500/30 opacity-0"
                    style={{ filter: "blur(18px)" }}
                />
                <div className="relative flex h-full flex-col items-center justify-center gap-1.5 px-4 text-center">
                    <span
                        data-c-tagline
                        className="font-mono text-[0.6rem] uppercase tracking-widest text-white/80 opacity-0"
                        style={{ transform: "translateY(-8px)" }}
                    >
                        Tagline
                    </span>
                    <span
                        data-c-headline
                        className="text-xl font-semibold opacity-0"
                        style={{ transform: "translateY(18px)" }}
                    >
                        Composed in motion
                    </span>
                    <span
                        data-c-sub
                        className="text-xs text-white/70 opacity-0"
                        style={{ transform: "translateY(12px)" }}
                    >
                        Multiple tweens, one intentional arrival.
                    </span>
                    <button
                        data-c-cta
                        className="mt-1 rounded-md bg-white px-3 py-1 text-xs font-medium text-black opacity-0"
                        style={{ transform: "scale(0.85)" }}
                    >
                        Get started
                    </button>
                </div>
            </div>
        </SceneWrapper>
    );
}

// ────────────────────────────────────────────────────────────────────────────
// Scene 4 — Text reveal (the data-split lever in action)
// ────────────────────────────────────────────────────────────────────────────
//
// THIS SCENE IS DIFFERENT from scenes 1 + 3. The INITIAL fire uses the real
// production pattern: data-on-enter + data-split + data-split-mask. The
// ScrollAnimationsProvider picks them up automatically on settle — no bare
// GSAP for the first play. So the "Show code" snippet matches reality
// byte-for-byte; copy it, paste it on any page, it works.
//
// Replay IS bare GSAP — same exception as the other scenes (demo meta-
// control, not a production pattern). It manually resets the .split-X__inner
// elements back to their CSS default start (translateY(100%)) and tweens
// them back to 0. Direct fromTo with explicit `from` state rather than
// inferring from current style (which after first play is already y:0).

const SPLIT_CHARS_CODE = `<h1
  data-scroll-animate
  data-split="chars"
  data-split-mask="true"
  data-duration="0.8"
>
  REVEAL
</h1>`;

const SPLIT_WORDS_CODE = `<h2
  data-scroll-animate
  data-split="words"
  data-split-mask="true"
  data-duration="0.8"
>
  Word by word reveal
</h2>`;

const SPLIT_LINES_CODE = `<h3
  data-scroll-animate
  data-split="lines"
  data-split-mask="true"
  data-duration="0.9"
>
  This headline auto-wraps inside a narrow container so SplitText
  detects multiple lines at runtime — no <br> needed.
</h3>`;

function SceneSplitText() {
    const sceneRef = useRef<HTMLDivElement>(null);
    const [showCode, setShowCode] = useState(false);

    const replay = () => {
        const root = sceneRef.current;
        if (!root) return;
        if (prefersReducedMotion()) return;

        const run = (nodes: NodeListOf<HTMLElement>, duration: number, stagger: number) => {
            if (!nodes.length) return;
            gsap.killTweensOf(nodes);
            gsap.set(nodes, { clearProps: "transform" });
            gsap.set(nodes, { yPercent: 100 });
            gsap.to(nodes, { yPercent: 0, duration, ease: "power3.out", stagger, overwrite: "auto" });
        };

        run(root.querySelectorAll<HTMLElement>("[data-scene-chars] .split-char"), 0.8, 0.025);
        run(root.querySelectorAll<HTMLElement>("[data-scene-words] .split-word"), 0.8, 0.06);
        run(root.querySelectorAll<HTMLElement>("[data-scene-lines] .split-line"), 0.9, 0.1);
    };

    return (
        <SceneWrapper
            number={4}
            title="Text reveal"
            caption="data-split breaks text into chars, words, or lines — then the existing animation vocabulary takes it from there. data-split-mask wraps each unit in an overflow-hidden mask for the classic rising reveal."
            onReplay={replay}
            showCode={showCode}
            onToggleCode={() => setShowCode((v) => !v)}
            code={[SPLIT_CHARS_CODE, SPLIT_WORDS_CODE, SPLIT_LINES_CODE].join("\n\n")}
        >
            <div ref={sceneRef} className="flex flex-col gap-7 py-2">
                {/* CHARS */}
                <div data-scene-chars>
                    <div className="mb-2 font-mono text-[0.6rem] uppercase tracking-widest text-white/40">chars</div>
                    <h1
                        data-scroll-animate
                        data-split="chars"
                        data-split-mask="true"
                        data-duration="0.8"
                        className="text-3xl font-bold tracking-tight"
                    >
                        REVEAL
                    </h1>
                </div>

                {/* WORDS */}
                <div data-scene-words>
                    <div className="mb-2 font-mono text-[0.6rem] uppercase tracking-widest text-white/40">words</div>
                    <h2
                        data-scroll-animate
                        data-split="words"
                        data-split-mask="true"
                        data-duration="0.8"
                        className="text-xl font-semibold"
                    >
                        Word by word reveal
                    </h2>
                </div>

                {/* LINES */}
                <div data-scene-lines>
                    <div className="mb-2 font-mono text-[0.6rem] uppercase tracking-widest text-white/40">lines</div>
                    <h3
                        data-scroll-animate
                        data-split="lines"
                        data-split-mask="true"
                        data-duration="0.9"
                        className="max-w-[26ch] text-base leading-snug text-white/90"
                    >
                        This headline auto-wraps inside a narrow container so SplitText detects multiple lines at runtime — no &lt;br&gt; needed.
                    </h3>
                </div>

                {/* View more — links to the dedicated /split-text tour page */}
                <div className="mt-3 border-t border-white/10 pt-5">
                    <SplitTextViewMore />
                </div>
            </div>
        </SceneWrapper>
    );
}

// ────────────────────────────────────────────────────────────────────────────
// Shared scene chrome — number badge, title, caption, replay, code toggle
// ────────────────────────────────────────────────────────────────────────────

interface SceneWrapperProps {
    number: number;
    title: string;
    caption: string;
    children: ReactNode;
    onReplay?: () => void;
    showCode?: boolean;
    onToggleCode?: () => void;
    code?: string;
}

function SceneWrapper({ number, title, caption, children, onReplay, showCode, onToggleCode, code }: SceneWrapperProps) {
    return (
        <div className="border-l-2 border-white/15 pl-4">
            <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/40">0{number}</span>
                    <h3 className="text-base font-semibold leading-tight">{title}</h3>
                </div>
                <div className="flex shrink-0 gap-1">
                    {onReplay ? (
                        <button
                            type="button"
                            onClick={onReplay}
                            className="rounded-md border border-white/15 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-white/70 transition hover:border-white/30 hover:text-white"
                            aria-label="Replay animation"
                        >
                            ↻ Replay
                        </button>
                    ) : null}
                    {code && onToggleCode ? (
                        <button
                            type="button"
                            onClick={onToggleCode}
                            className="rounded-md border border-white/15 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-white/70 transition hover:border-white/30 hover:text-white"
                            aria-expanded={showCode}
                        >
                            {showCode ? "Hide code" : "Show code"}
                        </button>
                    ) : null}
                </div>
            </div>

            <p className="mb-4 text-xs text-white/60">{caption}</p>

            <div className="rounded-lg border border-white/10 bg-black/30 p-4">{children}</div>

            {showCode && code ? (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-black/60 p-4 text-left">
                    <code className="font-mono text-[0.7rem] leading-relaxed text-white/85 whitespace-pre">{code}</code>
                </pre>
            ) : null}
        </div>
    );
}
