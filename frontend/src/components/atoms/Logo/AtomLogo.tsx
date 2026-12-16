import Image from "next/image";
import type { AtomLogoProps } from "./propTypes";

const LOGOS = {
    full: { src: "/brand/logo.svg", width: 139, height: 44 },
    mark: { src: "/brand/logo-mark.svg", width: 49, height: 48 },
} as const;

export function AtomLogo({ variant = "full", height, className }: AtomLogoProps) {
    const logo = LOGOS[variant];
    const h = height ?? logo.height;
    return (
        <Image
            src={logo.src}
            alt="Samen Duurzaam"
            width={Math.round((logo.width * h) / logo.height)}
            height={h}
            className={className}
            priority={variant === "full"}
            unoptimized
        />
    );
}
