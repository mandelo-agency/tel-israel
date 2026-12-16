import Link from "next/link";
import { cn } from "@/lib/utils";
import { isInternalHref } from "@/utils/is-internal-href";
import type { AtomButtonProps } from "./propTypes";

/** The one button of the site. Renders a link when given `href`, else a <button>. Styles: styles/components.css (.btn). */
export function AtomButton(props: AtomButtonProps) {
    const { variant = "primary", size = "md", end, children, className, ...rest } = props;
    const classes = cn("btn", `btn--${variant}`, `btn--${size}`, end && "btn--has-end", className);
    const inner = (
        <>
            <span className="btn__roll">
                <span>{children}</span>
            </span>
            {end && <span className="btn__end">{end}</span>}
        </>
    );

    if (rest.href !== undefined) {
        const { href, ...anchor } = rest;
        if (isInternalHref(href)) {
            return (
                <Link href={href} className={classes} {...anchor}>
                    {inner}
                </Link>
            );
        }
        return (
            <a href={href} className={classes} {...anchor}>
                {inner}
            </a>
        );
    }

    const { type = "button", ...button } = rest;
    return (
        <button type={type} className={classes} {...button}>
            {inner}
        </button>
    );
}
