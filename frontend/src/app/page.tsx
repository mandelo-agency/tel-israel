import type { Metadata } from "next";
import { OrderForm } from "@/components/tel-israel/OrderForm";
import { landingFallback, type LandingVideo } from "@/content/tel-israel-boek";
import { ReviewSlider } from "@/components/tel-israel/ReviewSlider";
import { VideoSlider, type VideoSlide } from "@/components/tel-israel/VideoSlider";
import { StackedCards } from "@/components/tel-israel/StackedCards";
import { formatEuro } from "@/lib/order-schema";
import { getLanding } from "@/lib/tel-israel-landing";

// Titel, beschrijving en beeld komen uit Strapi; zonder Strapi de repo-tekst.
export async function generateMetadata(): Promise<Metadata> {
    const content = (await getLanding()) ?? landingFallback;
    const title = `${content.title} — ${content.subtitle}`;
    const description = content.metaDescription || content.intro;
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            images: [content.heroImage],
        },
    };
}

const mail = (to: string, subject: string) => `mailto:${to}?subject=${encodeURIComponent(subject)}`;

// Video uit Strapi naar een slide: met een Vimeo-ID speelt hij in de pagina, anders is het een Facebook-link.
const toSlide = (video: LandingVideo): VideoSlide =>
    video.vimeoId
        ? { kind: "vimeo", vimeoId: video.vimeoId, poster: video.poster, eyebrow: video.eyebrow, headline: video.headline, caption: video.caption }
        : { kind: "link", href: video.facebookUrl ?? "", poster: video.poster, eyebrow: video.eyebrow, headline: video.headline, caption: video.caption };

// Button styles: pill, black-on-light (Nivona), orange accent (telisrael).
const btnDark = "inline-flex items-center gap-2 rounded-full bg-tel-night px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-tel-deep";
const btnOrange = "inline-flex items-center gap-2 rounded-full bg-tel-orange px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-tel-orange-700";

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

