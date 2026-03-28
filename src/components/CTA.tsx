"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle2, Loader2, Send } from "lucide-react";

const services = [
  "Home / Office Moving",
  "Freight & B2B Transport",
  "Warehousing & Storage",
  "E-commerce Fulfillment",
  "Global / International Shipping",
  "Other",
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  background: "rgba(4,9,26,0.8)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "10px",
  color: "#e2e8f0",
  fontSize: "14px",
  outline: "none",
  transition: "border-color 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: "#64748b",
  marginBottom: "8px",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

export default function CTA() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const change = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  };

  return (
    <section
      id="contact"
      style={{
        background: "#070f24",
        padding: "96px 0",
        position: "relative",
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "600px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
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
              marginBottom: "20px",
            }}
          >
            Get in Touch
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
              lineHeight: 1.15,
            }}
          >
            Let&apos;s move something{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #60a5fa, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              together.
            </span>
          </h2>
          <p
            style={{
              color: "#64748b",
              fontSize: "clamp(15px, 2vw, 17px)",
              maxWidth: "460px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Tell us what you need. We&apos;ll get back to you with a clear quote
            within 2 hours — no commitment required.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gap: "40px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ marginBottom: "36px" }}>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "8px",
                }}
              >
                Prefer to talk directly?
              </h3>
              <p style={{ color: "#64748b", fontSize: "14px", lineHeight: 1.7 }}>
                Our team is available 6 AM – 10 PM, 7 days a week.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "40px" }}>
              {[
                {
                  icon: Phone,
                  label: "Call / WhatsApp",
                  value: "+91 98765 43210",
                  color: "#34d399",
                },
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "hello@sslogistar.com",
                  color: "#60a5fa",
                },
                {
                  icon: MapPin,
                  label: "Head Office",
                  value: "New Delhi, NCR — India",
                  color: "#f59e0b",
                },
              ].map((c) => (
                <div
                  key={c.label}
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: `rgba(${c.color === "#34d399" ? "52,211,153" : c.color === "#60a5fa" ? "96,165,250" : "245,158,11"},0.1)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <c.icon size={19} style={{ color: c.color }} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#475569",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        marginBottom: "2px",
                      }}
                    >
                      {c.label}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#e2e8f0",
                      }}
                    >
                      {c.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Guarantees */}
            <div
              style={{
                background: "rgba(4,9,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "16px",
                }}
              >
                Our promise to you
              </p>
              {[
                "Response within 2 hours",
                "No commitment on first inquiry",
                "Transparent, itemised pricing",
                "Dedicated point of contact",
              ].map((p) => (
                <div
                  key={p}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "12px",
                  }}
                >
                  <CheckCircle2 size={15} style={{ color: "#34d399", flexShrink: 0 }} />
                  <span style={{ color: "#94a3b8", fontSize: "13px" }}>{p}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
          >
            {sent ? (
              <div
                style={{
                  background: "rgba(52,211,153,0.05)",
                  border: "1px solid rgba(52,211,153,0.2)",
                  borderRadius: "20px",
                  padding: "64px 40px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "50%",
                    background: "rgba(52,211,153,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                  }}
                >
                  <CheckCircle2 size={36} style={{ color: "#34d399" }} />
                </div>
                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: "12px",
                  }}
                >
                  Message Received!
                </h3>
                <p style={{ color: "#64748b", fontSize: "15px", lineHeight: 1.7 }}>
                  Our team will reach out within 2 hours with your personalised
                  quote. Check your email or phone!
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                style={{
                  background: "rgba(11,21,48,0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "20px",
                  padding: "36px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                  }}
                  className="form-row"
                >
                  <div>
                    <label style={labelStyle}>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="Rahul Sharma"
                      required
                      style={{
                        ...inputStyle,
                        borderColor:
                          focused === "name"
                            ? "rgba(59,130,246,0.5)"
                            : "rgba(255,255,255,0.08)",
                      }}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone / WhatsApp</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={change}
                      placeholder="+91 98765 43210"
                      required
                      style={{
                        ...inputStyle,
                        borderColor:
                          focused === "phone"
                            ? "rgba(59,130,246,0.5)"
                            : "rgba(255,255,255,0.08)",
                      }}
                      onFocus={() => setFocused("phone")}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={change}
                    placeholder="you@company.com"
                    required
                    style={{
                      ...inputStyle,
                      borderColor:
                        focused === "email"
                          ? "rgba(59,130,246,0.5)"
                          : "rgba(255,255,255,0.08)",
                    }}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                  />
                </div>

                <div>
                  <label style={labelStyle}>What do you need?</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={change}
                    required
                    style={{
                      ...inputStyle,
                      borderColor:
                        focused === "service"
                          ? "rgba(59,130,246,0.5)"
                          : "rgba(255,255,255,0.08)",
                      appearance: "none",
                      cursor: "pointer",
                    }}
                    onFocus={() => setFocused("service")}
                    onBlur={() => setFocused(null)}
                  >
                    <option value="" disabled style={{ background: "#0b1530" }}>
                      Select a service...
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s} style={{ background: "#0b1530" }}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Tell us more (optional)</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={change}
                    placeholder="e.g. I need to move my 2BHK from Delhi to Mumbai in April..."
                    rows={4}
                    style={{
                      ...inputStyle,
                      borderColor:
                        focused === "message"
                          ? "rgba(59,130,246,0.5)"
                          : "rgba(255,255,255,0.08)",
                      resize: "none",
                    }}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    padding: "15px",
                    background: loading
                      ? "rgba(37,99,235,0.5)"
                      : "linear-gradient(135deg, #2563eb, #1d4ed8)",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "15px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    boxShadow: "0 8px 32px rgba(37,99,235,0.35)",
                    transition: "box-shadow 0.2s",
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send My Request
                    </>
                  )}
                </button>

                <p
                  style={{
                    textAlign: "center",
                    color: "#374151",
                    fontSize: "12px",
                  }}
                >
                  We&apos;ll respond within 2 hours. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr 1.4fr;
          }
        }
        @media (max-width: 540px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
