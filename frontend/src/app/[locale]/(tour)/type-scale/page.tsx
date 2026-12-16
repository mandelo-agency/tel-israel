import { TourStep } from "@/components/TourStep";
import { getStep } from "@/lib/tour-steps";
import { notFound } from "next/navigation";
export default function Page() { const s = getStep("type-scale"); if (!s) notFound(); return <TourStep step={s} />; }
