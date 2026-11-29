import ArchitecturalPage, { architecturalMetadata } from "@/components/architectural-windows/ArchitecturalPage";
import { phaseTwoPage } from "@/lib/architectural-windows/phase-two";
const page = phaseTwoPage("glass-box-extension");
export const metadata = architecturalMetadata(page);
export default function Page() {
  return <ArchitecturalPage page={page} />;
}
