import { AtomImage } from "@/components/atoms/Image/AtomImage";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { AtomTag } from "@/components/atoms/Tag/AtomTag";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { isInternalHref } from "@/utils/is-internal-href";
import type { MoleculeNavCardProps } from "./propTypes";

/**
 * A card in a navigation dropdown. The arrow turns green on hover/focus (design: dd().icon).
 * The whole card is one link; the title keeps the editor's line breaks.
 */
export function MoleculeNavCard({ card, cardStyle, size = "lg", className, ...rest }: MoleculeNavCardProps) {
    const photo = cardStyle === "Photo";
    const sm = size === "sm";
    const classes = cn(
        "group/card relative block overflow-hidden rounded-lg text-left no-underline outline-none",
        "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-green",
        photo ? "aspect-square bg-navy" : "aspect-[300/360] bg-grey-50",
        className,
    );
    const arrow = (
        <AtomIconButton
            decorative
            icon="arrow-right"
            size="sm"
            className="shrink-0 group-hover/card:[--ib-fill:var(--color-green)] group-hover/card:[--ib-icon:var(--color-white)] group-focus-visible/card:[--ib-fill:var(--color-green)] group-focus-visible/card:[--ib-icon:var(--color-white)]"
        />
    );
    const sizes = sm ? "50vw" : "300px";

    const inner = photo ? (
        <>
            {card.image && (
                <AtomImage media={card.image} alt="" fill sizes={sizes} className="object-cover" />
            )}
            <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/0 from-50% to-black/48" />
            {card.tag && <AtomTag label={card.tag} className="absolute top-3 left-3" />}
            <span className={cn("absolute flex items-end justify-between gap-2", sm ? "inset-x-3 bottom-3" : "right-5 bottom-[18px] left-5")}>
                <span className={cn("min-w-0 font-semibold whitespace-pre-line text-white", sm ? "text-[0.8125rem] leading-[1.3] tracking-[-0.02em] hyphens-auto" : "text-[1.0625rem] leading-[1.3] tracking-[-0.03em]")}>
                    {card.title}
                </span>
                {!sm && arrow}
            </span>
        </>
    ) : (
        <>
            {card.image && (
                <span className="absolute inset-x-0 top-0 h-[84.5%]">
                    <span className={cn("absolute", sm ? "inset-[16%_14%]" : "inset-[19%_18%]")}>
                        <AtomImage media={card.image} alt="" fill sizes={sizes} className="object-contain mix-blend-multiply" />
                    </span>
                </span>
            )}
            <span className={cn("absolute flex items-center justify-between gap-2", sm ? "inset-x-3 bottom-3" : "inset-x-6 bottom-[38px]")}>
                <span className={cn("font-semibold text-navy", sm ? "text-[0.875rem] leading-[1.3] tracking-[-0.02em]" : "text-[1.125rem] leading-none tracking-[-0.03em]")}>
                    {card.title}
                </span>
                {!sm && arrow}
            </span>
        </>
    );

    if (isInternalHref(card.url)) {
        return (
            <Link href={card.url} className={classes} {...rest}>
                {inner}
            </Link>
        );
    }
    return (
        <a href={card.url} className={classes} {...rest}>
            {inner}
        </a>
    );
}
