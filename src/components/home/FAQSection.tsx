"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 0.61, 0.36, 1] as const;

const faqs = [
  {
    question: "Is VizeDraw a replacement for Adobe Acrobat?",
    answer:
      "For teams that use PDFs mainly to manage and review technical drawings, VizeDraw replaces generic PDF workflows with a workspace built for sheets.",
  },
  {
    question: "Is VizeDraw only for construction?",
    answer:
      "No. It is useful for any team that handles technical drawings as a core workflow, including construction, manufacturing, fabrication, engineering, and project teams.",
  },
  {
    question: "Does VizeDraw work with PDF drawings?",
    answer:
      "Yes. VizeDraw works with PDF drawing sets and adds structure, review, revision tracking, and organisation around them.",
  },
  {
    question: "Who should use VizeDraw?",
    answer:
      "Estimators, engineers, project managers, construction teams, manufacturing teams, fabrication teams, quality teams, and any group that regularly works with technical drawings.",
  },
  {
    question: "Is this an AI product?",
    answer:
      "VizeDraw is a drawing workspace for review and revision control. Pro plans include optional AI-assisted comparison and readiness tools — the core product is sheet-by-sheet review.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "#030B18" }}>
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(15,118,110,0.06) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease }}
              className="section-label mb-3"
            >
              FAQ
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="section-heading mb-4"
            >
              Common questions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.14 }}
              className="section-subheading"
            >
              Everything you need to know about VizeDraw and how it fits your drawing workflow.
            </motion.p>

            {/* Decorative 3D stack */}
            <div className="mt-12 hidden lg:block" aria-hidden>
              <div className="relative w-32 h-32">
                {[24, 12, 0].map((z, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      transform: `perspective(400px) rotateX(10deg) rotateY(-15deg) translateZ(${-z}px) translateY(${z / 2}px)`,
                      background: i === 2
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(255,255,255,0.03)",
                      border: `1px solid rgba(15,118,110,${0.1 + i * 0.08})`,
                      opacity: 0.4 + i * 0.3,
                      backdropFilter: i === 2 ? "blur(10px)" : undefined,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {i === 2 && (
                      <svg className="w-10 h-10 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="space-y-0"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                }}
                className="py-5 transition-all duration-200"
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                  transform: openIndex === index ? "translateX(4px)" : "translateX(0)",
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <span className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors duration-200 leading-snug">
                    {faq.question}
                  </span>
                  <span className="flex-shrink-0 w-5 h-5 transition-all duration-200"
                    style={{ color: openIndex === index ? "#2dd4bf" : "rgba(255,255,255,0.35)" }}>
                    {openIndex === index ? (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    ) : (
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="text-sm leading-relaxed overflow-hidden"
                      style={{ color: "rgba(255,255,255,0.52)" }}
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
