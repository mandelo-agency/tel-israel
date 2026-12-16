import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface Hero55Props {
    className?: string;
    heading?: string;
    description?: string;
    badge?: string;
    announcement?: string;
    primaryCta?: { text: string; href: string };
    secondaryCta?: { text: string; href: string };
}

const Hero55 = ({
    className,
    heading = "A polished starting point",
    description = "",
    badge = "New",
    announcement = "Your boilerplate is ready",
    primaryCta = { text: "Get started", href: "#" },
    secondaryCta = { text: "Learn more", href: "#" },
}: Hero55Props) => {
    return (
        <section className={cn("relative min-h-screen overflow-hidden flex justify-center", className)}>
            <picture className="pointer-events-none absolute inset-0 z-0 block">
                <img src="/img/shadow-overlay.png" alt="" aria-hidden className="h-full w-full object-cover object-top" />
            </picture>
            <div className="relative container flex flex-col items-center justify-center">
                <div className="flex flex-col items-center gap-10 text-center">
                    <a href="#" className="flex items-center gap-2 rounded-full px-2 py-1 text-sm transition-colors hover:bg-muted">
                        <Badge>{badge}</Badge>
                        {announcement}
                        <ArrowRight className="h-auto w-4" />
                    </a>
                    <h1>{heading}</h1>
                    {description ? <p className="max-w-xl text-muted-foreground">{description}</p> : null}
                    <div className="flex w-full flex-col justify-center gap-2 sm:flex-row">
                        <Button size="lg" asChild>
                            <Link href={primaryCta.href}>{primaryCta.text}</Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href={secondaryCta.href}>{secondaryCta.text}</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export { Hero55 };
