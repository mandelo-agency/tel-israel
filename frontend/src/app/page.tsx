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

const btnPrimary =
    "rounded-full bg-tel-orange px-6 py-3 font-semibold text-white transition-colors hover:bg-tel-orange-700";
const btnOutline = "rounded-full border-2 border-white/80 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-tel-night";

export default function HomePage() {
    return (
        <main data-bg="#ffffff" className="bg-white text-tel-night">
            {/* Hero */}
            <section className="relative overflow-hidden bg-tel-deep text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/tel-israel/Tekening_bg.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
                <div className="relative container mx-auto grid items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
                    <div className="flex flex-col gap-6">
                        <h1
                            data-on-enter
                            data-split="lines"
                            data-split-mask="true"
                            data-duration="0.9"
                            className="font-heading text-6xl font-extrabold uppercase leading-none tracking-tight md:text-8xl"
                        >
                            {boek.title}
                        </h1>
                        <p className="max-w-md text-2xl font-semibold text-tel-blue">{boek.subtitle}</p>

                        <div className="w-fit rounded-2xl bg-tel-red px-6 py-5 shadow-xl">
                            <p className="font-heading text-3xl font-bold">{boek.scholenactie.label}!</p>
                            <p className="text-lg">
                                nu slechts <span className="font-bold">{boek.scholenactie.price}</span>
                            </p>
                            <a href="#bestellen" data-magnetic data-magnetic-strength="0.3" className={`${btnPrimary} mt-3 inline-block`}>
                                Bestel nu
                            </a>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <a href="#bestellen" data-magnetic data-magnetic-strength="0.4" className={btnPrimary}>
                                Bestel het boek
                            </a>
                            <a href="#voorbeelden" data-magnetic data-magnetic-strength="0.4" className={btnOutline}>
                                Bekijk voorbeelden
                            </a>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-sm md:mx-0 md:ml-auto md:mr-10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/tel-israel/Tel-Israel_stripboek.png"
                            alt="Voorkant van het stripboek Tel Israël"
                            className="relative w-full rotate-6 drop-shadow-2xl transition-transform duration-500 hover:rotate-3"
                        />
                    </div>
                </div>
            </section>

            {/* Over het boek */}
            <section id="over-het-boek" className="container mx-auto px-6 py-20">
                <div className="grid gap-12 md:grid-cols-2">
                    <div className="flex flex-col gap-6">
                        <p className="text-sm font-bold uppercase tracking-widest text-tel-blue">Over het boek</p>
                        <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-bold leading-tight text-tel-night md:text-4xl">
                            {boek.intro}
                        </h2>
                        <p className="leading-relaxed text-tel-grey-700">{boek.body}</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className="overflow-hidden rounded-2xl bg-tel-night shadow-xl">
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
                        <div className="grid grid-cols-2 gap-4">
                            {boek.parts.map((part) => (
                                <a key={part.href} href={part.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={part.image} alt={part.label} className="aspect-square w-full rounded-xl object-cover transition-transform group-hover:-translate-y-1" />
                                    <span className="font-semibold text-tel-blue group-hover:underline">{part.label} →</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Recensies */}
            <section id="recensies" className="bg-tel-deep py-20 text-white">
                <div className="container mx-auto px-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-tel-blue">Recensies</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-bold md:text-4xl">
                        Wat anderen ervan vinden
                    </h2>
                </div>
                <div className="mt-10">
                    <ReviewSlider reviews={boek.reviews} />
                </div>
            </section>

            {/* Voorbeelden */}
            <section id="voorbeelden" className="bg-tel-night py-20 text-white">
                <div className="container mx-auto px-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-tel-orange">Voorbeelden</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-bold md:text-4xl">
                        Een kijkje in het boek
                    </h2>
                    <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                        {boek.examples.map((ex) => (
                            <a key={ex.full} href={ex.full} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-xl bg-white">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={ex.thumb} alt="Pagina uit Tel Israël" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bestellen */}
            <section id="bestellen" className="bg-tel-grey py-20">
                <div className="container mx-auto px-6">
                    <p className="text-sm font-bold uppercase tracking-widest text-tel-blue">Bestellen</p>
                    <h2 data-scroll-animate data-split="words" data-split-mask="true" className="mt-3 font-heading text-3xl font-bold text-tel-night md:text-4xl">
                        Kies je editie
                    </h2>

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
                            <p className="text-sm font-bold uppercase tracking-widest text-tel-grey-700">Hardcover</p>
                            <p className="font-heading text-5xl font-bold text-tel-blue">{boek.prices.hardcover}</p>
                            <p className="text-sm text-tel-grey-700">{boek.prices.shipping}</p>
                        </div>
                        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
                            <p className="text-sm font-bold uppercase tracking-widest text-tel-grey-700">Softcover</p>
                            <p className="font-heading text-5xl font-bold text-tel-blue">{boek.prices.softcover}</p>
                            <p className="text-sm text-tel-grey-700">{boek.prices.shipping}</p>
                        </div>
                        <div className="flex flex-col gap-4 rounded-2xl bg-tel-red p-8 text-white shadow-sm">
                            <p className="text-sm font-bold uppercase tracking-widest">{boek.scholenactie.label}</p>
                            <p className="font-heading text-5xl font-bold">{boek.scholenactie.price}</p>
                            <p className="text-sm text-white/90">Voor scholen.</p>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        {boek.contact.email && (
                            <a href={mail(boek.contact.mailSubject)} className={btnPrimary}>
                                Stuur email
                            </a>
                        )}
                        <a href={boek.orderChannels.bol} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                            Bol.com
                        </a>
                        <span className="rounded-full bg-white px-6 py-3 font-semibold text-tel-night">Bij uw boekhandel</span>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="container mx-auto px-6 py-20">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="flex flex-col gap-4">
                        <p className="text-sm font-bold uppercase tracking-widest text-tel-blue">Contact</p>
                        <h2 data-scroll-animate data-split="words" data-split-mask="true" className="font-heading text-3xl font-bold text-tel-night md:text-4xl">
                            Heeft u vragen? Neem contact op.
                        </h2>
                        {(boek.contact.email || boek.contact.phone) && (
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                {boek.contact.email && (
                                    <a href={mail(boek.contact.mailSubject)} className={btnPrimary}>
                                        Stuur een email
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
                        className="group relative flex min-h-64 flex-col justify-end gap-4 overflow-hidden rounded-2xl p-8 text-white"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/tel-israel/travel.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-tel-night/90 via-tel-night/40 to-transparent" aria-hidden />
                        <p className="relative font-heading text-2xl font-bold">Kijk ook eens op: {boek.travel.name}</p>
                        <span className="relative w-fit rounded-full bg-tel-orange px-5 py-2.5 font-semibold">Bezoek de website →</span>
                    </a>
                </div>
            </section>
        </main>
    );
}
