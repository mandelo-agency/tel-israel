import localFont from "next/font/local";
import { Public_Sans } from "next/font/google";

// PP Mori — Regular + Italic (HEADINGS, often italic)
export const mori = localFont({
    src: [
        { path: "./PPMori-Regular.woff2", weight: "400", style: "normal" },
        { path: "./PPMori-Regular.woff", weight: "400", style: "normal" },
        { path: "./PPMori-Italic.woff2", weight: "400", style: "italic" },
        { path: "./PPMori-Italic.woff", weight: "400", style: "italic" },
    ],
    variable: "--font-mori",
    display: "swap",
    fallback: ["system-ui", "sans-serif"],
});

// PP Fraktion Mono — Bold (EYEBROWS / side labels)
export const fraktionMono = localFont({
    src: [
        { path: "./PPFraktionMono-Bold.woff2", weight: "700", style: "normal" },
        { path: "./PPFraktionMono-Bold.woff", weight: "700", style: "normal" },
    ],
    variable: "--font-fraktion-mono",
    display: "swap",
    fallback: ["ui-monospace", "monospace"],
});

// Public Sans — variable (BODY copy), self-hosted via next/font/google
export const publicSans = Public_Sans({
    subsets: ["latin"],
    style: ["normal", "italic"],
    variable: "--font-public-sans",
    display: "swap",
});
