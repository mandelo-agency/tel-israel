"use client";

import { useEffect, useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * CopyCommand — a code block with a copy-to-clipboard button. Visible by default
 * (no show/hide toggle like CopyCode — for a setup guide the user wants to SEE the
 * commands, not unhide them).
 *
 * SINGLE-COMMAND MODE (universal commands — same on every shell):
 *   <CopyCommand label="From repo root">npm run setup</CopyCommand>
 *
 * OS-VARIANT MODE (bash + PowerShell tabs, synced page-wide):
 *   <CopyCommand
 *     label="Backend"
 *     bash="cd backend && npm install"
 *     powershell="cd backend; npm install"
 *   />
 *
 * When BOTH `bash` and `powershell` are provided, a "macOS / Linux  |  Windows" pill
 * appears in the header. The active tab is GLOBAL — picking Windows in one block
 * switches every other tabbed block on the page, and the choice persists in
 * localStorage. First-visit default auto-detects from navigator.userAgent so Windows
 * users land on the PowerShell tab. (Git Bash users on Windows should pick the
 * macOS / Linux tab — these tabs key off SHELL SYNTAX, not OS.)
 *
 * Single-line and multi-line content both work via `whitespace-pre`. Optional `label`
 * renders as an uppercase eyebrow above the block.
 */

type OsPref = "bash" | "powershell";

const OS_STORAGE_KEY = "setup:os-pref";

/** Detect OS from userAgent. SSR-safe — returns "bash" if no navigator. */
function detectOs(): OsPref {
    if (typeof navigator === "undefined") return "bash";
    return /windows/i.test(navigator.userAgent) ? "powershell" : "bash";
}

/** Read persisted OS preference (or auto-detect on first visit). SSR-safe. */
function readOsPref(): OsPref {
    if (typeof window === "undefined") return "bash";
    try {
        const stored = window.localStorage.getItem(OS_STORAGE_KEY);
        if (stored === "bash" || stored === "powershell") return stored;
    } catch {
        // ignore (private mode, etc.)
    }
    return detectOs();
}

// Module-level subscribers so EVERY <CopyCommand> with OS tabs on the page stays in
// sync when the user picks an OS in any one of them. Picking Windows in step 2
// flips the tab in step 4, step 7, etc. — one click, the whole page is your shell.
const osSubscribers = new Set<(os: OsPref) => void>();

function setOsPrefGlobally(next: OsPref) {
    try {
        window.localStorage.setItem(OS_STORAGE_KEY, next);
    } catch {
        // ignore
    }
    osSubscribers.forEach((fn) => fn(next));
}

/**
 * Hook — returns [osPref, setOsPref]. SSR renders with the "bash" default; the
 * effect on mount reads localStorage/userAgent and re-sets to the real preference.
 * On Windows that's a one-line content flash (bash → PowerShell) on first paint —
 * accepted trade-off for not requiring a server-side cookie round-trip.
 */
function useOsPref(): [OsPref, (os: OsPref) => void] {
    const [os, setOs] = useState<OsPref>("bash");

    useEffect(() => {
        setOs(readOsPref());
        const listener = (next: OsPref) => setOs(next);
        osSubscribers.add(listener);
        return () => {
            osSubscribers.delete(listener);
        };
    }, []);

    return [os, setOsPrefGlobally];
}

export function CopyCommand({
    children,
    bash,
    powershell,
    label,
    className,
}: {
    children?: string;
    bash?: string;
    powershell?: string;
    label?: string;
    className?: string;
}) {
    const [copied, setCopied] = useState(false);
    const [os, setOs] = useOsPref();

    const hasTabs = bash !== undefined && powershell !== undefined;
    const displayed: string = hasTabs
        ? os === "powershell"
            ? powershell!
            : bash!
        : bash ?? powershell ?? children ?? "";

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(displayed);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // navigator.clipboard can fail in insecure contexts / older browsers
        }
    };

    return (
        <div className={cn("flex flex-col gap-1.5", className)}>
            {label || hasTabs ? (
                <div className="flex items-center justify-between gap-3">
                    {label ? (
                        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/40">
                            {label}
                        </span>
                    ) : (
                        <span />
                    )}
                    {hasTabs ? (
                        <div
                            className="flex items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.02] p-0.5 font-mono text-[0.6rem] uppercase tracking-wider"
                            role="tablist"
                            aria-label="Shell"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={os === "bash"}
                                onClick={() => setOs("bash")}
                                className={cn(
                                    "rounded-full px-2.5 py-1 transition-colors",
                                    os === "bash"
                                        ? "bg-white text-black"
                                        : "text-white/50 hover:text-white"
                                )}
                            >
                                macOS / Linux
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={os === "powershell"}
                                onClick={() => setOs("powershell")}
                                className={cn(
                                    "rounded-full px-2.5 py-1 transition-colors",
                                    os === "powershell"
                                        ? "bg-white text-black"
                                        : "text-white/50 hover:text-white"
                                )}
                            >
                                Windows
                            </button>
                        </div>
                    ) : null}
                </div>
            ) : null}
            <div className="group flex items-stretch overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre px-4 py-3 font-mono text-sm leading-relaxed text-white/90">
                    {displayed}
                </code>
                <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Copied" : "Copy to clipboard"}
                    className="flex shrink-0 items-center justify-center border-l border-white/10 px-4 text-white/60 transition-colors hover:bg-white/5 hover:text-white"
                >
                    {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                </button>
            </div>
        </div>
    );
}
