"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Users, TrendingUp, Heart, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

const openings = [
  {
    title: "Operations Manager — Freight",
    location: "Chennai, Tamil Nadu",
    type: "Full-time",
    dept: "Operations",
    color: "#3b82f6",
    desc: "Own end-to-end freight operations across our road network. Manage carrier relationships, SLA performance, and daily dispatch coordination.",
    requirements: [
      "5+ years in logistics or supply chain operations",
      "Experience managing a team of 10+ people",
      "Strong working knowledge of FTL/PTL operations",
      "Excellent communication and problem-solving skills",
    ],
  },
  {
    title: "Business Development Executive",
    location: "Mumbai / Delhi / Bengaluru",
    type: "Full-time",
    dept: "Sales",
    color: "#f59e0b",
    desc: "Drive client acquisition for our logistics services. Own your territory, build relationships with SMEs and enterprises, and close deals.",
    requirements: [
      "2–5 years of B2B sales experience",
      "Prior experience in logistics, SaaS, or supply chain preferred",
      "Self-starter with a strong drive to meet targets",
      "Strong communication in English and regional language",
    ],
  },
  {
    title: "Warehouse Supervisor",
    location: "Pune, Maharashtra",
    type: "Full-time",
    dept: "Warehousing",
    color: "#34d399",
    desc: "Supervise day-to-day warehouse operations including inbound, storage, picking, packing, and dispatch for our e-commerce clients.",
    requirements: [
      "3+ years of warehouse or fulfillment center experience",
      "Familiar with WMS software and inventory management",
      "Ability to manage a team of 15–30 warehouse staff",
      "Strong attention to detail and safety compliance",
    ],
  },
  {
    title: "Customer Success Associate",
    location: "Remote / Chennai",
    type: "Full-time",
    dept: "Customer Success",
    color: "#818cf8",
    desc: "Be the primary point of contact for our business clients. Handle queries, escalations, and ensure clients are getting maximum value from our platform.",
    requirements: [
      "1–3 years of customer support or account management experience",
      "Excellent written and verbal communication",
      "Comfortable with logistics terminology and tracking tools",
      "Patient, empathetic, and solutions-focused",
    ],
  },
  {
    title: "Software Engineer — Backend",
    location: "Remote / Chennai",
    type: "Full-time",
    dept: "Technology",
    color: "#ec4899",
    desc: "Build and scale the tech platform powering SS Logistics. Work on shipment tracking, API integrations, and real-time logistics dashboards.",
    requirements: [
      "3+ years of backend engineering (Node.js / Python / Go)",
      "Experience with REST APIs, databases (PostgreSQL/MongoDB)",
      "Familiarity with cloud infrastructure (AWS / GCP)",
      "Prior experience in logistics or supply chain tech is a bonus",
    ],
  },
  {
    title: "Fleet Coordinator",
    location: "Delhi NCR",
    type: "Full-time",
    dept: "Operations",
    color: "#06b6d4",
    desc: "Coordinate with truck drivers, manage route planning, and ensure on-time pickups and deliveries across the NCR region.",
    requirements: [
      "2+ years of fleet or transport coordination experience",
      "Familiarity with GPS tracking tools",
      "Strong coordination and multitasking ability",
      "Fluent in Hindi; English communication skills preferred",
    ],
  },
];

const perks = [
  { icon: TrendingUp, title: "Grow Fast", desc: "We're scaling rapidly — ambitious people move up quickly here." },
  { icon: Heart, title: "Great Culture", desc: "Collaborative, no-politics environment where results are rewarded." },
  { icon: Star, title: "Competitive Pay", desc: "Market-competitive salaries with performance bonuses." },
  { icon: Users, title: "Ownership", desc: "You'll have real ownership over your work from day one." },
];

