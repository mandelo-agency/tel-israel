"use client";

import { useEffect, useRef } from "react";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { useLenis } from "@/components/providers/LenisProvider";
import { cn } from "@/lib/utils";
import type { MoleculeModalProps } from "./propTypes";

/**
 * Modal op het native <dialog>-element: focus-vangst, Escape en het toegankelijke gedrag komen gratis mee.
 * Zolang hij open is, stopt Lenis het scrollen van de pagina, en start het weer bij sluiten.
 */
export function MoleculeModal({ open, onClose, label, children, className }: MoleculeModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const onCloseRef = useRef(onClose);
    const lenis = useLenis();

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    // Sluiten via Escape of de knop gaat via het `close`-event; hier houden we de parent en Lenis gelijk.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const handleClose = () => {
            lenis?.start();
            onCloseRef.current();
        };
        dialog.addEventListener("close", handleClose);
        return () => dialog.removeEventListener("close", handleClose);
    }, [lenis]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            // showModal() zet de focus op het eerste focusbare element, vaak een iframe. Toetsen in een iframe
            // (Escape) bereiken de dialog dan niet. Daarom focus op de sluitknop.
            dialog.querySelector<HTMLButtonElement>('button[aria-label="Sluit"]')?.focus();
            lenis?.stop();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open, lenis]);

    return (
        <dialog
            ref={dialogRef}
            aria-label={label}
            onClick={(event) => {
                // Klik op de achtergrond (het dialoogvenster zelf, niet de inhoud) sluit de modal.
                if (event.target === dialogRef.current) dialogRef.current?.close();
            }}
            className={cn(
                "m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-tel-night/90 backdrop:backdrop-blur-none md:h-auto md:max-h-[92vh] md:w-[min(92vw,1100px)]",
                className,
            )}
        >
            {open && children}
            {/* Binnen de rand van het venster, zodat de knop niet half in de achtergrond hangt. */}
            <div className="absolute right-3 top-3 z-10 md:right-4 md:top-4">
                <AtomIconButton icon="close" label="Sluit" variant="green" size="md" onClick={() => dialogRef.current?.close()} />
            </div>
        </dialog>
    );
}
