import Image from "next/image";
import type { ReactNode } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIcon } from "@/components/atoms/Icon/AtomIcon";
import { icons, type IconName } from "@/components/atoms/Icon/icons";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { AtomLink } from "@/components/atoms/Link/AtomLink";
import { AtomLogo } from "@/components/atoms/Logo/AtomLogo";

/* ── Data: mirrors the tokens in globals.css / typography.css / layout.css ── */

const COLORS: { group: string; items: { token: string; value: string; use: string; dark?: boolean }[] }[] = [
    {
        group: "Brand",
        items: [
            { token: "navy", value: "#011D29", use: "Text, dark surfaces", dark: true },
            { token: "navy-700", value: "#022838", use: "Link hover, text alpha base", dark: true },
            { token: "green", value: "#00B72B", use: "CTA, accents, underlines", dark: true },
            { token: "green-700", value: "#007A1C", use: "CTA hover", dark: true },
            { token: "forest", value: "#213C2B", use: "Nav + call pills", dark: true },
            { token: "forest-800", value: "#1A3022", use: "Forest hover", dark: true },
            { token: "forest-500", value: "#345741", use: "Forest tint", dark: true },
            { token: "sun", value: "#FFCA12", use: "Rating stars" },
        ],
    },
    {
        group: "Neutrals",
        items: [
            { token: "white", value: "#FFFFFF", use: "Page background" },
            { token: "grey-50", value: "#F4F6F8", use: "Surfaces, cards, hover fill" },
            { token: "grey-100", value: "#EDF0F3", use: "Hover on grey" },
            { token: "grey-200", value: "#E6EAED", use: "Dividers on grey" },
        ],
    },
    {
        group: "Text & lines (navy-700 alpha)",
        items: [
            { token: "ink-72", value: "rgb(2 40 56 / .72)", use: "Body copy", dark: true },
            { token: "ink-56", value: "rgb(2 40 56 / .56)", use: "Meta, captions", dark: true },
            { token: "ink-24", value: "rgb(2 40 56 / .24)", use: "Disabled" },
            { token: "line-strong", value: "rgb(2 40 56 / .12)", use: "Inputs, chips" },
            { token: "line", value: "rgb(2 40 56 / .08)", use: "Borders, dividers" },
            { token: "line-inverse", value: "rgb(255 255 255 / .24)", use: "Borders on dark" },
        ],
    },
];

const HEADINGS = [
    { cls: "display", spec: "88 / 700 / lh 1 / −0.05em · mobile 48", sample: "Kennis en inspiratie" },
    { cls: "h1", spec: "72 / 700 / lh 1 / −0.04em · mobile 40", sample: "Van begroting tot besparing." },
    { cls: "h2", spec: "48 / 600 / lh 1 / −0.04em · mobile 32", sample: "Onze installaties" },
    { cls: "h3", spec: "40 / 600 / lh 1.2 / −0.04em · mobile 28", sample: "Waarom Samen Duurzaam?" },
    { cls: "h4", spec: "24 / 600 / lh 1.2 / −0.04em · mobile 20", sample: "Lucht/water-warmtepomp" },
    { cls: "h5", spec: "20 / 600 / lh 1.4 / −0.03em · mobile 18", sample: "Eerlijk over de keuzes en kosten" },
    { cls: "h6", spec: "18 / 600 / lh 1.3 / −0.03em", sample: "Warmtepompen" },
];

const TEXT_STYLES = [
    { cls: "text-lead", spec: "20 / 600 / lh 1.4 / −0.03em", sample: "Wij adviseren, installeren en onderhouden duurzame klimaatinstallaties." },
    { cls: "text-body", spec: "16 / 500 / lh 1.6 / −0.03em (body default)", sample: "Een warmtepomp haalt warmte uit de buitenlucht, de bodem of het water en gebruikt die om uw woning te verwarmen." },
    { cls: "text-body-sm", spec: "14 / 500 / lh 1.6 / −0.03em", sample: "Van het eerste gesprek tot installatie en onderhoud." },
    { cls: "text-caption", spec: "12 / 500 / lh 1.6 / −0.03em", sample: "12 maart 2026 · 4 min lezen" },
    { cls: "text-label", spec: "14 / 600 / lh 1.3 / −0.02em", sample: "Offerte aanvragen" },
    { cls: "text-tag", spec: "11 / 700 / lh 1 / −0.02em", sample: "Zakelijk" },
];

