/** True for app routes ("/contact"), false for external, tel:, mailto: and #anchors. */
export function isInternalHref(href: string): boolean {
    return href.startsWith("/") && !href.startsWith("//");
}
