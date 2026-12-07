import { createEditionRoute } from "@/lib/edition-route";

const route = createEditionRoute();

export const generateMetadata = route.generateMetadata;
export default route.Page;
