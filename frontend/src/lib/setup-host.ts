"use client";

// frontend/src/lib/setup-host.ts
//
// Which host the setup guide walks through for the CMS: Railway (default) or
// DigitalOcean, and on Railway where uploads go: DigitalOcean Spaces (default,
// CDN, best for video) or a Railway volume. DigitalOcean always uses Spaces.
// Picked with the switches on /setup and saved in localStorage (namespaced per
// project, like the checklists). The overview cards, the corner "Phases"
// dropdown and <AtomForHost> blocks on shared pages all read it here.
//
// useSyncExternalStore keeps every reader in the same tab in sync (a custom
// event, since `storage` only fires across tabs) and renders the default on the
// server, so hydration never mismatches.

import { useSyncExternalStore } from "react";
import { setupKey } from "@/lib/setup-storage";

export type SetupHost = "railway" | "digitalocean";

export type SetupMedia = "spaces" | "volume";

export const DEFAULT_SETUP_HOST: SetupHost = "railway";
export const DEFAULT_SETUP_MEDIA: SetupMedia = "spaces";

const EVENT = "setup-host-change";
const hostKey = () => setupKey("setup:host");
const mediaKey = () => setupKey("setup:media");

function readKey(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function readHost(): SetupHost {
    return readKey(hostKey()) === "digitalocean" ? "digitalocean" : "railway";
}

/** Effective media: DigitalOcean always uses Spaces. */
function readMedia(): SetupMedia {
    if (readHost() === "digitalocean") return "spaces";
    return readKey(mediaKey()) === "volume" ? "volume" : "spaces";
}

function write(key: string, value: string) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // private mode: the switch still works for this render
    }
    window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
    window.addEventListener(EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
        window.removeEventListener(EVENT, onChange);
        window.removeEventListener("storage", onChange);
    };
}

export const setSetupHost = (host: SetupHost) => write(hostKey(), host);
export const setSetupMedia = (media: SetupMedia) => write(mediaKey(), media);

export function useSetupHost(): SetupHost {
    return useSyncExternalStore(subscribe, readHost, () => DEFAULT_SETUP_HOST);
}

export function useSetupMedia(): SetupMedia {
    return useSyncExternalStore(subscribe, readMedia, () => DEFAULT_SETUP_MEDIA);
}
