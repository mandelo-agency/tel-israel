import type { Metadata } from "next";
import { boek } from "@/content/tel-israel-boek";
import { ReviewSlider } from "@/components/tel-israel/ReviewSlider";
import { VideoSlider } from "@/components/tel-israel/VideoSlider";
import { StackedCards } from "@/components/tel-israel/StackedCards";

export const metadata: Metadata = {
    title: "Tel Israël — Het verhaal van de Joodse staat",
    description: boek.intro,
    openGraph: {
        title: "Tel Israël — Het verhaal van de Joodse staat",
        description: boek.intro,
        images: ["/tel-israel/Tel-Israel_stripboek.png"],
    },
};

const mail = (subject: string) => `mailto:${boek.contact.email}?subject=${encodeURIComponent(subject)}`;

// Button styles: pill, black-on-light (Nivona), orange accent (telisrael).
const btnDark = "inline-flex items-center gap-2 rounded-full bg-tel-night px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-tel-deep";
const btnOrange = "inline-flex items-center gap-2 rounded-full bg-tel-orange px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-tel-orange-700";
const btnGhost = "inline-flex items-center gap-2 rounded-full border border-tel-night/20 px-6 py-3 text-sm font-semibold text-tel-night transition-colors hover:border-tel-night";

const benefitStyles = ["bg-tel-orange text-white", "bg-tel-blue text-white", "bg-tel-deep text-white", "bg-tel-grey text-tel-night"];
const eyebrow = "inline-flex w-fit items-center rounded-full bg-tel-blue/10 px-4 py-1.5 text-sm font-semibold text-tel-blue";
const labelDark = "inline-flex w-fit items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-tel-orange";

const navLinks = [
    { label: "Over het boek", href: "#over-het-boek" },
    { label: "Video's", href: "#videos" },
    { label: "Recensies", href: "#recensies" },
    { label: "Voorbeelden", href: "#voorbeelden" },
    { label: "Specificaties", href: "#specificaties" },
    { label: "Bestellen", href: "#bestellen" },
    { label: "Contact", href: "#contact" },
];

// Hero: donkerblauw links (tekst), via blauw naar licht blauw en wit rechts (zoals de referentie).
const heroGradient = "linear-gradient(115deg, #152541 0%, #254172 30%, #0397ff 66%, #eef8ff 100%)";

// Korrel als SVG-ruis, ingebed als data-URI.
const grain = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

