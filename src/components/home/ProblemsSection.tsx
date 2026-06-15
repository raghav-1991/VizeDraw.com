"use client";

import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";
import {
  Icon3DFolder, Icon3DClipboard, Icon3DSearch,
  Icon3DChat, Icon3DPerson, Icon3DDocument,
} from "@/components/ui/icons3d";

const ease = [0.22, 0.61, 0.36, 1] as const;

const problems = [
  {
    Icon: Icon3DFolder,
    title: "Scattered drawing sets",
    description: "Drawing packages spread across email threads, shared drives, and inconsistent folder structures.",
  },
  {
    Icon: Icon3DClipboard,
    title: "Manual revision tracking",
    description: "Revision status maintained in spreadsheets, leading to errors, missed updates, and outdated sheets in use.",
  },
  {
    Icon: Icon3DSearch,
    title: "Slow sheet search",
    description: "Finding a specific sheet means opening files one by one with no way to search across the drawing set.",
  },
  {
    Icon: Icon3DChat,
    title: "Comments lose context",
    description: "Review feedback in email and chat has no connection to the exact location on the drawing being referenced.",
  },
  {
    Icon: Icon3DPerson,
    title: "Tribal knowledge",
    description: "Critical drawing context — sheet relationships, superseded versions, open RFIs — lives in one person's head.",
  },
  {
    Icon: Icon3DDocument,
    title: "Generic PDF tools",
    description: "Standard PDF viewers treat a 600-sheet drawing package the same as a two-page invoice. No drawing structure built in.",
  },
];

export default function ProblemsSection() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "#030B18" }}>
      {/* Decorative orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(239,68,68,0.06) 0%, transparent 70%)", filter: "blur(40px)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease }}
            className="section-label mb-4"
          >
            The problem
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="section-heading mb-4"
          >
            Drawing workflows were never built for drawings
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease, delay: 0.14 }}
            className="section-subheading"
          >
            Teams that work from technical drawings every day are still using general-purpose tools that were never designed for this work.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={{
                hidden: { opacity: 0, y: 28, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
              }}
            >
              <GlowCard glowColor="red" radius={12} className="p-6 group h-full">
                <problem.Icon className="w-10 h-10 mb-4 transition-transform duration-300 group-hover:scale-110" theme="red" />
                <h3 className="text-sm font-semibold text-white mb-2">{problem.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>{problem.description}</p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
