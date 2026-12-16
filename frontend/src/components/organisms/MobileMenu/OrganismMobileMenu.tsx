"use client";

import { AtomImage } from "@/components/atoms/Image/AtomImage";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIcon } from "@/components/atoms/Icon/AtomIcon";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { AtomLink } from "@/components/atoms/Link/AtomLink";
import { MoleculeNavCard } from "@/components/molecules/NavCard/MoleculeNavCard";
import { NAV_COPY } from "@/components/organisms/Navigation/copy";
import type { NavDropdown } from "@/components/organisms/Navigation/propTypes";
import Link from "next/link";
import { sharedLinkProps } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { OrganismMobileMenuProps } from "./propTypes";

const ROW = "flex min-h-14 w-full items-center justify-between gap-2 border-b border-line text-left text-[1.25rem] font-semibold tracking-[-0.03em] text-navy";

/**
 * Full-screen menu below xl, opened by the "Menu" pill. Modal dialog: focus stays inside,
 * Escape and the close button close it, the page behind doesn't scroll. A dropdown opens as
 * a second screen that slides in (like companial), with its cards in two columns.
 */
export function OrganismMobileMenu({ data, open, onOpenChange, returnFocusRef }: OrganismMobileMenuProps) {
    const [active, setActive] = useState<NavDropdown | null>(null);
    const depth = active ? 1 : 0;
    const backRef = useRef<HTMLButtonElement>(null);
    const rowRefs = useRef(new Map<number, HTMLButtonElement>());
    const returnTo = useRef<number | null>(null);

    // The screen that slides away turns inert, so move focus along: to "back" on the second
    // screen, and back to the row that opened it when returning.
    useEffect(() => {
        if (active) {
            backRef.current?.focus({ preventScroll: true });
        } else if (returnTo.current !== null) {
            rowRefs.current.get(returnTo.current)?.focus({ preventScroll: true });
            returnTo.current = null;
        }
    }, [active]);

    const onOpenChangeAndReset = (next: boolean) => {
        if (!next) setActive(null);
        onOpenChange(next);
    };
    // Following any link closes the menu.
    const closeOnLink = (event: MouseEvent) => {
        if ((event.target as Element).closest("a[href]")) onOpenChangeAndReset(false);
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChangeAndReset}>
            <Dialog.Portal>
                <Dialog.Content
                    aria-describedby={undefined}
                    onClick={closeOnLink}
                    onCloseAutoFocus={(event) => {
                        if (!returnFocusRef?.current) return;
                        event.preventDefault();
                        returnFocusRef.current.focus({ preventScroll: true });
                    }}
                    className="mobile-menu fixed inset-0 z-[60] flex flex-col bg-white outline-none xl:hidden"
                >
                    <Dialog.Title className="sr-only">{NAV_COPY.menu}</Dialog.Title>

                    <div className="container pt-4">
                        <div className="flex h-[72px] items-center justify-between pr-3 pl-4">
                            <Link href="/" aria-label={NAV_COPY.home} className="block rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-green">
                                {data.logo && <AtomImage media={data.logo} alt="" className="h-11 w-[139px]" />}
                            </Link>
                            <Dialog.Close asChild>
                                <AtomIconButton icon="close" label={NAV_COPY.closeMenu} variant="grey" size="lg" />
                            </Dialog.Close>
                        </div>
                    </div>

                    <div className="relative min-h-0 flex-1 overflow-hidden">
                        <Layer hidden={depth !== 0} offset={0 - depth}>
                            <ul className="flex flex-col">
                                {data.items.map((item) => (
                                    <li key={`${item.__component}-${item.id}`}>
                                        {item.__component === "navigation.dropdown" ? (
                                            <button
                                                type="button"
                                                className={ROW}
                                                onClick={() => setActive(item)}
                                                ref={(el) => {
                                                    if (el) rowRefs.current.set(item.id, el);
                                                    else rowRefs.current.delete(item.id);
                                                }}
                                            >
                                                {item.label}
                                                <AtomIcon name="chevron-right" size={12} />
                                            </button>
                                        ) : (
                                            <AtomLink variant="nav" {...sharedLinkProps(item)} className={ROW}>
                                                {item.label}
                                            </AtomLink>
                                        )}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8 flex flex-wrap gap-2">
                                {data.secondaryButton && (
                                    <AtomButton variant="secondary" {...sharedLinkProps(data.secondaryButton)}>
                                        {data.secondaryButton.label}
                                    </AtomButton>
                                )}
                                {data.primaryButton && (
                                    <AtomButton {...sharedLinkProps(data.primaryButton)}>{data.primaryButton.label}</AtomButton>
                                )}
                            </div>
                        </Layer>

                        <Layer hidden={depth !== 1} offset={1 - depth}>
                            {active && (
                                <>
                                    <button
                                        ref={backRef}
                                        type="button"
                                        className={cn(ROW, "justify-start")}
                                        aria-label={`${NAV_COPY.back}: ${active.label}`}
                                        onClick={() => {
                                            returnTo.current = active.id;
                                            setActive(null);
                                        }}
                                    >
                                        <AtomIcon name="chevron-right" size={12} className="rotate-180" />
                                        {active.label}
                                    </button>
                                    <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                                        {active.cards.map((card) => (
                                            <MoleculeNavCard key={card.id} card={card} cardStyle={active.cardStyle} size="sm" />
                                        ))}
                                    </div>
                                </>
                            )}
                        </Layer>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

/** One screen of the menu. Off-screen screens are inert: not focusable, not read out. */
function Layer({ hidden, offset, children }: { hidden: boolean; offset: number; children: ReactNode }) {
    return (
        <div
            inert={hidden || undefined}
            style={{ transform: `translateX(${offset * 100}%)` }}
            className="absolute inset-0 overflow-y-auto transition-transform duration-[var(--duration-base)] ease-signature motion-reduce:transition-none"
            data-lenis-prevent
        >
            <div className="container pt-4 pb-10">
                <div className="px-4">{children}</div>
            </div>
        </div>
    );
}
