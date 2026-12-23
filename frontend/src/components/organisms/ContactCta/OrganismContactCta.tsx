import { AtomLink } from "@/components/atoms/Link/AtomLink";
import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import type { OrganismContactCtaProps } from "./propTypes";

/** Contact als echte links: een e-mailadres en een telefoonnummer, geen losse zin. */
export function OrganismContactCta({ eyebrow, heading, email, phone, emailSubject }: OrganismContactCtaProps) {
    return (
        <div className="tel-wrap grid gap-10 md:grid-cols-2 md:items-end">
            <div className="flex flex-col gap-4">
                <span className="tel-caption">{eyebrow}</span>
                <MoleculeSplitHeading as="h2" text={heading} className="font-heading text-3xl font-semibold md:text-4xl" />
            </div>
            {(email || phone) && (
                <ul className="flex flex-col divide-y-[3px] divide-tel-night border-y-[3px] border-tel-night">
                    {email && (
                        <li className="py-4">
                            <AtomLink href={`mailto:${email}?subject=${encodeURIComponent(emailSubject)}`} variant="cta" icon="mail" className="font-heading text-2xl text-tel-night md:text-3xl">
                                {email}
                            </AtomLink>
                        </li>
                    )}
                    {phone && (
                        <li className="py-4">
                            <AtomLink href={`tel:${phone.replace(/\s+/g, "")}`} variant="cta" icon="phone" className="font-heading text-2xl text-tel-night md:text-3xl">
                                {phone}
                            </AtomLink>
                        </li>
                    )}
                </ul>
            )}
        </div>
    );
}
