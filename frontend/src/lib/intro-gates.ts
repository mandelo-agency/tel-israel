/** Preloader finished — persists for the tab session (survives locale remounts). */
let preloaderComplete = false;

/** First-load hero intro finished — persists for the tab session. */
let firstLoadHeroIntroComplete = false;

const preloaderListeners = new Set<() => void>();
const heroIntroListeners = new Set<() => void>();

function notify(listeners: Set<() => void>) {
    listeners.forEach((listener) => listener());
}

export function isPreloaderComplete(): boolean {
    return preloaderComplete;
}

export function markPreloaderComplete(): void {
    if (preloaderComplete) return;
    preloaderComplete = true;
    notify(preloaderListeners);
}

export function subscribePreloaderComplete(listener: () => void): () => void {
    preloaderListeners.add(listener);
    if (preloaderComplete) listener();
    return () => preloaderListeners.delete(listener);
}

export function isFirstLoadHeroIntroComplete(): boolean {
    return firstLoadHeroIntroComplete;
}

export function markFirstLoadHeroIntroComplete(): void {
    if (firstLoadHeroIntroComplete) return;
    firstLoadHeroIntroComplete = true;
    notify(heroIntroListeners);
}

export function subscribeFirstLoadHeroIntroComplete(listener: () => void): () => void {
    heroIntroListeners.add(listener);
    if (firstLoadHeroIntroComplete) listener();
    return () => heroIntroListeners.delete(listener);
}

/** Marquee can engage after preloader and (on first visit) hero intro resolve. */
export function isMarqueeEngageReady(): boolean {
    return preloaderComplete && firstLoadHeroIntroComplete;
}

export function subscribeMarqueeEngageReady(listener: () => void): () => void {
    const sync = () => {
        if (isMarqueeEngageReady()) listener();
    };

    const offPreloader = subscribePreloaderComplete(sync);
    const offHero = subscribeFirstLoadHeroIntroComplete(sync);
    sync();

    return () => {
        offPreloader();
        offHero();
    };
}
