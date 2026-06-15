"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageCTASection from "@/components/PageCTASection";

const ease = [0.22, 0.61, 0.36, 1] as const;

const features = [
  {
    id: "drawing-workspace",
    title: "Drawing Workspace",
    tagline: "A workspace built for sheet-by-sheet work",
    description:
      "Navigate large technical drawing packages with thumbnails, zoom, and sheet-level metadata. VizeDraw organises drawing sets by project, package, discipline, and revision — not by filename.",
    details: [
      "Sheet thumbnail navigation panel",
      "Zoom, pan, and fit-to-screen controls",
      "Sheet metadata — number, title, revision, discipline",
      "Drawing set organisation by project and package",
      "Bookmarks and sheet notes",
      "Keyboard shortcuts for fast navigation",
    ],
    accent: { glow: "rgba(15,118,110,", text: "#2dd4bf" },
  },
  {
    id: "revision-management",
    title: "Revision Management",
    tagline: "Track every revision with full history",
    description:
      "Upload new revisions while preserving full history. Switch between versions, compare side-by-side, and always know what changed between revision A and the current IFC issue.",
    details: [
      "Upload new revisions without losing previous versions",
      "Side-by-side revision comparison",
      "Revision history per sheet",
      "Visual diff between revision versions",
      "Revision metadata — date, author, description",
      "Version switching without re-uploading",
    ],
    accent: { glow: "rgba(139,92,246,", text: "#A78BFA" },
  },
  {
    id: "review-markups",
    title: "Review Markups",
    tagline: "15 markup tools for structured drawing review",
    description:
      "Fifteen markup tools with persistent properties, undo/redo, autosave, and a markups panel. Review comments stay on the sheet — not scattered across email threads.",
    details: [
      "15 annotation tools — clouds, arrows, text, dimensions, stamps",
      "Persistent markup layer per sheet",
      "Markup properties panel with colour and weight",
      "Undo / redo and autosave",
      "Markups panel for all comments on a sheet",
      "Reply threading and comment resolution",
      "Markup export to flattened PDF",
    ],
    accent: { glow: "rgba(245,158,11,", text: "#FCD34D" },
  },
  {
    id: "scale-measurement",
    title: "Scale & Measurement",
    tagline: "Calibrated measurements from title block to dimension",
    description:
      "Set scale manually, calibrate against a known dimension, or let VizeDraw auto-detect from the title block. Measure lengths, areas, and angles with real-world units.",
    details: [
      "Manual scale entry",
      "Dimension calibration tool",
      "Auto-detection from title block",
      "Length, area, and angle measurement",
      "Multiple scale zones on one sheet",
      "Sketch-to-scale override",
      "Export measured dimensions",
    ],
    accent: { glow: "rgba(34,197,94,", text: "#4ADE80" },
  },
  {
    id: "takeoff-quantities",
    title: "Takeoff & Quantities",
    tagline: "From highlighted lines to exportable quantities",
    description:
      "Search for member profiles and highlight matching lines across large drawing sets. Save takeoff profiles, export schedules as CSV, and link quantities to spreadsheets.",
    details: [
      "Profile search with line highlighting",
      "Save and reuse takeoff profiles",
      "Quantity count and length totals",
      "Schedule export as CSV",
      "Quantity-linked spreadsheet export",
      "Cross-sheet takeoff aggregation",
    ],
    accent: { glow: "rgba(20,184,166,", text: "#2DD4BF" },
  },
  {
    id: "team-collaboration",
    title: "Team Collaboration",
    tagline: "Real-time presence across the drawing set",
    description:
      "See who else is on a drawing in real time. Remote cursors, follow-user mode, document chat, and realtime comment updates keep the team aligned without leaving the workspace.",
    details: [
      "Real-time presence indicators",
      "Remote cursor display",
      "Follow-user mode for guided reviews",
      "Document chat",
      "Realtime comment and markup updates",
      "Review status tracking per team member",
    ],
    accent: { glow: "rgba(99,102,241,", text: "#818CF8" },
  },
  {
    id: "sharing-access",
    title: "Sharing & Access",
    tagline: "Role-based access for every stakeholder",
    description:
      "Control who can view, markup, or manage drawings. Share with internal team members via role-based permissions or issue controlled public links to external reviewers.",
    details: [
      "Role-based permissions — owner, editor, reviewer, viewer",
      "Per-user document shares",
      "Controlled public link sharing",
      "Expiry dates on shared links",
      "External reviewer access without an account",
      "Permission audit log",
    ],
    accent: { glow: "rgba(244,63,94,", text: "#FB7185" },
  },
  {
    id: "pdf-tools",
    title: "PDF Tools",
    tagline: "Full PDF toolkit built into the workspace",
    description:
      "Rotate, split, combine, compress, redact, OCR, and manage pages with headers and footers — all within VizeDraw without switching to a separate PDF application.",
    details: [
      "Rotate and reorder pages",
      "Split drawing packages into separate files",
      "Combine multiple PDFs",
      "Compress for file size reduction",
      "Redaction tools for sensitive content",
      "OCR for scanned drawings",
      "Page headers and footers",
      "Watermark application",
    ],
    accent: { glow: "rgba(249,115,22,", text: "#FB923C" },
  },
  {
    id: "enterprise-security",
    title: "Enterprise & Security",
    tagline: "Security and compliance for drawing workflows at scale",
    description:
      "Audit logs, malware scanning, backup CLI, and permission-gated operations for enterprise drawing workflows. SSO, custom RBAC, and SLAs for regulated industries.",
    details: [
      "Full audit trail for all user actions",
      "Malware scanning on upload",
      "Backup CLI for disaster recovery",
      "Single Sign-On (SSO)",
      "Custom role-based access control (RBAC)",
      "Multi-tenant architecture",
      "Security review and SLAs",
      "Manual invoicing for enterprise procurement",
    ],
    accent: { glow: "rgba(100,116,139,", text: "#94A3B8" },
  },
];

