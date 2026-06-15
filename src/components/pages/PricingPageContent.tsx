"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageCTASection from "@/components/PageCTASection";

const ease = [0.22, 0.61, 0.36, 1] as const;

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/year per user",
    description: "Get started with the core drawing workspace.",
    cta: "Get started",
    ctaHref: "/company",
    highlight: false,
    features: [
      "2 collaborators",
      "100 MB storage",
      "2 active projects",
      "20 drawing sheets",
      "7-day version history",
      "Watermarked reports",
    ],
    notIncluded: [
      "Issue assignment",
      "Drawing comparison",
      "AI features",
      "Approval workflows",
    ],
  },
  {
    name: "Starter",
    price: "$40",
    period: "/year per user",
    description: "For small teams managing active drawing packages.",
    cta: "Choose plan",
    ctaHref: "/company",
    highlight: false,
    features: [
      "Up to 15 collaborators",
      "5–50 GB storage",
      "10–25 active projects",
      "Issue assignment",
      "Manual drawing comparison",
      "Watermark-free exports",
      "Standard support",
    ],
    notIncluded: [
      "AI features",
      "Approval workflows",
      "Audit trail exports",
    ],
  },
  {
    name: "Pro",
    price: "$149",
    period: "/year per user",
    description: "For teams that need AI-assisted review and full audit trails.",
    cta: "Choose plan",
    ctaHref: "/company",
    highlight: true,
    badge: "Most popular",
    features: [
      "AI credits included",
      "Drawing Readiness Score",
      "Revision Risk Reports",
      "AI drawing comparison",
      "Approval workflows",
      "Audit trail exports",
      "1-year version history",
      "Priority support",
    ],
    notIncluded: [] as string[],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organisations where drawings are business-critical assets.",
    cta: "Contact sales",
    ctaHref: "/company",
    highlight: false,
    features: [
      "Custom storage & AI credits",
      "SSO & API access",
      "Custom RBAC permissions",
      "Security review & SLAs",
      "Manual invoicing",
      "Dedicated onboarding",
      "Multi-tenant architecture",
      "Enterprise support",
    ],
    notIncluded: [] as string[],
  },
];

const tableRows = [
  { feature: "Storage", values: ["100 MB", "5–50 GB", "Unlimited", "Custom"] },
  { feature: "Active projects", values: ["2", "10–25", "Unlimited", "Unlimited"] },
  { feature: "Collaborators", values: ["2", "Up to 15", "Unlimited", "Custom"] },
  { feature: "Drawing sheets", values: ["20", "Unlimited", "Unlimited", "Unlimited"] },
  { feature: "Version history", values: ["7 days", "30 days", "1 year", "Custom"] },
  { feature: "Issue assignment", values: [false, true, true, true] },
  { feature: "Drawing comparison", values: [false, "Manual", "AI + Manual", "AI + Manual"] },
  { feature: "Approval workflows", values: [false, false, true, true] },
  { feature: "Audit trail exports", values: [false, false, true, true] },
  { feature: "AI credits", values: [false, false, true, "Custom"] },
  { feature: "SSO", values: [false, false, false, true] },
  { feature: "Custom RBAC", values: [false, false, false, true] },
  { feature: "Dedicated onboarding", values: [false, false, false, true] },
];

const pricingFaqs = [
  { q: "Are plans billed monthly or annually?", a: "All VizeDraw plans are billed annually. Annual billing gives you the best rate." },
  { q: "Can I start with the free plan?", a: "Yes. The free plan includes 2 collaborators, 2 active projects, and 20 drawing sheets — no credit card required." },
  { q: "What is included in AI credits?", a: "Pro plans include AI-assisted drawing comparison and Drawing Readiness Score tools. AI credits are consumed per use of these features." },
  { q: "Is there India pricing?", a: "Yes. VizeDraw offers India-specific pricing. Contact the team for details." },
];

