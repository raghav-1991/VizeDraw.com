import type { Metadata } from "next";
import PricingPageContent from "@/components/pages/PricingPageContent";

export const metadata: Metadata = {
  title: "Pricing — VizeDraw",
  description:
    "Annual plans for teams and enterprises, including AI credits, storage add-ons, and free plan to get started.",
};

export default function PricingPage() {
  return <PricingPageContent />;
}
