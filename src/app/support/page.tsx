"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, Mail, Clock, ChevronDown, ChevronUp, Package, Truck, FileText, CreditCard, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

const contactMethods = [
  {
    icon: Phone,
    title: "Call Support",
    desc: "Speak directly with a logistics expert",
    action: "tel:+916374762146",
    label: "+91 63747 62146",
    color: "#3b82f6",
    hours: "Mon–Sat, 8 AM – 8 PM",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    desc: "Fast responses via WhatsApp chat",
    action: "https://wa.me/916374762146",
    label: "Chat Now",
    color: "#22c55e",
    hours: "Mon–Sun, 24/7",
  },
  {
    icon: Mail,
    title: "Email Support",
    desc: "For detailed queries and documents",
    action: "mailto:support@sslogistics.in",
    label: "support@sslogistics.in",
    color: "#f59e0b",
    hours: "Response within 4 hours",
  },
  {
    icon: Clock,
    title: "Scheduled Callback",
    desc: "Book a time and we'll call you",
    action: "/contact",
    label: "Book a Callback",
    color: "#818cf8",
    hours: "Choose your preferred slot",
  },
];

const topics = [
  {
    icon: Package,
    title: "Shipment Tracking",
    color: "#3b82f6",
    faqs: [
      {
        q: "How do I track my shipment?",
        a: "You'll receive a tracking ID via SMS and email once your shipment is picked up. Enter it on our tracking portal or share it on WhatsApp to get instant status updates.",
      },
      {
        q: "Why isn't my tracking updating?",
        a: "Tracking updates may take up to 2 hours after a scan event. If there's no update for more than 12 hours, please contact our support team with your tracking ID.",
      },
      {
        q: "Can I change the delivery address after shipping?",
        a: "Address changes are possible before the shipment reaches the destination hub. Contact support immediately with your tracking ID and new delivery details.",
      },
    ],
  },
  {
    icon: Truck,
    title: "Delivery & Pickup",
    color: "#34d399",
    faqs: [
      {
        q: "What are your pickup timings?",
        a: "Pickups are scheduled between 9 AM – 6 PM, Monday to Saturday. You can request a specific time window when booking.",
      },
      {
        q: "What if I missed my delivery?",
        a: "We attempt delivery up to 3 times. After the third attempt, the shipment is held at our nearest hub for 7 days. Contact us to reschedule.",
      },
      {
        q: "Do you offer same-day delivery?",
        a: "Yes, same-day delivery is available in select metro cities for orders placed before 11 AM. Reach out to confirm availability in your area.",
      },
    ],
  },
  {
    icon: FileText,
    title: "Documentation & Compliance",
    color: "#f59e0b",
    faqs: [
      {
        q: "What documents are needed for shipping?",
        a: "Standard domestic shipments require a valid GST invoice or delivery challan. For specific goods (pharma, electronics), additional documentation may be needed.",
      },
      {
        q: "Do you handle customs for international shipments?",
        a: "Yes, our global shipping team handles all customs clearance documentation. We'll guide you through the paperwork step by step.",
      },
      {
        q: "How do I get a proof of delivery?",
        a: "POD (Proof of Delivery) is automatically generated upon successful delivery and sent to the shipper's registered email. You can also request it via support.",
      },
    ],
  },
  {
    icon: CreditCard,
    title: "Billing & Payments",
    color: "#818cf8",
    faqs: [
      {
        q: "When will I receive my invoice?",
        a: "Invoices are generated at the end of each billing cycle (weekly or monthly, depending on your plan) and sent to your registered email.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept NEFT/RTGS, UPI, credit/debit cards, and cheques. Corporate accounts can opt for 30-day credit terms after approval.",
      },
      {
        q: "How do I raise a billing dispute?",
        a: "Email your concern to billing@sslogistics.in with your invoice number. We'll investigate and respond within 2 business days.",
      },
    ],
  },
  {
    icon: AlertCircle,
    title: "Claims & Damage",
    color: "#ec4899",
    faqs: [
      {
        q: "What if my shipment is damaged?",
        a: "Report damage within 24 hours of delivery with photos and your tracking ID. We'll initiate a claim process and respond within 48 hours.",
      },
      {
        q: "What is covered under your shipment protection?",
        a: "Our standard coverage includes theft and transit damage up to the declared value. Enhanced coverage options are available for high-value goods.",
      },
      {
        q: "How long does a claim take to resolve?",
        a: "Most claims are resolved within 7–14 business days depending on the nature of the issue and required documentation.",
      },
    ],
  },
];

