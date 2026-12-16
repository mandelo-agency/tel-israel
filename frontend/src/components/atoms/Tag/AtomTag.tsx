import { cn } from "@/lib/utils";
import type { AtomTagProps } from "./propTypes";

/** Small white pill label (e.g. "Zakelijk" on a photo card). */
export function AtomTag({ label, className }: AtomTagProps) {
    return (
        // text-tag stays outside cn(): tailwind-merge would read it as a text colour and drop it next to text-navy.
        <span className={`text-tag ${cn("inline-flex h-[31px] items-center rounded-2xl bg-white px-3 text-navy", className)}`}>
            {label}
        </span>
    );
}
