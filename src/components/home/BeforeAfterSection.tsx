"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.61, 0.36, 1] as const;

const comparisons = [
  {
    before: "Drawings scattered across email, folders, and PDF bundles",
    after: "One workspace per project with organised drawing sets",
  },
  {
    before: "Revision status tracked manually in spreadsheets",
    after: "Revision awareness built into every sheet",
  },
  {
    before: "Comments disconnected from the sheet they refer to",
    after: "Markups and comments anchored to the drawing",
  },
  {
    before: "Search means opening files one by one",
    after: "Search across sheets, notes, and metadata",
  },
  {
    before: "Review progress invisible to project leaders",
    after: "Clear review status and progress tracking",
  },
  {
    before: "Generic PDF tools with no drawing structure",
    after: "Built for technical drawing workflows",
  },
];

export default function BeforeAfterSection() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "#030B18" }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-32 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(15,118,110,0.07) 0%, transparent 70%)", filter: "blur(30px)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease }}
            className="section-label mb-3"
          >
            Before &amp; after
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="section-heading mb-4"
          >
            Replace the workarounds with a workspace
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease, delay: 0.14 }}
            className="section-subheading"
          >
            See how VizeDraw changes the way your team handles drawings across every part of the workflow.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease }}
            className="panel-before rounded-2xl overflow-hidden"
          >
            <div className="px-6 py-4 flex items-center gap-3"
              style={{ background: "rgba(239,68,68,0.08)", borderBottom: "1px solid rgba(239,68,68,0.14)" }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.25)" }}>
                <svg className="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-red-300">Generic PDF workflow</h3>
            </div>
            <div style={{ borderTop: "none" }}>
              {comparisons.map((item, i) => (
                <div key={i} className="px-6 py-4 flex items-start gap-3"
                  style={{ borderBottom: i < comparisons.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: "rgba(239,68,68,0.6)" }} />
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{item.before}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="panel-after rounded-2xl overflow-hidden"
          >
            <div className="px-6 py-4 flex items-center gap-3"
              style={{ background: "rgba(15,118,110,0.08)", borderBottom: "1px solid rgba(15,118,110,0.16)" }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: "rgba(15,118,110,0.15)", border: "1px solid rgba(15,118,110,0.25)" }}>
                <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-teal-300">VizeDraw workspace</h3>
            </div>
            <div>
              {comparisons.map((item, i) => (
                <div key={i} className="px-6 py-4 flex items-start gap-3"
                  style={{ borderBottom: i < comparisons.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: "rgba(15,118,110,0.7)" }} />
                  <p className="text-sm leading-relaxed font-medium" style={{ color: "rgba(255,255,255,0.75)" }}>{item.after}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
