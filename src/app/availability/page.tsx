"use client";

import { motion } from "framer-motion";
import { MapPin, CheckCircle2, Truck, Package, Globe, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const zones = [
  {
    title: "North India",
    cities: ["Delhi NCR", "Chandigarh", "Jaipur", "Lucknow", "Agra", "Amritsar", "Dehradun", "Varanasi"],
    color: "#3b82f6",
  },
  {
    title: "South India",
    cities: ["Bengaluru", "Chennai", "Hyderabad", "Kochi", "Coimbatore", "Mysuru", "Vizag", "Madurai"],
    color: "#34d399",
  },
  {
    title: "West India",
    cities: ["Mumbai", "Pune", "Ahmedabad", "Surat", "Vadodara", "Nagpur", "Nashik", "Indore"],
    color: "#f59e0b",
  },
  {
    title: "East India",
    cities: ["Kolkata", "Bhubaneswar", "Patna", "Ranchi", "Guwahati", "Siliguri", "Raipur", "Bhopal"],
    color: "#818cf8",
  },
];

const highlights = [
  {
    icon: MapPin,
    title: "200+ Cities",
    desc: "Direct service to over 200 cities with pin-code level coverage across all 28 states.",
    color: "#3b82f6",
  },
  {
    icon: Truck,
    title: "Pan-India Road Network",
    desc: "FTL and PTL trucking routes covering every major highway corridor in India.",
    color: "#34d399",
  },
  {
    icon: Package,
    title: "12 Warehouse Hubs",
    desc: "Strategically located fulfillment centres for faster last-mile in key metros and tier-2 cities.",
    color: "#f59e0b",
  },
  {
    icon: Globe,
    title: "Remote Area Delivery",
    desc: "We don't stop at metros. Our network reaches tier-3 towns and even remote pin codes.",
    color: "#818cf8",
  },
  {
    icon: Clock,
    title: "Express & Standard",
    desc: "Choose same-day, next-day, or economy delivery depending on your shipment urgency.",
    color: "#ec4899",
  },
  {
    icon: CheckCircle2,
    title: "North-East India",
    desc: "Full coverage including Assam, Meghalaya, Manipur, Mizoram, Nagaland, Tripura, and Arunachal Pradesh.",
    color: "#06b6d4",
  },
];

const stateList = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi (UT)", "Jammu & Kashmir (UT)", "Ladakh (UT)", "Puducherry (UT)",
  "Chandigarh (UT)", "Dadra & Nagar Haveli (UT)", "Daman & Diu (UT)",
  "Lakshadweep (UT)", "Andaman & Nicobar Islands (UT)"
];

export default function AvailabilityPage() {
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
            width: "700px",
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
              <MapPin size={14} style={{ color: "#3b82f6" }} />
              <span style={{ fontSize: "13px", color: "#3b82f6", fontWeight: 600 }}>Service Coverage</span>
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
              We Deliver{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #34d399)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Anywhere in India
              </span>
            </h1>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#94a3b8", lineHeight: 1.8, maxWidth: "600px", margin: "0 auto 32px" }}>
              From the hills of Himachal Pradesh to the beaches of Kerala — from bustling metros to remote
              towns — SS Logistics has you covered across all 28 states and 8 union territories.
            </p>

            {/* Quick stats */}
            <div
              style={{
                display: "flex",
                gap: "24px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {[
                { val: "28", label: "States" },
                { val: "8", label: "Union Territories" },
                { val: "200+", label: "Cities" },
                { val: "19,000+", label: "Pin Codes" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#3b82f6" }}>{s.val}</div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section style={{ padding: "80px 20px", background: "#f8fafc", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "12px" }}>
              What Our Coverage Means for You
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>
              No matter where your customers are, we'll get their orders there.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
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
                    background: `${h.color}1a`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  <h.icon size={20} style={{ color: h.color }} />
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f172a", marginBottom: "8px" }}>{h.title}</h3>
                <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.7 }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone Breakdown */}
      <section style={{ padding: "80px 20px", background: "#04091a", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "48px" }}
          >
            <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "12px" }}>
              Key Cities by Zone
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b" }}>
              Direct service to all major cities — and everything in between.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
            }}
          >
            {zones.map((zone, i) => (
              <motion.div
                key={zone.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: `1px solid ${zone.color}22`,
                  borderRadius: "16px",
                  padding: "28px",
                  borderTop: `3px solid ${zone.color}`,
                }}
              >
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: zone.color, marginBottom: "16px" }}>
                  {zone.title}
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {zone.cities.map((city) => (
                    <div key={city} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <CheckCircle2 size={13} style={{ color: zone.color, flexShrink: 0 }} />
                      <span style={{ fontSize: "14px", color: "#94a3b8" }}>{city}</span>
                    </div>
                  ))}
                  <div style={{ fontSize: "12px", color: "#475569", marginTop: "4px", fontStyle: "italic" }}>
                    + hundreds more cities
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All States */}
      <section
        style={{
          padding: "60px 20px 80px",
          background: "#f8fafc",
          borderTop: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "40px" }}
          >
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "12px" }}>
              All 28 States + 8 Union Territories
            </h2>
            <p style={{ fontSize: "14px", color: "#64748b" }}>Full nationwide coverage — no exceptions.</p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "10px",
            }}
          >
            {stateList.map((state, i) => (
              <motion.div
                key={state}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.02 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 14px",
                  background: "#ffffff",
                  border: "1px solid rgba(0,0,0,0.07)",
                  borderRadius: "10px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <CheckCircle2 size={13} style={{ color: "#3b82f6", flexShrink: 0 }} />
                <span style={{ fontSize: "13px", color: "#475569" }}>{state}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: "600px", margin: "0 auto" }}
        >
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#f1f5f9", marginBottom: "16px" }}>
            Can't Find Your City?
          </h2>
          <p style={{ fontSize: "15px", color: "#64748b", marginBottom: "32px", lineHeight: 1.7 }}>
            If you need delivery to a location not listed here, reach out to us directly. Chances are,
            we already serve it — or we can arrange it for you.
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
              }}
            >
              Check Your Area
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