export default function HomePage() {
    return (
        <main data-bg="#ffffff" data-landing className="bg-white text-tel-night">
            {/* Hero — blauwe header met witte tekst, grote typografie, product in beeld */}
            <section className="sticky top-0 z-0 h-screen overflow-hidden text-white" style={{ background: heroGradient }}>
                {/* Korrel over het verloop, zoals de referentie */}
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-soft-light" style={{ backgroundImage: grain }} />
                <div className="tel-wrap relative grid h-full items-center gap-10 pt-16 md:grid-cols-12">
                    <div className="flex flex-col gap-6 md:col-span-5">
                        <h1
                            data-on-enter
                            data-split="chars"
                            data-split-mask="true"
                            data-duration="0.8"
                            data-stagger="0.045"
                            data-ease="back.out(2)"
                            className="font-heading text-6xl font-semibold leading-[0.95] tracking-tight text-white md:text-8xl"
                        >
                            {boek.title}
                        </h1>
                        <p data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay="250ms" className="max-w-sm text-lg leading-relaxed text-white/85">{boek.subtitle}. Een stripboek voor jongeren, door Danker Jan Oreel en André Diepenbroek.</p>
                        <div data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay="450ms" className="flex flex-wrap items-center gap-4 pt-2">
                            <a href="#bestellen" data-magnetic data-magnetic-strength="0.3" className={btnOrange}>
                                Bestel het boek
                            </a>
                            <span className="text-sm text-white/85">
                                vanaf <span className="font-semibold text-white">{boek.prices.softcover}</span>
                            </span>
                        </div>
                    </div>

                    <div className="relative md:col-span-7">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/tel-israel/Tel-Israel_stripboek.png"
                            alt="Voorkant van het stripboek Tel Israël"
                            data-pointer-parallax data-parallax-depth="0.02" data-parallax-channel="slow" data-parallax-tilt="1"
                            className="relative mx-auto w-full max-w-xl drop-shadow-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* Vaste navigatie bovenaan, boven de site-header */}
            <nav className="fixed inset-x-0 top-0 z-[60] h-16 border-b border-white/10 bg-tel-night/85 text-white backdrop-blur-md">
                <div className="tel-wrap flex h-full items-center justify-between gap-6">
                    <a href="#" className="font-heading text-2xl leading-none tracking-tight">
                        Tel Israël
                    </a>
                    <div className="hidden items-center gap-7 text-sm md:flex">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="group relative py-2 text-white/75 transition-colors hover:text-white">
                                {link.label}
                                <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-tel-orange transition-transform duration-300 group-hover:scale-x-100" />
                            </a>
                        ))}
                    </div>
                    <a href="#bestellen" className="rounded-full bg-tel-orange px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-tel-orange-700">
                        Bestel
                    </a>
                </div>
            </nav>

            {/* Over het boek — lead-tekst + voordelen-grid (Nivona: Benefits you'll love) */}
            <section id="over-het-boek" className="scroll-mt-24 relative z-20 bg-white pt-24 pb-0">
                <div className="tel-wrap grid gap-12 md:grid-cols-12">
                <div className="md:col-span-4">
                    <p data-scroll-animate data-toggle-actions="play none none none" data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>Over het boek</p>
                    <h2 data-scroll-animate data-toggle-actions="play none none none" data-split="words" data-split-mask="true" className="mt-4 font-heading text-3xl font-semibold leading-tight md:text-4xl">
                        Een reis door het land en door de tijd.
                    </h2>
                </div>
                <div className="flex flex-col gap-10 md:col-span-8">
                    <p data-scroll-animate data-toggle-actions="play none none none" data-split="lines" data-split-mask="true" data-duration="0.9" data-stagger="0.12" data-ease="power3.out" className="text-xl leading-relaxed text-tel-night">{boek.intro}</p>
                    <p data-scroll-animate data-toggle-actions="play none none none" data-blur-from="6px" data-translate-y="24px" data-duration="0.9" className="leading-relaxed text-tel-grey-700">{boek.body}</p>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {boek.benefits.map((item, i) => (
                            <div key={item.title} data-scroll-animate data-toggle-actions="play none none none" data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay={`${i * 120}ms`}>
                                <div className={`flex h-full min-h-60 flex-col items-center gap-3 rounded-3xl p-7 text-center transition duration-300 hover:-translate-y-1 hover:-rotate-1 ${benefitStyles[i % benefitStyles.length]}`}>
                                    <span className="font-heading text-6xl leading-none opacity-80">{String(i + 1).padStart(2, "0")}</span>
                                    <h3 className="mt-auto font-heading text-2xl font-semibold leading-tight">{item.title}</h3>
                                    <p className="text-sm leading-relaxed opacity-90">{item.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <figure data-scroll-animate data-toggle-actions="play none none none" data-blur-from="6px" data-translate-y="24px" data-duration="0.9" className="-mb-[1vw] col-span-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/tel-israel/personages.webp" alt="Julia, Noa, Aron en Frank met hun gids David Horowitz" loading="lazy" className="mx-auto w-full max-w-4xl" style={{ filter: "drop-shadow(11px 16px 10px var(--color-tel-grey))" }} />
                </figure>
            </div>
            </section>

            {/* Video's — slider met de video en de delen (Companial-stijl: slider met pijlen) */}
            <section id="videos" className="relative z-10 scroll-mt-24 bg-tel-grey py-24">
                <div className="tel-wrap">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>Video&apos;s</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        Zie het verhaal in beweging
                    </h2>
                </div>
                <div className="mt-12">
                    <VideoSlider
                        slides={[
                            {
                                kind: "vimeo",
                                vimeoId: boek.video.vimeoId,
                                poster: "/tel-israel/Tekening_bg3.jpg",
                                eyebrow: "Deel 1",
                                headline: "Van idee tot stripboek",
                                caption: "Het begin van het verhaal, in de video.",
                            },
                            ...boek.parts.map((part, i) => ({
                                kind: "link" as const,
                                href: part.href,
                                poster: part.image,
                                eyebrow: `Deel ${i + 2}`,
                                headline: `Het verhaal, deel ${i + 2}`,
                                caption: "Bekijk deze video op Facebook.",
                            })),
                        ]}
                    />
                </div>
            </section>

            {/* Recensies — titel en slider in dezelfde donkerblauwe band */}
            <section id="recensies" className="relative z-10 scroll-mt-24 bg-tel-deep py-24 text-white">
                <div className="tel-wrap flex flex-col gap-3">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={labelDark}>Recensies</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-semibold md:text-4xl">
                        Wat anderen ervan vinden
                    </h2>
                </div>
                <div className="mt-12">
                    <ReviewSlider reviews={boek.reviews} />
                </div>
            </section>

            {/* Voorbeelden — pagina's in een grid (Avenor: kaarten met foto's) */}
            <section id="voorbeelden" className="relative z-10 scroll-mt-24 bg-white py-24">
                <div className="tel-wrap text-center">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>Voorbeelden</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        Een kijkje in het boek
                    </h2>
                    <div data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" className="mt-12 flex justify-center">
                        <StackedCards
                            items={boek.examples.map((ex, i) => ({
                                id: `pagina-${i + 1}`,
                                src: ex.full,
                                alt: `Pagina ${i + 1} uit Tel Israël`,
                            }))}
                        />
                    </div>
                </div>
            </section>

            {/* Specificaties — tabel (Nivona: Technical Specifications) */}
            <section id="specificaties" className="relative z-10 scroll-mt-24 bg-tel-night py-24 text-white">
                <div className="tel-wrap grid gap-12 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={labelDark}>Alles op een rij</p>
                        <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-4 font-heading text-3xl font-semibold md:text-4xl">
                            Wat je moet weten
                        </h2>
                    </div>
                    <dl className="divide-y divide-white/15 md:col-span-8">
                        {boek.specs.map((spec, i) => (
                            <div key={spec.label} data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay={`${i * 60}ms`} className="flex items-baseline justify-between gap-6 py-4">
                                <dt className="text-white/70">{spec.label}</dt>
                                <dd className="font-semibold">{spec.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Bestellen — productkaarten (Nivona: product met prijs en knop) */}
            <section id="bestellen" className="relative z-10 scroll-mt-24 bg-tel-grey py-24">
                <div className="tel-wrap">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>Bestellen</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        Kies je editie
                    </h2>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        <div data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay="0ms" className="flex flex-col gap-6 rounded-2xl bg-white p-8">
                            <div className="flex items-center justify-between">
                                <p className="font-heading text-xl font-semibold">Hardcover</p>
                                <span className="rounded-full bg-tel-grey px-3 py-1 text-xs font-semibold">Vanaf</span>
                            </div>
                            <p className="font-heading text-5xl font-semibold text-tel-blue">{boek.prices.hardcover}</p>
                            <p className="text-sm text-tel-grey-700">{boek.prices.shipping}</p>
                            <a href={boek.orderChannels.bol} target="_blank" rel="noopener noreferrer" className={`${btnDark} mt-auto w-fit`}>
                                Bestel via bol.com
                            </a>
                        </div>
                        <div data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay="120ms" className="flex flex-col gap-6 rounded-2xl bg-white p-8">
                            <div className="flex items-center justify-between">
                                <p className="font-heading text-xl font-semibold">Softcover</p>
                                <span className="rounded-full bg-tel-grey px-3 py-1 text-xs font-semibold">Vanaf</span>
                            </div>
                            <p className="font-heading text-5xl font-semibold text-tel-blue">{boek.prices.softcover}</p>
                            <p className="text-sm text-tel-grey-700">{boek.prices.shipping}</p>
                            <span className="mt-auto text-sm text-tel-grey-700">Ook verkrijgbaar bij uw boekhandel</span>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href={boek.orderChannels.bol} target="_blank" rel="noopener noreferrer" className={btnOrange}>
                            Bol.com
                        </a>
                        <span className={btnGhost}>Bij uw boekhandel</span>
                    </div>
                </div>
            </section>

            {/* Contact — minimaal, met reis-blok (Nivona: rustige footer-zone) */}
            <section id="contact" className="scroll-mt-24 relative z-10 bg-white">
                <div className="tel-wrap grid gap-10 py-24 md:grid-cols-2 md:items-center">
                <div className="flex flex-col gap-4">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>Contact</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-semibold md:text-4xl">
                        Heeft u vragen? Neem contact op.
                    </h2>
                    {(boek.contact.email || boek.contact.phone) && (
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            {boek.contact.email && (
                                <a href={mail(boek.contact.mailSubject)} className={btnDark}>
                                    Stuur een e-mail
                                </a>
                            )}
                            {boek.contact.phone && (
                                <a href={boek.contact.phoneHref} className="font-semibold text-tel-blue hover:underline">
                                    {boek.contact.phone}
                                </a>
                            )}
                        </div>
                    )}
                </div>
                </div>

                <a
                    href={boek.travel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9"
                    className="group relative flex min-h-[28rem] w-full flex-col justify-end overflow-hidden text-white md:min-h-[34rem]"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/tel-israel/travel.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-tel-night/90 via-tel-night/40 to-transparent" aria-hidden />
                    <div className="tel-wrap relative flex flex-col items-start gap-5 pb-16 pt-32">
                        <p className="font-heading text-3xl font-semibold md:text-5xl">Kijk ook eens op: {boek.travel.name}</p>
                        <span className="w-fit rounded-full bg-tel-orange px-5 py-2.5 text-sm font-semibold">Bezoek de website →</span>
                    </div>
                </a>
            </section>
        </main>
    );
}
