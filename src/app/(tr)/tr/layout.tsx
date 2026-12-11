import type { ReactNode } from "react";
import "@/app/globals.css";
import RootDocument from "@/components/layout/RootDocument";
import { buildMetadata } from "@/config/metadata";

export const metadata = buildMetadata("tr");
export { viewport } from "@/config/metadata";

export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument locale="tr">{children}</RootDocument>;
}
