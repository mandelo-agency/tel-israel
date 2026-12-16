import { getNavigation } from "@/lib/navigation";
import { OrganismNavigationClient } from "./OrganismNavigationClient";

/** The sticky site navigation, from the CMS (Navigation single type). Renders nothing if the CMS is unreachable. */
export async function OrganismNavigation() {
    const data = await getNavigation();
    if (!data) return null;
    return <OrganismNavigationClient data={data} />;
}
