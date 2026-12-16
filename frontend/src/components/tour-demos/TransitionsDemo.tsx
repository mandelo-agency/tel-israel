"use client";

// frontend/src/components/tour-demos/TransitionsDemo.tsx
//
// No exception needed — this widget uses no GSAP at all. The swatches are
// real <Link>s (from @/i18n/navigation), so PageTransition's global click
// listener picks them up and runs the fade automatically. Same path any
// in-content link takes. No playLeave() call needed for normal nav.
//
// Concept: the user JUST experienced the fade to land on this step. The demo
// points back at it — two swatches in real tour-step background colors are
// links to other tour pages, so the user can re-trigger the actual transition
// on demand. No simulation, no mock viewport — the real system doing its job.
//
// The swatches read their labels and colors live from TOUR_STEPS, so this
// demo stays in sync if those step palettes ever change.

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { getStep } from "@/lib/tour-steps";

const TARGET_SLUGS = ["animations", "type-scale"] as const;

const CODE = `// Every page declares its own background colour on its root:
<main data-bg="#000000">{/* page content */}</main>

// And links "just work" — the global click listener inside
// PageTransition picks up any internal <Link> click, fades out,
// navigates, then fades the new page in.
<Link href="/animations" data-bg="#000000">Animations</Link>

// For PROGRAMMATIC navigation (e.g. the locale switcher),
// call playLeave() so it runs the same fade:
const { playLeave } = usePageTransition();
playLeave(() => router.replace(pathname, { locale: "en" }));`;

export function TransitionsDemo() {
    const [showCode, setShowCode] = useState(false);

    return (
        <div className="w-full max-w-xl rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-left">
            <p className="mb-1 text-sm text-muted-foreground">
                <span className="font-mono text-xs uppercase tracking-widest">Demo — </span>
                you just experienced this. The fade from the last step to here.
            </p>
            <p className="mb-5 text-sm text-muted-foreground">
                Click a swatch to feel it again — the colour of the swatch is the colour the page declares.
            </p>

            <div className="mb-3 flex items-start justify-end">
                <button
                    type="button"
                    onClick={() => setShowCode((v) => !v)}
                    className="cursor-pointer rounded-md border border-neutral-300 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-neutral-700 transition hover:border-neutral-500 hover:text-black"
                    aria-expanded={showCode}
                >
                    {showCode ? "Hide code" : "Show code"}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {TARGET_SLUGS.map((slug) => {
                    const step = getStep(slug);
                    if (!step) return null;
                    const isDark = step.dark;
                    return (
                        <Link
                            key={slug}
                            href={`/${step.slug}`}
                            data-bg={step.bg}
                            className={`group relative flex h-32 flex-col justify-between overflow-hidden rounded-lg border p-4 text-left no-underline transition hover:scale-[1.02] ${
                                isDark ? "border-white/15" : "border-neutral-300"
                            }`}
                            style={{ backgroundColor: step.bg, color: isDark ? "#fff" : "#111" }}
                            aria-label={`Transition to ${step.label}`}
                        >
                            <span
                                className={`font-mono text-[0.65rem] uppercase tracking-widest ${
                                    isDark ? "text-white/50" : "text-neutral-500"
                                }`}
                            >
                                data-bg=&quot;{step.bg}&quot;
                            </span>
                            <span className="flex items-baseline justify-between gap-2">
                                <span className="text-base font-semibold">{step.label}</span>
                                <span
                                    className={`transition-transform group-hover:translate-x-1 ${
                                        isDark ? "text-white/70" : "text-neutral-600"
                                    }`}
                                >
                                    →
                                </span>
                            </span>
                        </Link>
                    );
                })}
            </div>

            <p className="mt-4 text-[0.7rem] text-muted-foreground">
                <span className="font-mono uppercase tracking-widest">Note — </span>
                each swatch is a normal <code className="font-mono">&lt;Link&gt;</code>. The orchestrator in{" "}
                <code className="font-mono">PageTransition.tsx</code> handles the fade automatically — no per-link setup.
            </p>

            {showCode ? (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-black/90 p-4 text-left">
                    <code className="font-mono text-[0.7rem] leading-relaxed text-white/85 whitespace-pre">{CODE}</code>
                </pre>
            ) : null}
        </div>
    );
}
