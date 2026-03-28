"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  ArrowRight,
  MessageSquareText,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────── */

const services = [
  "Home / Office Moving",
  "Freight & B2B Transport",
  "Warehousing & Storage",
  "E-commerce Fulfillment",
  "Global / International Shipping",
  "Technology / API Integration",
  "Other",
];

const contactCards = [
  {
    icon: Phone,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    label: "Call / WhatsApp",
    value: "+91 63747 62146",
    sub: "Mon – Sat, 8 AM – 9 PM",
    href: "tel:+916374762146",
    action: "Call Now",
  },
  {
    icon: MessageSquareText,
    color: "#25d366",
    bg: "rgba(37,211,102,0.1)",
    label: "WhatsApp",
    value: "+91 63747 62146",
    sub: "Fastest response channel",
    href: "https://wa.me/916374762146",
    action: "Open WhatsApp",
  },
  {
    icon: Mail,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    label: "Email",
    value: "hello@sslogistar.com",
    sub: "Response within 4 hours",
    href: "mailto:hello@sslogistar.com",
    action: "Send Email",
  },
  {
    icon: MapPin,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.1)",
    label: "Head Office",
    value: "New Delhi, NCR",
    sub: "India — serving 50+ cities",
    href: "#",
    action: "View on Map",
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 9:00 PM" },
  { day: "Saturday", time: "9:00 AM – 7:00 PM" },
  { day: "Sunday", time: "10:00 AM – 4:00 PM" },
];

const faqs = [
  {
    q: "How quickly do you respond to enquiries?",
    a: "We aim to respond to all enquiries within 2 hours during business hours. WhatsApp is our fastest channel — typically under 30 minutes.",
  },
  {
    q: "Do I need to commit to anything to get a quote?",
    a: "Absolutely not. Quotes are completely free and carry no obligation. We provide full pricing transparency before you decide.",
  },
  {
    q: "Can I visit your office or warehouse?",
    a: "Yes, we welcome client visits to our facilities. Please schedule in advance by calling or WhatsApp-ing us so we can arrange a proper walkthrough.",
  },
  {
    q: "What information should I have ready when I contact you?",
    a: "For the fastest quote: what you need moved/stored, the origin and destination, approximate weight or volume, and your preferred timeline. That's all we need to get started.",
  },
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  background: "rgba(4,9,26,0.8)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "11px",
  color: "#e2e8f0",
  fontSize: "14px",
  outline: "none",
  fontFamily: "inherit",
  transition: "border-color 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  fontWeight: 700,
  color: "#475569",
  marginBottom: "8px",
  textTransform: "uppercase",
  letterSpacing: "0.09em",
};

/* ─── Component ─────────────────────────────────────── */

