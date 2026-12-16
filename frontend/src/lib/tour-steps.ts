export interface TourStep {
    slug: string;
    step: number;
    label: string;
    heading: string;
    /** One or two sentences: what this capability IS and why it's here. */
    body: string;
    /** The concrete how-to — each entry is one numbered instruction shown on the page. */
    steps: string[];
    /** A hands-on "do this, see that" with a copy-pasteable snippet. Optional. */
    tryIt?: {
        label: string; // what will happen, in plain words
        code: string; // the exact thing to paste / type
    };
    /** If set, TourStep renders the matching demo component from
     *  src/components/tour-demos/ INSTEAD of the tryIt snippet. */
    demoKey?: string;
    bg: string; // hex, must match the page's main background
    dark: boolean;
}

// The ONLY place tour content lives. Edit here; every step page reads from this.
// The tour is meant to TEACH the boilerplate hands-on — someone should be able to
// walk it once and know how to use every front-end system without opening a file.
export const TOUR_STEPS: TourStep[] = [
    {
        slug: "fonts",
        step: 1,
        label: "Fonts",
        heading: "Add your fonts",
        dark: true,
        bg: "#000000",
        body: "Fonts are registered once and exposed as CSS variables. Headings carry no font classes — bare tags inherit from the variables, so swapping a typeface updates the whole site.",
        steps: ["Drop your font files in src/fonts/ (or use a Google font via next/font).", "Register each face in src/fonts/fonts.ts and give it a CSS variable.", "Point the variables at your faces in src/app/globals.css."],
        demoKey: "fonts",
        tryIt: {
            label: "Headings inherit automatically — no classes needed. A bare h1 already uses your display face:",
            code: `<h1>This already uses your font</h1>`,
        },
    },
    {
        slug: "type-scale",
        step: 2,
        label: "Type scale & spacing",
        heading: "Set the type scale",
        dark: false,
        bg: "#ffffff",
        body: "Heading sizes and section/container spacing are defined in one place each, so you tune the rhythm of the whole site without hunting through components.",
        steps: ["Heading sizes + the type scale live in src/styles/typography.css.", "Section and container padding live in src/styles/layout.css.", "Edit a value once — it applies everywhere that tag or container is used."],
        demoKey: "type-scale",
        tryIt: {
            label: "Open src/styles/typography.css and change the h1 size — every h1 across the site updates, including the one above.",
            code: `/* src/styles/typography.css */\nh1 { font-size: 4rem; }`,
        },
    },
    {
        slug: "animations",
        step: 3,
        label: "Animations",
        heading: "Animate on scroll",
        dark: true,
        bg: "#0a0a0a",
        body: "Scroll animations are driven entirely by data-attributes — no per-component code. A global provider watches the whole page, so any element you tag animates as it enters the viewport. The values you set are the END state; the element animates FROM your start toward them.",
        steps: ["Add data-scroll-animate to any element to enable it.", "Describe the reveal with data-* attributes (opacity, translate-y, scale, duration, etc.).", "That's it — the global ScrollAnimationsProvider (mounted in the layout) picks it up. No hook to import, no ref to wire.", "Enable extra GSAP plugins by uncommenting them in src/lib/gsap-config.ts."],
        demoKey: "animations",
        tryIt: {
            label: "Paste this on any element, scroll to it — it fades up into place as it enters view:",
            code: `<div\n  data-scroll-animate\n  data-opacity="0"\n  data-translate-y="40px"\n  data-duration="1"\n>\n  Reveal me\n</div>`,
        },
    },
    {
        slug: "split-text",
        step: 4,
        label: "Split text",
        heading: "Text that arrives a line, word, or character at a time",
        dark: false,
        bg: "#ffffff",
        body: "data-split breaks a heading into chars, words, or lines — and data-split-mask wraps each unit in an overflow-hidden mask for the canonical 'rising from below' reveal. Composes with all three animation triggers (data-scroll-animate, data-on-enter, data-on-enter-now), so you can use it on first paint, on scroll-into-view, or scroll-linked via data-scrub.",
        steps: [
            "Add data-split=\"chars|words|lines\" to any element with text.",
            "Add data-split-mask=\"true\" for the masked-rise reveal. Without it, the split units are exposed for you to animate manually with any data-* attribute.",
            "Pair with one of the three trigger primitives (data-scroll-animate / data-on-enter / data-on-enter-now) — the lever composes with all of them.",
            "Tune duration and stagger if you want — sensible per-type defaults kick in if you don't.",
        ],
        // No tryIt — this step has a dedicated page with live demos. The
        // tour-step page (app/[locale]/(tour)/split-text/page.tsx) breaks out
        // of the TourStep shell to give the lever room to breathe.
    },
    {
        slug: "pointer",
        step: 5,
        label: "Pointer motion",
        heading: "Motion that follows the cursor",
        dark: true,
        bg: "#0a0a0a",
        body: "A family of four pointer-driven levers — all data-attribute driven, all sharing one global cursor tracker (one pointermove + one ticker for the whole page). data-pointer-parallax drifts and optionally tilts elements toward the cursor at different depths; data-magnetic pulls an element toward the cursor within a radius and springs it back; data-tilt gives 3D card tilt from the cursor's position over the element; data-momentum flings an element in your swipe direction as you sweep across it, then glides it back. Parallax, magnetic and tilt use a smooth radius falloff and the global eased cursor, so motion keeps tracking even under an overlay with pointer-events:none.",
        steps: [
            "Add data-pointer-parallax to a block for cursor-following drift. Tune with data-parallax-depth, data-parallax-tilt (deg), data-parallax-channel (fast|med|slow), data-parallax-radius (0 = whole viewport).",
            "Add data-magnetic to a button/block for the magnetic pull. Tune data-magnetic-strength (0–1) and data-magnetic-radius (px).",
            "Add data-tilt for 3D card tilt. Tune data-tilt-max (deg). Give the element (or a parent) a CSS perspective for the 3D to read.",
            "Add data-momentum for throw-on-pass-through: sweep across the element and it's flung in your swipe direction (with a spin), then glides back. Tune data-momentum-strength (default 30), data-momentum-rotation (default 20; 0 = no spin), data-momentum-resistance (default 200). The whole family is wired by PointerMotionProvider in the layout — no per-page JS.",
        ],
        // No tryIt — dedicated page with live demos at (tour)/pointer/page.tsx.
    },
    {
        slug: "parallax",
        step: 6,
        label: "Parallax",
        heading: "Depth from a single attribute",
        dark: true,
        bg: "#0a0a0a",
        body: "data-parallax gives any element ScrollSmoother-style scroll parallax on top of our Lenis setup. A numeric speed moves it slower (below 1) or faster (above 1) than the page as it scrolls. data-parallax=\"auto\" is the never-a-gap one: drop it on an image in an aspect-ratio frame and the lever measures the slack and moves the image only within it, so an empty edge can never appear — no numbers to guess.",
        steps: [
            "Add data-parallax=\"0.7\" (slower) or \"1.4\" (faster) to any element for scroll parallax. 1 is a no-op.",
            "For images in a frame, use data-parallax=\"auto\" — it creates and respects the slack itself, so the frame is always full. This is the everyday one.",
            "Tune the auto travel with data-parallax-amount (default 1.2 — higher = more dramatic drift).",
            "The element must NOT carry a Tailwind transform class (translate-*, rotate-*) — the lever owns its transform.",
        ],
        // No tryIt — dedicated page with live demos at (tour)/parallax/page.tsx.
    },
    {
        slug: "sliders",
        step: 7,
        label: "Sliders",
        heading: "Sliders you compose, not configure",
        dark: true,
        bg: "#0a0a0a",
        body: "Sliders are built on one headless engine (Embla). A provider owns the drag/snap engine and broadcasts the active slide over context; you write the markup and the CSS. The arrows and progress bar read slide state from context, so there are no fragile refs to wire, and seating stays correct through page transitions.",
        steps: [
            "Wrap your slider in <SliderProvider> — it owns the engine and broadcasts slide state.",
            "Put <SliderViewport> inside it and write your slides as plain children; their basis-* class controls how many peek into view.",
            "Drop in <SliderNav> for prev/next arrows + a continuous progress bar — it reads context, no refs.",
            "Re-measuring on page-transition settle is built into the provider, so the slider seats correctly on first load and on navigate-away-and-back.",
        ],
        // No tryIt — dedicated page with live demos at (tour)/sliders/page.tsx.
    },
    {
        slug: "transitions",
        step: 8,
        label: "Transitions",
        heading: "You're using them now",
        dark: false,
        bg: "#ffffff",
        body: "Every internal link fades out, navigates, then fades the new page in — and the background colour you see swapping between these steps is each page declaring its own colour. No per-link setup: it's all automatic from one orchestrator.",
        steps: ["The orchestrator is src/components/transitions/PageTransition.tsx (it wraps the whole app in the layout).", 'Each page sets its background by putting data-bg="#hex" on its root <main> — that\'s the colour you see during the fade.', "Links just work. For a programmatic navigation (e.g. the locale switch), call playLeave() from usePageTransition() so it runs the same fade.", "Add data-no-transition to a link to opt it out of the fade."],
        demoKey: "transitions",
        tryIt: {
            label: "Any new page needs one thing to transition cleanly — declare its colour on the root element:",
            code: `<main data-bg="#ffffff">\n  {/* page content */}\n</main>`,
        },
    },
    {
        slug: "preloader",
        step: 9,
        label: "Preloader",
        heading: "First-load intro & page-arrival animations",
        dark: true,
        bg: "#000000",
        body: "The panel you saw on the very first load is the preloader. It plays ONCE per real page load (survives in-app navigation and locale switches; resets on hard refresh). Two declarative primitives let you animate page content around it without writing any JavaScript: data-on-enter (the safe default — fires AFTER the preloader curtain is gone) and data-on-enter-now (fires IMMEDIATELY on render, so background motion can run concurrently with the curtain for a cinematic overlap). Both use the same data-* vocabulary as data-scroll-animate.",
        steps: [
            "Edit the preloader's own intro timeline in src/components/Preloader.tsx — the slot is marked. Mark its root with data-motion-only so it auto-hides when prefers-reduced-motion is on.",
            "For normal page content (headlines, CTAs, hero text) use data-on-enter — it lands cleanly after the curtain has cleared.",
            "For background elements that should move WHILE the curtain slides (subtle hero zoom, decorative shapes) use data-on-enter-now — it fires immediately, runs under the curtain, and is visible mid-flight as the curtain reveals the page.",
            "Sequence your own choreography with data-delay on each element — the library does the timing, you compose the beats.",
        ],
        demoKey: "preloader",
        tryIt: {
            label: "Two boxes: blue moves DURING the curtain, green lands cleanly after. Both refire on in-app navigation:",
            code: `{/* fires immediately — moves behind the curtain */}\n<div\n  data-on-enter-now\n  data-opacity="1"\n  data-translate-y="0px"\n  data-duration="4"\n  className="opacity-0"\n  style={{ transform: "translateY(400px)" }}\n>\n  background motion\n</div>\n\n{/* fires after the curtain is gone */}\n<div\n  data-on-enter\n  data-opacity="1"\n  data-translate-y="0px"\n  data-duration="1"\n  className="opacity-0"\n  style={{ transform: "translateY(40px)" }}\n>\n  hero headline\n</div>`,
        },
    },
    {
        slug: "strapi",
        step: 10,
        label: "Strapi",
        heading: "Connect the CMS",
        dark: false,
        bg: "#ffffff",
        body: "Content comes from Strapi through one typed fetch layer. The home page you started on is itself CMS-driven — its headline and intro are pulled from Strapi. Every read is cached and revalidated on-demand, so editing in Strapi updates the live site on the next reload with no redeploy.",
        steps: ["Model a content type in the Strapi admin, then hand-type its shape in src/types/strapi.ts.", "Fetch it with strapiFetch<T>(\"/path\", { type, locale, populate }). The `type` is the content type's singularName — it powers cache revalidation, so it's required.", "Render the data in a React component. Done — revalidation is automatic via the type tag.", "Full deploy walkthrough + gotchas live in the in-app setup guide at /setup."],
        demoKey: "strapi",
        tryIt: {
            label: "A typed, locale-aware, auto-revalidated read is one call:",
            code: `const res = await strapiFetch<Page[]>("/pages", {\n  type: "page",\n  locale,\n  filters: { slug: { $eq: "home" } },\n  populate: { blocks: { populate: "*" } },\n});`,
        },
    },
];

export const getStep = (slug: string) => TOUR_STEPS.find((s) => s.slug === slug);
export const getNext = (slug: string) => {
    const i = TOUR_STEPS.findIndex((s) => s.slug === slug);
    return i >= 0 && i < TOUR_STEPS.length - 1 ? TOUR_STEPS[i + 1] : null;
};
export const getPrev = (slug: string) => {
    const i = TOUR_STEPS.findIndex((s) => s.slug === slug);
    return i > 0 ? TOUR_STEPS[i - 1] : null;
};
