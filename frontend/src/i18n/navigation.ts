// Template tour/setup pages still import from here. The client site is NL-only
// and uses next/link directly; this file only keeps those pages building.
export { default as Link } from "next/link";
export { usePathname } from "next/navigation";
