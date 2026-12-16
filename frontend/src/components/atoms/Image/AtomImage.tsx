import Image from "next/image";
import { getStrapiMediaUrl } from "@/lib/strapi";
import type { AtomImageProps } from "./propTypes";

/** A Strapi image through next/image: absolute src, Strapi's own width/height, SVGs unoptimized. Size it with CSS. */
export function AtomImage({ media, alt, sizes, priority, fill, className }: AtomImageProps) {
    const isSvg = media.mime === "image/svg+xml" || /\.svg($|\?)/i.test(media.url);
    const text = alt ?? media.alternativeText ?? "";
    const common = {
        src: getStrapiMediaUrl(media.url),
        sizes,
        priority,
        unoptimized: isSvg,
        className,
    };

    if (fill) return <Image {...common} alt={text} fill />;
    return <Image {...common} alt={text} width={media.width ?? 0} height={media.height ?? 0} />;
}
