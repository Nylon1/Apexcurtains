import type { ComponentProps } from "react";
import WindowGeometry from "./WindowGeometry";
import PhaseTwoGeometry from "./PhaseTwoGeometry";
import { isPhaseTwoGeometry } from "@/lib/architectural-windows/phase-two-geometry";
export default function DirectoryGeometry(props: ComponentProps<typeof WindowGeometry>) {
  return isPhaseTwoGeometry(props.kind) ? <PhaseTwoGeometry {...props} /> : <WindowGeometry {...props} />;
}
