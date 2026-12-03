import { infoRoute } from "../../components/info/InfoPage";

const route = infoRoute("terms");

export const generateMetadata = route.generateMetadata;
export default route.Page;