export default function ContactPageClient() {
  const [focused, setFocused] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "", company: "", phone: "", email: "", service: "", message: "",
  });

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const focusStyle = (field: string): React.CSSProperties => ({
    ...inputStyle,
    borderColor: focused === field ? "rgba(59,130,246,0.5)" : "rgba(255,255,255,0.08)",
    boxShadow: focused === field ? "0 0 0 3px rgba(59,130,246,0.08)" : "none",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1100));
    setLoading(false);
    setSent(true);
  };

  return (
    <>
      <Navbar />
      <main style={{ background: "#04091a", minHeight: "100vh" }}>

        {/* ── Hero ── */}
        <section
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(37,99,235,0.2) 0%, transparent 65%), #04091a",
            paddingTop: "100px",
            paddingBottom: "64px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(59,130,246,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.03) 1px,transparent 1px)", backgroundSize: "64px 64px", pointerEvents: "none" }} />

          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px", position: "relative" }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} style={{ marginBottom: "28px" }}>
              <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#475569", fontSize: "13px", textDecoration: "none" }}>
                <ArrowLeft size={13} /> Back to Home
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 16px", borderRadius: "100px", border: "1px solid rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)", color: "#93c5fd", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "20px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                We respond within 2 hours
              </div>

              <h1 style={{ fontSize: "clamp(32px, 6vw, 60px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: "18px" }}>
                Let&apos;s talk{" "}
                <span style={{ background: "linear-gradient(135deg,#60a5fa,#3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>logistics.</span>
              </h1>

              <p style={{ color: "#64748b", fontSize: "clamp(15px,2vw,18px)", lineHeight: 1.75, marginBottom: "36px" }}>
                Whether you&apos;re moving homes, shipping freight, or scaling your e-commerce — tell us what you need. A real person will be in touch within 2 hours.
              </p>

              {/* Quick action chips */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
                <a href="tel:+916374762146" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 20px", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", color: "#93c5fd", fontSize: "13px", fontWeight: 600, borderRadius: "100px", textDecoration: "none" }}>
                  <Phone size={14} /> Call +91 63747 62146
                </a>
                <a href="https://wa.me/916374762146" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 20px", background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.2)", color: "#4ade80", fontSize: "13px", fontWeight: 600, borderRadius: "100px", textDecoration: "none" }}>
                  <span style={{ fontSize: "14px" }}>💬</span> WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Contact cards ── */}
        <section style={{ padding: "0 0 64px", background: "#04091a" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
              {contactCards.map((card, i) => (
                <motion.a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  style={{ display: "block", padding: "24px", borderRadius: "18px", background: "rgba(11,21,48,0.7)", border: "1px solid rgba(255,255,255,0.06)", textDecoration: "none", transition: "border-color 0.2s, transform 0.2s" }}
                  whileHover={{ y: -3, borderColor: `${card.color}40` }}
                >
                  <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: card.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                    <card.icon size={21} style={{ color: card.color }} />
                  </div>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: "6px" }}>{card.label}</div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#e2e8f0", marginBottom: "4px" }}>{card.value}</div>
                  <div style={{ fontSize: "12px", color: "#475569", marginBottom: "14px" }}>{card.sub}</div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: 700, color: card.color }}>
                    {card.action} <ArrowRight size={12} />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Form + Side info ── */}
        <section style={{ background: "#070f24", padding: "80px 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px" }}>
            <div style={{ display: "grid", gap: "48px", alignItems: "start" }} className="contact-layout">

              {/* ── Left: form ── */}
              <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <h2 style={{ fontSize: "clamp(22px,3.5vw,32px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "8px" }}>
                  Send us a message
                </h2>
                <p style={{ color: "#475569", fontSize: "14px", marginBottom: "32px" }}>
                  Fill in the details below — the more you tell us, the better we can help.
                </p>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ padding: "60px 40px", background: "rgba(52,211,153,0.05)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "20px", textAlign: "center" }}
                  >
                    <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(52,211,153,0.12)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                      <CheckCircle2 size={36} style={{ color: "#34d399" }} />
                    </div>
                    <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#fff", marginBottom: "10px" }}>Message sent!</h3>
                    <p style={{ color: "#64748b", fontSize: "15px", lineHeight: 1.7, marginBottom: "28px" }}>
                      Thanks for reaching out. Our team will contact you within 2 hours — check your phone or email.
                    </p>
                    <button
                      onClick={() => { setSent(false); setForm({ name: "", company: "", phone: "", email: "", service: "", message: "" }); }}
                      style={{ padding: "11px 24px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#94a3b8", fontSize: "14px", cursor: "pointer", fontFamily: "inherit" }}
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                    {/* Name + Company */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }} className="form-row">
                      <div>
                        <label style={labelStyle}>Full Name *</label>
                        <input type="text" name="name" value={form.name} onChange={change} placeholder="Rahul Sharma" required style={focusStyle("name")} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
                      </div>
                      <div>
                        <label style={labelStyle}>Company (optional)</label>
                        <input type="text" name="company" value={form.company} onChange={change} placeholder="Acme Pvt Ltd" style={focusStyle("company")} onFocus={() => setFocused("company")} onBlur={() => setFocused(null)} />
                      </div>
                    </div>

                    {/* Phone + Email */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }} className="form-row">
                      <div>
                        <label style={labelStyle}>Phone / WhatsApp *</label>
                        <input type="tel" name="phone" value={form.phone} onChange={change} placeholder="+91 63747 62146" required style={focusStyle("phone")} onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)} />
                      </div>
                      <div>
                        <label style={labelStyle}>Email Address *</label>
                        <input type="email" name="email" value={form.email} onChange={change} placeholder="you@company.com" required style={focusStyle("email")} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
                      </div>
                    </div>

                    {/* Service */}
                    <div>
                      <label style={labelStyle}>What do you need? *</label>
                      <select name="service" value={form.service} onChange={change} required style={{ ...focusStyle("service"), appearance: "none", cursor: "pointer" }} onFocus={() => setFocused("service")} onBlur={() => setFocused(null)}>
                        <option value="" disabled style={{ background: "#0b1530" }}>Select a service...</option>
                        {services.map((s) => <option key={s} value={s} style={{ background: "#0b1530" }}>{s}</option>)}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label style={labelStyle}>Tell us more</label>
                      <textarea name="message" value={form.message} onChange={change} rows={5} placeholder="e.g. I need to move a 3BHK from Delhi to Bangalore in May. Approx 200 boxes. Need packing too..." style={{ ...focusStyle("message"), resize: "none" }} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
                    </div>

                    {/* Submit */}
                    <button type="submit" disabled={loading} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "15px", background: loading ? "rgba(37,99,235,0.5)" : "linear-gradient(135deg,#2563eb,#1d4ed8)", color: "#fff", fontWeight: 700, fontSize: "15px", borderRadius: "12px", border: "none", cursor: loading ? "not-allowed" : "pointer", boxShadow: "0 8px 28px rgba(37,99,235,0.35)", fontFamily: "inherit" }}>
                      {loading ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <><Send size={17} /> Send Message</>}
                    </button>

                    <p style={{ textAlign: "center", color: "#334155", fontSize: "12px" }}>
                      We&apos;ll respond within 2 hours. No spam, ever.
                    </p>
                  </form>
                )}
              </motion.div>

              {/* ── Right: side info ── */}
              <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

                {/* Office hours */}
                <div style={{ background: "rgba(11,21,48,0.7)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "28px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                    <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: "rgba(59,130,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Clock size={18} style={{ color: "#60a5fa" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#e2e8f0" }}>Office Hours</div>
                      <div style={{ fontSize: "11px", color: "#475569" }}>All times IST</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {hours.map((h) => (
                      <div key={h.day} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <span style={{ fontSize: "13px", color: "#64748b" }}>{h.day}</span>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{h.time}</span>
                      </div>
                    ))}
                    <div style={{ display: "flex", alignItems: "center", gap: "7px", paddingTop: "4px" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", display: "inline-block", flexShrink: 0 }} />
                      <span style={{ fontSize: "12px", color: "#22c55e", fontWeight: 600 }}>WhatsApp available 24/7 for urgent queries</span>
                    </div>
                  </div>
                </div>

                {/* Guarantees */}
                <div style={{ background: "rgba(11,21,48,0.7)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "28px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#e2e8f0", marginBottom: "18px" }}>What happens after you submit</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {[
                      { step: "1", text: "You receive an instant confirmation on WhatsApp/email", color: "#3b82f6" },
                      { step: "2", text: "A logistics expert reviews your request within 2 hours", color: "#a78bfa" },
                      { step: "3", text: "We call you with a personalised, itemised quote", color: "#34d399" },
                      { step: "4", text: "You decide — zero pressure, zero commitment", color: "#f59e0b" },
                    ].map((item) => (
                      <div key={item.step} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                        <span style={{ width: "22px", height: "22px", borderRadius: "50%", background: item.color, color: "#fff", fontSize: "11px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                          {item.step}
                        </span>
                        <span style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.65 }}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick links to services */}
                <div style={{ background: "rgba(11,21,48,0.7)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "18px", padding: "28px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#e2e8f0", marginBottom: "16px" }}>Explore our services</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {[
                      { label: "Moving & Freight", href: "/services/moving-freight", emoji: "🚛" },
                      { label: "Warehousing", href: "/services/warehousing", emoji: "🏭" },
                      { label: "E-commerce Fulfillment", href: "/services/ecommerce-fulfillment", emoji: "📦" },
                      { label: "Global Shipping", href: "/services/global-shipping", emoji: "🌍" },
                    ].map((s) => (
                      <Link key={s.href} href={s.href} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", textDecoration: "none", color: "#64748b", fontSize: "13px", fontWeight: 500, transition: "background 0.15s, color 0.15s" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.08)"; (e.currentTarget as HTMLElement).style.color = "#93c5fd"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"; (e.currentTarget as HTMLElement).style.color = "#64748b"; }}
                      >
                        <span>{s.emoji} {s.label}</span>
                        <ArrowRight size={13} style={{ opacity: 0.4 }} />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FAQs ── */}
        <section style={{ background: "#04091a", padding: "80px 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 20px" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ display: "inline-block", padding: "5px 16px", borderRadius: "100px", border: "1px solid rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)", color: "#93c5fd", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "18px" }}>
                FAQs
              </div>
              <h2 style={{ fontSize: "clamp(24px,4vw,36px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "12px" }}>
                Quick answers
              </h2>
              <p style={{ color: "#64748b", fontSize: "15px" }}>
                Everything you might want to know before reaching out.
              </p>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.4 }} style={{ background: "rgba(11,21,48,0.7)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 26px" }}>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#e2e8f0", marginBottom: "10px", display: "flex", gap: "10px" }}>
                    <span style={{ color: "#3b82f6", fontWeight: 800, flexShrink: 0 }}>Q.</span>
                    {faq.q}
                  </div>
                  <p style={{ color: "#64748b", fontSize: "14px", lineHeight: 1.75, paddingLeft: "22px" }}>{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section style={{ background: "#070f24", padding: "72px 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <div style={{ maxWidth: "640px", margin: "0 auto", padding: "0 20px", textAlign: "center" }}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div style={{ fontSize: "40px", marginBottom: "20px" }}>🤝</div>
              <h2 style={{ fontSize: "clamp(22px,4vw,34px)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "14px" }}>
                Prefer a direct conversation?
              </h2>
              <p style={{ color: "#64748b", fontSize: "15px", lineHeight: 1.75, marginBottom: "28px" }}>
                Call us right now. A logistics expert will pick up and answer all your questions — no bots, no hold music.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
                <a href="tel:+916374762146" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 24px", background: "linear-gradient(135deg,#2563eb,#1d4ed8)", color: "#fff", fontWeight: 700, fontSize: "15px", borderRadius: "12px", textDecoration: "none", boxShadow: "0 6px 24px rgba(37,99,235,0.4)" }}>
                  <Phone size={17} /> +91 63747 62146
                </a>
                <a href="https://wa.me/916374762146" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 24px", background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.2)", color: "#4ade80", fontWeight: 600, fontSize: "15px", borderRadius: "12px", textDecoration: "none" }}>
                  💬 WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        .contact-layout {
          grid-template-columns: 1fr;
        }
        @media (min-width: 900px) {
          .contact-layout {
            grid-template-columns: 1.3fr 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
