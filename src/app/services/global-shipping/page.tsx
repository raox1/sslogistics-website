import type { Metadata } from "next";
import ServicePageShell from "@/components/service/ServicePageShell";
import {
  Globe,
  Plane,
  Anchor,
  FileCheck,
  ShieldCheck,
  Package,
  Clock,
  BarChart3,
  MapPin,
  AlertCircle,
  BadgeCheck,
  Boxes,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Global Logistics & International Shipping — SS Logistics",
  description:
    "Air and sea freight forwarding, customs clearance, import/export operations, and cross-border logistics. We navigate the world so you don't have to.",
};

const ACCENT = "#34d399";

export default function GlobalShippingPage() {
  return (
    <ServicePageShell
      accentColor={ACCENT}
      hero={{
        tag: "Global Logistics",
        title: "Ship Globally.",
        subtitle: "Stress-Free.",
        description:
          "Import goods from China, export products to the US, clear customs without the confusion — we handle every part of international shipping so you can focus on your business.",
        ctaLabel: "Get an International Quote",
        accentColor: ACCENT,
        bgGlow: "rgba(52,211,153,0.15)",
        icon: "🌍",
        trustItems: [
          "Air & sea freight forwarding",
          "End-to-end customs clearance",
          "Real-time shipment tracking",
          "Competitive freight rates",
          "Expert trade compliance support",
        ],
      }}
      targets={[
        {
          emoji: "🏭",
          label: "Manufacturers & Exporters",
          description:
            "Ship your products to buyers worldwide — from sample shipments to full container loads.",
        },
        {
          emoji: "🛒",
          label: "Importers & Traders",
          description:
            "Source goods from China, UAE, Europe, or anywhere — we handle freight, customs, and delivery to your door.",
        },
        {
          emoji: "💊",
          label: "Pharma & Healthcare",
          description:
            "Temperature-controlled air freight for medicines, biologics, and medical devices with full compliance.",
        },
        {
          emoji: "👗",
          label: "Fashion & Apparel Brands",
          description:
            "Fast fashion cycles need fast freight. Air and sea options matched to your launch timelines.",
        },
        {
          emoji: "🔧",
          label: "Machinery & Capital Goods",
          description:
            "Heavy equipment, industrial machinery, and project cargo handled with specialised loading.",
        },
        {
          emoji: "🌐",
          label: "E-commerce Exporters",
          description:
            "Sell internationally on Amazon Global, eBay, or your own website — we handle cross-border delivery.",
        },
      ]}
      sections={[
        {
          eyebrow: "Freight Services",
          heading: "Air or sea — we move your goods across the world",
          body: "Every shipment is different. We advise on the best mode and route based on your timeline, cargo type, and budget.",
          layout: "grid-2",
          items: [
            {
              icon: <Plane size={22} />,
              color: ACCENT,
              bg: "rgba(52,211,153,0.12)",
              title: "Air Freight",
              description:
                "The fastest option for time-sensitive shipments. We work with all major airlines and freight forwarders to get your goods from origin to destination within 2–5 days. Ideal for electronics, pharma, fashion, and high-value cargo.",
            },
            {
              icon: <Anchor size={22} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Sea Freight (FCL & LCL)",
              description:
                "Most economical for large volumes. FCL (Full Container Load) gives you a dedicated container; LCL (Less than Container Load) lets you share space and pay for only what you use. 15–40 day transit depending on route.",
            },
            {
              icon: <Globe size={22} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Multimodal Freight",
              description:
                "Combining air, sea, and road for the most efficient route. Eg: sea freight from China to Mumbai port, then road to your warehouse in Delhi.",
            },
            {
              icon: <Package size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Project & Oversized Cargo",
              description:
                "Industrial machinery, turbines, structural steel, and other heavy or oversized items that need break-bulk or flat-rack shipping with specialised handling.",
            },
          ],
        },
        {
          eyebrow: "Customs & Compliance",
          heading: "Customs clearance without the confusion",
          body: "Customs is the most stressful part of international shipping. We take that headache completely off your hands.",
          layout: "grid-3",
          items: [
            {
              icon: <FileCheck size={22} />,
              color: ACCENT,
              bg: "rgba(52,211,153,0.12)",
              title: "Import Customs Clearance",
              description:
                "We file your import declarations (Bill of Entry), pay duties on your behalf, liaise with customs officers, and release your goods as fast as possible.",
            },
            {
              icon: <BadgeCheck size={22} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Export Documentation",
              description:
                "Shipping bills, certificates of origin, phytosanitary certificates, packing lists, commercial invoices — we prepare and file all documents for a clean export.",
            },
            {
              icon: <AlertCircle size={22} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Duty Optimization",
              description:
                "We review HS codes, applicable FTAs, and exemptions to legally minimize your import duty burden. Many importers pay more than they need to.",
            },
            {
              icon: <ShieldCheck size={22} />,
              color: "#f472b6",
              bg: "rgba(244,114,182,0.12)",
              title: "Trade Compliance Advisory",
              description:
                "Restricted items, DGFT regulations, RBI FEMA compliance, SCOMET goods — we keep you on the right side of Indian and international trade law.",
            },
            {
              icon: <Boxes size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "IEC & License Support",
              description:
                "New to exporting? We help you get your Import Export Code (IEC) and advise on any licences required for your product category.",
            },
            {
              icon: <BarChart3 size={22} />,
              color: "#818cf8",
              bg: "rgba(129,140,248,0.12)",
              title: "Drawback & Incentive Claims",
              description:
                "We help exporters claim duty drawbacks, RODTEP, and other government incentives so you recover as much cost as possible.",
            },
          ],
        },
        {
          eyebrow: "Tracking & Visibility",
          heading: "Know where your international shipment is — always.",
          body: "International shipments can feel like they disappear into a black hole. Not with us.",
          layout: "list",
          items: [
            {
              icon: <MapPin size={20} />,
              color: ACCENT,
              bg: "rgba(52,211,153,0.12)",
              title: "End-to-End Shipment Tracking",
              description:
                "Track from origin port/airport, through transit hubs, customs, and to your door — all on a single tracking page.",
            },
            {
              icon: <Clock size={20} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Proactive Exception Alerts",
              description:
                "If your shipment hits a delay at customs, a port congestion, or a weather disruption — we alert you before you even know there's a problem, and tell you what we're doing about it.",
            },
            {
              icon: <FileCheck size={20} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Digital Document Library",
              description:
                "All your BLs, AWBs, invoices, customs documents, and certificates stored digitally — accessible 24/7, shareable with your bank or buyer.",
            },
            {
              icon: <ShieldCheck size={20} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Marine / Cargo Insurance",
              description:
                "We arrange comprehensive cargo insurance for every international shipment — covering total loss, partial damage, and general average.",
            },
          ],
        },
      ]}
      process={[
        {
          number: "1",
          title: "Share Your Requirements",
          description:
            "Tell us what you need to ship, the origin, destination, weight/volume, and timeline. We advise on the best mode and route.",
          time: "Day 1",
          color: ACCENT,
          bg: "rgba(52,211,153,0.12)",
        },
        {
          number: "2",
          title: "Get a Freight Quote",
          description:
            "We provide an all-inclusive quote — freight charges, customs duties estimate, handling fees, and insurance. No hidden costs.",
          time: "Within 4 hrs",
          color: "#60a5fa",
          bg: "rgba(96,165,250,0.12)",
        },
        {
          number: "3",
          title: "Cargo Pickup & Booking",
          description:
            "We pick up from your factory/warehouse, prepare export documents, and book space on the vessel or aircraft.",
          time: "As per schedule",
          color: "#f59e0b",
          bg: "rgba(245,158,11,0.12)",
        },
        {
          number: "4",
          title: "In Transit & Customs",
          description:
            "Your cargo moves internationally. We handle customs at origin and destination, and keep you updated throughout.",
          time: "2–40 days",
          color: "#a78bfa",
          bg: "rgba(167,139,250,0.12)",
        },
        {
          number: "5",
          title: "Last-Mile Delivery",
          description:
            "Cleared goods are delivered to your specified address — warehouse, factory, or store. All paperwork handed over digitally.",
          time: "Day of arrival",
          color: "#f472b6",
          bg: "rgba(244,114,182,0.12)",
        },
      ]}
      faqs={[
        {
          question: "What is the difference between air freight and sea freight?",
          answer:
            "Air freight is fast (2–5 days) but more expensive — best for urgent, high-value, or low-volume shipments. Sea freight takes 15–40 days but is significantly cheaper for large volumes. We recommend the right option based on your timeline and cargo type.",
        },
        {
          question: "Do I need an IEC (Import Export Code) to ship internationally?",
          answer:
            "Yes, an IEC is mandatory for commercial imports and exports in India. If you don't have one, we can guide you through the application process — it typically takes 2–3 working days.",
        },
        {
          question: "Will you handle customs clearance at both ends?",
          answer:
            "Yes. We handle Indian customs (export or import). For customs at the destination country, we work with our network of partner agents — covering 150+ countries — who clear the cargo locally.",
        },
        {
          question: "How do you calculate import duties?",
          answer:
            "Import duties are based on the HS code of your product, its declared value (CIF: Cost + Insurance + Freight), and applicable trade agreements. We provide a duty estimate upfront so you know the full landed cost before confirming.",
        },
        {
          question: "Can you ship dangerous goods or hazardous materials?",
          answer:
            "Yes, with the right documentation and packaging. We handle IATA-classified dangerous goods (DG) for air and IMDG-classified goods for sea — chemicals, lithium batteries, flammables — with full compliance.",
        },
        {
          question: "What is LCL vs FCL sea freight?",
          answer:
            "FCL (Full Container Load) means you rent an entire container — 20ft or 40ft. LCL (Less than Container Load) means your cargo shares container space with others and you pay only for your cubic meters. LCL is economical for smaller shipments but takes slightly longer.",
        },
        {
          question: "Can you help me sell internationally through Amazon Global or my own website?",
          answer:
            "Yes. We handle cross-border e-commerce logistics — from Indian warehouse to international customers — including customs, duties, and last-mile in the destination country.",
        },
        {
          question: "How do I track my international shipment?",
          answer:
            "You get a tracking link from us once your shipment is picked up. For sea freight, you can track vessel movements. For air freight, you get AWB-based tracking. Our team sends you WhatsApp updates at every key milestone.",
        },
      ]}
    />
  );
}
