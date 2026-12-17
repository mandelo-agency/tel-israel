import localFont from "next/font/local";

// Tel Israël typografie (telisrael.nl): Acme voor koppen, Ubuntu voor lopende tekst.
// Bestanden staan in src/fonts/acme en src/fonts/ubuntu, self-hosted via next/font.

export const acme = localFont({
    src: [{ path: "./acme/Acme-Regular.ttf", weight: "400", style: "normal" }],
    variable: "--font-acme",
    display: "swap",
});

export const ubuntu = localFont({
    src: [
        { path: "./ubuntu/Ubuntu-Light.ttf", weight: "300", style: "normal" },
        { path: "./ubuntu/Ubuntu-Regular.ttf", weight: "400", style: "normal" },
        { path: "./ubuntu/Ubuntu-Medium.ttf", weight: "500", style: "normal" },
        { path: "./ubuntu/Ubuntu-Bold.ttf", weight: "700", style: "normal" },
        { path: "./ubuntu/Ubuntu-Italic.ttf", weight: "400", style: "italic" },
        { path: "./ubuntu/Ubuntu-BoldItalic.ttf", weight: "700", style: "italic" },
    ],
    variable: "--font-ubuntu",
    display: "swap",
});
