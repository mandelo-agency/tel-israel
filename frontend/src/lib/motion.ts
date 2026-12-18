import { gsap } from "@/lib/gsap-config";
import { CustomEase } from "gsap/CustomEase";

// Dezelfde curves als de tokens in app/globals.css (--ease-signature, --ease-out-expo), zodat GSAP en CSS
// op één tempo lopen. Geen nieuwe curves in componenten: wat hier staat, gebruiken ze allemaal.
gsap.registerPlugin(CustomEase);
CustomEase.create("ease-signature", "M0,0 C0.62,0,0.08,1,1,1");
CustomEase.create("ease-out-expo", "M0,0 C0.22,1,0.36,1,1,1");

export const EASE = {
    /** Dingen die bewegen en landen: koppen, kaarten, verschuivingen. */
    move: "ease-signature",
    /** Dingen die binnenkomen: clip-path en masker-reveals. */
    reveal: "ease-out-expo",
} as const;

/** Duur in seconden. Reveals zijn traag genoeg om de klok te volgen, knoppen gebruiken 500ms (--duration-button). */
export const DURATION = {
    reveal: 1.1,
    line: 0.9,
    button: 0.5,
} as const;

/** Lezen of bewegen: bij `prefers-reduced-motion` schakelen alle effecten uit en staat alles op zijn eindstand. */
export function prefersReducedMotion(): boolean {
    return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
