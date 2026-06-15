"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const ease = [0.22, 0.61, 0.36, 1] as const;

export default function CTASection() {
  return (
    <section data-3d="cta" className="relative py-24 overflow-hidden mesh-cta">
      {/* Animated background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-64 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(15,118,110,0.22) 0%, transparent 70%)", filter: "blur(40px)" }} />
      <div className="absolute bottom-0 left-1/4 w-96 h-48 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)", filter: "blur(50px)" }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-48 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(15,118,110,0.12) 0%, transparent 70%)", filter: "blur(50px)" }} />

      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`,
        backgroundSize: "64px 64px",
      }} />

      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease }}
          className="cta-box rounded-3xl px-8 py-16 sm:px-16 text-center"
        >
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(15,118,110,0.12) 0%, transparent 60%)" }} />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-8 text-xs font-semibold"
            style={{
              background: "rgba(15,118,110,0.12)",
              border: "1px solid rgba(15,118,110,0.28)",
              color: "#5eead4",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            Start your free workspace
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4"
            style={{ letterSpacing: "-0.03em" }}
          >
            Stop forcing drawings into{" "}
            <span className="gradient-text-blue">generic PDF workflows</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.28 }}
            className="text-lg mb-10 max-w-xl mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.58)" }}
          >
            Give your team a workspace built for technical drawings.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.34 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link href="/company" className="btn-primary px-8 py-3.5 text-base">
              Request demo
            </Link>
            <Link href="/pricing" className="btn-ghost px-8 py-3.5 text-base">
              View pricing
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
