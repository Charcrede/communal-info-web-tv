import { sections } from "@/lib/editorial";
import { createEditionRoute } from "@/lib/edition-route";

const route = createEditionRoute(sections[3]);

export const generateMetadata = route.generateMetadata;
export default route.Page;