export default function FeaturesPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden mesh-hero">
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(15,118,110,0.10) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-3xl"
          >
            <p className="section-label mb-4">Features</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5"
              style={{ letterSpacing: "-0.04em" }}>
              All Features
            </h1>
            <p className="text-xl leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.58)" }}>
              Nine core capabilities that replace scattered PDF tools with a single workspace built for technical drawings.
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {features.map((f) => (
                <a
                  key={f.id}
                  href={`#${f.id}`}
                  className="text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.10)",
                    color: "rgba(255,255,255,0.60)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(15,118,110,0.12)";
                    el.style.borderColor = "rgba(15,118,110,0.28)";
                    el.style.color = "#5eead4";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(255,255,255,0.05)";
                    el.style.borderColor = "rgba(255,255,255,0.10)";
                    el.style.color = "rgba(255,255,255,0.60)";
                  }}
                >
                  {f.title}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="separator mt-16" />
      </section>

      {/* Feature sections */}
      {features.map((feature, index) => (
        <section
          key={feature.id}
          id={feature.id}
          className="relative py-20 overflow-hidden"
          style={{ background: index % 2 === 0 ? "#030B18" : "#040D1C" }}
        >
          {index % 2 === 0 && (
            <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
              style={{ background: `radial-gradient(circle, ${feature.accent.glow}0.07) 0%, transparent 70%)`, filter: "blur(60px)" }} />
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
                    background: `${feature.accent.glow}0.12)`,
                    border: `1px solid ${feature.accent.glow}0.22)`,
                    color: feature.accent.text,
                  }}
                >
                  {feature.title}
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
                  {feature.tagline}
                </h2>
                <p className="text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {feature.description}
                </p>
                <Link href="/company" className="btn-primary">
                  Request demo
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease, delay: 0.1 }}
                className="rounded-2xl p-6"
                style={{
                  background: `linear-gradient(140deg, ${feature.accent.glow}0.08) 0%, rgba(255,255,255,0.02) 100%)`,
                  border: `1px solid ${feature.accent.glow}0.15)`,
                }}
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "rgba(255,255,255,0.38)" }}>
                  What&apos;s included
                </h3>
                <ul className="space-y-3">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${feature.accent.glow}0.15)`, border: `1px solid ${feature.accent.glow}0.25)` }}
                      >
                        <svg className="w-2.5 h-2.5" fill="none" stroke={feature.accent.text} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.68)" }}>{detail}</span>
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
        heading="See all features in action"
        subtext="Request a demo to see how VizeDraw fits your specific drawing workflow."
        primaryLabel="Request demo"
        primaryHref="/company"
        secondaryLabel="View pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
