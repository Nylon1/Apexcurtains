import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Architectural Window Library | Shaped, Tall, Wide & Curved",
  description: "Explore curtain guidance by window geometry: apex, gable, triangular, tall, wide and curved glazing. Find track advice, genuine projects and specialist consultation.",
  alternates: { canonical: "https://www.apexcurtains.com/window-types" },
};

export default function WindowTypesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
