import { cn } from "@/lib/utils";
import { icons } from "./icons";
import type { AtomIconProps } from "./propTypes";

export function AtomIcon({ name, size = 16, className, title }: AtomIconProps) {
    const icon = icons[name];
    const [, , w, h] = icon.viewBox.split(" ").map(Number);

    return (
        <svg
            viewBox={icon.viewBox}
            width={(size * w) / h}
            height={size}
            fill="none"
            className={cn("shrink-0", className)}
            role={title ? "img" : undefined}
            aria-label={title}
            aria-hidden={title ? undefined : true}
            focusable="false"
            // Static, trusted markup from icons.ts (design paths), never user input.
            dangerouslySetInnerHTML={{ __html: icon.body }}
        />
    );
}
