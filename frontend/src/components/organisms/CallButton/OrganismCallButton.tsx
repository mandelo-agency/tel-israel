import { getCallButton } from "@/lib/call-button";
import { OrganismCallButtonFloat } from "./OrganismCallButtonFloat";

/** Floating "Meteen even bellen?" button, bottom right on every page. Renders nothing when switched off in the CMS. */
export async function OrganismCallButton() {
    const data = await getCallButton();
    if (!data?.enabled || !data.label || !data.phoneNumber) return null;

    return (
        <OrganismCallButtonFloat
            label={data.label}
            phoneNumber={data.phoneNumber}
            avatar={data.avatar}
        />
    );
}
