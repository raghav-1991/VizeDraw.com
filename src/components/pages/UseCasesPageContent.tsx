"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageCTASection from "@/components/PageCTASection";

const ease = [0.22, 0.61, 0.36, 1] as const;

const useCases = [
  {
    id: "construction",
    title: "Construction",
    audience: "Contractors, subcontractors, estimators, project managers, and construction engineering teams.",
    description:
      "Construction teams manage drawing sets through bid, coordination, IFC issue, and fabrication — often across multiple subcontractors and disciplines. VizeDraw organises that process without the shared-drive chaos.",
    workflows: [
      "Bid drawing review",
      "IFC drawing review",
      "Drawing package organisation",
      "Revision tracking",
      "Subcontractor coordination",
      "RFI and review preparation",
      "Fabrication drawing review",
    ],
    accent: { glow: "rgba(245,158,11,", text: "#FCD34D" },
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    audience: "Engineering, production, quality, procurement, and fabrication teams.",
    description:
      "Manufacturing teams review part prints, assembly drawings, and production documents across engineering changes, supplier submittals, and quality inspections. VizeDraw keeps revisions accurate and reviews structured.",
    workflows: [
      "Manufacturing drawing organisation",
      "Part and assembly drawing review",
      "Revision management",
      "Quality inspection support",
      "Supplier drawing review",
      "Engineering change understanding",
      "Production document clarity",
    ],
    accent: { glow: "rgba(15,118,110,", text: "#2dd4bf" },
  },
  {
    id: "engineering",
    title: "Engineering",
    audience: "Design engineers, structural/MEP coordinators, and technical leads reviewing issued-for-construction sets.",
    description:
      "Engineering teams coordinate drawing sets across disciplines, check dimensions against scale, and mark up IFC packages before sign-off. VizeDraw makes that review structured and traceable.",
    workflows: [
      "Design review markups",
      "Revision comparison",
      "Scale-calibrated dimension checking",
      "Cross-discipline sheet search",
      "Drawing overlay coordination",
    ],
    accent: { glow: "rgba(139,92,246,", text: "#A78BFA" },
  },
  {
    id: "fabrication",
    title: "Fabrication",
    audience: "Shop drawing reviewers, detailers, and fabrication coordinators translating design intent to production.",
    description:
      "Fabrication teams translate design drawings into production-ready packages. VizeDraw helps compare shop drawings against issued sets, track markup status, and prepare vendor response packages.",
    workflows: [
      "Shop drawing comparison",
      "Takeoff profiles",
      "Markup status workflow",
      "Vendor response packages",
    ],
    accent: { glow: "rgba(34,197,94,", text: "#4ADE80" },
  },
  {
    id: "estimating",
    title: "Estimating & Preconstruction",
    audience: "Estimators and preconstruction teams who search member profiles and quantities across large bid sets.",
    description:
      "Estimating teams work through large bid sets, searching for profiles, counting quantities, and checking dimensions. VizeDraw speeds up that process with saved takeoff profiles and global search.",
    workflows: [
      "Profile search with line highlighting",
      "Takeoff profile saving",
      "Sketch-to-scale overrides",
      "Global organisational search",
      "Quantity export as CSV",
    ],
    accent: { glow: "rgba(20,184,166,", text: "#2DD4BF" },
  },
  {
    id: "project-teams",
    title: "Project Teams",
    audience: "Project managers and document controllers responsible for review progress and submittal packages.",
    description:
      "Project managers need visibility into review progress, submittal status, and open RFIs across the full drawing set. VizeDraw provides that visibility without chasing updates across email.",
    workflows: [
      "Custom review statuses",
      "RFI lifecycle management",
      "Team presence features",
      "Bookmark functionality",
      "Review progress tracking",
    ],
    accent: { glow: "rgba(99,102,241,", text: "#818CF8" },
  },
];

export default function UseCasesPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden mesh-hero">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-3xl"
          >
            <p className="section-label mb-4">Use cases</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5"
              style={{ letterSpacing: "-0.04em" }}>
              All Use Cases
            </h1>
            <p className="text-xl leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.58)" }}>
              VizeDraw is not limited to one industry. If technical drawings drive your daily work — bid, build, fabricate, or produce — the workspace adapts to how your team operates.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {useCases.map((uc) => (
                <a
                  key={uc.id}
                  href={`#${uc.id}`}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "rgba(255,255,255,0.60)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = `${uc.accent.glow}0.12)`;
                    el.style.borderColor = `${uc.accent.glow}0.28)`;
                    el.style.color = uc.accent.text;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(255,255,255,0.05)";
                    el.style.borderColor = "rgba(255,255,255,0.10)";
                    el.style.color = "rgba(255,255,255,0.60)";
                  }}
                >
                  {uc.title}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="separator mt-16" />
      </section>

      {/* Use case sections */}
      {useCases.map((uc, index) => (
        <section
          key={uc.id}
          id={uc.id}
          className="relative py-20 overflow-hidden"
          style={{ background: index % 2 === 0 ? "#030B18" : "#040D1C" }}
        >
          {index % 2 === 0 && (
            <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
              style={{ background: `radial-gradient(circle, ${uc.accent.glow}0.07) 0%, transparent 70%)`, filter: "blur(60px)" }} />
          )}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease }}
              >
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-5"
                  style={{
                    background: `${uc.accent.glow}0.12)`,
                    border: `1px solid ${uc.accent.glow}0.22)`,
                    color: uc.accent.text,
                  }}
                >
                  {uc.title}
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-3" style={{ letterSpacing: "-0.03em" }}>
                  {uc.title}
                </h2>
                <p className="text-sm mb-4 leading-relaxed italic" style={{ color: "rgba(255,255,255,0.40)" }}>{uc.audience}</p>
                <p className="text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.58)" }}>{uc.description}</p>
                <Link href="/company" className="btn-primary">Request demo</Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease, delay: 0.1 }}
                className="rounded-2xl p-6"
                style={{
                  background: `linear-gradient(140deg, ${uc.accent.glow}0.08) 0%, rgba(255,255,255,0.02) 100%)`,
                  border: `1px solid ${uc.accent.glow}0.15)`,
                }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "rgba(255,255,255,0.38)" }}>
                  Common workflows
                </h3>
                <ul className="space-y-3">
                  {uc.workflows.map((workflow) => (
                    <li key={workflow} className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${uc.accent.glow}0.15)`, border: `1px solid ${uc.accent.glow}0.25)` }}
                      >
                        <svg className="w-2.5 h-2.5" fill="none" stroke={uc.accent.text} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.68)" }}>{workflow}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
          <div className="separator mt-20" />
        </section>
      ))}

      <PageCTASection
        heading="Not limited to one industry"
        subtext="If technical drawings drive your daily work — bid, build, fabricate, or produce — the workspace adapts to how your team operates."
        primaryLabel="Request demo"
        primaryHref="/company"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
