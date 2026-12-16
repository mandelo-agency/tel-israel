export type AtomLogoProps = {
    /** full = wordmark + mark (header) · mark = sun/leaf mark only (footer, compact nav) */
    variant?: "full" | "mark";
    /** Rendered height in px. Default: 44 (full), 48 (mark), as in the design. */
    height?: number;
    className?: string;
};