function TopicSection({ topic }: { topic: typeof topics[0] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <div style={{ marginBottom: "32px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: `${topic.color}1a`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <topic.icon size={18} style={{ color: topic.color }} />
        </div>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#f1f5f9" }}>{topic.title}</h3>
      </div>
      {topic.faqs.map((faq, i) => (
        <div
          key={i}
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "12px",
            marginBottom: "8px",
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              padding: "16px 20px",
              background: "none",
              border: "none",
              color: "#e2e8f0",
              fontSize: "14px",
              fontWeight: 600,
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            {faq.q}
            {openIdx === i ? (
              <ChevronUp size={16} style={{ color: "#64748b", flexShrink: 0 }} />
            ) : (
              <ChevronDown size={16} style={{ color: "#64748b", flexShrink: 0 }} />
            )}
          </button>
          {openIdx === i && (
            <div style={{ padding: "0 20px 16px", fontSize: "14px", color: "#64748b", lineHeight: 1.7 }}>
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function SupportPage() {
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
              <CheckCircle2 size={14} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>Support Centre</span>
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
              We're Here to{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #818cf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Help You
              </span>
            </h1>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: "#94a3b8", lineHeight: 1.8, maxWidth: "580px", margin: "0 auto" }}>
              Have a question, issue, or just need guidance? Browse our FAQ below or reach out directly —
              our support team responds within 2 hours during business hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section style={{ padding: "0 20px 80px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {contactMethods.map((m, i) => (
              <motion.a
                key={m.title}
                href={m.action}
                target={m.action.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  display: "block",
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "16px",
                  padding: "28px",
                  textDecoration: "none",
                  borderTop: `3px solid ${m.color}`,
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: `${m.color}1a`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  <m.icon size={20} style={{ color: m.color }} />
                </div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>{m.title}</h3>
                <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "12px" }}>{m.desc}</p>
                <div style={{ fontSize: "13px", fontWeight: 600, color: m.color }}>{m.label}</div>
                <div style={{ fontSize: "12px", color: "#475569", marginTop: "4px" }}>{m.hours}</div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ by Topic */}
      <section
        style={{
          padding: "60px 20px 80px",
          background: "rgba(37,99,235,0.03)",
          borderTop: "1px solid rgba(37,99,235,0.1)",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Frequently Asked Questions
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>
              Browse answers to common questions, organised by topic.
            </p>
          </motion.div>

          {topics.map((topic) => (
            <TopicSection key={topic.title} topic={topic} />
          ))}
        </div>
      </section>

      {/* Still need help */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: "560px", margin: "0 auto" }}
        >
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "16px" }}>
            Still Need Help?
          </h2>
          <p style={{ fontSize: "15px", color: "#64748b", lineHeight: 1.7, marginBottom: "28px" }}>
            If you didn't find what you were looking for, our team is just a message away.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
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
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Contact Us <ArrowRight size={15} />
            </a>
            <a
              href="https://wa.me/916374762146"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "12px 28px",
                background: "rgba(37,211,102,0.08)",
                border: "1px solid rgba(37,211,102,0.2)",
                color: "#22c55e",
                fontWeight: 600,
                fontSize: "14px",
                borderRadius: "10px",
                textDecoration: "none",
              }}
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
