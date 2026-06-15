import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProblemsSection from "@/components/home/ProblemsSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import UseCasesSection from "@/components/home/UseCasesSection";
import WorkflowSection from "@/components/home/WorkflowSection";
import BeforeAfterSection from "@/components/home/BeforeAfterSection";
import EnterpriseSection from "@/components/home/EnterpriseSection";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

// Three.js requires browser APIs — disable SSR
const ProductScene3D = dynamic(
  () => import("@/components/home/ProductScene3D"),
  { ssr: false, loading: () => <div style={{ height: "100px" }} /> }
);

const GlobalCanvas3D = dynamic(
  () => import("@/components/canvas/GlobalCanvas3D"),
  { ssr: false }
);

export default function HomePage() {
  return (
    <>
      <GlobalCanvas3D />
      <HeroSection />
      <CategorySection />
      <ProductScene3D />
      <ProblemsSection />
      <FeaturesSection />
      <UseCasesSection />
      <WorkflowSection />
      <BeforeAfterSection />
      <EnterpriseSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
