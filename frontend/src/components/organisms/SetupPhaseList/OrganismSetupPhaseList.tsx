"use client";

// The /setup phase cards plus the switches: CMS host (Railway / DigitalOcean)
// and, on Railway, where uploads go (DigitalOcean Spaces / Railway volume).
// Phases come from lib/setup-phases.ts → phasesFor; "live" phases get their
// own "Before live" heading below the setup phases.
//
// Phase 01 seeds its checklist as fully ticked on first visit: landing on
// /setup is the proof it worked (see PhaseCard → seedComplete).

import { PhaseCard } from "@/components/setup/PhaseCard";
import { MoleculeSegmentedSwitch } from "@/components/molecules/SegmentedSwitch/MoleculeSegmentedSwitch";
import { phasesFor } from "@/lib/setup-phases";
import { setSetupHost, setSetupMedia, useSetupHost, useSetupMedia, type SetupHost, type SetupMedia } from "@/lib/setup-host";

const LOCAL_SEED = {
    seedComplete: true,
    checklistItemIds: { "setup:local:running": ["strapi-up", "frontend-up"] },
};

const HOSTS: { value: SetupHost; label: string; icon: string }[] = [
    { value: "railway", label: "Railway", icon: "🚂" },
    { value: "digitalocean", label: "DigitalOcean", icon: "🌊" },
];

const MEDIA: { value: SetupMedia; label: string; icon: string }[] = [
    { value: "spaces", label: "DigitalOcean Spaces", icon: "🌊" },
    { value: "volume", label: "Railway volume", icon: "🚂" },
];

export function OrganismSetupPhaseList() {
    const host = useSetupHost();
    const media = useSetupMedia();
    const phases = phasesFor(host, media);
    const setupPhases = phases.filter((p) => !p.stage);
    const livePhases = phases.filter((p) => p.stage === "live");

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm text-white/60">Where does the CMS run?</span>
                <MoleculeSegmentedSwitch label="CMS host" options={HOSTS} value={host} onChange={setSetupHost} />
            </div>
            {host === "railway" ? (
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm text-white/60">Where do uploads go?</span>
                        <MoleculeSegmentedSwitch label="Media storage" options={MEDIA} value={media} onChange={setSetupMedia} />
                    </div>
                    <p className="text-xs leading-relaxed text-white/40">
                        Spaces puts a CDN in front of your media: pick it when blocks carry video or lots of images. A volume is simpler (one account), fine for a few images; Next/Image caches those on Vercel anyway.
                    </p>
                </div>
            ) : null}
            <ol className="flex flex-col gap-4">
                {setupPhases.map((phase) => (
                    <li key={phase.slug}>
                        <PhaseCard phase={phase.slug === "local" ? { ...phase, ...LOCAL_SEED } : phase} />
                    </li>
                ))}
            </ol>
            <div className="flex flex-col gap-2 pt-10">
                <span className="font-mono text-xs uppercase tracking-widest text-white/50">Before live</span>
                <h2 className="text-2xl font-medium">From working to launch-ready.</h2>
                <p className="text-sm leading-relaxed text-white/60">
                    Work through these while you build, in this order. Skip what doesn&apos;t apply. The last phase removes this guide, so only the client&apos;s site stays.
                </p>
            </div>
            <ol className="flex flex-col gap-4">
                {livePhases.map((phase) => (
                    <li key={phase.slug}>
                        <PhaseCard phase={phase} />
                    </li>
                ))}
            </ol>
        </div>
    );
}
