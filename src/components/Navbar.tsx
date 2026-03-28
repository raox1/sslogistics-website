"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";

type SubLink = { label: string; href: string };
type NavLink = { label: string; href: string; sub?: SubLink[] };

const navLinks: NavLink[] = [
  {
    label: "Services",
    href: "/#services",
    sub: [
      { label: "Moving & Freight", href: "/services/moving-freight" },
      { label: "Warehousing", href: "/services/warehousing" },
      { label: "E-commerce Fulfillment", href: "/services/ecommerce-fulfillment" },
      { label: "Global Shipping", href: "/services/global-shipping" },
    ],
  },
  { label: "Why Us", href: "/#why-us" },
  { label: "Technology", href: "/#technology" },
  { label: "How It Works", href: "/#process" },
  { label: "Contact", href: "/contact" },
  {
    label: "More",
    href: "#",
    sub: [
      { label: "About Us", href: "/about" },
      { label: "Availability", href: "/availability" },
      { label: "Partner With Us", href: "/partner" },
      { label: "Support", href: "/support" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    if (pathname !== "/") { setActiveSection(""); return; }
    const ids = ["services", "why-us", "technology", "process"];
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, [pathname]);

  function isActive(link: NavLink): boolean {
    if (link.href === "#") return false;
    if (link.href.startsWith("/#")) {
      return pathname === "/" && activeSection === link.href.slice(2);
    }
    return pathname === link.href;
  }

  function isMoreActive(): boolean {
    const moreSub = navLinks[navLinks.length - 1].sub ?? [];
    return moreSub.some((s) => pathname === s.href);
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(4,9,26,0.97)" : "rgba(4,9,26,0.4)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "none",
          boxShadow: scrolled ? "0 8px 48px rgba(0,0,0,0.6)" : "none",
          transition: "background 0.3s, box-shadow 0.3s",
        }}
      >
        {/* Yellow bottom accent stroke */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", overflow: "hidden", pointerEvents: "none" }}>
          <div
            style={{
              height: "2px",
              background: "linear-gradient(90deg, transparent 0%, #f59e0b 30%, #fbbf24 60%, transparent 100%)",
              opacity: scrolled ? 1 : 0.55,
              transition: "opacity 0.3s",
            }}
          />
        </div>

        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}
        >
          {/* ── Logo ── */}
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "11px",
                background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 16px rgba(59,130,246,0.45)",
                flexShrink: 0,
              }}
            >
              <span style={{ color: "#fff", fontWeight: 900, fontSize: "16px", letterSpacing: "-0.5px" }}>SS</span>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "17px", lineHeight: 1.15, letterSpacing: "-0.3px" }}>
                SS Logistics
              </div>
              <div style={{ color: "#60a5fa", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700 }}>
                Powering Movement
              </div>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav style={{ alignItems: "center", gap: "0px", flexWrap: "nowrap" }} className="desktop-nav">
            {navLinks.map((link) => (
              <div
                key={link.label}
                style={{ position: "relative", flexShrink: 0 }}
                onMouseEnter={() => link.sub && setOpenDrop(link.label)}
                onMouseLeave={() => setOpenDrop(null)}
              >
                {(() => {
                  const active = link.label === "More" ? isMoreActive() : isActive(link);
                  return (
                    <a
                      href={link.href}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "8px 13px",
                        color: active ? "#fbbf24" : "#cbd5e1",
                        fontSize: "14px",
                        fontWeight: active ? 700 : 600,
                        textDecoration: "none",
                        borderRadius: "8px",
                        transition: "color 0.15s, background 0.15s",
                        whiteSpace: "nowrap",
                        letterSpacing: "-0.1px",
                        background: active ? "rgba(251,191,36,0.08)" : "transparent",
                        position: "relative",
                      }}
                      onMouseEnter={(e) => {
                        if (!active) {
                          (e.currentTarget as HTMLElement).style.color = "#fff";
                          (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = active ? "#fbbf24" : "#cbd5e1";
                        (e.currentTarget as HTMLElement).style.background = active ? "rgba(251,191,36,0.08)" : "transparent";
                      }}
                    >
                      {link.label}
                      {link.sub && (
                        <ChevronDown
                          size={13}
                          style={{
                            transition: "transform 0.2s",
                            transform: openDrop === link.label ? "rotate(180deg)" : "rotate(0deg)",
                            opacity: 0.6,
                          }}
                        />
                      )}
                    </a>
                  );
                })()}

                {/* Dropdown */}
                <AnimatePresence>
                  {link.sub && openDrop === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.14, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        top: "calc(100% + 10px)",
                        left: 0,
                        minWidth: "240px",
                        background: "#080f22",
                        border: "1px solid rgba(59,130,246,0.18)",
                        borderRadius: "16px",
                        overflow: "hidden",
                        boxShadow: "0 24px 64px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.03)",
                        backdropFilter: "blur(32px)",
                      }}
                    >
                      {/* Dropdown header accent */}
                      <div style={{
                        height: "3px",
                        background: "linear-gradient(90deg, #3b82f6, #818cf8)",
                      }} />
                      {link.sub.map((s, i) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "13px 20px",
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "#94a3b8",
                            textDecoration: "none",
                            borderBottom:
                              i < (link.sub?.length ?? 0) - 1
                                ? "1px solid rgba(255,255,255,0.04)"
                                : "none",
                            transition: "color 0.12s, background 0.12s, padding-left 0.12s",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.color = "#fff";
                            (e.currentTarget as HTMLElement).style.background = "rgba(59,130,246,0.1)";
                            (e.currentTarget as HTMLElement).style.paddingLeft = "24px";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                            (e.currentTarget as HTMLElement).style.background = "transparent";
                            (e.currentTarget as HTMLElement).style.paddingLeft = "20px";
                          }}
                        >
                          {s.label}
                          <ArrowRight size={13} style={{ opacity: 0.35, flexShrink: 0 }} />
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div style={{ alignItems: "center", gap: "10px", flexShrink: 0 }} className="desktop-cta">
            <a
              href="tel:+916374762146"
              style={{
                padding: "8px 14px",
                color: "#94a3b8",
                fontWeight: 600,
                fontSize: "13px",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#94a3b8")}
            >
              +91 63747 62146
            </a>
            <a
              href="/#contact"
              style={{
                padding: "9px 22px",
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "14px",
                borderRadius: "100px",
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(37,99,235,0.45)",
                whiteSpace: "nowrap",
                letterSpacing: "-0.1px",
              }}
            >
              Get a Quote
            </a>
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-menu-btn"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            style={{
              background: mobileOpen ? "rgba(37,99,235,0.15)" : "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              padding: "10px",
              color: "#e2e8f0",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s, border-color 0.2s",
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{
                background: "#080f22",
                borderTop: "1px solid rgba(59,130,246,0.15)",
                boxShadow: "0 24px 48px rgba(0,0,0,0.6)",
              }}
            >
              <div style={{ padding: "8px 20px 24px" }}>
                {/* Services with sub-links */}
                <div>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "14px 0",
                      color: "#f1f5f9",
                      fontSize: "15px",
                      fontWeight: 700,
                      background: "none",
                      border: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      cursor: "pointer",
                      textAlign: "left",
                      letterSpacing: "-0.1px",
                    }}
                  >
                    Services
                    <ChevronDown
                      size={16}
                      style={{
                        color: "#64748b",
                        transition: "transform 0.2s",
                        transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: "hidden" }}
                      >
                        {navLinks[0].sub?.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={() => setMobileOpen(false)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "11px 0 11px 16px",
                              color: "#64748b",
                              fontSize: "14px",
                              fontWeight: 600,
                              textDecoration: "none",
                              borderBottom: "1px solid rgba(255,255,255,0.04)",
                            }}
                          >
                            {s.label}
                            <ArrowRight size={13} style={{ color: "#3b82f6", flexShrink: 0 }} />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Other nav links */}
                {navLinks.slice(1, -1).map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: "block",
                      padding: "14px 0",
                      color: "#f1f5f9",
                      fontSize: "15px",
                      fontWeight: 700,
                      textDecoration: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      letterSpacing: "-0.1px",
                    }}
                  >
                    {link.label}
                  </a>
                ))}

                {/* More expandable */}
                <div>
                  <button
                    onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "14px 0",
                      color: "#f1f5f9",
                      fontSize: "15px",
                      fontWeight: 700,
                      background: "none",
                      border: "none",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      cursor: "pointer",
                      textAlign: "left",
                      letterSpacing: "-0.1px",
                    }}
                  >
                    More
                    <ChevronDown
                      size={16}
                      style={{
                        color: "#64748b",
                        transition: "transform 0.2s",
                        transform: mobileMoreOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileMoreOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: "hidden" }}
                      >
                        {navLinks[navLinks.length - 1].sub?.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={() => setMobileOpen(false)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "11px 0 11px 16px",
                              color: "#64748b",
                              fontSize: "14px",
                              fontWeight: 600,
                              textDecoration: "none",
                              borderBottom: "1px solid rgba(255,255,255,0.04)",
                            }}
                          >
                            {s.label}
                            <ArrowRight size={13} style={{ color: "#3b82f6", flexShrink: 0 }} />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile CTA */}
                <a
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    marginTop: "20px",
                    padding: "15px",
                    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: "15px",
                    borderRadius: "100px",
                    textDecoration: "none",
                    boxShadow: "0 6px 28px rgba(37,99,235,0.45)",
                    letterSpacing: "-0.2px",
                  }}
                >
                  Get a Free Quote <ArrowRight size={16} />
                </a>

                {/* Quick contact */}
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                  <a
                    href="tel:+916374762146"
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "12px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.09)",
                      color: "#94a3b8",
                      fontSize: "13px",
                      fontWeight: 600,
                      borderRadius: "12px",
                      textDecoration: "none",
                    }}
                  >
                    📞 Call Us
                  </a>
                  <a
                    href="https://wa.me/916374762146"
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "12px",
                      background: "rgba(37,211,102,0.08)",
                      border: "1px solid rgba(37,211,102,0.2)",
                      color: "#22c55e",
                      fontSize: "13px",
                      fontWeight: 600,
                      borderRadius: "12px",
                      textDecoration: "none",
                    }}
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <style>{`
        .desktop-nav { display: none !important; }
        .desktop-cta { display: none !important; }
        .mobile-menu-btn { display: flex !important; }

        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
