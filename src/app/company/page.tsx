import type { Metadata } from "next";
import CompanyPageContent from "@/components/pages/CompanyPageContent";

export const metadata: Metadata = {
  title: "Company — VizeDraw by Zenitude",
  description:
    "Zenitude builds VizeDraw, a specialised drawing workspace for construction, manufacturing, engineering, and fabrication teams.",
};

export default function CompanyPage() {
  return <CompanyPageContent />;
}
