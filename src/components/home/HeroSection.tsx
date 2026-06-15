"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { Spotlight } from "@/components/ui/spotlight";

const HeroBg3D    = dynamic(() => import("./HeroBg3D"),    { ssr: false, loading: () => null });
const SplineScene = dynamic(
  () => import("@/components/ui/splite").then((m) => ({ default: m.SplineScene })),
  { ssr: false, loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-teal-400/30 border-t-teal-400 animate-spin" />
    </div>
  )},
);

const ease = [0.22, 0.61, 0.36, 1] as const;

export default function HeroSection() {
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mockupRef.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      el.style.transform = `perspective(1600px) rotateX(${5 - dy * 4}deg) rotateY(${dx * 3}deg) scale(1)`;
    };
    const handleMouseLeave = () => {
      el.style.transform = "perspective(1600px) rotateX(5deg) rotateY(0deg) scale(1)";
    };
    parent.addEventListener("mousemove", handleMouseMove);
    parent.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-16 mesh-hero">

      {/* ── Layer 0: Three.js ambient background ─────────────────────────────── */}
      <HeroBg3D />

      {/* Vignette — keeps text legible against the canvas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 95% 85% at 28% 50%, transparent 22%, rgba(3,11,24,0.50) 80%, rgba(3,11,24,0.70) 100%)',
          zIndex: 1,
        }}
      />

      {/* ── Layer 1: Two-column hero content ─────────────────────────────────── */}
      <div
        className="relative flex-1 flex items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        style={{ zIndex: 2 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

          {/* ── LEFT: Text content ──────────────────────────────────────────── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-8 text-xs font-semibold tracking-wide"
              style={{
                background: "rgba(15,118,110,0.10)",
                border:     "1px solid rgba(15,118,110,0.25)",
                color:      "#5eead4",
                boxShadow:  "0 0 20px rgba(15,118,110,0.10)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              For construction, manufacturing &amp; engineering teams
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6"
              style={{ letterSpacing: "-0.04em" }}
            >
              A workspace for{" "}
              <span className="gradient-text-blue">technical drawings</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.2 }}
              className="text-lg lg:text-xl leading-relaxed mb-3 max-w-xl"
              style={{ color: "rgba(255,255,255,0.60)" }}
            >
              VizeDraw helps construction, manufacturing, and engineering teams organize drawing sets, run review markups, compare revisions, and export quantities in one place.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm mb-10"
              style={{ color: "rgba(255,255,255,0.32)" }}
            >
              For teams that work from drawings every day, not occasional PDF uploads.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center lg:items-start gap-3"
            >
              <Link href="/company" className="btn-primary px-7 py-3 text-base">
                Request demo
              </Link>
              <Link href="/pricing" className="btn-ghost px-7 py-3 text-base">
                View pricing
              </Link>
            </motion.div>

            {/* Trust stat row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex items-center gap-6 mt-10"
            >
              {[
                { value: "500+", label: "Engineering teams" },
                { value: "2M+",  label: "Drawings managed" },
                { value: "99.9%", label: "Uptime SLA" },
              ].map((stat) => (
                <div key={stat.value} className="text-center lg:text-left">
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Interactive Spline 3D Robot ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1,  scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative hidden lg:block"
            style={{ height: "680px" }}
          >
            {/* Dark card container with overflow clip for the scene */}
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden"
              style={{
                background: "rgba(3,11,24,0.60)",
                border:     "1px solid rgba(255,255,255,0.06)",
                boxShadow:  "0 0 80px rgba(15,118,110,0.08), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* Aceternity spotlight sweep */}
              <Spotlight
                className="-top-40 left-0 md:left-40 md:-top-10"
                fill="rgba(45,212,191,0.6)"
              />

              {/* Spline 3D interactive robot */}
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />

              {/* Edge vignette — blends scene into card edges */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 55%, rgba(3,11,24,0.55) 100%)",
                }}
              />
            </div>

            {/* Floating badge — top left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1,  x:   0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="absolute -left-4 top-16 flex items-center gap-2.5 px-4 py-3 rounded-xl animate-float pointer-events-none"
              style={{
                background:     "rgba(3,11,24,0.90)",
                backdropFilter: "blur(20px)",
                border:         "1px solid rgba(255,255,255,0.10)",
                boxShadow:      "0 4px 0 rgba(0,0,0,0.3), 0 12px 32px rgba(0,0,0,0.5)",
              }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.25)" }}>
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">AI Review complete</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.40)" }}>Sheet A-201 · 0.3 s</p>
              </div>
            </motion.div>

            {/* Floating badge — bottom right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1,  x:  0 }}
              transition={{ duration: 0.7, delay: 1.5 }}
              className="absolute -right-4 bottom-24 flex items-center gap-2.5 px-4 py-3 rounded-xl animate-float-delayed pointer-events-none"
              style={{
                background:     "rgba(3,11,24,0.90)",
                backdropFilter: "blur(20px)",
                border:         "1px solid rgba(255,255,255,0.10)",
                boxShadow:      "0 4px 0 rgba(0,0,0,0.3), 0 12px 32px rgba(0,0,0,0.5)",
              }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(15,118,110,0.15)", border: "1px solid rgba(15,118,110,0.25)" }}>
                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Intelligent analysis</p>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.40)" }}>Powered by VizeDraw AI</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Bottom separator */}
      <div className="separator" style={{ position: "relative", zIndex: 2 }} />
    </section>
  );
}