function JobCard({ job }: { job: typeof openings[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "16px",
        overflow: "hidden",
        borderLeft: `3px solid ${job.color}`,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "16px",
          padding: "24px 28px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: job.color,
                background: `${job.color}18`,
                padding: "3px 10px",
                borderRadius: "100px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {job.dept}
            </span>
            <span style={{ fontSize: "12px", color: "#475569", display: "flex", alignItems: "center", gap: "4px" }}>
              <MapPin size={11} /> {job.location}
            </span>
            <span style={{ fontSize: "12px", color: "#475569", display: "flex", alignItems: "center", gap: "4px" }}>
              <Clock size={11} /> {job.type}
            </span>
          </div>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#f1f5f9" }}>{job.title}</h3>
          {!open && (
            <p style={{ fontSize: "13px", color: "#64748b", marginTop: "6px", lineHeight: 1.6 }}>{job.desc}</p>
          )}
        </div>
        <ArrowRight
          size={18}
          style={{
            color: "#475569",
            flexShrink: 0,
            marginTop: "2px",
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        />
      </button>

      {open && (
        <div style={{ padding: "0 28px 28px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.75, marginBottom: "20px", paddingTop: "20px" }}>{job.desc}</p>
          <p style={{ fontSize: "12px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>
            Requirements
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
            {job.requirements.map((r) => (
              <div key={r} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <CheckCircle2 size={14} style={{ color: job.color, flexShrink: 0, marginTop: "2px" }} />
                <span style={{ fontSize: "14px", color: "#94a3b8", lineHeight: 1.5 }}>{r}</span>
              </div>
            ))}
          </div>
          <a
            href={`mailto:careers@sslogistics.in?subject=Application — ${encodeURIComponent(job.title)}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 22px",
              background: `linear-gradient(135deg, ${job.color}, ${job.color}cc)`,
              color: "#fff",
              fontWeight: 700,
              fontSize: "14px",
              borderRadius: "10px",
              textDecoration: "none",
              boxShadow: `0 4px 16px ${job.color}33`,
            }}
          >
            Apply for This Role <ArrowRight size={15} />
          </a>
        </div>
      )}
    </div>
  );
}

export default function CareersPage() {
  const [filter, setFilter] = useState("All");
  const depts = ["All", ...Array.from(new Set(openings.map((j) => j.dept)))];
  const filtered = filter === "All" ? openings : openings.filter((j) => j.dept === filter);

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
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "400px",
            background: "radial-gradient(ellipse, rgba(37,99,235,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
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
              <Briefcase size={14} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>We're Hiring</span>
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
              Build the Future of{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #818cf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Indian Logistics
              </span>
            </h1>
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.15rem)",
                color: "#94a3b8",
                lineHeight: 1.8,
                maxWidth: "600px",
                margin: "0 auto 32px",
              }}
            >
              Join a team that moves fast, solves hard problems, and is building the infrastructure that powers
              thousands of businesses across India. We're growing — come grow with us.
            </p>

            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="#openings"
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
                View Open Roles
              </a>
              <a
                href="mailto:careers@sslogistics.in"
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
                Send Open Application
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Why Work at SS Logistics?
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {perks.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "14px",
                  padding: "28px",
                  textAlign: "center",
                }}
              >
                <p.icon size={28} style={{ color: "#3b82f6", marginBottom: "14px", display: "block", margin: "0 auto 14px" }} />
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.6 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section
        id="openings"
        style={{
          padding: "60px 20px 100px",
          background: "rgba(37,99,235,0.03)",
          borderTop: "1px solid rgba(37,99,235,0.1)",
        }}
      >
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "40px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Open Positions
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>
              {openings.length} open roles across operations, sales, tech, and more.
            </p>
          </motion.div>

          {/* Department filter */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginBottom: "32px" }}>
            {depts.map((d) => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                style={{
                  padding: "7px 16px",
                  borderRadius: "100px",
                  border: "1px solid",
                  borderColor: filter === d ? "#3b82f6" : "rgba(255,255,255,0.08)",
                  background: filter === d ? "rgba(37,99,235,0.15)" : "transparent",
                  color: filter === d ? "#60a5fa" : "#64748b",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {d}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {filtered.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <JobCard job={job} />
              </motion.div>
            ))}
          </div>

          {/* No role match */}
          <div
            style={{
              marginTop: "48px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "16px",
              padding: "32px",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "15px", color: "#64748b", marginBottom: "16px" }}>
              Don't see a role that fits? Send us an open application — we're always interested in great people.
            </p>
            <a
              href="mailto:careers@sslogistics.in"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "11px 24px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e2e8f0",
                fontWeight: 600,
                fontSize: "14px",
                borderRadius: "10px",
                textDecoration: "none",
              }}
            >
              careers@sslogistics.in <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
