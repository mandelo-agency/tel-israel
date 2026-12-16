import { cn } from "@/lib/utils";
import { AtomIcon } from "../Icon/AtomIcon";
import type { AtomCallPillProps } from "./propTypes";

/**
 * Small dark-green "call us" pill: white phone disc on the left, label on the right (36px).
 * Only used by the floating call button. Hover follows the forest button: fill darkens,
 * label rolls up, disc pops.
 */
export function AtomCallPill({ href, label, className, ...anchor }: AtomCallPillProps) {
    return (
        <a
            href={href}
            className={cn(
                "group/call relative isolate inline-flex h-9 min-w-[189px] items-center justify-center rounded-full pr-2.5 pl-10",
                "text-[13px] font-semibold tracking-[-0.02em] whitespace-nowrap text-white no-underline",
                "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-green",
                className,
            )}
            {...anchor}
        >
            <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-forest transition-colors duration-(--duration-button) ease-signature group-hover/call:bg-forest-800 group-focus-visible/call:bg-forest-800 motion-reduce:transition-none"
            />
            <span className="absolute top-1 left-1 flex size-7 items-center justify-center rounded-full bg-white text-forest transition-transform duration-(--duration-button) ease-action group-hover/call:scale-108 group-focus-visible/call:scale-108 motion-reduce:transition-none">
                <AtomIcon name="phone-outline" size={12} />
            </span>
            <span className="inline-flex overflow-hidden leading-[1.3em]">
                <span className="inline-block transition-transform duration-(--duration-button) ease-signature [text-shadow:0_1.3em_currentColor] group-hover/call:-translate-y-[1.3em] group-focus-visible/call:-translate-y-[1.3em] motion-reduce:transition-none">
                    {label}
                </span>
            </span>
        </a>
    );
}
