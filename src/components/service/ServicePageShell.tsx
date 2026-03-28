"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Types ─────────────────────────────────────────────── */

export interface ServiceHeroProps {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel?: string;
  accentColor: string;
  bgGlow: string;
  icon: React.ReactNode;
  trustItems: string[];
}

export interface ServiceSection {
  eyebrow?: string;
  heading: string;
  body?: string;
  items?: {
    icon?: React.ReactNode;
    title: string;
    description: string;
    color?: string;
    bg?: string;
  }[];
  layout?: "grid-3" | "grid-2" | "list";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  time: string;
  color: string;
  bg: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicePageProps {
  hero: ServiceHeroProps;
  sections: ServiceSection[];
  process: ProcessStep[];
  faqs: FAQItem[];
  targets: { emoji: string; label: string; description: string }[];
  accentColor: string;
}

/* ─── FAQ ────────────────────────────────────────────────── */

function FAQ({ faqs, accentColor }: { faqs: FAQItem[]; accentColor: string }) {
  return (
    <section style={{ background: "#f8fafc", padding: "80px 0", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: "52px" }}
        >
          <SectionBadge label="FAQs" />
          <h2
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            Common questions
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px" }}>
            Everything you need to know before getting started.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              style={{
                background: "#ffffff",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "14px",
                padding: "24px 28px",
                boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#0f172a",
                  marginBottom: "10px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    color: accentColor,
                    fontWeight: 800,
                    flexShrink: 0,
                    marginTop: "1px",
                  }}
                >
                  Q.
                </span>
                {faq.question}
              </div>
              <p
                style={{
                  color: "#475569",
                  fontSize: "14px",
                  lineHeight: 1.75,
                  paddingLeft: "24px",
                }}
              >
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Helpers ────────────────────────────────────────────── */

export function SectionBadge({ label }: { label: string }) {
  return (
    <div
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
        marginBottom: "18px",
      }}
    >
      {label}
    </div>
  );
}

/* ─── Final CTA banner ───────────────────────────────────── */

function ServiceCTABanner({
  accentColor,
  label,
}: {
  accentColor: string;
  label: string;
}) {
  return (
    <section
      style={{
        background: "#04091a",
        padding: "80px 0",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: `${accentColor}18`,
              border: `1px solid ${accentColor}40`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 28px",
              fontSize: "28px",
            }}
          >
            🚀
          </div>
          <h2
            style={{
              fontSize: "clamp(26px, 4.5vw, 42px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
              lineHeight: 1.2,
            }}
          >
            Ready to get started with
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}bb)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {label}?
            </span>
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "clamp(14px, 2vw, 17px)",
              maxWidth: "440px",
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            Get a personalised quote in minutes. No commitment. A real person
            will call you back within 2 hours.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              justifyContent: "center",
            }}
          >
            <a
              href="/#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "15px",
                borderRadius: "12px",
                textDecoration: "none",
                boxShadow: "0 8px 32px rgba(37,99,235,0.4)",
              }}
            >
              Get a Free Quote <ArrowRight size={16} />
            </a>
            <a
              href="tel:+919876543210"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
                fontWeight: 600,
                fontSize: "15px",
                borderRadius: "12px",
                textDecoration: "none",
              }}
            >
              <Phone size={16} /> Call Us Now
            </a>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "20px",
              marginTop: "32px",
            }}
          >
            {[
              "Response within 2 hours",
              "No commitment required",
              "Transparent pricing",
            ].map((p) => (
              <div
                key={p}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "#475569",
                  fontSize: "13px",
                }}
              >
                <CheckCircle2 size={14} style={{ color: "#22c55e" }} />
                {p}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Main Shell ─────────────────────────────────────────── */

export default function ServicePageShell({
  hero,
  sections,
  process,
  faqs,
  targets,
  accentColor,
}: ServicePageProps) {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section
          style={{
            minHeight: "72vh",
            display: "flex",
            alignItems: "center",
            background: `radial-gradient(ellipse 70% 60% at 60% 20%, ${hero.bgGlow} 0%, transparent 65%), #04091a`,
            paddingTop: "88px",
            paddingBottom: "64px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Grid texture */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 24px",
              width: "100%",
              position: "relative",
            }}
          >
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              style={{ marginBottom: "32px" }}
            >
              <Link
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "#475569",
                  fontSize: "13px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                <ArrowLeft size={13} />
                Back to Home
              </Link>
            </motion.div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "48px",
                alignItems: "center",
              }}
              className="hero-grid"
            >
              {/* Left */}
              <div style={{ maxWidth: "660px" }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "5px 14px",
                    borderRadius: "100px",
                    border: `1px solid ${accentColor}50`,
                    background: `${accentColor}12`,
                    color: accentColor,
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: "24px",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: accentColor,
                      display: "inline-block",
                    }}
                  />
                  {hero.tag}
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  style={{
                    fontSize: "clamp(34px, 5.5vw, 64px)",
                    fontWeight: 800,
                    color: "#fff",
                    letterSpacing: "-0.025em",
                    lineHeight: 1.08,
                    marginBottom: "16px",
                  }}
                >
                  {hero.title}
                  <br />
                  <span
                    style={{
                      background: `linear-gradient(135deg, ${accentColor}, ${accentColor}bb)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {hero.subtitle}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18 }}
                  style={{
                    fontSize: "clamp(15px, 2vw, 18px)",
                    color: "#64748b",
                    lineHeight: 1.75,
                    marginBottom: "32px",
                    maxWidth: "560px",
                  }}
                >
                  {hero.description}
                </motion.p>

                {/* Trust items */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.26 }}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px 20px",
                    marginBottom: "36px",
                  }}
                >
                  {hero.trustItems.map((t) => (
                    <div
                      key={t}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "7px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      <CheckCircle2
                        size={14}
                        style={{ color: "#22c55e", flexShrink: 0 }}
                      />
                      {t}
                    </div>
                  ))}
                </motion.div>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.32 }}
                  style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}
                >
                  <a
                    href="/#contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "13px 26px",
                      background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "14px",
                      borderRadius: "11px",
                      textDecoration: "none",
                      boxShadow: "0 6px 28px rgba(37,99,235,0.4)",
                    }}
                  >
                    {hero.ctaLabel ?? "Get a Free Quote"}{" "}
                    <ArrowRight size={15} />
                  </a>
                  <a
                    href="tel:+919876543210"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "13px 26px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#e2e8f0",
                      fontWeight: 600,
                      fontSize: "14px",
                      borderRadius: "11px",
                      textDecoration: "none",
                    }}
                  >
                    <Phone size={14} /> Call Us
                  </a>
                </motion.div>
              </div>

              {/* Right — icon card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="hero-icon-col"
              >
                <div
                  style={{
                    width: "220px",
                    height: "220px",
                    borderRadius: "32px",
                    background: `${accentColor}14`,
                    border: `1px solid ${accentColor}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 0 80px ${accentColor}20`,
                    flexShrink: 0,
                  }}
                >
                  <div style={{ fontSize: "96px", lineHeight: 1 }}>
                    {hero.icon}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Who it's for ── */}
        <section
          style={{
            background: "#f8fafc",
            padding: "72px 0",
            borderTop: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: "center", marginBottom: "48px" }}
            >
              <SectionBadge label="Who It's For" />
              <h2
                style={{
                  fontSize: "clamp(24px, 3.5vw, 36px)",
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: "-0.02em",
                }}
              >
                Built for people like you
              </h2>
            </motion.div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              {targets.map((t, i) => (
                <motion.div
                  key={t.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(0,0,0,0.07)",
                    borderRadius: "16px",
                    padding: "28px 24px",
                    textAlign: "center",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                  }}
                >
                  <div style={{ fontSize: "36px", marginBottom: "14px" }}>
                    {t.emoji}
                  </div>
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#0f172a",
                      marginBottom: "8px",
                    }}
                  >
                    {t.label}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#64748b",
                      lineHeight: 1.65,
                    }}
                  >
                    {t.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Sections (what's included, features, etc.) ── */}
        {sections.map((sec, si) => (
          <section
            key={si}
            style={{
              background: si === 1 ? "#f8fafc" : si % 2 === 0 ? "#04091a" : "#070f24",
              padding: "80px 0",
              borderTop: si === 1 ? "1px solid rgba(0,0,0,0.06)" : "1px solid rgba(255,255,255,0.04)",
            }}
          >
            <div
              style={{
                maxWidth: "1280px",
                margin: "0 auto",
                padding: "0 24px",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                style={{ textAlign: "center", marginBottom: "52px" }}
              >
                {sec.eyebrow && <SectionBadge label={sec.eyebrow} />}
                <h2
                  style={{
                    fontSize: "clamp(24px, 4vw, 40px)",
                    fontWeight: 800,
                    color: si === 1 ? "#0f172a" : "#fff",
                    letterSpacing: "-0.02em",
                    maxWidth: "640px",
                    margin: "0 auto 14px",
                    lineHeight: 1.2,
                  }}
                >
                  {sec.heading}
                </h2>
                {sec.body && (
                  <p
                    style={{
                      color: "#64748b",
                      fontSize: "clamp(14px, 1.8vw, 16px)",
                      maxWidth: "540px",
                      margin: "0 auto",
                      lineHeight: 1.75,
                    }}
                  >
                    {sec.body}
                  </p>
                )}
              </motion.div>

              {sec.items && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      sec.layout === "grid-3"
                        ? "repeat(auto-fit, minmax(260px, 1fr))"
                        : sec.layout === "list"
                        ? "1fr"
                        : "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: sec.layout === "list" ? "12px" : "18px",
                  }}
                >
                  {sec.items.map((item, ii) => (
                    <motion.div
                      key={ii}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ii * 0.07, duration: 0.4 }}
                      style={
                        sec.layout === "list"
                          ? {
                              background: si === 1 ? "#ffffff" : "rgba(11,21,48,0.6)",
                              border: si === 1 ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(255,255,255,0.06)",
                              borderRadius: "14px",
                              padding: "20px 24px",
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "16px",
                              boxShadow: si === 1 ? "0 2px 8px rgba(0,0,0,0.05)" : "none",
                            }
                          : {
                              background: si === 1 ? "#ffffff" : "rgba(11,21,48,0.6)",
                              border: si === 1 ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(255,255,255,0.06)",
                              borderRadius: "18px",
                              padding: "28px",
                              boxShadow: si === 1 ? "0 2px 8px rgba(0,0,0,0.05)" : "none",
                            }
                      }
                    >
                      {item.icon && (
                        <div
                          style={{
                            width: sec.layout === "list" ? "40px" : "48px",
                            height: sec.layout === "list" ? "40px" : "48px",
                            borderRadius: "12px",
                            background:
                              item.bg ?? "rgba(59,130,246,0.12)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginBottom: sec.layout === "list" ? 0 : "18px",
                            color: item.color ?? "#60a5fa",
                          }}
                        >
                          {item.icon}
                        </div>
                      )}
                      <div style={{ flex: 1 }}>
                        <h3
                          style={{
                            fontSize: sec.layout === "list" ? "14px" : "16px",
                            fontWeight: 700,
                            color: si === 1 ? "#0f172a" : "#e2e8f0",
                            marginBottom: "8px",
                          }}
                        >
                          {item.title}
                        </h3>
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#64748b",
                            lineHeight: 1.7,
                          }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        {/* ── How it works (service-specific) ── */}
        <section
          style={{
            background: "#04091a",
            padding: "80px 0",
            borderTop: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          <div
            style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: "center", marginBottom: "52px" }}
            >
              <SectionBadge label="How It Works" />
              <h2
                style={{
                  fontSize: "clamp(24px, 4vw, 38px)",
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-0.02em",
                }}
              >
                Step by step
              </h2>
            </motion.div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "18px",
              }}
            >
              {process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.45 }}
                  style={{
                    background: "rgba(11,21,48,0.6)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "18px",
                    padding: "28px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Big ghost number */}
                  <div
                    style={{
                      position: "absolute",
                      top: "-8px",
                      right: "16px",
                      fontSize: "88px",
                      fontWeight: 900,
                      color: "rgba(255,255,255,0.025)",
                      lineHeight: 1,
                      userSelect: "none",
                    }}
                  >
                    {step.number}
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                      marginBottom: "18px",
                    }}
                  >
                    <span
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        background: step.color,
                        color: "#fff",
                        fontSize: "12px",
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
                        fontWeight: 600,
                        color: step.color,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {step.time}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: "10px",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#64748b",
                      lineHeight: 1.75,
                    }}
                  >
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQs ── */}
        <FAQ faqs={faqs} accentColor={accentColor} />

        {/* ── Final CTA ── */}
        <ServiceCTABanner
          accentColor={accentColor}
          label={hero.title}
        />
      </main>
      <Footer />

      <style>{`
        @media (min-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr 340px !important;
          }
        }
        @media (max-width: 899px) {
          .hero-icon-col {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
