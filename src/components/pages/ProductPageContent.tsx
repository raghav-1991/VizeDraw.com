"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageCTASection from "@/components/PageCTASection";

const ease = [0.22, 0.61, 0.36, 1] as const;

const capabilities = [
  { num: "01", title: "Drawing Workspace", desc: "A viewer purpose-built for technical drawing sets" },
  { num: "02", title: "Revision Management", desc: "Upload, compare, and manage sheet versions" },
  { num: "03", title: "Review Markups", desc: "15 annotation tools with layering and commenting" },
  { num: "04", title: "Scale & Measurement", desc: "Auto-detection and calibration features" },
  { num: "05", title: "Takeoff Profiles", desc: "Save searches and export data as CSV" },
  { num: "06", title: "Team Collaboration", desc: "Real-time presence, cursors, chat, and alerts" },
  { num: "07", title: "Sharing & Access", desc: "Role-based controls and flexible permission options" },
  { num: "08", title: "PDF Tools", desc: "Page management, flattening, headers, and OCR" },
  { num: "09", title: "Enterprise Access", desc: "Multi-tenant controls, audit logs, and compliance" },
];

const workflowSteps = [
  { step: "Upload", icon: "↑" },
  { step: "Organise", icon: "⊞" },
  { step: "Review", icon: "✏" },
  { step: "Search", icon: "⌕" },
  { step: "Compare", icon: "⇄" },
  { step: "Sign off", icon: "✓" },
];

const coreValues = [
  {
    title: "Built around drawing sets",
    description: "Upload and organise complete drawing packages — not individual files. Group by project, discipline, package, or review status.",
  },
  {
    title: "Revision-aware throughout",
    description: "Every sheet knows its revision history. Upload new versions, compare changes, and always reference the correct issue.",
  },
  {
    title: "From upload through export",
    description: "A complete workflow: upload, organise, review, markup, compare, sign off, and export — without leaving the workspace.",
  },
];

const industries = ["Construction", "Manufacturing", "Engineering", "Fabrication"];

export default function ProductPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden mesh-hero">
        <div className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-3xl"
          >
            <p className="section-label mb-4">Product</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5"
              style={{ letterSpacing: "-0.04em" }}>
              Product Overview
            </h1>
            <p className="text-xl leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.58)" }}>
              VizeDraw replaces generic PDF workflows with a dedicated environment designed around projects, packages, revisions, markups, and sheet status — from upload through export.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/company" className="btn-primary px-6 py-3 text-base">Request demo</Link>
              <Link href="/features" className="btn-ghost px-6 py-3 text-base">View features</Link>
            </div>
          </motion.div>
        </div>
        <div className="separator mt-16" />
      </section>

      {/* Core value */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#040D1C" }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease }}
              className="section-heading mb-4"
            >
              Not a PDF viewer.<br />
              <span className="gradient-text-blue">A drawing workspace.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="section-subheading"
            >
              PDF viewers are built for pages. VizeDraw is built for drawings. The difference is structure — sheets, revisions, disciplines, packages, and the relationships between them.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {coreValues.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
                }}
                className="glass-card rounded-xl p-6"
              >
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.50)" }}>{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* 9 capabilities */}
      <section className="relative py-20 overflow-hidden mesh-section">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease }}
              className="section-heading mb-4"
            >
              Nine primary capabilities
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="section-subheading"
            >
              Everything a technical drawing team needs, in a single workspace.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {capabilities.map((cap) => (
              <motion.div
                key={cap.num}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
                }}
                className="card-dark rounded-xl p-5 flex items-start gap-4 group"
              >
                <span className="text-2xl font-extrabold leading-none mt-0.5 transition-colors duration-200 group-hover:text-teal-400"
                  style={{ color: "rgba(255,255,255,0.12)" }}>
                  {cap.num}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">{cap.title}</h3>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.48)" }}>{cap.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <Link href="/features" className="btn-ghost">Explore all features →</Link>
          </motion.div>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* Workflow */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#040D1C" }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease }}
              className="section-heading mb-4"
            >
              A complete workflow
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="section-subheading"
            >
              Teams upload drawing packages, organise by project and discipline, review with structured markups, search across sheets and metadata, compare revisions, and complete sign-offs with documented approval records.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {workflowSteps.map((item, i) => (
              <motion.div
                key={item.step}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                }}
                className="glass-card rounded-xl p-4 flex flex-col items-center text-center group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-lg mb-3 font-bold transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "linear-gradient(135deg, #115e59 0%, #0f766e 100%)",
                    color: "#ffffff",
                    boxShadow: "0 4px 16px rgba(15,118,110,0.30)",
                  }}
                >
                  {item.icon}
                </div>
                <p className="text-xs font-semibold text-white">{item.step}</p>
                {i < workflowSteps.length - 1 && (
                  <div className="hidden lg:block text-xs mt-2" style={{ color: "rgba(15,118,110,0.40)" }}>→</div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* Industries */}
      <section className="relative py-20 overflow-hidden mesh-section">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease }}
              className="section-heading mb-4"
            >
              Who uses VizeDraw
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="section-subheading"
            >
              Any team whose daily work is driven by technical drawings.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            {industries.map((industry) => (
              <motion.div
                key={industry}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                }}
              >
                <Link
                  href={`/use-cases#${industry.toLowerCase()}`}
                  className="flex items-center justify-center py-6 px-4 rounded-xl text-sm font-semibold text-center transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.65)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(15,118,110,0.10)";
                    el.style.borderColor = "rgba(15,118,110,0.25)";
                    el.style.color = "#5eead4";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(255,255,255,0.04)";
                    el.style.borderColor = "rgba(255,255,255,0.08)";
                    el.style.color = "rgba(255,255,255,0.65)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {industry}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <Link href="/use-cases" className="btn-ghost">View all use cases →</Link>
        </div>
      </section>

      <PageCTASection
        heading="Ready to see VizeDraw in your workflow?"
        subtext="Request a demo or start with the free plan."
        primaryLabel="Request demo"
        primaryHref="/company"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
