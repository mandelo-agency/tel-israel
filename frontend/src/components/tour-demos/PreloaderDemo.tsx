"use client";

// frontend/src/components/tour-demos/PreloaderDemo.tsx
//
// Falls under the same exception as AnimationsDemo — see frontend/ANIMATIONS.md.
// Tour-demo widgets with multi-beat scene orchestration and replay control
// are allowed bare GSAP. The patterns this demo TEACHES (via "show code")
// are pure data-attribute.
//
// Concept: a miniature version of the real Preloader plays inside the card,
// then two stacked boxes inside the scene reveal at different times.
//   - TOP box → data-on-enter semantics. The curtain slides UP, so the top
//     of the scene is revealed LAST. This box waits until the curtain is
//     fully gone, then lands cleanly on a clean canvas.
//   - BOTTOM box → data-on-enter-now semantics. The bottom is revealed
//     FIRST as the curtain slides up. This box starts animating WHILE the
//     curtain is still mid-flight — exactly the "background motion runs
//     during curtain" use case.

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap-config";

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// IMPORTANT — snippet order MATCHES the visual order top → bottom of the demo
// (data-on-enter first because it's the top box; data-on-enter-now second
// because it's the bottom box). Don't reorder these without also flipping
// the JSX below.
const CODE = `{/* TOP box — fires AFTER the curtain has cleared (the safe default) */}
<div
  data-on-enter
  data-opacity="1"
  data-translate-y="0px"
  data-duration="0.55"
  className="opacity-0"
  style={{ transform: "translateY(20px)" }}
>
  hero content
</div>

{/* BOTTOM box — fires immediately, visible AS the curtain slides off */}
<div
  data-on-enter-now
  data-opacity="1"
  data-translate-y="0px"
  data-duration="0.6"
  className="opacity-0"
  style={{ transform: "translateY(20px)" }}
>
  background motion
</div>`;

export function PreloaderDemo() {
    const sceneRef = useRef<HTMLDivElement>(null);
    const tl = useRef<gsap.core.Timeline | null>(null);
    const [showCode, setShowCode] = useState(false);

    useGSAP(
        () => {
            const root = sceneRef.current;
            if (!root) return;
            const curtain = root.querySelector("[data-d-curtain]");
            const curtainText = root.querySelector("[data-d-curtain-text]");
            const enterNowBox = root.querySelector("[data-d-enter-now]");
            const enterBox = root.querySelector("[data-d-enter]");
            if (!curtain || !curtainText || !enterNowBox || !enterBox) return;

            // Sync GSAP's internal transform tracking with the rendered yPercent state.
            gsap.set(curtainText, { yPercent: 110, opacity: 0 });

            if (prefersReducedMotion()) {
                gsap.set(curtain, { yPercent: -100 });
                gsap.set([enterNowBox, enterBox], { opacity: 1, y: 0 });
                return;
            }

            tl.current = gsap.timeline({
                scrollTrigger: { trigger: root, start: "top 80%", toggleActions: "play none none none" },
            });
            tl.current
                // Text slides in from below
                .to(curtainText, { yPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out" })
                // Text holds, then slides up and out
                .to(curtainText, { yPercent: -110, opacity: 0, duration: 0.4, ease: "power3.in" }, "+=0.3")
                // Curtain slides up and OFF (slight overlap with text exit, like the real preloader)
                .to(curtain, { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, "-=0.1")
                // BOX A (data-on-enter-now) — starts 0.15s INTO the curtain slide → visible mid-flight
                .to(enterNowBox, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "<+=0.15")
                // BOX B (data-on-enter) — waits for the curtain to be fully gone, then lands clean
                .to(enterBox, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, ">+=0.2");
        },
        { scope: sceneRef }
    );

    return (
        <div className="w-full max-w-xl rounded-xl border border-white/15 bg-white/5 p-6 text-left">
            <p className="mb-5 text-sm text-white/70">
                <span className="font-mono text-xs uppercase tracking-widest">Demo — </span>
                a miniature preloader plays so you can see what "during curtain" and "after curtain" actually mean.
            </p>

            <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.7rem] uppercase tracking-widest text-white/40">▶</span>
                    <h3 className="text-base font-semibold leading-tight">Curtain choreography</h3>
                </div>
                <div className="flex shrink-0 gap-1">
                    <button
                        type="button"
                        onClick={() => tl.current?.restart()}
                        className="cursor-pointer rounded-md border border-white/15 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-white/70 transition hover:border-white/30 hover:text-white"
                        aria-label="Replay preloader choreography"
                    >
                        ↻ Replay
                    </button>
                    <button
                        type="button"
                        onClick={() => setShowCode((v) => !v)}
                        className="cursor-pointer rounded-md border border-white/15 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-white/70 transition hover:border-white/30 hover:text-white"
                        aria-expanded={showCode}
                    >
                        {showCode ? "Hide code" : "Show code"}
                    </button>
                </div>
            </div>

            <p className="mb-4 text-xs text-white/60">
                The curtain slides up and off. The bottom box starts animating <em>as</em> the curtain reveals it (during) — the top box waits until the curtain is fully gone (after).
            </p>

            <div
                ref={sceneRef}
                className="relative h-48 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-b from-neutral-900 to-black"
            >
                {/* Boxes — sit underneath the curtain in z-order */}
                <div className="flex h-full flex-col gap-3 p-4">
                    {/* TOP — data-on-enter (after curtain) */}
                    <div
                        data-d-enter
                        className="flex flex-1 items-center justify-between rounded-md border border-white/15 bg-white/10 px-3 opacity-0"
                        style={{ transform: "translateY(20px)" }}
                    >
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/85">data-on-enter</span>
                        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-white/45">after curtain</span>
                    </div>
                    {/* BOTTOM — data-on-enter-now (during curtain) */}
                    <div
                        data-d-enter-now
                        className="flex flex-1 items-center justify-between rounded-md border border-white/15 bg-white/10 px-3 opacity-0"
                        style={{ transform: "translateY(20px)" }}
                    >
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/85">data-on-enter-now</span>
                        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-white/45">during curtain</span>
                    </div>
                </div>

                {/* The curtain — mirrors the real preloader's shape (centered mono text, then panel exits up) */}
                <div data-d-curtain className="absolute inset-0 flex items-center justify-center bg-black">
                    <div className="overflow-hidden">
                        <span
                            data-d-curtain-text
                            className="block font-mono text-sm uppercase tracking-widest text-white"
                        >
                            Strapi + Next
                        </span>
                    </div>
                </div>
            </div>

            {showCode ? (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-black/60 p-4 text-left">
                    <code className="font-mono text-[0.7rem] leading-relaxed text-white/85 whitespace-pre">{CODE}</code>
                </pre>
            ) : null}
        </div>
    );
}
