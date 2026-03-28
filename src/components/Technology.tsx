"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { MapPin, Zap, LayoutDashboard, Route, Phone, Code2 } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE },
  },
};
const headingVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};
const badgeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

const features = [
  {
    icon: MapPin,
    title: "Live Shipment Tracking",
    desc: "See exactly where your goods are — right now, on your phone or computer.",
  },
  {
    icon: Zap,
    title: "Instant Pricing",
    desc: "Get a price in seconds. No calls, no waiting. Transparent, no hidden fees.",
  },
  {
    icon: Route,
    title: "Smart Route Planning",
    desc: "Our system picks the fastest, safest route so your goods arrive on time.",
  },
  {
    icon: LayoutDashboard,
    title: "Business Dashboard",
    desc: "Manage all your shipments, invoices, and reports in one clean dashboard.",
  },
  {
    icon: Phone,
    title: "WhatsApp Updates",
    desc: "Automatic delivery updates straight to your WhatsApp — no app needed.",
  },
  {
    icon: Code2,
    title: "API for Businesses",
    desc: "Connect SS Logistics directly to your website, app, or ERP system.",
  },
];

export default function Technology() {
  return (
    <section
      id="technology"
      style={{
        background: "#f8fafc",
        padding: "96px 0",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <motion.div
            variants={badgeVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
              display: "inline-block",
              padding: "5px 16px",
              borderRadius: "100px",
              border: "1px solid rgba(59,130,246,0.3)",
              background: "rgba(59,130,246,0.08)",
              color: "#93c5fd",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Technology
          </motion.div>
          <motion.h2
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
              lineHeight: 1.15,
            }}
          >
            Logistics made{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              simple with technology.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            style={{
              color: "#64748b",
              fontSize: "clamp(15px, 2vw, 17px)",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            You don&apos;t need to understand logistics. Our platform handles all
            the complexity behind the scenes — you just get results.
          </motion.p>
        </div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            marginBottom: "60px",
          }}
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={cardVariants}
              style={{
                background: "#ffffff",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "16px",
                padding: "28px",
                transition: "border-color 0.2s, transform 0.2s",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(59,130,246,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "18px",
                }}
              >
                <f.icon size={22} style={{ color: "#60a5fa" }} />
              </div>
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#0f172a",
                  marginBottom: "10px",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "#64748b",
                  lineHeight: 1.7,
                }}
              >
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            background: "linear-gradient(135deg, #1e3a8a, #1d4ed8)",
            borderRadius: "20px",
            padding: "40px 48px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "clamp(18px, 3vw, 22px)",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "8px",
              }}
            >
              Are you a business? Connect your systems to ours.
            </h3>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px" }}>
              API access, bulk booking, custom dashboards — built for scale.
            </p>
          </div>
          <a
            href="#contact"
            style={{
              padding: "12px 24px",
              background: "#ffffff",
              color: "#1d4ed8",
              fontWeight: 700,
              fontSize: "14px",
              borderRadius: "10px",
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            Talk to Our Team
          </a>
        </motion.div>
      </div>
    </section>
  );
}
