import { BadgeCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Feature271Props {
  className?: string;
}

const features = [
  "i18n — next-intl, nl + en",
  "Smooth scroll — Lenis + ScrollTrigger",
  "Scroll animations — useScrollAnimations",
  "Page transitions — auto fade per link",
  "shadcn/ui + shadcnblocks",
  "Strapi 5 — typed CMS",
];

const Feature271 = ({ className }: Feature271Props) => {
  return (
    <section className={cn("relative h-svh min-h-[640px] overflow-hidden", className)}>
      <picture className="pointer-events-none absolute inset-0 z-0 block">
        <img src="/img/shadow-overlay.png" alt="" aria-hidden className="h-full w-full object-cover object-top" />
      </picture>

      <div className="relative z-10 container flex h-full flex-col items-center justify-center gap-10 text-center">
        <div className="flex flex-col items-center gap-5">
          <Badge variant="outline" className="w-fit rounded-full bg-background/70 px-4 py-1 text-sm">
            Strapi + Next starter
          </Badge>
          <h1 className="text-center">Strapi + Next boilerplate</h1>
          <p className="max-w-md text-muted-foreground">
            This placeholder is where your homepage goes. Before you replace it, take the tour — it walks through everything that&apos;s already wired up, using the page transitions themselves.
          </p>
        </div>

        <div className="flex w-full max-w-lg items-center gap-4">
          <span className="h-px w-full bg-muted-foreground/20" />
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap">What's inside</p>
          <span className="h-px w-full bg-muted-foreground/20" />
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-3 text-left sm:grid-cols-2">
          {features.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <BadgeCheck className="size-4 shrink-0 text-primary" />
              <p className="text-foreground">{item}</p>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button size="lg" asChild><Link href="/fonts" data-bg="#000000">Take the tour first</Link></Button>
        </div>
      </div>
    </section>
  );
};

export { Feature271 };
