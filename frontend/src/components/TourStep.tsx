import { type ComponentType } from "react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { TourCornerNav } from "@/components/TourCornerNav";
import { type TourStep as Step, getNext, getPrev, TOUR_STEPS } from "@/lib/tour-steps";
import { TypeScaleDemo } from "@/components/tour-demos/TypeScaleDemo";
import { FontsDemo } from "@/components/tour-demos/FontsDemo";
import { AnimationsDemo } from "@/components/tour-demos/AnimationsDemo";
import { PreloaderDemo } from "@/components/tour-demos/PreloaderDemo";
import { TransitionsDemo } from "@/components/tour-demos/TransitionsDemo";
import { StrapiDemo, type StrapiDemoData } from "@/components/tour-demos/StrapiDemo";

// All demos accept an optional `data` prop. Only StrapiDemo actually reads it
// (it needs server-fetched content). The others receive `undefined` and ignore it.
type DemoProps = { data?: StrapiDemoData };
const DEMOS: Record<string, ComponentType<DemoProps>> = {
    "type-scale": TypeScaleDemo,
    fonts: FontsDemo,
    animations: AnimationsDemo,
    preloader: PreloaderDemo,
    transitions: TransitionsDemo,
    strapi: StrapiDemo,
};

export function TourStep({ step, demoData }: { step: Step; demoData?: StrapiDemoData }) {
    const next = getNext(step.slug);
    const prev = getPrev(step.slug);

    // Muted/border tones flip with the page's dark flag so each step reads well on
    // its own background.
    const muted = step.dark ? "text-white/70" : "text-muted-foreground";
    const faint = step.dark ? "text-white/50" : "text-muted-foreground";
    const codeBox = step.dark ? "bg-white/5 border-white/15" : "bg-neutral-50 border-neutral-200";
    const stepNum = step.dark ? "bg-white/10 text-white" : "bg-neutral-900 text-white";
    const Demo = step.demoKey ? DEMOS[step.demoKey] : undefined;

    return (
        <main data-bg={step.bg} className={step.dark ? "bg-black text-white" : "bg-white text-neutral-900"}>
            {/* Top-left nav: Home + Steps dropdown (shared CornerNav). The bottom
                nav only offers prev/next; this is the free-roam. Adapts to the
                step's dark flag. */}
            <TourCornerNav current={step.slug} dark={step.dark} />

            <section className="container flex min-h-svh flex-col items-center justify-center gap-8 py-24 text-center">
                <p className={`font-mono text-xs uppercase tracking-widest ${faint}`}>
                    Step {step.step} of {TOUR_STEPS.length} — {step.label}
                </p>

                <h1 className="max-w-4xl mx-auto">{step.heading}</h1>
                <p className={`max-w-xl ${muted}`}>{step.body}</p>

                {/* How-to steps */}
                <ol className="flex max-w-xl flex-col gap-3 text-left">
                    {step.steps.map((s, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${stepNum}`}>{i + 1}</span>
                            <span className={muted}>{s}</span>
                        </li>
                    ))}
                </ol>

                {/* Demo (preferred) — falls back to the legacy tryIt snippet on steps that don't have one yet. */}
                {Demo ? (
                    <Demo data={demoData} />
                ) : step.tryIt ? (
                    <div className={`w-full max-w-xl rounded-xl border p-5 text-left ${codeBox}`}>
                        <p className={`mb-3 text-sm ${muted}`}>
                            <span className="font-mono text-xs uppercase tracking-widest">Try it — </span>
                            {step.tryIt.label}
                        </p>
                        <pre className="overflow-x-auto rounded-lg bg-black/80 p-4 text-left">
                            <code className="font-mono text-xs leading-relaxed text-white whitespace-pre">{step.tryIt.code}</code>
                        </pre>
                    </div>
                ) : null}

                <div className="flex flex-col items-center gap-2 sm:flex-row">
                    {prev ? (
                        <Button size="lg" variant="ghost" asChild className={step.dark ? "text-white hover:bg-white/10 hover:text-white" : ""}>
                            <Link href={`/${prev.slug}`} data-bg={prev.bg}>
                                ← {prev.label}
                            </Link>
                        </Button>
                    ) : (
                        <Button size="lg" variant="ghost" asChild className={step.dark ? "text-white hover:bg-white/10 hover:text-white" : ""}>
                            <Link href="/" data-bg="#ffffff">
                                ← Home
                            </Link>
                        </Button>
                    )}
                    {next ? (
                        <Button size="lg" variant={step.dark ? "secondary" : "default"} asChild>
                            <Link href={`/${next.slug}`} data-bg={next.bg}>
                                {next.label} →
                            </Link>
                        </Button>
                    ) : (
                        <Button size="lg" variant={step.dark ? "secondary" : "default"} asChild>
                            <Link href="/" data-bg="#ffffff">
                                Finish →
                            </Link>
                        </Button>
                    )}
                </div>
            </section>
        </main>
    );
}
