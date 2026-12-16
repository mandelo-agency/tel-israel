export type MoleculeSegmentedSwitchOption<T extends string> = {
    value: T;
    label: string;
    icon?: string;
};

export type MoleculeSegmentedSwitchProps<T extends string> = {
    /** Accessible name of the radio group. */
    label: string;
    options: MoleculeSegmentedSwitchOption<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
};
