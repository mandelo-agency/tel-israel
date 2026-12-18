import { cn } from "@/lib/utils";

/**
 * Doorlopende tekstband. Twee gelijke groepen naast elkaar, de track schuift één groep op: dat geeft een naadloze lus.
 * Met `prefers-reduced-motion` stopt de animatie en blijft de eerste groep staan (zie styles/tel-israel.css).
 */
export function MoleculeMarquee({ text, className }: { text: string; className?: string }) {
    const repeats = Array.from({ length: 4 }, (_, i) => i);
    const group = (hidden: boolean) => (
        <div className="flex shrink-0" aria-hidden={hidden || undefined}>
            {repeats.map((i) => (
                <span key={i} className="font-heading whitespace-nowrap px-8 text-5xl leading-none md:text-7xl">
                    {text}
                </span>
            ))}
        </div>
    );

    return (
        <div aria-label={text} role="img" className={cn("tel-marquee overflow-hidden bg-tel-night py-6 text-white", className)}>
            <div className="tel-marquee__track flex w-max">
                {group(false)}
                {group(true)}
            </div>
        </div>
    );
}
