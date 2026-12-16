import type { ReactNode } from "react";
import type { SetupHost, SetupMedia } from "@/lib/setup-host";

export type AtomForHostProps = {
    /** Render children only when this CMS host is picked on /setup. */
    host?: SetupHost;
    /** Render children only when this media storage is in use (DigitalOcean host = always Spaces). */
    media?: SetupMedia;
    children: ReactNode;
};
