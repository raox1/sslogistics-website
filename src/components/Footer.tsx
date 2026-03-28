"use client";

import Link from "next/link";
import { Truck, Share2, MessageSquare, Globe, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const serviceLinks = [
  { label: "Moving & Freight", href: "/services/moving-freight" },
  { label: "Warehousing", href: "/services/warehousing" },
  { label: "E-commerce Fulfillment", href: "/services/ecommerce-fulfillment" },
  { label: "Global Shipping", href: "/services/global-shipping" },
];

const companyLinks = [
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "How It Works", href: "/#process" },
  { label: "Technology", href: "/#technology" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
];

const moreLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Partner With Us", href: "/partner" },
  { label: "Support", href: "/support" },
  { label: "Availability", href: "/availability" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const socials = [
  { icon: Share2, label: "LinkedIn", href: "#" },
  { icon: MessageSquare, label: "Twitter", href: "#" },
  { icon: Globe, label: "Website", href: "#" },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "5px",
          color: "#64748b",
          fontSize: "14px",
          textDecoration: "none",
          lineHeight: 1,
          padding: "5px 0",
          transition: "color 0.15s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#cbd5e1")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#64748b")}
      >
        {label}
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: "#030810", borderTop: "1px solid rgba(255,255,255,0.05)" }}>

      {/* ── CTA Banner ── */}
      <div style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.18), rgba(29,78,216,0.08))", borderBottom: "1px solid rgba(37,99,235,0.15)", padding: "40px 0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <h3 style={{ fontSize: "clamp(17px, 3vw, 22px)", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>
              Ready to ship? Get a free quote in minutes.
            </h3>
            <p style={{ color: "#475569", fontSize: "14px" }}>No commitment. No hidden charges. Just clarity.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "360px", margin: "0 auto" }} className="footer-cta-btns">
            <a
              href="/#contact"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                padding: "13px 20px", background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                color: "#fff", fontWeight: 700, fontSize: "15px", borderRadius: "11px",
                textDecoration: "none", boxShadow: "0 6px 24px rgba(37,99,235,0.4)",
              }}
            >
              <Truck size={17} /> Get a Free Quote
            </a>
            <a
              href="tel:+916374762146"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                padding: "13px 20px", background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#cbd5e1", fontWeight: 600, fontSize: "15px", borderRadius: "11px",
                textDecoration: "none",
              }}
            >
              <Phone size={17} /> Call Us Now
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "52px 20px 32px" }}>

        {/* Top grid */}
        <div className="footer-top-grid" style={{ display: "grid", gap: "40px", marginBottom: "48px" }}>

          {/* Brand column */}
          <div>
            <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "18px" }}>
              <div style={{ width: "38px", height: "38px", borderRadius: "9px", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "15px" }}>SS</span>
              </div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "16px", lineHeight: 1.2 }}>SS Logistics</div>
                <div style={{ color: "#60a5fa", fontSize: "9px", letterSpacing: "0.16em", textTransform: "uppercase" }}>Powering Movement</div>
              </div>
            </Link>

            <p style={{ color: "#475569", fontSize: "13px", lineHeight: 1.8, marginBottom: "20px", maxWidth: "300px" }}>
              India&apos;s trusted logistics partner — from moving homes to shipping globally. Reliable. Transparent. Technology-driven.
            </p>

            {/* Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              {[
                { icon: Phone, text: "+91 63747 62146", href: "tel:+919876543210" },
                { icon: Mail, text: "hello@sslogistar.com", href: "mailto:hello@sslogistar.com" },
                { icon: MapPin, text: "New Delhi, NCR — India", href: "#" },
              ].map((c) => (
                <a key={c.text} href={c.href} style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#475569", fontSize: "13px", textDecoration: "none" }}>
                  <c.icon size={13} style={{ flexShrink: 0 }} />
                  {c.text}
                </a>
              ))}
            </div>

            {/* Social */}
            <div style={{ display: "flex", gap: "8px" }}>
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} style={{ width: "34px", height: "34px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", textDecoration: "none" }}>
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#e2e8f0", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>
              Services
            </p>
            <ul style={{ listStyle: "none" }}>
              {serviceLinks.map((l) => <FooterLink key={l.label} {...l} />)}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#e2e8f0", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>
              Company
            </p>
            <ul style={{ listStyle: "none" }}>
              {companyLinks.map((l) => <FooterLink key={l.label} {...l} />)}
            </ul>
          </div>

          {/* More */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#e2e8f0", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>
              More
            </p>
            <ul style={{ listStyle: "none" }}>
              {moreLinks.map((l) => <FooterLink key={l.label} {...l} />)}
            </ul>
          </div>

          {/* Contact CTA column */}
          <div>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#e2e8f0", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "16px" }}>
              Quick Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a href="tel:+916374762146" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", textDecoration: "none", color: "#94a3b8", fontSize: "13px", fontWeight: 500 }}>
                <Phone size={15} style={{ color: "#60a5fa", flexShrink: 0 }} />
                +91 63747 62146
              </a>
              <a href="https://wa.me/916374762146" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", background: "rgba(37,211,102,0.06)", border: "1px solid rgba(37,211,102,0.15)", borderRadius: "10px", textDecoration: "none", color: "#4ade80", fontSize: "13px", fontWeight: 500 }}>
                <span style={{ fontSize: "15px" }}>💬</span>
                WhatsApp Us
              </a>
              <a href="mailto:hello@sslogistar.com" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", textDecoration: "none", color: "#94a3b8", fontSize: "13px", fontWeight: 500 }}>
                <Mail size={15} style={{ color: "#60a5fa", flexShrink: 0 }} />
                Send an Email
              </a>
              <a href="/#contact" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "12px 16px", background: "linear-gradient(135deg,#2563eb,#1d4ed8)", borderRadius: "10px", textDecoration: "none", color: "#fff", fontSize: "13px", fontWeight: 700, marginTop: "4px" }}>
                Get a Free Quote <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
          <p style={{ color: "#475569", fontSize: "12px" }}>
            © {new Date().getFullYear()} SS Logistics. All rights reserved. — sslogistar.com
          </p>
          <p style={{ color: "#334155", fontSize: "12px" }}>
            Powering Movement · Delivering Trust
          </p>
        </div>
      </div>

      <style>{`
        .footer-top-grid {
          grid-template-columns: 1fr;
        }
        .footer-cta-btns {
          flex-direction: column;
        }
        @media (min-width: 560px) {
          .footer-cta-btns {
            flex-direction: row !important;
            max-width: none !important;
            justify-content: center;
          }
        }
        @media (min-width: 640px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (min-width: 900px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr 1fr !important;
          }
        }
        @media (min-width: 1100px) {
          .footer-top-grid {
            grid-template-columns: 1.6fr 1fr 1fr 1fr 1.2fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
