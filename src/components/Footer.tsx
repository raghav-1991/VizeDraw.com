"use client";

import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Product overview", href: "/product" },
    { label: "Pricing", href: "/pricing" },
    { label: "All Features", href: "/features" },
    { label: "Drawing Workspace", href: "/features#drawing-workspace" },
    { label: "Revision management", href: "/features#revision-management" },
    { label: "Review Markups", href: "/features#review-markups" },
    { label: "Scale & measurement", href: "/features#scale-measurement" },
    { label: "Takeoff & Quantities", href: "/features#takeoff-quantities" },
    { label: "Team collaboration", href: "/features#team-collaboration" },
    { label: "Sharing & access", href: "/features#sharing-access" },
    { label: "PDF tools", href: "/features#pdf-tools" },
    { label: "Enterprise & security", href: "/features#enterprise-security" },
  ],
  "Use cases": [
    { label: "All Use Cases", href: "/use-cases" },
    { label: "Construction", href: "/use-cases#construction" },
    { label: "Manufacturing", href: "/use-cases#manufacturing" },
    { label: "Engineering", href: "/use-cases#engineering" },
    { label: "Fabrication", href: "/use-cases#fabrication" },
  ],
  Company: [
    { label: "About Zenitude", href: "/company" },
    { label: "Contact", href: "/company#contact" },
    { label: "Request demo", href: "/company#demo" },
  ],
  Legal: [
    { label: "Contact", href: "/company#contact" },
    { label: "Enterprise & security", href: "/features#enterprise-security" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: "#020810", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center mb-5 group">
              <img
                src="/logo.svg"
                alt="VizeDraw"
                style={{ height: "28px", width: "auto", opacity: 0.88, transition: "opacity 0.2s" }}
                className="group-hover:opacity-100"
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-6" style={{ color: "rgba(255,255,255,0.40)" }}>
              A workspace for technical drawings. Built for teams that work from drawings every day.
            </p>
            <Link href="/company" className="btn-primary text-sm px-4 py-2 inline-flex">
              Request demo
            </Link>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold text-white mb-4 uppercase tracking-wider">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.38)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.38)"; }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="separator mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.28)" }}>
            © 2026 Zenitude. All rights reserved.
          </p>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.28)" }}>
            hello@zenitude.com
          </p>
        </div>
      </div>
    </footer>
  );
}
