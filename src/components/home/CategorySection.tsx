"use client";

import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Icon3DSheet, Icon3DRevision, Icon3DTeam } from "@/components/ui/icons3d";

const ease = [0.22, 0.61, 0.36, 1] as const;

const cards = [
  {
    Icon: Icon3DSheet,
    label: "Sheet-aware",
    description: "Organised by sheet number, revision, and discipline — not just filename.",
  },
  {
    Icon: Icon3DRevision,
    label: "Revision-aware",
    description: "Track every revision, compare versions, and know what changed before sign-off.",
  },
  {
    Icon: Icon3DTeam,
    label: "Team-aware",
    description: "Real-time presence, markups, and comments anchored to drawings — not lost in email.",
  },
];

export default function CategorySection() {
  return (
    <section className="relative py-24 overflow-hidden mesh-section">
      {/* Decorative orb */}
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(15,118,110,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease }}
            className="section-label mb-4"
          >
            The category
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="section-heading mb-6"
          >
            PDF viewers are built for pages.{" "}
            <span className="gradient-text-blue">VizeDraw is built for drawings.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease, delay: 0.14 }}
            className="section-subheading"
          >
            Drawings contain revisions, sheet numbers, dimensions, and markups that traditional PDF viewers cannot adequately manage. VizeDraw is built around the way technical drawings actually work.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {cards.map((card) => (
            <motion.div
              key={card.label}
              variants={{
                hidden: { opacity: 0, y: 32, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
              }}
            >
              <GlowCard glowColor="blue" radius={16} className="p-7 group h-full">
                <card.Icon className="w-12 h-12 mb-5 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="text-base font-semibold text-white mb-2.5">{card.label}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.52)" }}>{card.description}</p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
