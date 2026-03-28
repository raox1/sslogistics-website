"use client";

import { motion } from "framer-motion";
import { Handshake, TrendingUp, Users, Shield, CheckCircle2, ArrowRight, Truck, Package, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

const partnerTypes = [
  {
    icon: Truck,
    title: "Fleet Owners & Transporters",
    desc: "Own trucks, vans, or tempos? Join our carrier network and get consistent load bookings, on-time payments, and route optimisation tools.",
    color: "#3b82f6",
    perks: ["Guaranteed load bookings", "On-time payments (no delays)", "Free load matching app", "Fuel advance available"],
  },
  {
    icon: Package,
    title: "Warehouse & Storage Partners",
    desc: "Have idle warehouse space? We'll fill it. Partner with us to host inventory for our e-commerce and enterprise clients.",
    color: "#f59e0b",
    perks: ["Fixed monthly revenue", "We bring the clients", "IT integration support", "Full operational guidance"],
  },
  {
    icon: Globe,
    title: "Freight Forwarders & Agents",
    desc: "Are you a local freight agent or customs broker? Join our global network and expand your service portfolio instantly.",
    color: "#34d399",
    perks: ["International business referrals", "Revenue sharing model", "Access to our tech platform", "Co-branded marketing"],
  },
  {
    icon: Users,
    title: "Business Referral Partners",
    desc: "Know businesses that need logistics? Refer them to us and earn a commission on every successful client onboarded.",
    color: "#818cf8",
    perks: ["Up to 5% referral commission", "Dedicated partner portal", "Monthly payouts", "No minimum volume required"],
  },
];

const benefits = [
  { icon: TrendingUp, title: "Grow Your Revenue", desc: "Tap into our client base of 500+ businesses and grow your business alongside ours." },
  { icon: Shield, title: "Reliable Partnership", desc: "We pay on time, every time. No payment delays, no excuses — just clean, professional business." },
  { icon: Handshake, title: "Dedicated Support", desc: "You'll have a dedicated partner success manager to help you onboard, integrate, and scale." },
  { icon: CheckCircle2, title: "Tech-Enabled", desc: "Access our partner portal for real-time booking visibility, invoicing, and performance dashboards." },
];

export default function PartnerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", type: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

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
              <Handshake size={14} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>Partner With Us</span>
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
              Grow Together with{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #818cf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                SS Logistics
              </span>
            </h1>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#94a3b8", lineHeight: 1.8, maxWidth: "600px", margin: "0 auto" }}>
              Whether you're a truck owner, warehouse operator, freight agent, or business referrer —
              there's a partnership model here for you. Join our growing network and build a stronger business together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partner Types */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Partnership Models
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>Four ways to build a business relationship with us.</p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {partnerTypes.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "20px",
                  padding: "32px",
                  borderTop: `3px solid ${p.color}`,
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: `${p.color}1a`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                  }}
                >
                  <p.icon size={22} style={{ color: p.color }} />
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "12px" }}>{p.title}</h3>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.7, marginBottom: "20px" }}>{p.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {p.perks.map((perk) => (
                    <div key={perk} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <CheckCircle2 size={13} style={{ color: p.color, flexShrink: 0 }} />
                      <span style={{ fontSize: "13px", color: "#94a3b8" }}>{perk}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        style={{
          padding: "60px 20px 80px",
          background: "rgba(37,99,235,0.04)",
          borderTop: "1px solid rgba(37,99,235,0.1)",
          borderBottom: "1px solid rgba(37,99,235,0.1)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Why Partner With SS Logistics?
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "14px",
                  padding: "24px",
                }}
              >
                <b.icon size={22} style={{ color: "#3b82f6", marginBottom: "12px", display: "block" }} />
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px" }}>{b.title}</h3>
                <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.7 }}>{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Form */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "40px" }}
          >
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Apply to Become a Partner
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>
              Fill in your details and our partnerships team will reach out within 24 hours.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: "rgba(37,211,102,0.06)",
                border: "1px solid rgba(37,211,102,0.2)",
                borderRadius: "20px",
                padding: "48px",
                textAlign: "center",
              }}
            >
              <CheckCircle2 size={48} style={{ color: "#22c55e", margin: "0 auto 16px", display: "block" }} />
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "12px" }}>
                Application Received!
              </h3>
              <p style={{ fontSize: "15px", color: "#64748b" }}>
                Our partnerships team will review your details and reach out within 24 hours.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "20px",
                padding: "36px",
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "16px" }}>
                {[
                  { id: "name", label: "Full Name", placeholder: "Your name", type: "text" },
                  { id: "company", label: "Company / Business Name", placeholder: "Your company", type: "text" },
                ].map((f) => (
                  <div key={f.id}>
                    <label style={{ display: "block", fontSize: "13px", color: "#64748b", fontWeight: 500, marginBottom: "6px" }}>{f.label}</label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      style={{
                        width: "100%",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "10px",
                        padding: "11px 14px",
                        color: "#e2e8f0",
                        fontSize: "14px",
                        outline: "none",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "16px" }}>
                {[
                  { id: "phone", label: "Phone Number", placeholder: "+91 98765 43210", type: "tel" },
                  { id: "email", label: "Email Address", placeholder: "you@company.com", type: "email" },
                ].map((f) => (
                  <div key={f.id}>
                    <label style={{ display: "block", fontSize: "13px", color: "#64748b", fontWeight: 500, marginBottom: "6px" }}>{f.label}</label>
                    <input
                      type={f.type}
                      required
                      placeholder={f.placeholder}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      style={{
                        width: "100%",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "10px",
                        padding: "11px 14px",
                        color: "#e2e8f0",
                        fontSize: "14px",
                        outline: "none",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", color: "#64748b", fontWeight: 500, marginBottom: "6px" }}>
                  Partnership Type
                </label>
                <select
                  required
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px",
                    padding: "11px 14px",
                    color: form.type ? "#e2e8f0" : "#64748b",
                    fontSize: "14px",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="" disabled>Select partnership type</option>
                  <option value="fleet">Fleet Owner / Transporter</option>
                  <option value="warehouse">Warehouse / Storage Partner</option>
                  <option value="freight">Freight Forwarder / Agent</option>
                  <option value="referral">Business Referral Partner</option>
                </select>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", fontSize: "13px", color: "#64748b", fontWeight: 500, marginBottom: "6px" }}>
                  Tell Us About Your Business
                </label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe your business, capacity, and what you're looking for in a partnership..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px",
                    padding: "11px 14px",
                    color: "#e2e8f0",
                    fontSize: "14px",
                    outline: "none",
                    resize: "vertical",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px",
                  background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "15px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: "0 4px 20px rgba(37,99,235,0.4)",
                }}
              >
                Submit Application <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
