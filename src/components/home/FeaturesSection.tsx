"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";
import {
  Icon3DDocument, Icon3DRevision, Icon3DPencil, Icon3DRuler,
  Icon3DCalculator, Icon3DTeam, Icon3DShare, Icon3DSliders, Icon3DShield,
  type IconProps,
} from "@/components/ui/icons3d";

const ease = [0.22, 0.61, 0.36, 1] as const;

type Feature = {
  id: string;
  title: string;
  description: string;
  href: string;
  Icon: React.ComponentType<IconProps>;
};

const features: Feature[] = [
  { id: "drawing-workspace",   Icon: Icon3DDocument,    title: "Drawing Workspace",      href: "/features#drawing-workspace",   description: "A viewer purpose-built for sheet-by-sheet work — navigate large drawing packages with thumbnails, zoom, and sheet-level metadata." },
  { id: "revision-management", Icon: Icon3DRevision,    title: "Revision management",    href: "/features#revision-management", description: "Upload new revisions while preserving history. Switch between versions, compare side-by-side, and always know what changed." },
  { id: "review-markups",      Icon: Icon3DPencil,      title: "Review Markups",         href: "/features#review-markups",      description: "Fifteen markup tools with persistent properties, undo/redo, autosave, and a markups panel. Review comments stay on the sheet." },
  { id: "scale-measurement",   Icon: Icon3DRuler,       title: "Scale & Measurement",    href: "/features#scale-measurement",   description: "Calibrated measurements through manual setting, dimension calibration, or auto-detection from title blocks." },
  { id: "takeoff-quantities",  Icon: Icon3DCalculator,  title: "Takeoff & Quantities",   href: "/features#takeoff-quantities",  description: "From highlighted lines to exportable quantities. Save takeoff profiles, export schedules, and link quantities to spreadsheets." },
  { id: "team-collaboration",  Icon: Icon3DTeam,        title: "Team Collaboration",     href: "/features#team-collaboration",  description: "Presence indicators, remote cursors, follow-user mode, document chat, and realtime comment updates across your team." },
  { id: "sharing-access",      Icon: Icon3DShare,       title: "Sharing & Access",       href: "/features#sharing-access",      description: "Role-based permissions, per-user document shares, and controlled public links for external reviewers." },
  { id: "pdf-tools",           Icon: Icon3DSliders,     title: "PDF Tools",              href: "/features#pdf-tools",           description: "Rotate, split, combine, compress, redact, OCR, and manage pages with headers/footers. Full PDF toolkit for drawing sets." },
  { id: "enterprise-security", Icon: Icon3DShield,      title: "Enterprise & Security",  href: "/features#enterprise-security", description: "Audit logs, malware scanning, backup CLI, and permission-gated operations for enterprise drawing workflows." },
];

export default function FeaturesSection() {
  return (
    <section data-3d="features" className="relative py-24 overflow-hidden mesh-section">
      <div className="absolute top-0 left-0 w-80 h-80 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(15,118,110,0.07) 0%, transparent 70%)", filter: "blur(50px)" }} />

      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease }}
              className="section-label mb-3"
            >
              Capabilities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="section-heading mb-4"
            >
              Everything a drawing workflow needs
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.14 }}
              className="section-subheading"
            >
              Nine core capabilities that replace scattered PDF tools with a single workspace built for technical drawings.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/features" className="btn-ghost whitespace-nowrap">
              View all features →
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
              }}
            >
              <GlowCard glowColor="blue" radius={12} className="group h-full">
                <Link href={feature.href} className="flex flex-col p-5 h-full">
                  <feature.Icon className="w-9 h-9 mb-4 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-sm font-semibold text-white mb-1.5 group-hover:text-teal-300 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>{feature.description}</p>
                </Link>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="separator mt-24" />
    </section>
  );
}