function DrawingWorkspaceMockup() {
  return (
    <div className="bg-slate-900 w-full" style={{ minHeight: 520 }}>
      {/* App chrome */}
      <div className="bg-slate-800 border-b border-slate-700/80 px-4 py-2 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 flex items-center gap-2 ml-2">
          <div className="bg-slate-700 rounded px-3 py-1 text-xs text-slate-400 flex-1 max-w-sm">
            Riverside Tower — IFC Package Rev C
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1">
            {(["bg-teal-600", "bg-purple-500", "bg-amber-500", "bg-green-500"] as const).map((color, i) => (
              <div key={i} className={`w-6 h-6 rounded-full ${color} border-2 border-slate-800 flex items-center justify-center text-white text-[8px] font-bold`}>
                {["J", "M", "K", "R"][i]}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex" style={{ height: 480 }}>
        {/* Left sidebar */}
        <div className="border-r border-slate-700 w-52 flex-shrink-0" style={{ backgroundColor: "#1a2235" }}>
          <div className="p-3 border-b border-slate-700">
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Drawing Sheets</div>
            <div className="bg-slate-700/50 rounded px-2 py-1 flex items-center gap-1.5">
              <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-[10px] text-slate-500">Search sheets…</span>
            </div>
          </div>
          <div className="overflow-y-auto">
            {[
              { id: "A-001", name: "Site Plan", status: "approved", rev: "C" },
              { id: "A-101", name: "Floor Plan L1", status: "approved", rev: "C" },
              { id: "A-102", name: "Floor Plan L2", status: "review", rev: "C" },
              { id: "A-201", name: "Elevations N/S", status: "active", rev: "C" },
              { id: "A-301", name: "Section AA", status: "review", rev: "B" },
              { id: "A-302", name: "Section BB", status: "pending", rev: "B" },
              { id: "S-101", name: "Foundation Plan", status: "approved", rev: "C" },
              { id: "M-201", name: "HVAC Level 1", status: "review", rev: "B" },
              { id: "E-101", name: "Electrical Plan", status: "pending", rev: "A" },
            ].map((sheet) => (
              <div
                key={sheet.id}
                className={`px-3 py-2 flex items-center gap-2 cursor-pointer border-b border-slate-700/50 ${
                  sheet.id === "A-201" ? "bg-teal-700/20 border-l-2 border-l-blue-500" : "hover:bg-slate-700/30"
                }`}
              >
                <div className="w-8 h-8 bg-slate-700 rounded flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold text-slate-200 truncate">{sheet.id}</p>
                  <p className="text-[9px] text-slate-500 truncate">{sheet.name}</p>
                </div>
                <div className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                  sheet.status === "approved" ? "bg-green-500/20 text-green-400" :
                  sheet.status === "review" ? "bg-amber-500/20 text-amber-400" :
                  sheet.status === "active" ? "bg-teal-600/20 text-teal-400" :
                  "bg-slate-600/50 text-slate-400"
                }`}>
                  {sheet.rev}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center canvas */}
        <div className="flex-1 bg-slate-700 relative overflow-hidden">
          <div className="absolute inset-4 bg-white rounded">
            <div className="absolute bottom-0 right-0 border-l border-t border-slate-300 w-48 h-20 flex flex-col">
              <div className="border-b border-slate-300 px-2 py-1">
                <p className="text-[7px] font-bold text-slate-700">RIVERSIDE TOWER</p>
                <p className="text-[6px] text-slate-500">NORTH / SOUTH ELEVATIONS</p>
              </div>
              <div className="flex flex-1">
                <div className="flex-1 border-r border-slate-300 px-1 py-0.5">
                  <p className="text-[5px] text-slate-400">DRAWING NO</p>
                  <p className="text-[7px] font-bold text-slate-700">A-201</p>
                </div>
                <div className="px-1 py-0.5">
                  <p className="text-[5px] text-slate-400">REV</p>
                  <p className="text-[7px] font-bold text-teal-700">C</p>
                </div>
              </div>
            </div>
            <svg className="absolute inset-2 w-[calc(100%-8px)] h-[calc(100%-88px)]" viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="20" y1="260" x2="480" y2="260" stroke="#94a3b8" strokeWidth="2" />
              <rect x="60" y="60" width="380" height="200" stroke="#1e293b" strokeWidth="1.5" fill="#f8fafc" />
              {[100, 140, 180, 220].map((y) => (
                <line key={y} x1="60" y1={y} x2="440" y2={y} stroke="#cbd5e1" strokeWidth="0.5" />
              ))}
              {[80, 130, 180, 230, 280, 330, 380].map((x) => (
                <g key={x}>
                  <rect x={x} y="70" width="30" height="20" rx="1" stroke="#64748b" strokeWidth="0.75" fill="#e0f2fe" />
                  <rect x={x} y="110" width="30" height="20" rx="1" stroke="#64748b" strokeWidth="0.75" fill="#e0f2fe" />
                  <rect x={x} y="150" width="30" height="20" rx="1" stroke="#64748b" strokeWidth="0.75" fill="#e0f2fe" />
                  <rect x={x} y="190" width="30" height="20" rx="1" stroke="#64748b" strokeWidth="0.75" fill="#e0f2fe" />
                </g>
              ))}
              <rect x="210" y="220" width="80" height="40" stroke="#1e293b" strokeWidth="1" fill="#f1f5f9" />
              <rect x="320" y="108" width="60" height="25" rx="2" fill="#fef9c3" stroke="#eab308" strokeWidth="1" opacity="0.9" />
              <text x="350" y="125" fontSize="6" fill="#854d0e" textAnchor="middle">CLR dim req&apos;d</text>
              <circle cx="310" cy="145" r="8" fill="#0f766e" opacity="0.2" stroke="#0f766e" strokeWidth="1" />
              <text x="310" y="148" fontSize="7" fill="#115e59" textAnchor="middle" fontWeight="bold">1</text>
              <line x1="60" y1="280" x2="440" y2="280" stroke="#6366f1" strokeWidth="0.75" strokeDasharray="3,2" />
              <line x1="60" y1="275" x2="60" y2="285" stroke="#6366f1" strokeWidth="0.75" />
              <line x1="440" y1="275" x2="440" y2="285" stroke="#6366f1" strokeWidth="0.75" />
              <text x="250" y="293" fontSize="7" fill="#6366f1" textAnchor="middle">38,500mm</text>
            </svg>
            <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-900/90 rounded-lg px-3 py-1.5 flex items-center gap-2">
              {["M", "T", "D", "→", "○", "□"].map((tool, i) => (
                <button key={i} className={`w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold ${i === 0 ? "bg-teal-600 text-white" : "text-slate-300 hover:bg-slate-700"}`}>
                  {tool}
                </button>
              ))}
              <div className="w-px h-4 bg-slate-600 mx-0.5" />
              <div className="w-4 h-4 rounded-sm bg-yellow-400 border border-yellow-500" />
              <div className="w-4 h-4 rounded-sm bg-red-400 border border-red-500" />
              <div className="w-4 h-4 rounded-sm bg-teal-400 border border-teal-600" />
            </div>
          </div>
        </div>

        {/* Right inspector */}
        <div className="bg-slate-800 border-l border-slate-700 w-56 flex-shrink-0">
          <div className="p-3 border-b border-slate-700">
            <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Sheet Inspector</div>
          </div>
          <div className="p-3 space-y-3">
            <div>
              <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Revision History</p>
              <div className="space-y-1.5">
                {[
                  { rev: "C", date: "Jun 10", by: "JK", status: "current", note: "IFC issue" },
                  { rev: "B", date: "May 22", by: "JK", status: "prior", note: "Coordination" },
                  { rev: "A", date: "Apr 05", by: "JK", status: "prior", note: "Initial" },
                ].map((r) => (
                  <div key={r.rev} className={`flex items-center gap-2 rounded px-2 py-1.5 ${r.status === "current" ? "bg-teal-700/20" : "bg-slate-700/30"}`}>
                    <div className={`w-5 h-5 rounded text-[9px] font-bold flex items-center justify-center ${r.status === "current" ? "bg-teal-600 text-white" : "bg-slate-600 text-slate-300"}`}>
                      {r.rev}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] text-slate-300 truncate">{r.note}</p>
                      <p className="text-[8px] text-slate-500">{r.date} · {r.by}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Markups (3)</p>
              <div className="space-y-1.5">
                {[
                  { type: "Note", text: "CLR dim req'd", by: "MR", color: "bg-amber-500" },
                  { type: "Cloud", text: "Window coord", by: "KL", color: "bg-teal-600" },
                  { type: "Dim", text: "38,500mm verified", by: "JK", color: "bg-purple-500" },
                ].map((m, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 bg-slate-700/30 rounded">
                    <div className={`w-1.5 h-full min-h-[32px] rounded-full ${m.color} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] font-semibold text-slate-300">{m.type}</p>
                      <p className="text-[8px] text-slate-500 truncate">{m.text}</p>
                      <p className="text-[8px] text-slate-600">{m.by}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Review Status</p>
              <div className="rounded px-2 py-2 flex items-center gap-2" style={{ background: "rgba(15,118,110,0.15)", border: "1px solid rgba(15,118,110,0.25)" }}>
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                <p className="text-[9px] text-teal-300 font-medium">In Review</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
