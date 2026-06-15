"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import DemoForm from "@/components/DemoForm";

const ease = [0.22, 0.61, 0.36, 1] as const;

const companyValues = [
  {
    title: "Drawing-focused",
    description: "Built specifically for industries where technical drawings drive daily business operations.",
  },
  {
    title: "Security emphasis",
    description: "Multi-tenant architecture with role-based access controls and audit-friendly processes.",
  },
  {
    title: "Practical solutions",
    description: "Tangible workflow improvements — organisation, review, search, and comparison — that teams actually use.",
  },
  {
    title: "Working product",
    description: "Functional capabilities that teams can use from day one: markups, revisions, takeoff, and collaboration.",
  },
];

const industries = [
  { industry: "Construction", roles: "Contractors, subcontractors, estimators, project managers" },
  { industry: "Manufacturing", roles: "Engineering, production, quality, procurement, fabrication" },
  { industry: "Engineering", roles: "Design engineers, structural/MEP coordinators, technical leads" },
  { industry: "Fabrication", roles: "Shop drawing reviewers, detailers, fabrication coordinators" },
];

export default function CompanyPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden mesh-hero">
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(15,118,110,0.09) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="max-w-3xl"
          >
            <p className="section-label mb-4">Company</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5"
              style={{ letterSpacing: "-0.04em" }}>
              About Zenitude
            </h1>
            <p className="text-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.58)" }}>
              Zenitude builds VizeDraw — a specialised drawing workspace for teams in engineering, construction, manufacturing, and fabrication.
            </p>
          </motion.div>
        </div>
        <div className="separator mt-16" />
      </section>

      {/* Mission */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#040D1C" }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease }}
            >
              <h2 className="section-heading mb-6">
                Built to solve a <span className="gradient-text-blue">specific problem</span>
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                <p>
                  Drawings are not ordinary documents. They carry revisions, dimensions, sheet numbers, markups, and decisions that generic PDF viewers were never designed to structure.
                </p>
                <p>
                  Zenitude addresses a specific gap in the market: teams that work from technical drawings every day — estimators, project managers, engineers, fabricators — were using general-purpose tools that were never built for this work.
                </p>
                <p>
                  VizeDraw is the result: a workspace built around the way technical drawings actually work, not the way a generic document viewer assumes they do.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
              className="grid grid-cols-2 gap-4"
            >
              {companyValues.map((value) => (
                <motion.div
                  key={value.title}
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.97 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
                  }}
                  className="glass-card rounded-xl p-5"
                >
                  <h3 className="text-sm font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* Who we build for */}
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
              Who we build for
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
              className="section-subheading"
            >
              Zenitude concentrates on industries where technical drawings drive business operations rather than pursuing generic document management.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {industries.map((item) => (
              <motion.div
                key={item.industry}
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
                }}
                className="glass-card rounded-xl p-5"
              >
                <h3 className="text-sm font-semibold text-white mb-2">{item.industry}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{item.roles}</p>
              </motion.div>
            ))}
          </motion.div>

          <Link href="/use-cases" className="btn-ghost">View all use cases →</Link>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* Contact & Demo */}
      <section id="contact" className="relative py-20 overflow-hidden" style={{ background: "#040D1C" }}>
        <div className="absolute top-0 left-0 w-80 h-80 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease }}
            >
              <h2 className="section-heading mb-4">Get in touch</h2>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.55)" }}>
                Questions about VizeDraw, pricing, or enterprise plans? The team at Zenitude is happy to help.
              </p>

              <div className="space-y-5 mb-10">
                <div
                  className="flex items-center gap-4 p-4 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(15,118,110,0.12)", border: "1px solid rgba(15,118,110,0.22)" }}
                  >
                    <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>Email</p>
                    <a
                      href="mailto:hello@zenitude.com"
                      className="text-sm font-semibold transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.80)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#2dd4bf"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.80)"; }}
                    >
                      hello@zenitude.com
                    </a>
                  </div>
                </div>
              </div>

              <div
                className="rounded-xl p-5"
                style={{ background: "rgba(15,118,110,0.07)", border: "1px solid rgba(15,118,110,0.15)" }}
              >
                <h3 className="text-sm font-semibold text-white mb-2">Enterprise enquiries</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.50)" }}>
                  For organisations with custom storage, SSO, API access, or dedicated onboarding requirements, contact us directly.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link href="/pricing" className="btn-primary text-xs px-4 py-2">View Enterprise plan</Link>
                  <Link href="/features#enterprise-security" className="btn-ghost text-xs px-4 py-2">Enterprise features</Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
            >
              <DemoForm />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
