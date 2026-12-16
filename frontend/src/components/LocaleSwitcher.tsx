"use client";

import { useLocale } from "next-intl";
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { usePageTransition } from "@/components/transitions/PageTransition";
import { useLenis } from "@/components/providers/LenisProvider";
import { useIsDarkPage } from "@/lib/use-is-dark-page";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const current = useLocale();
  const { playLeave } = usePageTransition();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);

  // The switcher lives in the global Header, so unlike the in-page Home/Steps
  // pills it has no `step.dark` to read. This hook reads the CURRENT page's
  // data-bg and flips the styling the same way — so the pill + dropdown are
  // readable on BOTH the white homepage and the dark tour pages, adapting
  // rather than being hardcoded to one. Matches the Home pill's two branches.
  const isDark = useIsDarkPage();

  const switchTo = (locale: string) => {
    setOpen(false); // close immediately — the page fade shouldn't leave the menu floating
    if (locale === current) return;
    playLeave(() => {
      router.replace(pathname, { locale });
      lenis?.scrollTo(0, { immediate: true });
    });
  };

  // SAME two variants the Home pill uses (TourStep.tsx) — kept identical so the
  // three controls (Home, Steps, language) read as one set on any background.
  const pill = isDark
    ? "border-white/15 bg-white/5 text-white/60 hover:border-white/40 hover:text-white"
    : "border-neutral-200 bg-white/70 text-neutral-500 hover:border-neutral-400 hover:text-neutral-900";

  const menu = isDark
    ? "border-white/15 bg-neutral-900/90 text-white"
    : "border-neutral-200 bg-white/90 text-neutral-900";

  const item = isDark
    ? "text-white/70 focus:bg-white/10 focus:!text-white"
    : "text-neutral-600 focus:bg-neutral-100 focus:!text-neutral-900";

  return (
    <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Switch language"
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[0.7rem] uppercase tracking-widest backdrop-blur transition-colors outline-none focus:outline-none focus-visible:outline-none ${pill}`}
        >
          {current}
          <ChevronDown className="size-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className={`min-w-32 rounded-2xl border p-1.5 shadow-none ring-0 backdrop-blur ${menu}`}
      >
        {routing.locales.map((l) => (
          <DropdownMenuItem
            key={l}
            onSelect={() => switchTo(l)}
            className={`flex items-center justify-between rounded-xl px-2.5 py-2 uppercase ${item}`}
          >
            {l}
            {l === current ? <Check className="size-4" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
