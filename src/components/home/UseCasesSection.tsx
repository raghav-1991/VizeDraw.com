"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";
import {
  Icon3DBuilding, Icon3DGear, Icon3DCompass, Icon3DWrench,
  type IconProps,
} from "@/components/ui/icons3d";

const ease = [0.22, 0.61, 0.36, 1] as const;


type UseCase = {
  id: string;
  title: string;
  audience: string;
  items: string[];
  href: string;
  accentColor: string;
  iconColor: string;
  glowColor: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  Icon: React.ComponentType<IconProps>;
  iconTheme: 'teal' | 'red' | 'orange' | 'purple' | 'green';
};

const useCases: UseCase[] = [
  {
    id: "construction",
    title: "Construction",
    audience: "Contractors, subcontractors, estimators, project managers, and construction engineering teams.",
    items: ["Bid drawing review", "IFC drawing packages", "Drawing package organisation", "Revision tracking", "Subcontractor coordination", "RFI and review preparation", "Fabrication drawing review"],
    href: "/use-cases#construction",
    accentColor: "rgba(245,158,11,",
    iconColor: "#F59E0B",
    glowColor: "orange",
    Icon: Icon3DBuilding,
    iconTheme: "orange",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    audience: "Engineering, production, quality, procurement, and fabrication teams.",
    items: ["Manufacturing drawing organisation", "Part and assembly drawing review", "Revision management", "Quality inspection support", "Supplier drawing review", "Engineering change understanding", "Production document clarity"],
    href: "/use-cases#manufacturing",
    accentColor: "rgba(15,118,110,",
    iconColor: "#2dd4bf",
    glowColor: "green",
    Icon: Icon3DGear,
    iconTheme: "teal",
  },
  {
    id: "engineering",
    title: "Engineering",
    audience: "Design engineers, structural/MEP coordinators, and technical leads reviewing issued-for-construction sets.",
    items: ["Design review markups", "Revision comparison", "Scale-calibrated dimension checking", "Cross-discipline sheet search", "Drawing overlay coordination"],
    href: "/use-cases#engineering",
    accentColor: "rgba(139,92,246,",
    iconColor: "#a78bfa",
    glowColor: "purple",
    Icon: Icon3DCompass,
    iconTheme: "purple",
  },
  {
    id: "fabrication",
    title: "Fabrication",
    audience: "Shop drawing reviewers, detailers, and fabrication coordinators translating design intent to production.",
    items: ["Shop drawing comparison", "Takeoff profiles", "Markup status workflow", "Vendor response packages"],
    href: "/use-cases#fabrication",
    accentColor: "rgba(34,197,94,",
    iconColor: "#34d399",
    glowColor: "green",
    Icon: Icon3DWrench,
    iconTheme: "green",
  },
];

export default function UseCasesSection() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "#030B18" }}>
      <div className="absolute top-1/2 right-0 w-80 h-80 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease }}
              className="section-label mb-3"
            >
              Use cases
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="section-heading mb-4"
            >
              Built for every team that works from drawings
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.14 }}
              className="section-subheading"
            >
              VizeDraw is not limited to one industry. If technical drawings drive your daily work — bid, build, fabricate, or produce — the workspace adapts to how your team operates.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/use-cases" className="btn-ghost whitespace-nowrap">
              All use cases →
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {useCases.map((uc) => (
            <motion.div
              key={uc.id}
              variants={{
                hidden: { opacity: 0, y: 32, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease } },
              }}
            >
              <GlowCard glowColor={uc.glowColor} radius={16} className="group h-full">
                <Link href={uc.href} className="flex flex-col p-6 h-full">
                  <div className="flex items-start gap-4">
                    <uc.Icon
                      className="w-10 h-10 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                      theme={uc.iconTheme}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-white mb-1 group-hover:text-teal-300 transition-colors duration-200">
                        {uc.title}
                      </h3>
                      <p className="text-xs mb-4 leading-relaxed" style={{ color: "rgba(255,255,255,0.42)" }}>{uc.audience}</p>
                      <ul className="space-y-1.5">
                        {uc.items.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
                            <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: uc.iconColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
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
