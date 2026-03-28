"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { MessageSquare, FileText, Truck, Star } from "lucide-react";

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

const steps = [
  {
    number: "1",
    icon: MessageSquare,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.12)",
    title: "Tell us what you need",
    description:
      "Call us, WhatsApp, or fill the form. Tell us what you want to move, from where, and when. That's it.",
    time: "Takes 2 minutes",
  },
  {
    number: "2",
    icon: FileText,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.12)",
    title: "Get a clear quote",
    description:
      "We send you a transparent, itemised price. No hidden charges. You approve it, and we plan everything.",
    time: "Within 2 hours",
  },
  {
    number: "3",
    icon: Truck,
    color: "#34d399",
    bg: "rgba(52,211,153,0.12)",
    title: "We pick up & deliver",
    description:
      "Our team arrives on time, handles your goods safely, and delivers to the destination. You track it live.",
    time: "On your schedule",
  },
  {
    number: "4",
    icon: Star,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    title: "You relax & rate us",
    description:
      "Once delivered, we ask for feedback. No paperwork, no drama. Just smooth, reliable service — every time.",
    time: "Done!",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      style={{
        background: "#04091a",
        padding: "96px 0",
        position: "relative",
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
            How It Works
          </motion.div>
          <motion.h2
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
              lineHeight: 1.15,
            }}
          >
            Simple. Fast.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #60a5fa, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Reliable.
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
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Getting started with SS Logistics takes less than 5 minutes. Here&apos;s
            exactly what happens:
          </motion.p>
        </div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            position: "relative",
          }}
        >
          {steps.map((step) => (
            <motion.div
              key={step.title}
              variants={cardVariants}
              style={{
                background: "rgba(11,21,48,0.6)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px",
                padding: "32px 28px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Left-border draw animation */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "3px",
                  background: step.color,
                  transformOrigin: "top",
                }}
              />

              {/* Big step number background */}
              <div
                style={{
                  position: "absolute",
                  top: "-12px",
                  right: "20px",
                  fontSize: "100px",
                  fontWeight: 900,
                  color: "rgba(255,255,255,0.02)",
                  lineHeight: 1,
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              >
                {step.number}
              </div>

              {/* Icon */}
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background: step.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <step.icon size={25} style={{ color: step.color }} />
              </div>

              {/* Step label */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    background: step.color,
                    color: "#fff",
                    fontSize: "11px",
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {step.number}
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    color: step.color,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {step.time}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "12px",
                  lineHeight: 1.3,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "#64748b",
                  lineHeight: 1.75,
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{ textAlign: "center", marginTop: "56px" }}
        >
          <p style={{ color: "#64748b", fontSize: "15px", marginBottom: "20px" }}>
            Ready to get started? It takes 2 minutes.
          </p>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 32px",
              background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
              color: "#fff",
              fontWeight: 700,
              fontSize: "15px",
              borderRadius: "12px",
              textDecoration: "none",
              boxShadow: "0 8px 32px rgba(37,99,235,0.45)",
            }}
          >
            Get a Free Quote Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
