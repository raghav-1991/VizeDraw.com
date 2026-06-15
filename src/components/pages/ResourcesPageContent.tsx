"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageCTASection from "@/components/PageCTASection";

const ease = [0.22, 0.61, 0.36, 1] as const;

const resourceCategories = [
  {
    id: "getting-started",
    label: "Getting started",
    heading: "Get started with VizeDraw",
    description:
      "New to VizeDraw? These resources walk you through uploading your first drawing set, setting up your workspace, and inviting your team.",
    resources: [
      { title: "Upload your first drawing set", type: "Guide", href: "#" },
      { title: "Organise a project by discipline", type: "Guide", href: "#" },
      { title: "Invite team members and set permissions", type: "Guide", href: "#" },
      { title: "Workspace overview", type: "Video", href: "#" },
    ],
    accent: { glow: "rgba(15,118,110,", text: "#2dd4bf" },
  },
  {
    id: "features",
    label: "Feature guides",
    heading: "Feature guides",
    description:
      "Step-by-step guides for every major capability in VizeDraw — from markup tools to revision comparison to takeoff profiles.",
    resources: [
      { title: "Using revision comparison", type: "Guide", href: "#" },
      { title: "Setting scale and measuring", type: "Guide", href: "#" },
      { title: "Running a drawing review with your team", type: "Guide", href: "#" },
      { title: "Creating and saving takeoff profiles", type: "Guide", href: "#" },
      { title: "Exporting markups as a flattened PDF", type: "Guide", href: "#" },
      { title: "Managing approval workflows", type: "Guide", href: "#" },
    ],
    accent: { glow: "rgba(139,92,246,", text: "#A78BFA" },
  },
  {
    id: "use-cases",
    label: "By use case",
    heading: "Resources by use case",
    description:
      "See how VizeDraw fits your specific role and industry — from bid-stage estimating to IFC review and fabrication coordination.",
    resources: [
      { title: "VizeDraw for construction teams", type: "Overview", href: "/use-cases#construction" },
      { title: "VizeDraw for estimators", type: "Overview", href: "/use-cases#estimating" },
      { title: "VizeDraw for manufacturing", type: "Overview", href: "/use-cases#manufacturing" },
      { title: "VizeDraw for fabrication", type: "Overview", href: "/use-cases#fabrication" },
    ],
    accent: { glow: "rgba(245,158,11,", text: "#FCD34D" },
  },
  {
    id: "enterprise",
    label: "Enterprise",
    heading: "Enterprise & security resources",
    description:
      "Documentation for IT administrators, compliance officers, and enterprise buyers evaluating VizeDraw for regulated environments.",
    resources: [
      { title: "Security overview", type: "Document", href: "#" },
      { title: "Audit trail and compliance features", type: "Document", href: "#" },
      { title: "SSO configuration guide", type: "Technical", href: "#" },
      { title: "Custom RBAC setup", type: "Technical", href: "#" },
      { title: "Enterprise onboarding checklist", type: "Document", href: "#" },
    ],
    accent: { glow: "rgba(100,116,139,", text: "#94A3B8" },
  },
];

const resourceFaqs = [
  {
    q: "Is there video training available?",
    a: "Yes. A library of short walkthrough videos covering key features is available for all plan tiers.",
  },
  {
    q: "Do you offer onboarding support?",
    a: "Enterprise plans include dedicated onboarding. For Starter and Pro plans, the team is available via chat to help your team get set up.",
  },
  {
    q: "Where can I report a bug or request a feature?",
    a: "Reach the team directly via the contact form on the Company page. Feature requests and bug reports are reviewed weekly.",
  },
  {
    q: "Is there an API or developer documentation?",
    a: "API access is available on Enterprise plans. Contact the team to discuss integration use cases.",
  },
];

export default function ResourcesPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden mesh-hero">
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-3xl"
          >
            <p className="section-label mb-4">Resources</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5"
              style={{ letterSpacing: "-0.04em" }}>
              Resources
            </h1>
            <p className="text-xl leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.58)" }}>
              Guides, feature documentation, and use case overviews to help your team get the most out of VizeDraw.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {resourceCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "rgba(255,255,255,0.60)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = `${cat.accent.glow}0.12)`;
                    el.style.borderColor = `${cat.accent.glow}0.28)`;
                    el.style.color = cat.accent.text;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(255,255,255,0.05)";
                    el.style.borderColor = "rgba(255,255,255,0.10)";
                    el.style.color = "rgba(255,255,255,0.60)";
                  }}
                >
                  {cat.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="separator mt-16" />
      </section>

      {/* Resource category sections */}
      {resourceCategories.map((cat, index) => (
        <section
          key={cat.id}
          id={cat.id}
          className="relative py-20 overflow-hidden"
          style={{ background: index % 2 === 0 ? "#030B18" : "#040D1C" }}
        >
          {index % 2 === 0 && (
            <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
              style={{ background: `radial-gradient(circle, ${cat.accent.glow}0.06) 0%, transparent 70%)`, filter: "blur(60px)" }} />
          )}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease }}
              className="max-w-2xl mb-10"
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{
                  background: `${cat.accent.glow}0.12)`,
                  border: `1px solid ${cat.accent.glow}0.22)`,
                  color: cat.accent.text,
                }}
              >
                {cat.label}
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight mb-3" style={{ letterSpacing: "-0.03em" }}>
                {cat.heading}
              </h2>
              <p className="text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                {cat.description}
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {cat.resources.map((resource) => (
                <motion.div
                  key={resource.title}
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.97 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
                  }}
                >
                  <Link
                    href={resource.href}
                    className="flex flex-col p-5 rounded-xl h-full transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = `${cat.accent.glow}0.08)`;
                      el.style.borderColor = `${cat.accent.glow}0.20)`;
                      el.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = "rgba(255,255,255,0.04)";
                      el.style.borderColor = "rgba(255,255,255,0.08)";
                      el.style.transform = "translateY(0)";
                    }}
                  >
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full self-start mb-3"
                      style={{
                        background: `${cat.accent.glow}0.12)`,
                        color: cat.accent.text,
                      }}
                    >
                      {resource.type}
                    </span>
                    <h3 className="text-sm font-semibold text-white leading-snug flex-1">{resource.title}</h3>
                    <div className="mt-4 flex items-center gap-1.5" style={{ color: cat.accent.text }}>
                      <span className="text-xs font-medium">Read</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="separator mt-20" />
        </section>
      ))}

      {/* FAQ */}
      <section className="relative py-20 overflow-hidden mesh-section">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease }}
            className="text-2xl font-bold text-white tracking-tight mb-8"
          >
            Support questions
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {resourceFaqs.map((faq) => (
              <motion.div
                key={faq.q}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
                }}
                className="glass-card rounded-xl p-5"
              >
                <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.50)" }}>{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <PageCTASection
        heading="Need help getting started?"
        subtext="The team is available to help you set up your first project and get your team onboarded."
        primaryLabel="Contact the team"
        primaryHref="/company"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
