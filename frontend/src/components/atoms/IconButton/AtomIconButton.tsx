import Link from "next/link";
import { cn } from "@/lib/utils";
import { isInternalHref } from "@/utils/is-internal-href";
import { AtomIcon } from "../Icon/AtomIcon";
import type { AtomIconButtonProps } from "./propTypes";

const ICON_SIZE = { sm: 10, md: 12, lg: 14 } as const;

/** Round icon-only button: close, slider arrows, socials, accordion toggles. Styles: styles/components.css (.icon-btn). */
export function AtomIconButton(props: AtomIconButtonProps) {
    const { icon, label, variant = "light", size = "md", className, ...rest } = props;
    const classes = cn("icon-btn", `icon-btn--${variant}`, `icon-btn--${size}`, className);
    // Two copies: on hover the icon slides out to the right while the copy slides in from the left.
    const glyph = (
        <span className="icon-btn__roll">
            <AtomIcon name={icon} size={ICON_SIZE[size]} />
            <AtomIcon name={icon} size={ICON_SIZE[size]} />
        </span>
    );

    if (rest.decorative) {
        return (
            <span aria-hidden="true" className={classes}>
                {glyph}
            </span>
        );
    }

    if (rest.href !== undefined) {
        const { href, ...anchor } = rest;
        if (isInternalHref(href)) {
            return (
                <Link href={href} aria-label={label} className={classes} {...anchor}>
                    {glyph}
                </Link>
            );
        }
        return (
            <a href={href} aria-label={label} className={classes} {...anchor}>
                {glyph}
            </a>
        );
    }

    const { type = "button", ...button } = rest;
    return (
        <button type={type} aria-label={label} className={classes} {...button}>
            {glyph}
        </button>
    );
}
