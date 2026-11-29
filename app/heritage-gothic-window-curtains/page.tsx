import ArchitecturalPage, {
  architecturalMetadata,
} from "@/components/architectural-windows/ArchitecturalPage";
import { architecturalPages } from "@/lib/architectural-windows/pages";
const page = architecturalPages.find((item) => item.id === "heritage-gothic")!;
export const metadata = architecturalMetadata(page);
export default function Page() {
  return <ArchitecturalPage page={page} />;
}
