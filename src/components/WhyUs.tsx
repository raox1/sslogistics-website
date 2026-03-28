"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ShieldCheck, Clock3, MapPin, HeadphonesIcon } from "lucide-react";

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

const reasons = [
  {
    icon: ShieldCheck,
    color: "#34d399",
    bg: "rgba(52,211,153,0.1)",
    title: "Safe & Insured",
    description:
      "Every shipment is handled with care and fully insured. If anything goes wrong, we take responsibility — no questions asked.",
  },
  {
    icon: Clock3,
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.1)",
    title: "On Time, Every Time",
    description:
      "We understand that delays cost money. Our 98.7% on-time delivery record speaks for itself.",
  },
  {
    icon: MapPin,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    title: "Live Tracking",
    description:
      "Know exactly where your shipment is — any time, any device. No more waiting and wondering.",
  },
  {
    icon: HeadphonesIcon,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.1)",
    title: "Real Human Support",
    description:
      "Call, WhatsApp, or email us any time. A real person will pick up — not a bot.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      style={{
        background: "#070f24",
        padding: "96px 0",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "64px",
            alignItems: "center",
          }}
          className="lg-two-col"
        >
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.97, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: EASE }}
          >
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
              Why SS Logistics
            </motion.div>
            <motion.h2
              variants={headingVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              style={{
                fontSize: "clamp(28px, 4.5vw, 46px)",
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                marginBottom: "20px",
              }}
            >
              We don&apos;t just deliver
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #60a5fa, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                packages.
              </span>{" "}
              We deliver{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                trust.
              </span>
            </motion.h2>
            <p
              style={{
                color: "#64748b",
                fontSize: "clamp(15px, 1.8vw, 17px)",
                lineHeight: 1.75,
                maxWidth: "480px",
                marginBottom: "32px",
              }}
            >
              We believe logistics is the backbone of every business and every
              family. That&apos;s why we treat every shipment — big or small —
              with the same level of care and commitment.
            </p>
            <blockquote
              style={{
                borderLeft: "3px solid #3b82f6",
                paddingLeft: "20px",
                color: "#94a3b8",
                fontSize: "15px",
                fontStyle: "italic",
                lineHeight: 1.7,
              }}
            >
              &ldquo;When logistics improves, everything improves.&rdquo;
              <div
                style={{
                  marginTop: "8px",
                  fontSize: "12px",
                  color: "#475569",
                  fontStyle: "normal",
                }}
              >
                — SS Logistics Founding Philosophy
              </div>
            </blockquote>
          </motion.div>

          {/* Right grid */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              {reasons.map((r) => (
                <motion.div
                  key={r.title}
                  variants={cardVariants}
                  style={{
                    background: "rgba(4,9,26,0.8)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "18px",
                    padding: "28px 24px",
                    transition: "border-color 0.2s",
                  }}
                >
                  <div
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "12px",
                      background: r.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "16px",
                    }}
                  >
                    <r.icon size={22} style={{ color: r.color }} />
                  </div>
                  <h3
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: "10px",
                    }}
                  >
                    {r.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#64748b",
                      lineHeight: 1.7,
                    }}
                  >
                    {r.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .lg-two-col {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
