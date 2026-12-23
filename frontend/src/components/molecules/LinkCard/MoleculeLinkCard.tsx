import { cn } from "@/lib/utils";
import type { MoleculeLinkCardProps } from "./propTypes";

/** Kaart met een beeld dat bij hover langzaam inzoomt. Opent in een nieuw tabblad. */
export function MoleculeLinkCard({ href, image, eyebrow, title, label, className }: MoleculeLinkCardProps) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("group relative isolate flex min-h-72 overflow-hidden rounded-none bg-tel-night text-white", className)}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={image}
                alt=""
                loading="lazy"
                draggable={false}
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-tel-night via-tel-night/40 to-transparent" />
            <div className="flex w-full flex-col justify-end gap-3 p-8">
                <span className="text-sm font-semibold text-tel-orange">{eyebrow}</span>
                <span className="font-heading text-3xl leading-tight">{title}</span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    {label}
                    <span aria-hidden className="transition-transform duration-500 ease-[var(--ease-signature)] group-hover:translate-x-1">
                        →
                    </span>
                </span>
            </div>
        </a>
    );
}
