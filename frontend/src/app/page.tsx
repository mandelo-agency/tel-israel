import type { Metadata } from "next";
import "@/styles/tel-israel.css";
import { landingFallback, type LandingContent } from "@/content/tel-israel-boek";
import { getLanding } from "@/lib/tel-israel-landing";
import { formatEuro } from "@/lib/order-schema";
import { OrganismTelNav } from "@/components/organisms/TelNav/OrganismTelNav";
import { OrganismTelHero } from "@/components/organisms/TelHero/OrganismTelHero";
import { OrganismIntroText } from "@/components/organisms/IntroText/OrganismIntroText";
import { OrganismStepsSequence } from "@/components/organisms/StepsSequence/OrganismStepsSequence";
import { OrganismVideoFeature } from "@/components/organisms/VideoFeature/OrganismVideoFeature";
import { OrganismTestimonials } from "@/components/organisms/Testimonials/OrganismTestimonials";
import { OrganismPagesTrack } from "@/components/organisms/PagesTrack/OrganismPagesTrack";
import { OrganismQuoteBlock } from "@/components/organisms/QuoteBlock/OrganismQuoteBlock";
import { OrganismSpecTable } from "@/components/organisms/SpecTable/OrganismSpecTable";
import { OrganismOrderForm } from "@/components/organisms/OrderForm/OrganismOrderForm";
import { OrganismCta } from "@/components/organisms/Cta/OrganismCta";
import { OrganismContactCta } from "@/components/organisms/ContactCta/OrganismContactCta";
import { MoleculeLinkCard } from "@/components/molecules/LinkCard/MoleculeLinkCard";
import { MoleculeMarquee } from "@/components/molecules/Marquee/MoleculeMarquee";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";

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

// Gedeelde stijlen van de koppen: de pil boven een sectie, licht of donker.
const eyebrow = "tel-caption";
const eyebrowDark = "tel-caption tel-caption--dark";

const navLinks = [
    { label: "Over het boek", href: "#over-het-boek" },
    { label: "Video's", href: "#videos" },
    { label: "Recensies", href: "#recensies" },
    { label: "Voorbeelden", href: "#voorbeelden" },
    { label: "Specificaties", href: "#specificaties" },
    { label: "Bestellen", href: "#bestellen" },
    { label: "Contact", href: "#contact" },
];

// Elk van de vier voordelen krijgt een stripplaat uit het boek. Ontbreekt er een, dan het personagebeeld.
function stepsFrom(content: LandingContent) {
    return content.benefits.map((benefit, i) => ({
        title: benefit.title,
        text: benefit.text,
        image: content.examples[i]?.image ?? content.figureImage,
        alt: `Stripplaat bij: ${benefit.title}`,
    }));
}

