import type { HeroBlock } from "@/types/strapi";

export function Hero({ heading, subheading }: HeroBlock) {
    return (
        <section>
            <div className="container">
                <h1>{heading}</h1>
                {subheading ? <p className="mt-4 max-w-2xl text-lg text-neutral-600">{subheading}</p> : null}
            </div>
        </section>
    );
}