export default async function HomePage() {
    const content = (await getLanding()) ?? landingFallback;
    const priceRows = [
        { label: "Hardcover", value: formatEuro(content.prices.hardcover) },
        { label: "Softcover", value: formatEuro(content.prices.softcover) },
        { label: "Verzendkosten", value: formatEuro(content.prices.shipping) },
    ];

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
                            {content.title}
                        </h1>
                        <p data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay="250ms" className="max-w-sm text-lg leading-relaxed text-white/85">{content.subtitle}. {content.heroText}</p>
                        <div data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" data-delay="450ms" className="flex flex-wrap items-center gap-4 pt-2">
                            <a href="#bestellen" data-magnetic data-magnetic-strength="0.3" className={btnOrange}>
                                {content.heroButtonLabel}
                            </a>
                            <span className="text-sm text-white/85">
                                vanaf <span className="font-semibold text-white">{formatEuro(content.prices.softcover)}</span>
                            </span>
                        </div>
                    </div>

                    <div className="relative md:col-span-7">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={content.heroImage}
                            alt="Voorkant van het stripboek Tel Israël"
                            data-pointer-parallax data-parallax-depth="0.02" data-parallax-channel="slow" data-parallax-tilt="1"
                            className="relative mx-auto w-full max-w-xl drop-shadow-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* Vaste navigatie bovenaan, boven de site-header */}
            <nav className="fixed inset-x-0 top-0 z-[60] h-16 border-b border-white/10 bg-tel-night text-white">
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
                    <p data-scroll-animate data-toggle-actions="play none none none" data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>{content.overviewHeading.eyebrow}</p>
                    <h2 data-scroll-animate data-toggle-actions="play none none none" data-split="words" data-split-mask="true" className="mt-4 font-heading text-3xl font-semibold leading-tight md:text-4xl">
                        {content.overviewHeading.heading}
                    </h2>
                </div>
                <div className="flex flex-col gap-10 md:col-span-8">
                    <p data-scroll-animate data-toggle-actions="play none none none" data-split="lines" data-split-mask="true" data-duration="0.9" data-stagger="0.12" data-ease="power3.out" className="text-xl leading-relaxed text-tel-night">{content.intro}</p>
                    <p data-scroll-animate data-toggle-actions="play none none none" data-blur-from="6px" data-translate-y="24px" data-duration="0.9" className="leading-relaxed text-tel-grey-700">{content.body}</p>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {content.benefits.map((item, i) => (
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
                    <img src={content.figureImage} alt="Julia, Noa, Aron en Frank met hun gids David Horowitz" loading="lazy" className="mx-auto w-full max-w-4xl" style={{ filter: "drop-shadow(11px 16px 10px var(--color-tel-grey))" }} />
                </figure>
            </div>
            </section>

            {/* Video's — slider met de video en de delen (Companial-stijl: slider met pijlen) */}
            <section id="videos" className="overflow-x-clip relative z-10 scroll-mt-24 bg-tel-grey py-24">
                <div className="tel-wrap">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>{content.videosHeading.eyebrow}</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        {content.videosHeading.heading}
                    </h2>
                </div>
                <div className="mt-12">
                    <VideoSlider slides={content.videos.map(toSlide)} />
                </div>
            </section>

            {/* Recensies — titel en slider in dezelfde donkerblauwe band */}
            <section id="recensies" className="overflow-x-clip relative z-10 scroll-mt-24 bg-tel-deep py-24 text-white">
                <div className="tel-wrap flex flex-col gap-3">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={labelDark}>{content.reviewsHeading.eyebrow}</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-semibold md:text-4xl">
                        {content.reviewsHeading.heading}
                    </h2>
                </div>
                <div className="mt-12">
                    <ReviewSlider reviews={content.reviews} image={content.heroImage} />
                </div>
            </section>

            {/* Voorbeelden — pagina's in een grid (Avenor: kaarten met foto's) */}
            <section id="voorbeelden" className="relative z-10 scroll-mt-24 bg-white py-24">
                <div className="tel-wrap text-center">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>{content.examplesHeading.eyebrow}</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        {content.examplesHeading.heading}
                    </h2>
                    <div data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9" className="mt-12 flex justify-center">
                        <StackedCards
                            items={content.examples.map((ex, i) => ({
                                id: `pagina-${i + 1}`,
                                src: ex.image,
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
                        <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={labelDark}>{content.specsHeading.eyebrow}</p>
                        <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-4 font-heading text-3xl font-semibold md:text-4xl">
                            {content.specsHeading.heading}
                        </h2>
                    </div>
                    <dl className="divide-y divide-white/15 md:col-span-8">
                        {[...content.specs, ...priceRows].map((spec, i) => (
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
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>{content.orderHeading.eyebrow}</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        {content.orderHeading.heading}
                    </h2>

                    <div className="mt-12">
                        <OrderForm prices={content.prices} coverImage={content.coverImage} />
                    </div>
                </div>
            </section>

            {/* Contact — minimaal, met reis-blok (Nivona: rustige footer-zone) */}
            <section id="contact" className="scroll-mt-24 relative z-10 bg-white">
                <div className="tel-wrap grid gap-10 py-24 md:grid-cols-2 md:items-center">
                <div className="flex flex-col gap-4">
                    <p data-scroll-animate data-blur-from="4px" data-translate-y="12px" data-duration="0.7" className={eyebrow}>{content.contact.heading.eyebrow}</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-semibold md:text-4xl">
                        {content.contact.heading.heading}
                    </h2>
                    {(content.contact.email || content.contact.phone) && (
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            {content.contact.email && (
                                <a href={mail(content.contact.email, "Tel Israel Stripboek")} className={btnDark}>
                                    Stuur een e-mail
                                </a>
                            )}
                            {content.contact.phone && (
                                <a href={`tel:${content.contact.phone.replace(/\s+/g, "")}`} className="font-semibold text-tel-blue hover:underline">
                                    {content.contact.phone}
                                </a>
                            )}
                        </div>
                    )}
                </div>
                </div>

                <div
                    data-scroll-animate data-blur-from="6px" data-translate-y="24px" data-duration="0.9"
                    className="relative isolate w-full overflow-hidden bg-gradient-to-r from-tel-night via-tel-deep to-tel-blue-700 text-white"
                >
                    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-soft-light" style={{ backgroundImage: grain }} />
                    <div className="tel-wrap relative flex flex-col gap-12 py-24 md:flex-row md:items-end md:justify-between">
                        <div className="flex flex-col gap-6">
                            <span className="inline-flex w-fit items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-tel-orange">{content.cta.eyebrow}</span>
                            <h2 className="font-heading text-5xl font-semibold leading-[0.95] md:text-8xl">
                                {content.cta.title} <span className="text-tel-orange">{content.cta.highlight}</span>
                            </h2>
                            <p className="max-w-xl text-lg leading-relaxed text-white/80">{content.cta.text}</p>
                        </div>
                        <div className="flex flex-col items-start gap-5">
                            <a href="#bestellen" className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-tel-orange px-9 py-5 text-lg font-semibold text-white transition hover:bg-tel-orange-700">
                                {content.cta.buttonLabel}
                                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </a>
                            <a href={content.travel.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/70 underline-offset-4 hover:text-white hover:underline">
                                {content.travel.label}
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
