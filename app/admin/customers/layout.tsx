import type { Metadata } from "next";
import "../atelier/atelier.css";
import "./customers.css";
export const metadata: Metadata = {
  title: "Customers & enquiries",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
