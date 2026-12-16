// frontend/src/components/tour-demos/TypeScaleDemo.tsx
// Demo for the "type-scale" tour step.
//
// Renders the boilerplate's actual h1 → h6 sizes using the .h1–.h6 utility
// classes from styles/typography.css — so what you see in this card is
// byte-for-byte what every heading on the site uses. Edit a clamp() value
// in typography.css and this card updates with the rest of the site.
//
// No GSAP, no client-side state, no imports. Pure visual.

const LEVELS = [
    { cls: "h1", label: "Headline", range: "36 → 80px" },
    { cls: "h2", label: "Subhead", range: "30 → 60px" },
    { cls: "h3", label: "Section", range: "24 → 44px" },
    { cls: "h4", label: "Group", range: "20 → 32px" },
    { cls: "h5", label: "Detail", range: "18 → 24px" },
    { cls: "h6", label: "Caption", range: "16 → 20px" },
] as const;

export function TypeScaleDemo() {
    return (
        <div className="w-full max-w-xl rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-left">
            <p className="mb-6 text-sm text-muted-foreground">
                <span className="font-mono text-xs uppercase tracking-widest">Demo — </span>
                every heading on this site reads from one file. These are the live, fluid sizes.
            </p>

            <div className="flex flex-col gap-5">
                {LEVELS.map(({ cls, label, range }) => (
                    <div key={cls} className="border-l-2 border-neutral-200 pl-4">
                        <span className={`${cls} block`}>{label}</span>
                        <span className="mt-1 block font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                            {cls} · {range}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
