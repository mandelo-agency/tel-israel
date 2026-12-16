import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Trap — amber warning callout for the "watch out, this bit hurts if you skip it"
 * notes. Inline at the EXACT step it bites. Server-rendered (no client state).
 *
 *   <Trap title="Header key is literally 'secret'">
 *     The header KEY must be the lowercase word `secret` ...
 *   </Trap>
 */
export function Trap({
    title,
    children,
    className,
}: {
    title?: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <aside
            className={cn(
                "flex gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/[0.04] p-5 text-sm leading-relaxed text-white/80",
                className
            )}
        >
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-400" aria-hidden />
            <div className="flex flex-col gap-1.5">
                {title ? <strong className="font-medium text-amber-300">{title}</strong> : null}
                <div>{children}</div>
            </div>
        </aside>
    );
}
