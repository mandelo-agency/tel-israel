import { notFound } from "next/navigation";
import { Hero55 } from "@/components/hero55";
import { Feature87 } from "@/components/feature87";

export default function StyleguidePage() {
    if (process.env.NODE_ENV === "production") notFound();

    return (
        <main data-bg="#ffffff" className="bg-white text-neutral-900">
            <Hero55 heading="Heading 1" />
            <Feature87 />
        </main>
    );
}
