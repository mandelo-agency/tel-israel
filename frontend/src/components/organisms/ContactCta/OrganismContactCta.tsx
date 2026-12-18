import { AtomLink } from "@/components/atoms/Link/AtomLink";
import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import type { OrganismContactCtaProps } from "./propTypes";

/** Contact als echte links: een e-mailadres en een telefoonnummer, geen losse zin. */
export function OrganismContactCta({ eyebrow, heading, email, phone, emailSubject }: OrganismContactCtaProps) {
    return (
        <div className="tel-wrap grid gap-10 md:grid-cols-2 md:items-end">
            <div className="flex flex-col gap-4">
                <span className="inline-flex w-fit items-center rounded-full bg-tel-blue/10 px-4 py-1.5 text-sm font-semibold text-tel-blue">{eyebrow}</span>
                <MoleculeSplitHeading as="h2" text={heading} className="font-heading text-3xl font-semibold md:text-4xl" />
            </div>
            <ul className="flex flex-col gap-4">
                {email && (
                    <li>
                        <AtomLink href={`mailto:${email}?subject=${encodeURIComponent(emailSubject)}`} variant="cta" icon="mail" className="font-heading text-2xl text-tel-night md:text-3xl">
                            {email}
                        </AtomLink>
                    </li>
                )}
                {phone && (
                    <li>
                        <AtomLink href={`tel:${phone.replace(/\s+/g, "")}`} variant="cta" icon="phone" className="font-heading text-2xl text-tel-night md:text-3xl">
                            {phone}
                        </AtomLink>
                    </li>
                )}
            </ul>
        </div>
    );
}
