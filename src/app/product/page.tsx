import type { Metadata } from "next";
import ProductPageContent from "@/components/pages/ProductPageContent";

export const metadata: Metadata = {
  title: "Product Overview — VizeDraw",
  description:
    "VizeDraw is a drawing workspace for review and revision control. Upload, organise, review, compare, and sign off on technical drawing sets in one place.",
};

export default function ProductPage() {
  return <ProductPageContent />;
}
