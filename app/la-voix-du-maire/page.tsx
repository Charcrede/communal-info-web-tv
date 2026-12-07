import { sections } from "@/lib/editorial";
import { createEditionRoute } from "@/lib/edition-route";

const route = createEditionRoute(sections[0]);

export const generateMetadata = route.generateMetadata;
export default route.Page;
