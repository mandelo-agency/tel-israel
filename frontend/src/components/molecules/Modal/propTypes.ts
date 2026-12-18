import type { ReactNode } from "react";

export type MoleculeModalProps = {
    open: boolean;
    onClose: () => void;
    /** Toegankelijke naam van het dialoogvenster. */
    label: string;
    /** Alleen gerenderd terwijl de modal open is, zodat een video pas laadt bij het openen. */
    children: ReactNode;
    className?: string;
};
