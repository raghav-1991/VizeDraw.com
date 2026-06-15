import type { Metadata } from "next";
import FeaturesPageContent from "@/components/pages/FeaturesPageContent";

export const metadata: Metadata = {
  title: "Features — VizeDraw",
  description:
    "Nine core capabilities that replace scattered PDF tools with a single workspace built for technical drawings.",
};

export default function FeaturesPage() {
  return <FeaturesPageContent />;
}
