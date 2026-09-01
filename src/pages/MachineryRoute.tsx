import { useParams } from "react-router-dom";
import { MACHINERY_CATEGORIES } from "@/data/machinery";
import MachineryCategoryDetail from "./MachineryCategoryDetail";
import MachineDetail from "./MachineDetail";

/**
 * `/machinery/:slug` serves two shapes of page: a category landing page
 * (mobile-crane, piling-machine, …) or a single machine detail page.
 */
const MachineryRoute = () => {
  const { slug } = useParams<{ slug: string }>();
  const isCategory = MACHINERY_CATEGORIES.some((c) => c.id === slug);
  return isCategory ? <MachineryCategoryDetail /> : <MachineDetail />;
};

export default MachineryRoute;
