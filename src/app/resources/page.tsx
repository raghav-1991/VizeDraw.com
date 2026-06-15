import type { Metadata } from "next";
import ResourcesPageContent from "@/components/pages/ResourcesPageContent";

export const metadata: Metadata = {
  title: "Resources — VizeDraw",
  description:
    "Learn how VizeDraw fits your drawing workflow. Product documentation, use case guides, pricing information, and FAQ.",
};

export default function ResourcesPage() {
  return <ResourcesPageContent />;
}
