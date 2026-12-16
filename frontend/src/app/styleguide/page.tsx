import { notFound } from "next/navigation";
import { TemplateStyleguide } from "@/components/templates/Styleguide/TemplateStyleguide";

export default function StyleguidePage() {
    if (process.env.NODE_ENV === "production") notFound();

    return <TemplateStyleguide />;
}
