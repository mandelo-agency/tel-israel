import { MoleculeReveal } from "@/components/molecules/Reveal/MoleculeReveal";
import { cn } from "@/lib/utils";
import type { OrganismStepsSequenceProps } from "./propTypes";

/**
 * Vier stappen door het verhaal, elk met een stripplaat. Geen pin: elke stap komt in beeld met een clip-reveal
 * (dezelfde tokens als de rest van de pagina), en er ontstaat geen leeg gebied tussen de stappen.
 * De tekst staat altijd in volle kleur, zodat niets wegvalt. Met `prefers-reduced-motion` blijft alles statisch.
 */
export function OrganismStepsSequence({ steps }: OrganismStepsSequenceProps) {
    return (
        <ol className="flex flex-col gap-20 md:gap-32">
            {steps.map((step, i) => {
                const imageRight = i % 2 === 1;
                return (
                    <li key={step.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
                        <MoleculeReveal
                            className={cn(
                                "relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-tel-grey md:col-span-6 md:aspect-[4/4.6]",
                                imageRight && "md:order-2",
                            )}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={step.image} alt={step.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                        </MoleculeReveal>

                        <div className={cn("flex flex-col gap-4 md:col-span-6", imageRight && "md:order-1")}>
                            <MoleculeReveal delay={0.15} className="flex gap-5">
                                <span className="font-heading text-5xl leading-none text-tel-orange">{String(i + 1).padStart(2, "0")}</span>
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-heading text-2xl font-semibold leading-tight text-tel-night md:text-3xl">{step.title}</h3>
                                    <p className="leading-relaxed text-tel-grey-700">{step.text}</p>
                                </div>
                            </MoleculeReveal>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}
