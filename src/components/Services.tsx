"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Truck, Warehouse, Package, Globe, ArrowRight } from "lucide-react";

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

const services = [
  {
    icon: Truck,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.2)",
    tag: "Transport",
    title: "Moving & Freight",
    href: "/services/moving-freight",
    headline: "We carry your goods safely from A to B.",
    description:
      "Whether you're moving homes, shipping pallets, or running a delivery operation — we handle everything with trained staff and tracked vehicles.",
    points: [
      "Household & office relocation",
      "FTL & part-load freight",
      "Same-day & last-mile delivery",
      "Dedicated fleet for businesses",
    ],
  },
  {
    icon: Warehouse,
    color: "#818cf8",
    bg: "rgba(129,140,248,0.1)",
    border: "rgba(129,140,248,0.2)",
    tag: "Storage",
    title: "Warehousing",
    href: "/services/warehousing",
    headline: "Store your inventory. We'll keep it safe.",
    description:
      "Need a place to store goods before shipping? Our smart warehouses manage your stock, handle temperature-sensitive items, and fulfill orders on demand.",
    points: [
      "Short & long-term storage",
      "Real-time stock visibility",
      "Cold chain & temperature control",
      "Pick, pack & dispatch",
    ],
  },
  {
    icon: Package,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
    tag: "E-commerce",
    title: "Online Seller Fulfillment",
    href: "/services/ecommerce-fulfillment",
    headline: "Sell online. We ship it for you.",
    description:
      "Running a D2C brand or selling on Amazon, Flipkart, or Shopify? We process, pack, and ship your orders — including returns — so you can focus on growth.",
    points: [
      "Order processing & packing",
      "Returns & reverse logistics",
      "Marketplace integrations",
      "Branded packaging available",
    ],
  },
  {
    icon: Globe,
    color: "#34d399",
    bg: "rgba(52,211,153,0.1)",
    border: "rgba(52,211,153,0.2)",
    tag: "International",
    title: "Global Shipping",
    href: "/services/global-shipping",
    headline: "Import. Export. We navigate the world for you.",
    description:
      "Need to send goods overseas or receive shipments from abroad? We manage air & sea freight, customs paperwork, and cross-border delivery end-to-end.",
    points: [
      "Air & sea freight forwarding",
      "Customs clearance support",
      "Import & export operations",
      "Cross-border tracking",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: "#f8fafc",
        padding: "96px 0",
        position: "relative",
      }}
    >
      {/* Top divider line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "80px",
          background: "linear-gradient(to bottom, rgba(37,99,235,0.4), transparent)",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Section header */}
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
            What We Do
          </motion.div>
          <motion.h2
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            style={{
              fontSize: "clamp(30px, 5vw, 48px)",
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
              lineHeight: 1.15,
            }}
          >
            Every logistics need,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              one partner.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            style={{
              color: "#64748b",
              fontSize: "clamp(15px, 2vw, 18px)",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            We cover every stage of moving goods — from your doorstep to the
            world.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={cardVariants}
              style={{
                background: "#ffffff",
                border: `1px solid ${s.border}`,
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
                cursor: "default",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
              whileHover={{
                y: -4,
                boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px ${s.border}`,
              }}
            >
              {/* Icon + tag row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: s.bg,
                    border: `1px solid ${s.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <s.icon size={26} style={{ color: s.color }} />
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: s.color,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    background: s.bg,
                    border: `1px solid ${s.border}`,
                    padding: "4px 12px",
                    borderRadius: "100px",
                  }}
                >
                  {s.tag}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#0f172a",
                  marginBottom: "8px",
                  lineHeight: 1.3,
                }}
              >
                {s.title}
              </h3>

              {/* Headline */}
              <p
                style={{
                  fontSize: "13px",
                  color: s.color,
                  fontWeight: 600,
                  marginBottom: "14px",
                }}
              >
                {s.headline}
              </p>

              {/* Description */}
              <p
                style={{
                  fontSize: "14px",
                  color: "#64748b",
                  lineHeight: 1.7,
                  marginBottom: "24px",
                  flexGrow: 1,
                }}
              >
                {s.description}
              </p>

              {/* Points */}
              <ul style={{ marginBottom: "28px", listStyle: "none" }}>
                {s.points.map((pt) => (
                  <li
                    key={pt}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#475569",
                      padding: "5px 0",
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: s.color,
                        flexShrink: 0,
                      }}
                    />
                    {pt}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={s.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: s.color,
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                }}
              >
                Learn More <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