const RADII = [
    { cls: "rounded-sm", px: "8px", use: "Small images, inputs" },
    { cls: "rounded-md", px: "12px", use: "Image inside a card" },
    { cls: "rounded-lg", px: "16px", use: "Cards, tiles" },
    { cls: "rounded-xl", px: "24px", use: "Large blocks" },
    { cls: "rounded-2xl", px: "32px", use: "Pills, buttons, menus" },
    { cls: "rounded-full", px: "50%", use: "Icon buttons, avatars" },
];

const SPACING = [4, 8, 12, 16, 24, 32, 40, 64];

const PARTNERS = [
    { file: "nibe", name: "NIBE", w: 58, h: 64 },
    { file: "daikin", name: "Daikin", w: 172, h: 36 },
    { file: "weheat", name: "WeHeat", w: 184, h: 28 },
    { file: "zehnder", name: "Zehnder", w: 64, h: 64 },
    { file: "installq", name: "InstallQ", w: 130, h: 76 },
    { file: "techniek-nederland", name: "Techniek Nederland", w: 148, h: 49 },
];

/* ── Layout helpers (styleguide only) ─────────────────────────────────── */

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
    return (
        <section id={id} className="border-t border-line">
            <div className="container">
                <h2 className="h3 mb-3">{title}</h2>
                {intro && <p className="text-body-sm mb-12 max-w-(--container-text) text-ink-72">{intro}</p>}
                {children}
            </div>
        </section>
    );
}

function Sub({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="mb-16 last:mb-0">
            <h3 className="text-label mb-6 text-ink-56 uppercase">{title}</h3>
            {children}
        </div>
    );
}

function Code({ children }: { children: ReactNode }) {
    return <code className="rounded-sm bg-grey-50 px-1.5 py-0.5 font-mono text-[12px] text-navy">{children}</code>;
}

/* ── Template ─────────────────────────────────────────────────────────── */

