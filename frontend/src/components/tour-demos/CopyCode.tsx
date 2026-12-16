"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * CopyCode — the standard "show + copy" block for every tour demo.
 *
 * Hidden by default behind a "Show code" toggle, so demos stay clean and the code is
 * opt-in. When open it reveals the snippet + a copy-to-clipboard button that flips to
 * "Copied" for ~1.5s. Built on the existing shadcn Button — no new dependency.
 *
 * Toggling expands the block, pushing content below it down — cosmetic for pointer
 * levers; for a page mixing ScrollTrigger animations, call ScrollTrigger.refresh()
 * after a toggle if cached trigger positions matter.
 */

export function CopyCode({
    code,
    label,
    className,
}: {
    code: string;
    label?: string;
    className?: string;
}) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard can reject (insecure context / permissions). Ignore —
            // the text is still visible to select manually once open.
        }
    };

    return (
        <div className={cn("w-full max-w-2xl text-left", className)}>
            <div className="flex justify-center">
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-white/70 transition hover:border-white/30 hover:text-white"
                >
                    {open ? "Hide code" : "Show code"}
                </button>
            </div>

            {open ? (
                <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-black/50 backdrop-blur-sm">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">{label || "markup"}</span>

                        <Button
                            type="button"
                            size="xs"
                            variant="outline"
                            onClick={onCopy}
                            aria-label={copied ? "Copied" : "Copy markup"}
                            className="gap-1.5 border-white/15 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                        >
                            {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    </div>
                    <pre className="overflow-x-auto p-4">
                        <code className="font-mono text-[0.72rem] leading-relaxed whitespace-pre-wrap text-white/85">{code}</code>
                    </pre>
                </div>
            ) : null}
        </div>
    );
}
