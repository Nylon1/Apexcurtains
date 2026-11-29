"use client";
import type { ComponentProps } from "react";
import ArrangementControls from "./ArrangementControls";
import PhaseTwoGeometry from "./PhaseTwoGeometry";
export default function PhaseTwoFinishedArrangement(props: Omit<ComponentProps<typeof ArrangementControls>, "Drawing">) {
  return <ArrangementControls {...props} Drawing={PhaseTwoGeometry} />;
}
