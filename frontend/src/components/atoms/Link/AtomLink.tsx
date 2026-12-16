import Link from "next/link";
import { cn } from "@/lib/utils";
import { isInternalHref } from "@/utils/is-internal-href";
import { AtomIcon } from "../Icon/AtomIcon";
import type { AtomLinkProps } from "./propTypes";

/** Text link with the design's underline motion. Styles: styles/components.css (.link). */
export function AtomLink({ href, variant = "cta", icon, disabled, children, className, ...rest }: AtomLinkProps) {
    const classes = cn("link", `link--${variant}`, className);
    const inner = (
        <>
            <span className="link__text">{children}</span>
            {icon && (
                <span className="link__icon">
                    <AtomIcon name={icon} size={10} />
                </span>
            )}
        </>
    );

    if (disabled) {
        return (
            <a aria-disabled="true" role="link" className={classes} {...rest}>
                {inner}
            </a>
        );
    }
    if (isInternalHref(href)) {
        return (
            <Link href={href} className={classes} {...rest}>
                {inner}
            </Link>
        );
    }
    return (
        <a href={href} className={classes} {...rest}>
            {inner}
        </a>
    );
}
