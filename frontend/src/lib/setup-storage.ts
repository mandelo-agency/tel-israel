// frontend/src/lib/setup-storage.ts
//
// Per-project localStorage namespace for the setup guide.
//
// THE PROBLEM THIS SOLVES: every clone runs on http://localhost:5555, and
// browser localStorage is keyed by ORIGIN, not by project. So 10 clones on the
// same machine would SHARE one storage bucket — tick Phase 03 on project A and
// it shows ticked on project B. Checklist progress would mingle across every
// boilerplate clone you've ever run locally.
//
// THE FIX: prefix every setup storage key with a per-project id. The id comes
// from NEXT_PUBLIC_PROJECT_ID, which `npm run setup` generates uniquely per clone
// (a short random token). You can also hand-edit it to a readable slug (e.g.
// "companial") in frontend/.env.local — anything unique works. If it's somehow
// unset, we fall back to "default" so nothing crashes (clones just share, as
// before — but setup always sets it).
//
// Usage:
//   import { setupKey } from "@/lib/setup-storage";
//   <Checklist storageKey={setupKey("setup:local:strapi")} ... />
//   -> actual key: "<projectId>:setup:local:strapi"

const PROJECT_ID = process.env.NEXT_PUBLIC_PROJECT_ID || "default";

/** Namespace a setup storage key with the per-project id. */
export function setupKey(key: string): string {
    return `${PROJECT_ID}:${key}`;
}

/**
 * Count ticked checklist items across a phase's storageKeys. Reads the SAME
 * namespaced localStorage entries the Checklist + PhaseCard components write,
 * so progress shown in the corner-nav dropdown matches the cards exactly.
 * Browser-only — returns 0 during SSR / before hydration. Defensive against
 * private-mode + malformed JSON.
 */
export function countDoneItems(checklistKeys: string[]): number {
    if (typeof window === "undefined") return 0;
    let total = 0;
    try {
        for (const key of checklistKeys) {
            const stored = localStorage.getItem(setupKey(key));
            if (stored) {
                const parsed = JSON.parse(stored) as Record<string, boolean>;
                total += Object.values(parsed).filter(Boolean).length;
            }
        }
    } catch {
        // ignore — private mode, malformed JSON, etc.
    }
    return total;
}
