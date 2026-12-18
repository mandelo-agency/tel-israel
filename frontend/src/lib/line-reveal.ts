import { SplitText } from "@/lib/gsap-config";

export type LineSplit = {
    /** De regels zoals ze in de DOM staan; elk zit in een masker (`.tel-mask`). */
    lines: HTMLElement[];
    /** Zet de originele tekst terug. Aanroepen bij unmount en voor een nieuwe split. */
    revert: () => void;
};

/**
 * Splitst een element in regels en zet elke regel in een masker. Het masker heeft extra ruimte boven en onder
 * (zie `.tel-mask` in styles/tel-israel.css), zodat hoge accenten en lage staartjes niet afgesneden worden terwijl
 * een regel omhoog of omlaag schuift. Dat was de oorzaak van de halve koppen.
 */
export function splitIntoMaskedLines(el: HTMLElement): LineSplit | null {
    let split: SplitText;
    try {
        split = SplitText.create(el, { type: "lines", linesClass: "tel-line" });
    } catch {
        return null;
    }

    const lines = split.lines as HTMLElement[];
    lines.forEach((line) => {
        const mask = document.createElement("span");
        mask.className = "tel-mask";
        line.parentNode?.insertBefore(mask, line);
        mask.appendChild(line);
    });

    return { lines, revert: () => split.revert() };
}