export default function PricingPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden mesh-hero">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="section-label mb-4">Pricing</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5"
              style={{ letterSpacing: "-0.04em" }}>
              Simple, transparent pricing
            </h1>
            <p className="text-xl leading-relaxed mb-3 max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.58)" }}>
              Annual plans for teams of every size. Start free, upgrade when your team is ready.
            </p>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.32)" }}>All VizeDraw plans are billed annually.</p>
          </motion.div>
        </div>
        <div className="separator mt-16" />
      </section>

      {/* Pricing cards */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#040D1C" }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(15,118,110,0.10) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {plans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={{
                  hidden: { opacity: 0, y: 32, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease } },
                }}
                className="rounded-2xl flex flex-col relative overflow-hidden"
                style={plan.highlight ? {
                  background: "linear-gradient(135deg, rgba(15,118,110,0.18) 0%, rgba(99,102,241,0.12) 100%)",
                  border: "1px solid rgba(15,118,110,0.40)",
                  boxShadow: "0 0 60px rgba(15,118,110,0.18), inset 0 1px 0 rgba(255,255,255,0.10)",
                } : {
                  background: "linear-gradient(140deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {plan.highlight && (
                  <div className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(15,118,110,0.15) 0%, transparent 60%)" }} />
                )}
                <div className="p-6 pb-0 relative">
                  {plan.badge && (
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-teal-700 text-white text-xs font-semibold mb-3"
                      style={{ boxShadow: "0 4px 12px rgba(15,118,110,0.35)" }}>
                      {plan.badge}
                    </div>
                  )}
                  <h2 className="text-lg font-bold text-white mb-1">{plan.name}</h2>
                  <p className="text-sm mb-4 leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>
                    {plan.description}
                  </p>
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-4xl font-extrabold tracking-tight text-white">{plan.price}</span>
                    {plan.period && (
                      <span className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.40)" }}>{plan.period}</span>
                    )}
                  </div>
                  <Link
                    href={plan.ctaHref}
                    className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 mb-6"
                    style={plan.highlight ? {
                      background: "#0f766e",
                      color: "#ffffff",
                      boxShadow: "0 4px 16px rgba(15,118,110,0.40)",
                    } : {
                      background: "rgba(255,255,255,0.08)",
                      color: "#ffffff",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      if (plan.highlight) {
                        el.style.background = "#2dd4bf";
                      } else {
                        el.style.background = "rgba(255,255,255,0.12)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      if (plan.highlight) {
                        el.style.background = "#0f766e";
                      } else {
                        el.style.background = "rgba(255,255,255,0.08)";
                      }
                    }}
                  >
                    {plan.cta}
                  </Link>
                </div>

                <div className="px-6 pb-6 pt-5 flex-1 relative"
                  style={{ borderTop: plan.highlight ? "1px solid rgba(15,118,110,0.25)" : "1px solid rgba(255,255,255,0.07)" }}>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.30)" }}>
                    Includes
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm leading-snug" style={{ color: "rgba(255,255,255,0.72)" }}>{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 opacity-35">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                          style={{ color: "rgba(255,255,255,0.40)" }}>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-sm leading-snug" style={{ color: "rgba(255,255,255,0.40)" }}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* Comparison table */}
      <section className="relative py-20 overflow-hidden mesh-section">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease }}
            className="text-2xl font-bold text-white tracking-tight mb-8"
          >
            Plan comparison
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="overflow-x-auto rounded-2xl"
            style={{ border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}>
                  <th className="text-left py-4 px-5 font-semibold w-48" style={{ color: "rgba(255,255,255,0.55)" }}>Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className={`text-center py-4 px-4 font-semibold ${plan.highlight ? "text-teal-400" : "text-white"}`}>
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, rowIndex) => (
                  <tr
                    key={row.feature}
                    style={{
                      borderBottom: rowIndex < tableRows.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                      background: rowIndex % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
                    }}
                  >
                    <td className="py-3.5 px-5 font-medium" style={{ color: "rgba(255,255,255,0.62)" }}>{row.feature}</td>
                    {row.values.map((val, i) => (
                      <td key={i} className="text-center py-3.5 px-4">
                        {val === true ? (
                          <svg className="w-4 h-4 mx-auto text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : val === false ? (
                          <span style={{ color: "rgba(255,255,255,0.18)" }}>—</span>
                        ) : (
                          <span style={{ color: "rgba(255,255,255,0.72)" }}>{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
        <div className="separator mt-20" />
      </section>

      {/* FAQ */}
      <section className="relative py-20 overflow-hidden" style={{ background: "#040D1C" }}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease }}
            className="text-2xl font-bold text-white tracking-tight mb-8"
          >
            Pricing questions
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {pricingFaqs.map((faq) => (
              <motion.div
                key={faq.q}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.97 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } },
                }}
                className="glass-card rounded-xl p-5"
              >
                <h3 className="text-sm font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.50)" }}>{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <PageCTASection
        heading="Not sure which plan is right?"
        subtext="Talk to the team. We'll help you find the right fit for your drawing workflow."
        primaryLabel="Contact sales"
        primaryHref="/company"
      />
    </>
  );
}
