import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { MoleculeSplitHeading } from "@/components/molecules/SplitHeading/MoleculeSplitHeading";
import type { OrganismThankYouCardProps } from "./propTypes";

/** Bevestiging na een geslaagde bestelling. Vervangt het formulier op dezelfde plek. */
export function OrganismThankYouCard({ total, onReset }: OrganismThankYouCardProps) {
    return (
        <div className="flex flex-col gap-6 rounded-3xl bg-white p-10 md:p-14">
            <MoleculeSplitHeading as="h3" text="Bedankt voor je bestelling!" className="font-heading text-4xl font-semibold text-tel-night md:text-5xl" />
            <MoleculeReveal delay={0.2}>
                <p className="max-w-xl text-lg leading-relaxed text-tel-grey-700">
                    We hebben je bestelling ontvangen. Het totaalbedrag is {total}. We nemen contact met je op via het e-mailadres dat je hebt opgegeven.
                </p>
            </MoleculeReveal>
            <div>
                <AtomButton variant="secondary" size="md" onClick={onReset}>
                    Nog een bestelling plaatsen
                </AtomButton>
            </div>
        </div>
    );
}
