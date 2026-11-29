"use client";
import type { ComponentProps } from "react";
import ArrangementControls from "./ArrangementControls";
import WindowGeometry from "./WindowGeometry";
export default function FinishedArrangement(props: Omit<ComponentProps<typeof ArrangementControls>, "Drawing">) {
  return <ArrangementControls {...props} Drawing={WindowGeometry} />;
}
