"use client";

import { motion } from "framer-motion";

const ease = [0.22, 0.61, 0.36, 1] as const;

const steps = [
  {
    number: "01",
    title: "Upload drawing sets",
    description: "Bring PDF drawing packages into a structured workspace, not another shared drive folder.",
  },
  {
    number: "02",
    title: "Organise by project, package, revision, or discipline",
    description: "Group sheets the way your team thinks: by trade, system, package, or review status.",
  },
  {
    number: "03",
    title: "Review and mark up drawings",
    description: "Structured markups and comments stay attached to the sheet, not lost in email.",
  },
  {
    number: "04",
    title: "Search across sheets and drawing information",
    description: "Find sheet numbers, notes, and metadata without opening every file manually.",
  },
  {
    number: "05",
    title: "Compare revisions",
    description: "See what changed between versions before approvals, RFIs, or fabrication release.",
  },
  {
    number: "06",
    title: "Sign off and release",
    description: "Move from review to approval with a clear record of what changed and who signed off.",
  },
];

export default function WorkflowSection() {
  return (
    <section data-3d="workflow" className="relative py-24 overflow-hidden mesh-section">
      <div className="absolute top-1/2 left-0 w-80 h-80 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(15,118,110,0.06) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease }}
            className="section-label mb-3"
          >
            How it works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="section-heading mb-4"
          >
            From upload to sign-off in one workspace
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease, delay: 0.14 }}
            className="section-subheading"
          >
            A structured workflow that replaces the scattered process of managing drawings across email, drives, and generic PDF tools.
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical timeline connector */}
          <div className="hidden lg:block absolute left-[20px] top-5 bottom-5 w-px"
            style={{ background: "linear-gradient(180deg, rgba(15,118,110,0.7) 0%, rgba(15,118,110,0.15) 100%)" }} />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="space-y-0"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
                }}
                className="relative flex items-start gap-6 py-5 group"
              >
                {/* Step circle */}
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold relative z-10 transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, #115e59 0%, #0f766e 100%)",
                    border: "2px solid rgba(15,118,110,0.40)",
                    boxShadow: "0 0 0 4px rgba(3,11,24,1), 0 0 20px rgba(15,118,110,0.25)",
                    color: "#ffffff",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 4px rgba(3,11,24,1), 0 0 32px rgba(15,118,110,0.50)";
                    (e.currentTarget as HTMLDivElement).style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 0 4px rgba(3,11,24,1), 0 0 20px rgba(15,118,110,0.25)";
                    (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                  }}
                >
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex-1 pb-5 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ borderBottom: index < steps.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                  <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8">
                    <div className="lg:w-1/3">
                      <h3 className="text-base font-semibold text-white leading-snug mb-2 lg:mb-0 group-hover:text-teal-300 transition-colors duration-200">
                        {step.title}
                      </h3>
                    </div>
                    <div className="lg:flex-1">
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>{step.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
