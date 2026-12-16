"use client";

// Shows its children only for the CMS host and/or media storage picked with the
// switches on /setup. Lets shared phase pages (Spaces, Vercel, ...) say
// "Railway" or "DigitalOcean" where it matters without a client page.

import { useSetupHost, useSetupMedia } from "@/lib/setup-host";
import type { AtomForHostProps } from "./propTypes";

export function AtomForHost({ host, media, children }: AtomForHostProps) {
    const pickedHost = useSetupHost();
    const pickedMedia = useSetupMedia();
    if (host && host !== pickedHost) return null;
    if (media && media !== pickedMedia) return null;
    return <>{children}</>;
}
