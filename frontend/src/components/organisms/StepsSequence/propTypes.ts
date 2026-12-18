export type StepItem = {
    title: string;
    text: string;
    /** Een stripplaat uit het boek; één per stap. */
    image: string;
    alt: string;
};

export type OrganismStepsSequenceProps = {
    steps: readonly StepItem[];
};
