import type { Metadata } from "next";
import ServicePageShell from "@/components/service/ServicePageShell";
import {
  Warehouse,
  Thermometer,
  BarChart3,
  ShieldCheck,
  Camera,
  Boxes,
  ClipboardList,
  PackageCheck,
  Zap,
  Clock,
  MapPin,
  TruckIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Warehousing & Fulfillment — SS Logistics",
  description:
    "Smart warehousing, inventory management, cold chain storage, and order fulfillment. Flexible, scalable, and technology-powered.",
};

const ACCENT = "#818cf8";

export default function WarehousingPage() {
  return (
    <ServicePageShell
      accentColor={ACCENT}
      hero={{
        tag: "Warehousing & Fulfillment",
        title: "Store Smarter.",
        subtitle: "Fulfill Faster.",
        description:
          "Need a place to store your goods, manage your stock, and ship orders efficiently? Our warehouses are your extended operations — smart, secure, and always on.",
        ctaLabel: "Check Storage Availability",
        accentColor: ACCENT,
        bgGlow: "rgba(129,140,248,0.18)",
        icon: "🏭",
        trustItems: [
          "24/7 security & CCTV",
          "Real-time inventory dashboard",
          "Cold chain & ambient options",
          "Same-day order dispatch",
          "Pan-India fulfillment network",
        ],
      }}
      targets={[
        {
          emoji: "🛍️",
          label: "Online Sellers",
          description:
            "Store your products with us. We pick, pack, and ship every order so you can focus on selling.",
        },
        {
          emoji: "🏭",
          label: "Manufacturers",
          description:
            "Buffer stock between production and distribution without investing in owned warehouse space.",
        },
        {
          emoji: "🌡️",
          label: "Pharma & FMCG",
          description:
            "Temperature-sensitive goods stored in controlled environments with full compliance documentation.",
        },
        {
          emoji: "📦",
          label: "Importers",
          description:
            "Bonded and general warehousing for incoming international shipments awaiting distribution.",
        },
        {
          emoji: "🚀",
          label: "Growing Startups",
          description:
            "Start small with flexible storage — scale up instantly as your order volumes grow.",
        },
        {
          emoji: "🏬",
          label: "Retail Chains",
          description:
            "Multi-city distribution hubs with reliable replenishment cycles to your stores.",
        },
      ]}
      sections={[
        {
          eyebrow: "Storage Options",
          heading: "Every type of storage, under one roof",
          body: "Whether your goods need ambient temperature, precise climate control, or bulk racking — we have the right facility.",
          layout: "grid-3",
          items: [
            {
              icon: <Boxes size={22} />,
              color: ACCENT,
              bg: "rgba(129,140,248,0.12)",
              title: "General / Ambient Warehousing",
              description:
                "Dry storage for FMCG, electronics, textiles, furniture, and general merchandise. Racking systems for pallet storage and shelving for loose goods.",
            },
            {
              icon: <Thermometer size={22} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Cold Chain Storage",
              description:
                "Refrigerated and deep-freeze chambers for pharma, dairy, fresh produce, and frozen food. Precise temperature and humidity control with remote monitoring.",
            },
            {
              icon: <Warehouse size={22} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Bulk & Rack Storage",
              description:
                "Heavy-duty racking for large-volume SKUs, block stacking for uniform cartons, and mezzanine floors to maximise vertical space.",
            },
            {
              icon: <PackageCheck size={22} />,
              color: "#f472b6",
              bg: "rgba(244,114,182,0.12)",
              title: "Dedicated Fulfillment Bays",
              description:
                "Separate zones for pick-pack-ship operations, reducing movement and turnaround time. B2C and B2B order processing.",
            },
            {
              icon: <Zap size={22} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "On-Demand / Flex Storage",
              description:
                "No long-term commitment. Pay only for the space you use, when you use it — ideal for seasonal spikes and promotional stock.",
            },
            {
              icon: <TruckIcon size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Cross-Docking",
              description:
                "Inbound freight consolidated and immediately dispatched outbound — no long-term storage needed. Fast and efficient for high-velocity goods.",
            },
          ],
        },
        {
          eyebrow: "Inventory Management",
          heading: "See everything. Control everything.",
          body: "Our Warehouse Management System (WMS) gives you complete real-time visibility and control over your stock — from anywhere.",
          layout: "grid-2",
          items: [
            {
              icon: <BarChart3 size={22} />,
              color: ACCENT,
              bg: "rgba(129,140,248,0.12)",
              title: "Live Stock Dashboard",
              description:
                "Log in from your phone or laptop to see exactly how many units of each SKU you have, where they are in the warehouse, and their movement history.",
            },
            {
              icon: <ClipboardList size={22} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Automated Reorder Alerts",
              description:
                "Set minimum stock thresholds per SKU. The system notifies you (and us) automatically when levels drop — so you never run out of stock.",
            },
            {
              icon: <PackageCheck size={22} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Inward & Outward GRNs",
              description:
                "Every inbound shipment is received, counted, and logged with a digital Goods Receipt Note. Every outbound order is recorded and linked to your sales platform.",
            },
            {
              icon: <BarChart3 size={22} />,
              color: "#f472b6",
              bg: "rgba(244,114,182,0.12)",
              title: "Custom Reports & Analytics",
              description:
                "Monthly stock statements, damage reports, ageing analysis, and fulfillment accuracy reports — all downloadable and shareable with your team.",
            },
          ],
        },
        {
          eyebrow: "Security",
          heading: "Your goods are safe. Day and night.",
          body: "Enterprise-grade security so you can sleep easy.",
          layout: "list",
          items: [
            {
              icon: <Camera size={20} />,
              color: ACCENT,
              bg: "rgba(129,140,248,0.12)",
              title: "24/7 CCTV Surveillance",
              description:
                "Complete camera coverage across storage floors, loading bays, entry/exit points, and common areas. Footage stored for 90 days.",
            },
            {
              icon: <ShieldCheck size={20} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Access-Controlled Entry",
              description:
                "Biometric + RFID access to all zones. Only authorised personnel can enter specific areas. Visitor logs maintained digitally.",
            },
            {
              icon: <Zap size={20} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Fire Suppression & Safety",
              description:
                "Automatic sprinkler systems, fire extinguishers, smoke detectors, and regular safety audits. All facilities are fire-safety certified.",
            },
            {
              icon: <Clock size={20} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "On-Site Security Personnel",
              description:
                "Trained security guards on premises around the clock, including weekends and holidays.",
            },
            {
              icon: <MapPin size={20} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Insurance on Stored Goods",
              description:
                "All goods stored in our facilities are covered under warehouse insurance. Additional declared-value coverage available for high-value inventory.",
            },
          ],
        },
      ]}
      process={[
        {
          number: "1",
          title: "Enquire & Visit",
          description:
            "Tell us your storage needs — how much, what type, for how long. We schedule a facility tour so you can see the space before committing.",
          time: "Day 1",
          color: ACCENT,
          bg: "rgba(129,140,248,0.12)",
        },
        {
          number: "2",
          title: "Get a Storage Quote",
          description:
            "We send a clear quote: per-pallet rate, per-sqft rate, handling charges, and any value-added services. No hidden costs.",
          time: "Within 4 hrs",
          color: "#34d399",
          bg: "rgba(52,211,153,0.12)",
        },
        {
          number: "3",
          title: "Onboard Your Inventory",
          description:
            "Your goods are delivered to our facility. Our team receives, counts, and GRNs every item. SKUs are mapped in our WMS and your dashboard goes live.",
          time: "Day 1 of storage",
          color: "#f59e0b",
          bg: "rgba(245,158,11,0.12)",
        },
        {
          number: "4",
          title: "Manage from Anywhere",
          description:
            "Log into your dashboard to see stock levels, place outbound orders, and download reports — any time, from any device.",
          time: "Ongoing",
          color: "#60a5fa",
          bg: "rgba(96,165,250,0.12)",
        },
        {
          number: "5",
          title: "We Fulfill Your Orders",
          description:
            "When an order comes in (manually or via API), our team picks, packs, and dispatches it the same day. You and your customer get tracking info.",
          time: "Same day",
          color: "#a78bfa",
          bg: "rgba(167,139,250,0.12)",
        },
      ]}
      faqs={[
        {
          question: "What is the minimum storage duration or commitment?",
          answer:
            "We offer flexible storage with no long-term lock-in. You can start with as little as one month. For bulk or dedicated space, longer-term contracts get preferential rates.",
        },
        {
          question: "How is storage pricing calculated?",
          answer:
            "Storage is typically charged on a per-pallet-per-day or per-square-foot-per-month basis, depending on the type of goods and storage configuration. Handling charges (inward/outward) are separate. We provide a full breakdown in your quote.",
        },
        {
          question: "Can I store temperature-sensitive medicines or food?",
          answer:
            "Yes. We have dedicated cold rooms and freezer chambers with precise temperature control (2°C–8°C for pharma, -18°C for frozen food). All facilities are compliant with relevant storage regulations.",
        },
        {
          question: "Can I visit the warehouse to inspect my goods?",
          answer:
            "Absolutely. You can visit during business hours with prior notice. For enterprises, we can arrange dedicated client access zones.",
        },
        {
          question: "How quickly can orders be dispatched from the warehouse?",
          answer:
            "Orders placed before 12 PM are dispatched the same day. Orders after 12 PM go out the next morning. Express same-hour dispatch is available in select locations.",
        },
        {
          question: "Do you connect with my Shopify / Amazon / other platforms?",
          answer:
            "Yes. We integrate directly with Shopify, WooCommerce, Amazon Seller Central, Flipkart, Meesho, and more via our API. Orders flow in automatically and tracking updates flow back.",
        },
        {
          question: "What happens if my goods are damaged in the warehouse?",
          answer:
            "All goods are insured while in our custody. Any damage is documented, a claim is raised, and you are compensated without having to chase paperwork. We take full responsibility.",
        },
        {
          question: "Can I scale up or down my storage space?",
          answer:
            "Yes — flexibility is one of our core strengths. If your volumes go up during a festive sale, we allocate extra space. When volumes drop, you scale back and pay accordingly.",
        },
      ]}
    />
  );
}
