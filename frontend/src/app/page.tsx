import type { Metadata } from "next";
import { boek } from "@/content/tel-israel-boek";
import { ReviewSlider } from "@/components/tel-israel/ReviewSlider";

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

const eyebrow = "text-xs font-semibold uppercase tracking-[0.2em] text-tel-blue";

export default function HomePage() {
    return (
        <main data-bg="#ffffff" className="bg-white text-tel-night">
            {/* Hero — lichtgrijs, grote typografie, product in beeld (Nivona) */}
            <section className="relative overflow-hidden bg-tel-grey">
                <div className="container mx-auto grid min-h-[88svh] items-center gap-10 px-6 py-20 md:grid-cols-12 md:py-24">
                    <div className="flex flex-col gap-6 md:col-span-5">
                        <span className="w-fit rounded-sm border border-tel-night/30 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-widest">
                            Scholenactie
                        </span>
                        <h1
                            data-on-enter
                            data-split="lines"
                            data-split-mask="true"
                            data-duration="0.9"
                            className="font-heading text-6xl font-semibold leading-[0.95] tracking-tight md:text-8xl"
                        >
                            {boek.title}
                        </h1>
                        <p className="max-w-sm text-lg leading-relaxed text-tel-grey-700">{boek.subtitle}. Een stripboek voor jongeren, door Danker Jan Oreel en André Diepenbroek.</p>
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <a href="#bestellen" data-magnetic data-magnetic-strength="0.3" className={btnDark}>
                                Bestel het boek
                            </a>
                            <span className="text-sm text-tel-grey-700">
                                vanaf <span className="font-semibold text-tel-night">{boek.prices.softcover}</span>
                            </span>
                        </div>
                    </div>

                    <div className="relative md:col-span-7">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/tel-israel/Tel-Israel_stripboek.png"
                            alt="Voorkant van het stripboek Tel Israël"
                            className="relative mx-auto w-full max-w-xl drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* Onderbalk met snelle links (Nivona: Features · Reviews · Specs) */}
                <nav className="border-t border-tel-night/10 bg-white/60 backdrop-blur">
                    <div className="container mx-auto flex flex-wrap gap-x-8 gap-y-2 px-6 py-4 text-sm text-tel-grey-700">
                        <a href="#over-het-boek" className="hover:text-tel-night">Over het boek</a>
                        <a href="#recensies" className="hover:text-tel-night">Recensies</a>
                        <a href="#voorbeelden" className="hover:text-tel-night">Voorbeelden</a>
                        <a href="#specificaties" className="hover:text-tel-night">Specificaties</a>
                        <a href="#bestellen" className="hover:text-tel-night">Bestellen</a>
                        <a href="#contact" className="hover:text-tel-night">Contact</a>
                    </div>
                </nav>
            </section>

            {/* Over het boek — lead-tekst + voordelen-grid (Nivona: Benefits you'll love) */}
            <section id="over-het-boek" className="container mx-auto grid gap-12 px-6 py-24 md:grid-cols-12">
                <div className="md:col-span-4">
                    <p className={eyebrow}>Over het boek</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-4 font-heading text-3xl font-semibold leading-tight md:text-4xl">
                        Een reis door het land en door de tijd.
                    </h2>
                </div>
                <div className="flex flex-col gap-10 md:col-span-8">
                    <p className="text-xl leading-relaxed text-tel-night">{boek.intro}</p>
                    <p className="leading-relaxed text-tel-grey-700">{boek.body}</p>
                    <div className="grid gap-px overflow-hidden rounded-2xl bg-tel-night/10 sm:grid-cols-2">
                        {boek.benefits.map((item) => (
                            <div key={item.title} className="flex flex-col gap-3 bg-white p-7">
                                <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                                <p className="text-sm leading-relaxed text-tel-grey-700">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video + delen — media-blok (Avenor: foto's met kaders) */}
            <section className="bg-tel-grey py-24">
                <div className="container mx-auto grid gap-8 px-6 md:grid-cols-12">
                    <div className="overflow-hidden rounded-2xl bg-tel-night shadow-xl md:col-span-8">
                        <div className="relative aspect-video w-full">
                            <iframe
                                className="absolute inset-0 h-full w-full"
                                src={`https://player.vimeo.com/video/${boek.video.vimeoId}`}
                                title={boek.video.caption}
                                allow="autoplay; fullscreen; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                        <p className="px-5 py-3 text-sm text-white/80">{boek.video.caption}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-6 md:col-span-4 md:grid-cols-1">
                        {boek.parts.map((part) => (
                            <a key={part.href} href={part.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={part.image} alt={part.label} className="aspect-video w-full rounded-xl object-cover transition-transform group-hover:-translate-y-1" />
                                <span className="text-sm font-semibold text-tel-blue group-hover:underline">{part.label} →</span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Recensies — slider (Nivona: slider met pijlen) */}
            <section id="recensies" className="container mx-auto px-6 py-24">
                <div className="flex flex-col gap-3">
                    <p className={eyebrow}>Recensies</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-semibold md:text-4xl">
                        Wat anderen ervan vinden
                    </h2>
                </div>
                <div className="-mx-6 mt-12 bg-tel-deep py-16">
                    <ReviewSlider reviews={boek.reviews} />
                </div>
            </section>

            {/* Voorbeelden — pagina's in een grid (Avenor: kaarten met foto's) */}
            <section id="voorbeelden" className="bg-white py-24">
                <div className="container mx-auto px-6">
                    <p className={eyebrow}>Voorbeelden</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        Een kijkje in het boek
                    </h2>
                    <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
                        {boek.examples.map((ex) => (
                            <a key={ex.full} href={ex.full} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-xl bg-tel-grey">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={ex.thumb} alt="Pagina uit Tel Israël" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specificaties — tabel (Nivona: Technical Specifications) */}
            <section id="specificaties" className="bg-tel-night py-24 text-white">
                <div className="container mx-auto grid gap-12 px-6 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tel-orange">Alles op een rij</p>
                        <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-4 font-heading text-3xl font-semibold md:text-4xl">
                            Wat je moet weten
                        </h2>
                    </div>
                    <dl className="divide-y divide-white/15 md:col-span-8">
                        {boek.specs.map((spec) => (
                            <div key={spec.label} className="flex items-baseline justify-between gap-6 py-4">
                                <dt className="text-white/70">{spec.label}</dt>
                                <dd className="font-semibold">{spec.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Bestellen — productkaarten (Nivona: product met prijs en knop) */}
            <section id="bestellen" className="bg-tel-grey py-24">
                <div className="container mx-auto px-6">
                    <p className={eyebrow}>Bestellen</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-semibold md:text-4xl">
                        Kies je editie
                    </h2>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        <div className="flex flex-col gap-6 rounded-2xl bg-white p-8">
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
                        <div className="flex flex-col gap-6 rounded-2xl bg-white p-8">
                            <div className="flex items-center justify-between">
                                <p className="font-heading text-xl font-semibold">Softcover</p>
                                <span className="rounded-full bg-tel-grey px-3 py-1 text-xs font-semibold">Vanaf</span>
                            </div>
                            <p className="font-heading text-5xl font-semibold text-tel-blue">{boek.prices.softcover}</p>
                            <p className="text-sm text-tel-grey-700">{boek.prices.shipping}</p>
                            <span className="mt-auto text-sm text-tel-grey-700">Ook verkrijgbaar bij uw boekhandel</span>
                        </div>
                        <div className="flex flex-col gap-6 rounded-2xl bg-tel-red p-8 text-white">
                            <div className="flex items-center justify-between">
                                <p className="font-heading text-xl font-semibold">{boek.scholenactie.label}</p>
                                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">Scholen</span>
                            </div>
                            <p className="font-heading text-5xl font-semibold">{boek.scholenactie.price}</p>
                            <p className="text-sm text-white/90">Voor scholen, per boek.</p>
                            {boek.contact.email ? (
                                <a href={mail(boek.contact.mailSubject)} className={`${btnOrange} mt-auto w-fit`}>
                                    Stuur een e-mail
                                </a>
                            ) : (
                                <span className="mt-auto text-sm text-white/90">Neem contact op voor bestelling.</span>
                            )}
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
            <section id="contact" className="container mx-auto grid gap-10 px-6 py-24 md:grid-cols-2 md:items-center">
                <div className="flex flex-col gap-4">
                    <p className={eyebrow}>Contact</p>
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

                <a
                    href={boek.travel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex min-h-72 flex-col justify-end gap-4 overflow-hidden rounded-2xl p-8 text-white"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/tel-israel/travel.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-tel-night/90 via-tel-night/40 to-transparent" aria-hidden />
                    <p className="relative font-heading text-2xl font-semibold">Kijk ook eens op: {boek.travel.name}</p>
                    <span className="relative w-fit rounded-full bg-tel-orange px-5 py-2.5 text-sm font-semibold">Bezoek de website →</span>
                </a>
            </section>
        </main>
    );
}
