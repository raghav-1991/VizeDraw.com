"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Icon3DStack, Icon3DTeam, Icon3DTrend, Icon3DBadge } from "@/components/ui/icons3d";

const ease = [0.22, 0.61, 0.36, 1] as const;

const pillars = [
  {
    title: "Business-critical assets",
    description: "Technical drawings are not ordinary documents. They carry revisions, dimensions, sheet numbers, markups, and decisions that generic PDF viewers were never designed to structure.",
    Icon: Icon3DStack,
  },
  {
    title: "Multi-team coordination",
    description: "Role-based access controls, shared review workflows, and audit trails ensure every team has appropriate access to the drawings they need — without version confusion.",
    Icon: Icon3DTeam,
  },
  {
    title: "Ready for larger teams",
    description: "Custom storage, SSO, API access, and custom RBAC permissions scale with your organisation. Dedicated onboarding and SLAs for enterprise rollouts.",
    Icon: Icon3DTrend,
  },
  {
    title: "Practical, not promotional",
    description: "Tangible workflow improvements — organisation, review, search, and comparison — that the team actually uses every day, not features that sound good in a demo.",
    Icon: Icon3DBadge,
  },
];

export default function EnterpriseSection() {
  return (
    <section className="relative py-24 overflow-hidden mesh-section">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(15,118,110,0.06) 0%, transparent 65%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease }}
              className="section-label mb-4"
            >
              Enterprise
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="section-heading mb-6"
            >
              Designed for teams where drawings are not just documents
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.14 }}
              className="section-subheading mb-8"
            >
              Built for organisations where technical drawings are business-critical assets, not occasional attachments. Built for organisations where drawings are part of daily operations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link href="/company" className="btn-primary px-5 py-2.5 text-sm">
                Contact sales
              </Link>
              <Link href="/features#enterprise-security" className="btn-ghost px-5 py-2.5 text-sm">
                Enterprise features
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
                }}
              >
                <GlowCard glowColor="blue" radius={12} className="p-5 group h-full">
                  <pillar.Icon className="w-9 h-9 mb-4 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-sm font-semibold text-white mb-2">{pillar.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.46)" }}>{pillar.description}</p>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
