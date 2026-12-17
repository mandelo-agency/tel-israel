import type { Metadata } from "next";
import { boek } from "@/content/tel-israel-boek";

export const metadata: Metadata = {
    title: "Tel Israël — Het verhaal van de Joodse staat",
    description: boek.intro,
    openGraph: {
        title: "Tel Israël — Het verhaal van de Joodse staat",
        description: boek.intro,
        images: ["/tel-israel/thumbnail_1.jpg"],
    },
};

const mail = (subject: string) => `mailto:${boek.contact.email}?subject=${encodeURIComponent(subject)}`;

export default function HomePage() {
    return (
        <main data-bg="#ffffff" className="bg-white text-navy">
            {/* Hero */}
            <section className="relative overflow-hidden bg-forest text-white">
                <div className="container mx-auto grid items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
                    <div className="flex flex-col gap-6">
                        <span className="w-fit rounded-full bg-sun px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-navy">
                            {boek.scholenactie.label} · nu slechts {boek.scholenactie.price}
                        </span>
                        <h1 className="font-heading text-6xl font-bold leading-none tracking-tight md:text-8xl">{boek.title}</h1>
                        <p className="max-w-md text-xl text-white/80">{boek.subtitle}</p>
                        <div className="flex flex-wrap gap-3 pt-2">
                            <a href="#bestellen" className="rounded-full bg-green px-6 py-3 font-semibold text-navy transition-colors hover:bg-green-700 hover:text-white">
                                Bestel het boek
                            </a>
                            <a href="#voorbeelden" className="rounded-full border border-white/30 px-6 py-3 font-medium text-white transition-colors hover:border-white">
                                Bekijk voorbeelden
                            </a>
                        </div>
                    </div>
                    <div className="relative mx-auto w-full max-w-sm -rotate-3 md:mx-0 md:ml-auto md:mr-10">
                        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-sun" aria-hidden />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/tel-israel/thumbnail_1.jpg" alt="Voorbeeldpagina uit Tel Israël" className="relative w-full rounded-2xl shadow-2xl" />
                    </div>
                </div>
            </section>

            {/* Over het boek */}
            <section id="over-het-boek" className="container mx-auto px-6 py-20">
                <div className="grid gap-12 md:grid-cols-2">
                    <div className="flex flex-col gap-6">
                        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Over het boek</p>
                        <h2 className="font-heading text-3xl font-bold leading-tight md:text-4xl">{boek.intro}</h2>
                        <p className="leading-relaxed text-ink-72">{boek.body}</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className="overflow-hidden rounded-2xl bg-navy shadow-xl">
                            <div className="relative aspect-video w-full">
                                <iframe
                                    className="absolute inset-0 h-full w-full"
                                    src={`https://player.vimeo.com/video/${boek.video.vimeoId}`}
                                    title={boek.video.caption}
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                            <p className="px-5 py-3 text-sm text-white/70">{boek.video.caption}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {boek.parts.map((part) => (
                                <a key={part.href} href={part.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={part.image} alt={part.label} className="aspect-square w-full rounded-xl object-cover transition-transform group-hover:-translate-y-1" />
                                    <span className="font-medium text-green-700 group-hover:underline">{part.label} →</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Recensies */}
            <section id="recensies" className="bg-navy py-20 text-white">
                <div className="container mx-auto px-6">
                    <p className="text-sm font-semibold uppercase tracking-widest text-sun">Recensies</p>
                    <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Wat anderen ervan vinden</h2>
                </div>
                <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:thin]">
                    {boek.reviews.map((review) => (
                        <figure key={review.by} className="flex w-[min(85vw,380px)] shrink-0 snap-center flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-forest-800 p-7">
                            <blockquote className="leading-relaxed text-white/90">“{review.quote}”</blockquote>
                            <figcaption className="text-sm font-semibold text-sun">— {review.by}</figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            {/* Voorbeelden */}
            <section id="voorbeelden" className="container mx-auto px-6 py-20">
                <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Voorbeelden</p>
                <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Een kijkje in het boek</h2>
                <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                    {boek.examples.map((ex) => (
                        <a key={ex.full} href={ex.full} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-xl bg-grey-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={ex.thumb} alt="Pagina uit Tel Israël" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        </a>
                    ))}
                </div>
            </section>

            {/* Bestellen */}
            <section id="bestellen" className="bg-grey-50 py-20">
                <div className="container mx-auto px-6">
                    <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Bestellen</p>
                    <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Kies je editie</h2>

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
                            <p className="text-sm font-semibold uppercase tracking-widest text-ink-56">Hardcover</p>
                            <p className="font-heading text-5xl font-bold">{boek.prices.hardcover}</p>
                            <p className="text-sm text-ink-56">{boek.prices.shipping}</p>
                        </div>
                        <div className="flex flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
                            <p className="text-sm font-semibold uppercase tracking-widest text-ink-56">Softcover</p>
                            <p className="font-heading text-5xl font-bold">{boek.prices.softcover}</p>
                            <p className="text-sm text-ink-56">{boek.prices.shipping}</p>
                        </div>
                        <div className="flex flex-col gap-4 rounded-2xl bg-forest p-8 text-white shadow-sm">
                            <p className="text-sm font-semibold uppercase tracking-widest text-sun">{boek.scholenactie.label}</p>
                            <p className="font-heading text-5xl font-bold">{boek.scholenactie.price}</p>
                            <p className="text-sm text-white/70">Voor scholen.</p>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        {boek.contact.email && (
                            <a href={mail(boek.contact.mailSubject)} className="rounded-full bg-green px-6 py-3 font-semibold text-navy transition-colors hover:bg-green-700 hover:text-white">
                                Bestel per e-mail
                            </a>
                        )}
                        <a
                            href={boek.orderChannels.bol}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-navy/20 px-6 py-3 font-medium transition-colors hover:border-navy"
                        >
                            Bol.com
                        </a>
                        <span className="rounded-full border border-navy/20 px-6 py-3 font-medium text-ink-56">Bij uw boekhandel</span>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="container mx-auto px-6 py-20">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="flex flex-col gap-4">
                        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Contact</p>
                        <h2 className="font-heading text-3xl font-bold md:text-4xl">Heeft u vragen? Neem contact op.</h2>
                        {(boek.contact.email || boek.contact.phone) && (
                            <div className="flex flex-wrap gap-3 pt-2">
                                {boek.contact.email && (
                                    <a href={mail(boek.contact.mailSubject)} className="rounded-full bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-forest">
                                        Stuur een e-mail
                                    </a>
                                )}
                                {boek.contact.phone && (
                                    <a href={boek.contact.phoneHref} className="rounded-full border border-navy/20 px-6 py-3 font-medium transition-colors hover:border-navy">
                                        {boek.contact.phone}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                    <a href={boek.travel.href} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-2 rounded-2xl bg-grey-50 p-8 transition-colors hover:bg-grey-100">
                        <p className="text-sm text-ink-56">Kijk ook eens op</p>
                        <p className="font-heading text-2xl font-bold">{boek.travel.name} →</p>
                    </a>
                </div>
            </section>
        </main>
    );
}
