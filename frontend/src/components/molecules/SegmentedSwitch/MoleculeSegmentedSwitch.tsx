"use client";

// Pill-style radio group (e.g. the Railway / DigitalOcean switch on /setup).

import { cn } from "@/lib/utils";
import type { MoleculeSegmentedSwitchProps } from "./propTypes";

export function MoleculeSegmentedSwitch<T extends string>({ label, options, value, onChange, className }: MoleculeSegmentedSwitchProps<T>) {
    return (
        <div
            role="radiogroup"
            aria-label={label}
            className={cn("inline-flex rounded-full border border-white/15 bg-white/[0.03] p-1", className)}
        >
            {options.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    role="radio"
                    aria-checked={value === o.value}
                    onClick={() => onChange(o.value)}
                    className={cn(
                        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm transition-colors",
                        value === o.value ? "bg-white text-black" : "text-white/60 hover:text-white"
                    )}
                >
                    {o.icon ? <span aria-hidden>{o.icon}</span> : null} {o.label}
                </button>
            ))}
        </div>
    );
}
