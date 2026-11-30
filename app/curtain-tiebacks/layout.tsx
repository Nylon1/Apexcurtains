import type { ReactNode } from "react";
import { DressingGateway } from "@/components/advice/dressing/DressingConnections";
export default function Layout({ children }: { children: ReactNode }) { return <>{children}<DressingGateway /></>; }
