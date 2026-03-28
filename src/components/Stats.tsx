"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";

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

const stats = [
  {
    value: 500,
    suffix: "+",
    label: "Happy Clients",
    desc: "Businesses & individuals",
  },
  {
    value: 10000,
    suffix: "+",
    label: "Monthly Deliveries",
    desc: "Across India",
  },
  {
    value: 50,
    suffix: "+",
    label: "Cities Served",
    desc: "And growing",
  },
  {
    value: 98.7,
    suffix: "%",
    label: "On-Time Rate",
    desc: "Industry-leading",
    decimal: true,
  },
];

function AnimatedNumber({
  value,
  suffix,
  decimal,
}: {
  value: number;
  suffix: string;
  decimal?: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setDisplay(ease * value);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {decimal ? display.toFixed(1) : Math.floor(display).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      style={{
        background: "#f8fafc",
        padding: "80px 0",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <motion.h2
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            Numbers that matter
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            style={{ color: "#64748b", fontSize: "15px" }}
          >
            Our track record speaks for itself.
          </motion.p>
        </div>

        {/* Stats grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "2px",
            background: "rgba(0,0,0,0.06)",
            borderRadius: "20px",
            overflow: "hidden",
            border: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={cardVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              style={{
                background: "#ffffff",
                padding: "40px 32px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(36px, 5vw, 52px)",
                  fontWeight: 900,
                  color: "#1d4ed8",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  marginBottom: "10px",
                }}
              >
                <AnimatedNumber
                  value={s.value}
                  suffix={s.suffix}
                  decimal={s.decimal}
                />
              </div>
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#0f172a",
                  marginBottom: "4px",
                }}
              >
                {s.label}
              </div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>{s.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
