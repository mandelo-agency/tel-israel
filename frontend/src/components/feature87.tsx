import { CheckCircle, Edit, List, type LucideIcon, MessagesSquare, Timer } from "lucide-react";

import { cn } from "@/lib/utils";

interface Image {
    src: string;
    alt: string;
}
interface Feature {
    title: string;
}
interface FeatureSingleFocusProps {
    heading: string;
    description: string;
    image: Image;
    features?: Feature[];
    className?: string;
}

type Props = Partial<FeatureSingleFocusProps>;

const defaultProps: FeatureSingleFocusProps = {
    heading: "Heading 2",
    description:
        "Body copy in Public Sans — the level above is a bare <h2>, sized only by the type scale in layout.css. Change the scale and this heading changes everywhere it's used.",
    features: [
        { title: "Bare semantic headings" },
        { title: "Tailwind utilities only" },
        { title: "Token-driven colours" },
        { title: "Absolute picture, object-cover" },
        { title: "Loading state on every image" },
    ],
    image: {
        src: "/img/feature-87.jpg",
        alt: "Project image demonstrating the picture convention",
    },
};

const ICONS: LucideIcon[] = [MessagesSquare, Edit, CheckCircle, List, Timer];
const MAX_FEATURES = 5;

const Feature87 = (props: Props) => {
    const { heading, description, image, features, className } = {
        ...defaultProps,
        ...props,
    };

    const items = (features ?? []).slice(0, MAX_FEATURES);

    return (
        <section className={cn("container", className)}>
            <div className="grid gap-16 lg:grid-cols-3">
                <div className="flex flex-col justify-between gap-8">
                    <div>
                        <h2>{heading}</h2>
                        <p className="mt-6 text-muted-foreground">{description}</p>
                    </div>
                    {items.length > 0 ? (
                        <div className="flex flex-col gap-3">
                            {items.map((item, index) => {
                                const Icon = ICONS[index] ?? MessagesSquare;
                                return (
                                    <div
                                        className="flex items-center gap-2 font-mono text-sm text-muted-foreground"
                                        key={`${item.title}-${index}`}
                                    >
                                        <Icon className="h-auto w-4" />
                                        {item.title}
                                    </div>
                                );
                            })}
                        </div>
                    ) : null}
                </div>
                <div className="lg:col-span-2">
                    <picture className="relative block aspect-[4/3] overflow-hidden rounded-lg border border-border before:absolute before:inset-0 before:animate-pulse before:bg-muted before:content-['']">
                        <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </picture>
                </div>
            </div>
        </section>
    );
};

export { Feature87 };