export default async function HomePage() {
    const content = (await getLanding()) ?? landingFallback;
    // Het standpunt van de ambassadeur staat als losse quote elders op de pagina, ook in de recensies.
    const standout = content.reviews.find((review) => review.by.includes("Aviv"));

    return (
        <main data-bg="#ffffff" data-landing className="tel-landing bg-white text-tel-night">
            <OrganismTelHero
                title={content.title}
                subtitle={content.subtitle}
                text={content.heroText}
                buttonLabel={content.heroButtonLabel}
                buttonHref="#bestellen"
                priceLabel={`vanaf ${formatEuro(content.prices.softcover)}`}
                image={content.heroImage}
                imageAlt="Voorkant van het stripboek Tel Israël"
            />

            <OrganismTelNav brand="Tel Israël" links={navLinks} ctaLabel="Bestel" ctaHref="#bestellen" />

            {/* Over het boek: de intro kleurt in terwijl je scrolt, daarna de vier stappen door het verhaal. */}
            <section id="over-het-boek" className="relative z-20 scroll-mt-24 bg-white pt-24">
                <div className="tel-wrap flex flex-col items-center gap-10 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <span className={eyebrow}>{content.overviewHeading.eyebrow}</span>
                        <MoleculeSplitHeading text={content.overviewHeading.heading} accent={["door de tijd."]} className="font-heading text-3xl font-semibold leading-tight md:text-4xl" />
                    </div>
                    <MoleculeReveal as="figure" className="flex w-full justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={content.figureImage} alt="Julia, Noa, Aron en Frank met hun gids David Horowitz" loading="lazy" className="mx-auto w-full max-w-3xl" style={{ filter: "drop-shadow(11px 16px 10px var(--color-tel-grey))" }} />
                    </MoleculeReveal>
                    <div className="flex max-w-2xl flex-col items-center">
                        <OrganismIntroText text={content.intro} className="font-medium text-tel-night" />
                    </div>
                </div>

                <div className="tel-wrap mt-20">
                    <OrganismStepsSequence steps={stepsFrom(content)} />
                </div>

                <div className="tel-wrap mt-16 flex justify-center">
                    <MoleculeReveal>
                        <p className="max-w-2xl text-center leading-relaxed text-tel-grey-700">{content.body}</p>
                    </MoleculeReveal>
                </div>
            </section>

            <section id="videos" className="tel-halftone relative z-10 scroll-mt-24 overflow-x-clip bg-tel-grey py-24">
                <div className="tel-wrap flex flex-col items-center gap-3 text-center">
                    <span className={eyebrow}>{content.videosHeading.eyebrow}</span>
                    <MoleculeSplitHeading text={content.videosHeading.heading} accent={["in beweging"]} className="font-heading text-3xl font-semibold md:text-4xl" />
                </div>
                <div className="tel-wrap mt-12">
                    <OrganismVideoFeature videos={content.videos} />
                </div>
            </section>

            <section id="recensies" className="tel-halftone--light relative z-10 scroll-mt-24 overflow-x-clip bg-tel-deep py-24 text-white">
                <div className="tel-wrap flex flex-col items-center gap-3 text-center">
                    <span className={eyebrowDark}>{content.reviewsHeading.eyebrow}</span>
                    <MoleculeSplitHeading text={content.reviewsHeading.heading} className="font-heading text-3xl font-semibold md:text-4xl" />
                </div>
                <div className="mt-12">
                    <OrganismTestimonials reviews={content.reviews} />
                </div>
            </section>

            <section id="voorbeelden" className="relative z-10 scroll-mt-24 bg-white">
                <OrganismPagesTrack
                    pages={content.examples.map((example, i) => ({ image: example.image, alt: `Pagina ${i + 1} uit Tel Israël` }))}
                    header={
                        <div className="tel-wrap flex flex-col items-center gap-3 text-center">
                            <span className={eyebrow}>{content.examplesHeading.eyebrow}</span>
                            <MoleculeSplitHeading text={content.examplesHeading.heading} accent={["in het boek"]} className="font-heading text-3xl font-semibold md:text-4xl" />
                        </div>
                    }
                />
            </section>

            {standout && (
                <div className="relative z-10">
                    <OrganismQuoteBlock quote={standout.quote} by={standout.by} />
                </div>
            )}

            <section id="specificaties" className="relative z-10 scroll-mt-24 bg-tel-night py-24 text-white">
                <OrganismSpecTable
                    header={
                        <div className="flex flex-col items-center gap-4 text-center">
                            <span className={eyebrowDark}>{content.specsHeading.eyebrow}</span>
                            <MoleculeSplitHeading text={content.specsHeading.heading} className="font-heading text-3xl font-semibold md:text-4xl" />
                        </div>
                    }
                    specs={content.specs}
                    prices={content.prices}
                    coverImage={content.coverImage}
                    coverAlt="Omslag van Tel Israël, Het verhaal van de Joodse staat"
                    orderHref="#bestellen"
                />
            </section>

            <section id="bestellen" className="relative z-10 scroll-mt-24 bg-tel-grey py-24">
                <div className="tel-wrap flex flex-col items-center gap-3 text-center">
                    <span className={eyebrow}>{content.orderHeading.eyebrow}</span>
                    <MoleculeSplitHeading text={content.orderHeading.heading} className="font-heading text-3xl font-semibold md:text-4xl" />
                </div>
                <div className="tel-wrap mt-12">
                    <OrganismOrderForm prices={content.prices} coverImage={content.coverImage} coverAlt="Omslag van Tel Israël, Het verhaal van de Joodse staat" />
                </div>
            </section>

            <section className="relative z-10 bg-white">
                <OrganismCta
                    eyebrow={content.cta.eyebrow}
                    title={content.cta.title}
                    accent={content.cta.highlight}
                    text={content.cta.text}
                    buttonLabel={content.cta.buttonLabel}
                    buttonHref="#bestellen"
                    coverImage={content.coverImage}
                    coverAlt="Omslag van Tel Israël, Het verhaal van de Joodse staat"
                />
            </section>

            <section id="contact" className="relative z-10 scroll-mt-24 bg-white py-24">
                <OrganismContactCta
                    eyebrow={content.contact.heading.eyebrow}
                    heading={content.contact.heading.heading}
                    email={content.contact.email}
                    phone={content.contact.phone}
                    emailSubject="Tel Israel Stripboek"
                />
                <div className="tel-wrap mt-16">
                    <MoleculeLinkCard
                        href={content.travel.href}
                        image="/tel-israel/travel.jpg"
                        eyebrow="Kijk ook eens op"
                        title={content.travel.label.replace("Kijk ook eens op: ", "")}
                        label="Bekijk de site"
                    />
                </div>
            </section>

            <div className="relative z-10">
                <MoleculeMarquee text="Tel Israël · Het verhaal van de Joodse staat ·" />
            </div>
        </main>
    );
}
