import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

/**
 * Header chassis — boilerplate shell. Fixed to the top (stays on screen while
 * scrolling), transparent (no background on the bar itself), so page content
 * shows through. The LocaleSwitcher (core i18n — keep it) carries its own
 * background so it stays readable on light AND dark pages. Drop your
 * per-project nav in where marked. The prebuilt `navbar17` shadcnblocks block
 * still lives in src/components/ if you'd rather start from that instead.
 */
export function Header() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 py-4">
            <nav className="container flex items-center justify-between">
                {/* Logo slot — replace with your mark */}
                <Link href="/" className="text-lg font-semibold tracking-tighter">
                    {/* brand */}
                </Link>

                {/* Nav slot — drop your links here */}
                <div className="flex items-center gap-6">{/* e.g. <Link href="/about">About</Link> */}</div>

                <div className="flex items-center gap-2">
                    <LocaleSwitcher />
                </div>
            </nav>
        </header>
    );
}
