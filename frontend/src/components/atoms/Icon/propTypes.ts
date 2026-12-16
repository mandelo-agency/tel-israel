import type { IconName } from "./icons";

export type AtomIconProps = {
    name: IconName;
    /** Rendered height in px; width follows the icon's aspect ratio. Default 16. */
    size?: number;
    className?: string;
    /** Accessible name. Leave empty for decorative icons (the default). */
    title?: string;
};
