import { Plus_Jakarta_Sans } from "next/font/google";

// Plus Jakarta Sans — the only typeface in the Samen Duurzaam design.
// Headings 600/700, body 500, labels/buttons 600, tags 700. Self-hosted via next/font.
export const jakarta = Plus_Jakarta_Sans({
    subsets: ["latin", "latin-ext"],
    weight: ["500", "600", "700", "800"],
    variable: "--font-jakarta",
    display: "swap",
});