export function TemplateStyleguide() {
    return (
        <main data-bg="#ffffff" className="bg-white pt-(--nav-height) text-navy">
            <header className="container pt-16 pb-16">
                <p className="text-tag mb-4 inline-flex h-[31px] items-center rounded-2xl bg-grey-50 px-3">Styleguide</p>
                <h1 className="display mb-6">Samen Duurzaam</h1>
                <p className="text-lead max-w-(--container-text) text-ink-72">
                    Tokens and atoms from the design (Website-ontwerp V01, 1440px). Everything here comes from{" "}
                    <Code>globals.css</Code>, <Code>styles/*.css</Code> and <Code>components/atoms</Code>. Hover, or press Tab, to see states.
                </p>
                <nav aria-label="Styleguide" className="mt-10 flex flex-wrap gap-8">
                    <AtomLink href="#colors" variant="nav">Colours</AtomLink>
                    <AtomLink href="#type" variant="nav">Typography</AtomLink>
                    <AtomLink href="#tokens" variant="nav">Theme tokens</AtomLink>
                    <AtomLink href="#buttons" variant="nav">Buttons & links</AtomLink>
                    <AtomLink href="#assets" variant="nav">Logo & icons</AtomLink>
                </nav>
            </header>

            {/* ── Colours ── */}
            <Section id="colors" title="Kleurenpalet" intro="Tailwind utilities follow the token name: bg-green, text-navy, border-line, text-ink-72 …">
                {COLORS.map((group) => (
                    <Sub key={group.group} title={group.group}>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
                            {group.items.map((c) => (
                                <div key={c.token} className="overflow-hidden rounded-lg border border-line">
                                    <div className="h-24" style={{ background: `var(--color-${c.token})` }} />
                                    <div className="p-4">
                                        <p className="text-label">{c.token}</p>
                                        <p className="text-caption text-ink-56">{c.value}</p>
                                        <p className="text-caption mt-1 text-ink-72">{c.use}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Sub>
                ))}
                <Sub title="Surfaces in use">
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-lg bg-white p-8 shadow-panel">
                            <p className="h5 mb-2">White</p>
                            <p className="text-body-sm text-ink-72">Default page, menu panels.</p>
                        </div>
                        <div className="rounded-lg bg-grey-50 p-8">
                            <p className="h5 mb-2">Grey 50</p>
                            <p className="text-body-sm text-ink-72">Cards, tiles, FAQ.</p>
                        </div>
                        <div className="rounded-lg bg-navy p-8 text-white">
                            <p className="h5 mb-2">Navy</p>
                            <p className="text-body-sm text-white/72">Dark sections, footer.</p>
                        </div>
                    </div>
                </Sub>
            </Section>

            {/* ── Typography ── */}
            <Section id="type" title="Typografie" intro="Plus Jakarta Sans (500, 600, 700, 800). Sizes are the design's at 1440px and scale fluidly down to the mobile size. Use <h1>–<h6> for meaning and .display / .h1–.h6 for the look.">
                <Sub title="Headings">
                    <div className="divide-y divide-line">
                        {HEADINGS.map((h) => (
                            <div key={h.cls} className="grid gap-4 py-8 first:pt-0 lg:grid-cols-[200px_1fr]">
                                <div>
                                    <Code>.{h.cls}</Code>
                                    <p className="text-caption mt-2 text-ink-56">{h.spec}</p>
                                </div>
                                <p className={h.cls}>{h.sample}</p>
                            </div>
                        ))}
                    </div>
                </Sub>
                <Sub title="Text styles">
                    <div className="divide-y divide-line">
                        {TEXT_STYLES.map((t) => (
                            <div key={t.cls} className="grid gap-4 py-6 first:pt-0 lg:grid-cols-[200px_1fr]">
                                <div>
                                    <Code>.{t.cls}</Code>
                                    <p className="text-caption mt-2 text-ink-56">{t.spec}</p>
                                </div>
                                <p className={`${t.cls} max-w-(--container-text) ${t.cls.startsWith("text-body") ? "text-ink-72" : ""}`}>{t.sample}</p>
                            </div>
                        ))}
                    </div>
                </Sub>
            </Section>

            {/* ── Theme tokens ── */}
            <Section id="tokens" title="Globale theme tokens" intro="Spacing, grid, radius and shadow. Change values in the token files, never in a component.">
                <Sub title="Layout">
                    <div className="overflow-x-auto">
                        <table className="text-body-sm w-full min-w-[560px] text-left">
                            <thead className="text-label text-ink-56">
                                <tr className="border-b border-line">
                                    <th className="py-3 pr-6 font-semibold">Token</th>
                                    <th className="py-3 pr-6 font-semibold">&lt; 640</th>
                                    <th className="py-3 pr-6 font-semibold">≥ 640</th>
                                    <th className="py-3 pr-6 font-semibold">≥ 1024</th>
                                    <th className="py-3 font-semibold">≥ 1280 (design)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                                <tr><td className="py-3 pr-6"><Code>--padding-container</Code></td><td>16</td><td>32</td><td>48</td><td>64</td></tr>
                                <tr><td className="py-3 pr-6"><Code>--padding-section</Code></td><td>64</td><td>96</td><td>120</td><td>160</td></tr>
                                <tr><td className="py-3 pr-6"><Code>--grid-cols</Code></td><td>2</td><td>2 (12 from 768)</td><td>12</td><td>12</td></tr>
                                <tr><td className="py-3 pr-6"><Code>--grid-gutter</Code></td><td>24</td><td>24</td><td>24</td><td>32</td></tr>
                                <tr><td className="py-3 pr-6"><Code>--container-content</Code></td><td colSpan={4}>1312px max content width (<Code>.container</Code> centres it, gutter outside)</td></tr>
                                <tr><td className="py-3 pr-6"><Code>--container-text</Code></td><td colSpan={4}>720px max for long copy</td></tr>
                            </tbody>
                        </table>
                    </div>
                </Sub>
                <Sub title="Grid — .grid-layout (2 cols / 24 mobile, 12 cols / 32 desktop)">
                    <div className="grid-layout mb-4">
                        {Array.from({ length: 12 }, (_, i) => (
                            <div key={i} className={`text-caption flex h-16 items-center justify-center rounded-sm bg-green/10 text-green-700 ${i > 1 ? "max-md:hidden" : ""}`}>{i + 1}</div>
                        ))}
                    </div>
                    <div className="grid-layout gap-y-6">
                        {[1, 2, 3, 4].map((n) => (
                            <div key={n} className="text-label col-span-1 flex h-24 items-center justify-center rounded-lg bg-grey-50 text-center md:col-span-3">col-span-1 md:col-span-3 (304px)</div>
                        ))}
                        <div className="text-label col-span-2 flex h-24 items-center justify-center rounded-lg bg-grey-50 md:col-span-6">col-span-2 md:col-span-6</div>
                        <div className="text-label col-span-2 flex h-24 items-center justify-center rounded-lg bg-grey-50 md:col-span-6">col-span-2 md:col-span-6</div>
                    </div>
                    <p className="text-caption mt-4 text-ink-56">Every block lays out on this grid. Match each design element to the nearest column span, never invent widths. Mobile first: col-span-2 = full width, col-span-1 = half.</p>
                </Sub>
                <Sub title="Spacing (Tailwind scale, 4px base)">
                    <div className="flex flex-wrap items-end gap-6">
                        {SPACING.map((px) => (
                            <div key={px} className="flex flex-col items-center gap-2">
                                <div className="bg-green" style={{ width: px, height: px }} />
                                <span className="text-caption text-ink-56">{px}px · {px / 4}</span>
                            </div>
                        ))}
                    </div>
                </Sub>
                <Sub title="Radius">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                        {RADII.map((r) => (
                            <div key={r.cls}>
                                <div className={`mb-3 h-24 border-2 border-green bg-grey-50 ${r.cls}`} />
                                <Code>{r.cls}</Code>
                                <p className="text-caption mt-1 text-ink-56">{r.px} · {r.use}</p>
                            </div>
                        ))}
                    </div>
                </Sub>
                <Sub title="Shadow">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-lg bg-white p-8 shadow-panel">
                            <Code>shadow-panel</Code>
                            <p className="text-caption mt-2 text-ink-56">0 8 56 / navy 8% · menu panels, popovers</p>
                        </div>
                        <div className="rounded-lg bg-white p-8 shadow-lift">
                            <Code>shadow-lift</Code>
                            <p className="text-caption mt-2 text-ink-56">0 12 24 / navy 10% · card hover</p>
                        </div>
                    </div>
                </Sub>
                <Sub title="Motion">
                    <ul className="text-body-sm grid gap-3 md:grid-cols-2">
                        <li><Code>ease-signature</Code> <span className="text-ink-72">.62,0,.08,1 · 500ms buttons, 400ms underlines, menus, accordions</span></li>
                        <li><Code>ease-out-expo</Code> <span className="text-ink-72">.22,1,.36,1 · reveals, things that enter</span></li>
                        <li><Code>ease-action</Code> <span className="text-ink-72">.34,1.15,.64,1 · small pops: icon buttons, badges</span></li>
                        <li><Code>ease-focus</Code> <span className="text-ink-72">.32,.72,0,1 · 300ms · focus ring</span></li>
                    </ul>
                </Sub>
            </Section>

            {/* ── Buttons & links ── */}
            <Section id="buttons" title="Buttons, links & states" intro="Hover: the fill shrinks to 95% and changes colour, the label rolls up. Focus (Tab): same plus a green outline. Disabled is not drawn in the design; proposed: 40% opacity, no motion.">
                <Sub title="AtomButton — on light">
                    <div className="flex flex-wrap items-center gap-4">
                        <AtomButton size="lg" href="/contact">Vraag een offerte aan</AtomButton>
                        <AtomButton size="lg" variant="secondary">Kom werken bij Samen Duurzaam</AtomButton>
                        <AtomButton>Offerte aanvragen</AtomButton>
                        <AtomButton
                            variant="secondary"
                            end={<span className="text-tag flex size-7 items-center justify-center rounded-full bg-navy text-white">4</span>}
                        >
                            Werken bij
                        </AtomButton>
                        <AtomButton
                            variant="forest"
                            end={
                                <span className="flex size-10 items-center justify-center rounded-full bg-white text-navy">
                                    <AtomIcon name="menu" size={12} />
                                </span>
                            }
                            className="pr-1! pl-6"
                        >
                            Menu
                        </AtomButton>
                    </div>
                </Sub>
                <Sub title="AtomButton — on dark">
                    <div className="flex flex-wrap items-center gap-4 rounded-xl bg-navy p-10">
                        <AtomButton size="lg">Vraag een offerte aan</AtomButton>
                        <AtomButton size="lg" variant="inverse">Onze installaties</AtomButton>
                    </div>
                </Sub>
                <Sub title="Disabled">
                    <div className="flex flex-wrap items-center gap-4">
                        <AtomButton size="lg" disabled>Vraag een offerte aan</AtomButton>
                        <AtomButton size="lg" variant="secondary" disabled>Onze installaties</AtomButton>
                        <AtomIconButton icon="arrow-right" label="Volgende" variant="green" disabled />
                        <AtomLink href="/contact" disabled>Bekijk onze warmtepompen</AtomLink>
                    </div>
                </Sub>
                <Sub title="AtomIconButton">
                    <div className="flex flex-wrap items-center gap-6">
                        <div className="flex items-center gap-3 rounded-xl bg-grey-50 p-6">
                            <AtomIconButton icon="close" label="Sluiten" size="lg" />
                            <AtomIconButton icon="plus" label="Openen" />
                            <AtomIconButton icon="arrow-right" label="Volgende" size="sm" />
                        </div>
                        <div className="flex items-center gap-3 p-6">
                            <AtomIconButton icon="plus" label="Openen" variant="grey" />
                            <AtomIconButton icon="arrow-right" label="Volgende" variant="green" size="sm" />
                            <AtomIconButton icon="arrow-right" label="Volgende" variant="green" />
                        </div>
                        <div className="flex items-center gap-3 rounded-xl bg-navy p-6">
                            <AtomIconButton icon="facebook" label="Facebook" variant="ghost-inverse" size="lg" href="https://facebook.com" />
                            <AtomIconButton icon="linkedin" label="LinkedIn" variant="ghost-inverse" size="lg" href="https://linkedin.com" />
                        </div>
                    </div>
                </Sub>
                <Sub title="AtomLink">
                    <div className="grid gap-8 md:grid-cols-3">
                        <div>
                            <p className="text-caption mb-3 text-ink-56">variant=&quot;cta&quot; (default)</p>
                            <p className="text-label">
                                <AtomLink href="/contact">Bekijk onze warmtepompen</AtomLink>
                            </p>
                            <p className="text-label mt-4">
                                <AtomLink href="/contact" icon="chevron-right">Meer over warmtepompen</AtomLink>
                            </p>
                        </div>
                        <div>
                            <p className="text-caption mb-3 text-ink-56">variant=&quot;nav&quot; (+ aria-current)</p>
                            <p className="text-label flex gap-6">
                                <AtomLink href="/contact" variant="nav">Installaties</AtomLink>
                                <AtomLink href="/contact" variant="nav" aria-current="page">Projecten</AtomLink>
                            </p>
                        </div>
                        <div className="rounded-xl bg-navy p-6 text-white">
                            <p className="text-caption mb-3 text-white/56">variant=&quot;subtle&quot; (footer)</p>
                            <ul className="text-body-sm flex flex-col gap-2 text-white/72">
                                <li><AtomLink href="tel:<leeg>" variant="subtle">&lt;leeg&gt;</AtomLink></li>
                                <li><AtomLink href="mailto:<leeg>" variant="subtle">&lt;leeg&gt;</AtomLink></li>
                            </ul>
                        </div>
                    </div>
                </Sub>
            </Section>

            {/* ── Logo, icons, SVG ── */}
            <Section id="assets" title="Logo, iconen & SVG-assets" intro="Logos live in public/brand. Icons are AtomIcon (design paths, currentColor), so they take the text colour and change with hover.">
                <Sub title="Logo — AtomLogo">
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="flex h-40 items-center justify-center rounded-lg bg-grey-50"><AtomLogo /></div>
                        <div className="flex h-40 items-center justify-center rounded-lg bg-grey-50"><AtomLogo variant="mark" /></div>
                        <div className="flex h-40 items-center justify-center rounded-lg bg-navy"><AtomLogo variant="mark" /></div>
                    </div>
                    <p className="text-caption mt-3 text-ink-56">The design has no white wordmark for dark backgrounds. Ask the client for one if the footer needs it.</p>
                </Sub>
                <Sub title="Icons — AtomIcon">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                        {(Object.keys(icons) as IconName[]).map((name) => (
                            <div key={name} className="flex flex-col items-center gap-3 rounded-lg border border-line px-3 py-6 text-center text-navy transition-colors hover:text-green">
                                <span className="flex h-6 items-center"><AtomIcon name={name} size={20} /></span>
                                <Code>{name}</Code>
                                <span className="text-caption text-ink-56">{icons[name].label}</span>
                            </div>
                        ))}
                    </div>
                </Sub>
                <Sub title="Review badge & partner logos (public/brand)">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        <div className="flex h-32 flex-col items-center justify-center gap-2 rounded-lg bg-grey-50">
                            <Image src="/brand/review-badge.svg" alt="Review badge" width={64} height={64} unoptimized />
                            <span className="text-caption text-ink-56">review-badge.svg</span>
                        </div>
                        {PARTNERS.map((p) => (
                            <div key={p.file} className="flex h-32 flex-col items-center justify-center gap-2 rounded-lg bg-grey-50 p-4">
                                <Image src={`/brand/partners/${p.file}.svg`} alt={p.name} width={p.w} height={p.h} className="max-h-16 w-auto" unoptimized />
                                <span className="text-caption text-ink-56">partners/{p.file}.svg</span>
                            </div>
                        ))}
                    </div>
                </Sub>
            </Section>
        </main>
    );
}
