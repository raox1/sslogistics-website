"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye, Heart, Users, Award, TrendingUp, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  {
    icon: Shield,
    title: "Reliability First",
    desc: "We treat every shipment as if it were our own. Consistent delivery, consistent communication, consistent results.",
    color: "#3b82f6",
  },
  {
    icon: TrendingUp,
    title: "Technology-Driven",
    desc: "From real-time tracking to automated fulfillment, we invest in tech so you get better visibility and faster service.",
    color: "#818cf8",
  },
  {
    icon: Heart,
    title: "Customer Obsessed",
    desc: "We don't just move cargo — we build long-term partnerships. Your growth is our growth.",
    color: "#f59e0b",
  },
  {
    icon: Users,
    title: "Team with Purpose",
    desc: "Our people are trained, empowered, and motivated to deliver exceptional service at every touchpoint.",
    color: "#34d399",
  },
];

const milestones = [
  { year: "2015", event: "SS Logistics founded with a single truck and a big vision" },
  { year: "2017", event: "Expanded to warehousing operations across 3 cities" },
  { year: "2019", event: "Launched e-commerce fulfillment arm for D2C brands" },
  { year: "2021", event: "Crossed 500+ active business clients" },
  { year: "2022", event: "Introduced proprietary logistics management platform" },
  { year: "2023", event: "Expanded global freight capabilities — air & sea" },
  { year: "2024", event: "10,000+ shipments per month, 200+ cities covered" },
  { year: "2025", event: "Pan-India warehousing network with 12 strategic hubs" },
];

const stats = [
  { value: "10,000+", label: "Shipments Monthly" },
  { value: "200+", label: "Cities Covered" },
  { value: "500+", label: "Business Clients" },
  { value: "12", label: "Warehouse Hubs" },
];

export default function AboutPage() {
  return (
    <div style={{ background: "#04091a", minHeight: "100vh", color: "#e2e8f0" }}>
      <Navbar />

      {/* Hero */}
      <section
        style={{
          paddingTop: "120px",
          paddingBottom: "80px",
          paddingLeft: "20px",
          paddingRight: "20px",
          background: "linear-gradient(180deg, #04091a 0%, #060d24 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "400px",
            background: "radial-gradient(ellipse, rgba(37,99,235,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(37,99,235,0.1)",
                border: "1px solid rgba(37,99,235,0.25)",
                borderRadius: "100px",
                padding: "6px 16px",
                marginBottom: "24px",
              }}
            >
              <Award size={14} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>Our Story</span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: "24px",
                color: "#f8fafc",
              }}
            >
              Powering India's Supply Chains{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #818cf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Since 2015
              </span>
            </h1>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#94a3b8", lineHeight: 1.8, maxWidth: "620px", margin: "0 auto" }}>
              What started as a single truck and a promise to deliver on time has grown into one of India's most
              trusted full-spectrum logistics companies — connecting businesses, brands, and people across the country.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: "rgba(37,99,235,0.06)", borderTop: "1px solid rgba(37,99,235,0.12)", borderBottom: "1px solid rgba(37,99,235,0.12)", padding: "40px 20px" }}>
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "32px",
            textAlign: "center",
          }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#3b82f6", marginBottom: "4px" }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "#64748b", fontWeight: 500 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: "80px 20px", background: "#f8fafc", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {[
            {
              icon: Target,
              color: "#3b82f6",
              title: "Our Mission",
              text: "To make logistics effortless for every Indian business — from first-time founders to established enterprises. We simplify the complex, automate the repetitive, and show up reliably every single day.",
            },
            {
              icon: Eye,
              color: "#818cf8",
              title: "Our Vision",
              text: "To be India's most trusted logistics backbone — a platform where any business can plug in and instantly access world-class transportation, warehousing, and fulfillment capabilities.",
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                background: "#ffffff",
                border: "1px solid rgba(0,0,0,0.07)",
                borderRadius: "20px",
                padding: "36px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background: `rgba(${card.color === "#3b82f6" ? "59,130,246" : "129,140,248"},0.12)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <card.icon size={24} style={{ color: card.color }} />
              </div>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#0f172a", marginBottom: "14px" }}>{card.title}</h2>
              <p style={{ fontSize: "15px", color: "#475569", lineHeight: 1.8 }}>{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section style={{ padding: "80px 20px", background: "#04091a", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              How We Got Here
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b", lineHeight: 1.7 }}>
              A decade of showing up, scaling up, and never giving up.
            </p>
          </motion.div>

          <div style={{ position: "relative" }}>
            {/* Timeline line */}
            <div
              style={{
                position: "absolute",
                left: "72px",
                top: 0,
                bottom: 0,
                width: "1px",
                background: "rgba(37,99,235,0.15)",
              }}
            />

            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  display: "flex",
                  gap: "28px",
                  alignItems: "flex-start",
                  marginBottom: "32px",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    minWidth: "60px",
                    textAlign: "right",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#3b82f6",
                    paddingTop: "2px",
                  }}
                >
                  {m.year}
                </div>
                {/* Dot */}
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "#3b82f6",
                    border: "2px solid #04091a",
                    boxShadow: "0 0 0 3px rgba(37,99,235,0.2)",
                    marginTop: "3px",
                    flexShrink: 0,
                  }}
                />
                <p style={{ fontSize: "15px", color: "#94a3b8", lineHeight: 1.6, paddingTop: "0px" }}>{m.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "80px 20px", background: "#f8fafc", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "12px" }}>
              What We Stand For
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>The principles that guide every decision we make.</p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
            }}
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(0,0,0,0.07)",
                  borderRadius: "16px",
                  padding: "28px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: `${v.color}1a`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  <v.icon size={20} style={{ color: v.color }} />
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f172a", marginBottom: "10px" }}>{v.title}</h3>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.7 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section
        style={{
          padding: "60px 20px 80px",
          background: "#04091a",
          borderTop: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "20px" }}>
              Our Promise to You
            </h2>
            <p style={{ fontSize: "16px", color: "#94a3b8", lineHeight: 1.8, marginBottom: "32px" }}>
              Every business — whether you're shipping 10 packages a month or 10,000 — deserves a logistics partner
              who shows up, communicates clearly, and delivers on their word. That's the standard we hold ourselves to,
              every day, without exception.
            </p>
            {[
              "Transparent pricing — no hidden fees",
              "Real-time shipment tracking for every order",
              "Dedicated account manager for your business",
              "2-hour response time on all queries",
            ].map((point) => (
              <div
                key={point}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "12px",
                  textAlign: "left",
                }}
              >
                <CheckCircle2 size={16} style={{ color: "#3b82f6", flexShrink: 0 }} />
                <span style={{ fontSize: "14px", color: "#94a3b8" }}>{point}</span>
              </div>
            ))}
            <div style={{ marginTop: "36px", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="/contact"
                style={{
                  padding: "12px 28px",
                  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "14px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(37,99,235,0.35)",
                }}
              >
                Work With Us
              </a>
              <a
                href="https://wa.me/916374762146"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "12px 28px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#e2e8f0",
                  fontWeight: 600,
                  fontSize: "14px",
                  borderRadius: "10px",
                  textDecoration: "none",
                }}
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
