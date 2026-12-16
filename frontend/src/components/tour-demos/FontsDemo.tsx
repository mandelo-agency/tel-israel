// frontend/src/components/tour-demos/FontsDemo.tsx
// Demo for the "fonts" tour step.
//
// Shows the three font ROLES the boilerplate ships with, each rendered in
// whatever face currently fills that role's CSS variable. The visible
// identity follows the architecture: swap a face in src/fonts/fonts.ts
// (or repoint a variable in globals.css) and the matching row here updates
// in lockstep with the rest of the site.
//
// No GSAP, no client-side state. Pure visual. Styled for the dark fonts step.

const FACES = [
    {
        role: "Heading face",
        usage: "h1–h6 inherit from this. Bare tags carry no font classes.",
        fontVar: "var(--font-heading)",
        caption: "--font-heading · PP Mori · src/fonts/fonts.ts",
    },
    {
        role: "Body face",
        usage: "Paragraphs, links, UI text — everything outside a heading.",
        fontVar: "var(--font-sans)",
        caption: "--font-sans · Public Sans · next/font/google",
    },
    {
        role: "Mono face",
        usage: "Eyebrows, side labels, code blocks.",
        fontVar: "var(--font-mono)",
        caption: "--font-mono · PP Fraktion Mono · src/fonts/fonts.ts",
    },
] as const;

export function FontsDemo() {
    return (
        <div className="w-full max-w-xl rounded-xl border border-white/15 bg-white/5 p-6 text-left">
            <p className="mb-6 text-sm text-white/70">
                <span className="font-mono text-xs uppercase tracking-widest">Demo — </span>
                each role points at one face via a CSS variable. Swap the variable, the whole site follows.
            </p>

            <div className="flex flex-col gap-6">
                {FACES.map(({ role, usage, fontVar, caption }) => (
                    <div key={role} className="border-l-2 border-white/15 pl-4">
                        <span
                            className="block text-[2rem] leading-tight"
                            style={{ fontFamily: fontVar }}
                        >
                            {role}
                        </span>
                        <span
                            className="mt-2 block text-sm text-white/70"
                            style={{ fontFamily: fontVar }}
                        >
                            {usage}
                        </span>
                        <span className="mt-3 block font-mono text-[0.7rem] uppercase tracking-widest text-white/50">
                            {caption}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
