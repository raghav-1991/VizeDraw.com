import type { Metadata } from "next";
import UseCasesPageContent from "@/components/pages/UseCasesPageContent";

export const metadata: Metadata = {
  title: "Use Cases — VizeDraw",
  description:
    "Industry-specific workflows for construction, manufacturing, engineering, fabrication, estimating, and project teams.",
};

export default function UseCasesPage() {
  return <UseCasesPageContent />;
}
