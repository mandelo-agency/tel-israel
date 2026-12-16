import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { AtomImage } from "@/components/atoms/Image/AtomImage";
import { AtomLink } from "@/components/atoms/Link/AtomLink";
import { MoleculeBackToTop } from "@/components/molecules/BackToTop/MoleculeBackToTop";
import { getFooter } from "@/lib/footer";
import { sharedLinkProps } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const SOCIAL_LABEL = { facebook: "Facebook", linkedin: "LinkedIn", instagram: "Instagram", youtube: "YouTube", x: "X" } as const;

/** Links on the dark footer: white at 56%, full white and underlined on hover (design .sd-fl). */
const DIM_LINK = "opacity-56 transition-opacity duration-(--duration-fast) ease-signature hover:opacity-100 focus-visible:opacity-100";

/** "<leeg>" -> "<leeg>" */
const telHref = (phone: string) => `tel:${phone.replace(/\(0\)/g, "").replace(/[^\d+]/g, "")}`;

/**
 * Site footer. Columns on .grid-layout:
 * - xl (design 1440): contact 1–4, first link column 5–6, second 7–9, vacancy card 10–12.
 * - md: contact, link columns 4 cols each; vacancy card 6 cols below.
 * - mobile (2 cols): contact full, link columns side by side, card full.
 */
export async function OrganismFooter() {
    const data = await getFooter();
    if (!data) return null;
    const { logo, address, phone, email, socialLinks = [], linkColumns = [], vacancyCard, certificationLogos, copyrightName, legalLinks = [] } = data;
    const [firstColumn, secondColumn] = linkColumns;

    return (
        <footer className="bg-forest-800 text-white">
            <div className="rounded-b-[40px] bg-forest">
                <div className="container flex flex-col gap-16 pt-16 pb-8 xl:min-h-[700px] xl:pt-20">
                    <div className="grid-layout gap-y-12">
                        {/* Contact */}
                        <div className="col-span-2 flex flex-col items-start gap-8 md:col-span-4">
                            {logo && <AtomImage media={logo} className="block h-12 w-auto" />}
                            {address && <p className="text-body-sm whitespace-pre-line text-white/72">{address}</p>}
                            {(phone || email) && (
                                <p className="text-body-sm flex flex-col items-start text-white/72">
                                    {phone && (
                                        <AtomLink href={telHref(phone)} variant="subtle">
                                            {phone}
                                        </AtomLink>
                                    )}
                                    {email && (
                                        <AtomLink href={`mailto:${email}`} variant="subtle">
                                            {email}
                                        </AtomLink>
                                    )}
                                </p>
                            )}
                            {socialLinks.length > 0 && (
                                <ul className="flex gap-1">
                                    {socialLinks.map((s) => (
                                        <li key={s.id}>
                                            <AtomIconButton
                                                href={s.url}
                                                icon={s.platform}
                                                label={SOCIAL_LABEL[s.platform]}
                                                variant="ghost-inverse"
                                                size="lg"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Link columns: design puts them at col 5 (2 wide) and col 7 (3 wide), 18px below the top */}
                        {[firstColumn, secondColumn].map(
                            (column, i) =>
                                column && (
                                    <nav
                                        key={column.id}
                                        aria-label={column.heading}
                                        className={cn(
                                            "col-span-1 flex flex-col items-start gap-[0.9rem] md:col-span-4 xl:pt-[18px]",
                                            i === 0 ? "xl:col-span-2 xl:col-start-5" : "xl:col-span-3 xl:col-start-7",
                                        )}
                                    >
                                        <p className="text-body font-semibold">{column.heading}</p>
                                        {column.links.map((link) => (
                                            <AtomLink key={link.id} {...sharedLinkProps(link)} variant="subtle" className={cn("text-body", DIM_LINK)}>
                                                {link.label}
                                            </AtomLink>
                                        ))}
                                    </nav>
                                ),
                        )}

                        {/* Vacancy card: the whole card is the link's hit area */}
                        {vacancyCard && (
                            <div className="relative col-span-2 flex flex-col gap-[14px] rounded-2xl bg-white p-3 md:col-span-6 xl:col-span-3 xl:col-start-10">
                                <AtomImage
                                    media={vacancyCard.image}
                                    sizes="(min-width: 1280px) 280px, (min-width: 768px) 50vw, 100vw"
                                    className="aspect-[7/4] w-full rounded-lg object-cover"
                                />
                                <div className="flex flex-col items-start gap-[18px] px-3 pb-3">
                                    <p className="h6 leading-[1.4] font-bold whitespace-pre-line text-navy">{vacancyCard.title}</p>
                                    <AtomLink
                                        {...sharedLinkProps(vacancyCard.link)}
                                        variant="cta"
                                        className="text-label text-green after:absolute after:inset-0 after:rounded-2xl"
                                    >
                                        {vacancyCard.link.label}
                                    </AtomLink>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Certification logos + back to top, pinned to the bottom of the panel */}
                    <div className="grid-layout mt-auto items-end">
                        <div className="col-span-2 col-start-1 row-start-1 flex flex-wrap gap-2 md:col-span-6">
                            {certificationLogos?.map((m) => <AtomImage key={m.url} media={m} className="block h-14 w-auto" />)}
                        </div>
                        <MoleculeBackToTop className="col-start-2 row-start-1 justify-self-end md:col-start-12" />
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="container">
                <div className="grid-layout text-caption gap-y-2 pt-[26px] pb-[28px]">
                    <p className="col-span-full opacity-56 md:col-span-6">
                        © {new Date().getFullYear()} {copyrightName}
                    </p>
                    {legalLinks.length > 0 && (
                        <ul className="col-span-full flex flex-wrap gap-x-8 gap-y-2 md:col-span-6 md:justify-self-end">
                            {legalLinks.map((link) => (
                                <li key={link.id}>
                                    <AtomLink {...sharedLinkProps(link)} variant="subtle" className={DIM_LINK}>
                                        {link.label}
                                    </AtomLink>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </footer>
    );
}
