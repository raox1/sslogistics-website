import type { Metadata } from "next";
import ServicePageShell from "@/components/service/ServicePageShell";
import {
  Truck,
  Home,
  Building2,
  Route,
  ShieldCheck,
  Package,
  Clock,
  MapPin,
  Users,
  Star,
  Boxes,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Moving & Freight Transport — SS Logistics",
  description:
    "Household relocation, office moves, FTL & PTL freight, and last-mile delivery. Safe, tracked, and on time — across India.",
};

const ACCENT = "#3b82f6";

export default function MovingFreightPage() {
  return (
    <ServicePageShell
      accentColor={ACCENT}
      hero={{
        tag: "Mobility & Transport",
        title: "Moving & Freight",
        subtitle: "Done Right.",
        description:
          "Whether you're moving your family to a new city, shifting your office, or shipping a truckload of goods — we handle it all safely, on time, and at a fair price. No surprises.",
        ctaLabel: "Book a Move",
        accentColor: ACCENT,
        bgGlow: "rgba(37,99,235,0.2)",
        icon: "🚛",
        trustItems: [
          "Door-to-door service",
          "Fully insured cargo",
          "Live tracking on every move",
          "Trained, verified staff",
          "Transparent, itemised pricing",
        ],
      }}
      targets={[
        {
          emoji: "🏠",
          label: "Families Moving Home",
          description:
            "Relocating within the city or to another state? We pack, move, and unpack everything safely.",
        },
        {
          emoji: "🏢",
          label: "Businesses & Offices",
          description:
            "Minimal downtime office relocations with IT equipment handling and furniture disassembly.",
        },
        {
          emoji: "🏭",
          label: "Manufacturers & Traders",
          description:
            "Full truckload (FTL) and part load (PTL) freight for regular B2B shipments.",
        },
        {
          emoji: "🛵",
          label: "Last-Mile Deliveries",
          description:
            "Hyperlocal and same-day delivery for businesses needing fast urban distribution.",
        },
        {
          emoji: "❄️",
          label: "Temperature-Sensitive Cargo",
          description:
            "Pharma, FMCG, and food goods requiring refrigerated or controlled transport.",
        },
        {
          emoji: "💎",
          label: "High-Value Shipments",
          description:
            "Art, electronics, and fragile goods with specialised handling and extra insurance.",
        },
      ]}
      sections={[
        {
          eyebrow: "What's Included",
          heading: "Everything you need, covered end to end",
          body: "We don't just drive a truck. We manage your entire move — from packing at origin to placing your furniture exactly where you want it at the destination.",
          layout: "grid-3",
          items: [
            {
              icon: <Home size={22} />,
              color: ACCENT,
              bg: "rgba(59,130,246,0.12)",
              title: "Household Relocation",
              description:
                "Complete home moving service — packing, loading, transport, unloading, and unpacking. We handle everything from TVs to wardrobes.",
            },
            {
              icon: <Building2 size={22} />,
              color: "#818cf8",
              bg: "rgba(129,140,248,0.12)",
              title: "Office & Commercial Moves",
              description:
                "Fast, low-disruption office relocations. We work weekends and nights to make sure your business is back up on Monday.",
            },
            {
              icon: <Truck size={22} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Full Truck Load (FTL)",
              description:
                "Dedicated truck for your cargo alone — ideal for large shipments needing direct delivery without stops.",
            },
            {
              icon: <Boxes size={22} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Part Truck Load (PTL)",
              description:
                "Share truck space with other shipments and pay only for what you use. Cost-efficient for smaller freight.",
            },
            {
              icon: <Route size={22} />,
              color: "#f472b6",
              bg: "rgba(244,114,182,0.12)",
              title: "Last-Mile Delivery",
              description:
                "Reliable same-day and next-day urban delivery. Perfect for D2C brands and local businesses.",
            },
            {
              icon: <Wrench size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Packing & Unpacking",
              description:
                "Our trained crew uses professional-grade materials — bubble wrap, corrugated boxes, stretch film — to protect every item.",
            },
          ],
        },
        {
          eyebrow: "Safety & Insurance",
          heading: "Your goods are safe with us. Always.",
          body: "Every shipment — regardless of size — is covered. We take responsibility so you don't have to worry.",
          layout: "grid-2",
          items: [
            {
              icon: <ShieldCheck size={22} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Comprehensive Cargo Insurance",
              description:
                "All goods are covered against damage, theft, and loss during transit. We handle the claims so you're reimbursed without hassle.",
            },
            {
              icon: <Users size={22} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Verified, Trained Staff",
              description:
                "All our crew go through background verification and hands-on training. Your home is treated with respect.",
            },
            {
              icon: <Package size={22} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Professional Packing Materials",
              description:
                "We use industry-standard materials — wooden crating for fragile items, shrink wrap for furniture, and labelled boxes for easy unpacking.",
            },
            {
              icon: <Star size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Damage-Free Guarantee",
              description:
                "If anything is damaged during our move, we fix it or replace it. No debates, no fine print.",
            },
          ],
        },
        {
          eyebrow: "Tracking & Technology",
          heading: "Know where your move is, every moment.",
          body: "Our technology platform gives you complete peace of mind during your move.",
          layout: "list",
          items: [
            {
              icon: <MapPin size={20} />,
              color: ACCENT,
              bg: "rgba(59,130,246,0.12)",
              title: "Live GPS Tracking",
              description:
                "Track your truck on the map in real time — exactly like tracking a food delivery, but for your entire household.",
            },
            {
              icon: <Clock size={20} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Estimated Arrival Times",
              description:
                "We give you a precise delivery window and send proactive WhatsApp updates at every major checkpoint.",
            },
            {
              icon: <ShieldCheck size={20} />,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.12)",
              title: "Digital Documentation",
              description:
                "All your consignment notes, invoices, and insurance certificates are available digitally — no paperwork to carry.",
            },
            {
              icon: <Users size={20} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Dedicated Move Coordinator",
              description:
                "A single point of contact manages your move end to end. Call or WhatsApp them directly — any time.",
            },
          ],
        },
      ]}
      process={[
        {
          number: "1",
          title: "Book & Survey",
          description:
            "Call us or fill the form. For larger moves, we do a free virtual or in-person survey to give you an accurate quote.",
          time: "Day 1",
          color: ACCENT,
          bg: "rgba(59,130,246,0.12)",
        },
        {
          number: "2",
          title: "Get Your Quote",
          description:
            "We send a detailed, itemised quote — vehicle size, packing materials, manpower, fuel, insurance. No hidden charges.",
          time: "Within 2 hrs",
          color: "#818cf8",
          bg: "rgba(129,140,248,0.12)",
        },
        {
          number: "3",
          title: "We Pack Everything",
          description:
            "On moving day, our crew arrives on time with all materials. They pack, wrap, and load with professional care.",
          time: "Moving Day",
          color: "#34d399",
          bg: "rgba(52,211,153,0.12)",
        },
        {
          number: "4",
          title: "Transit & Tracking",
          description:
            "Your goods are in transit. Track the vehicle live. We send you updates at departure, midway, and arrival.",
          time: "In Transit",
          color: "#f59e0b",
          bg: "rgba(245,158,11,0.12)",
        },
        {
          number: "5",
          title: "Delivery & Unpacking",
          description:
            "We unload at the destination, place furniture in your chosen rooms, and reassemble what was disassembled.",
          time: "At Destination",
          color: "#f472b6",
          bg: "rgba(244,114,182,0.12)",
        },
      ]}
      faqs={[
        {
          question: "How far in advance should I book a home move?",
          answer:
            "For within-city moves, 3–5 days in advance is usually sufficient. For intercity or long-distance moves, we recommend booking at least 7–10 days ahead to ensure vehicle availability and proper planning.",
        },
        {
          question: "Do you pack everything, or do I have to pack myself?",
          answer:
            "We offer full packing service — our crew brings all materials and packs every item. If you prefer to pack some things yourself, that's completely fine. We'll pack whatever you leave for us and work around what you've done.",
        },
        {
          question: "What items do you NOT transport?",
          answer:
            "We don't transport hazardous materials (flammables, explosives, chemicals), illegal items, live animals, or extremely perishable food. We can advise you on alternatives for these on a case-by-case basis.",
        },
        {
          question: "Is my stuff insured during the move?",
          answer:
            "Yes. All shipments are covered under transit insurance. For high-value items (antiques, artwork, jewellery), we recommend declaring them upfront so we can arrange enhanced coverage.",
        },
        {
          question: "Do you move goods between any two cities in India?",
          answer:
            "We currently serve major routes across North, West, and Central India with our own fleet, and partner with verified carriers for South and East India routes. We cover 50+ cities.",
        },
        {
          question: "What is the difference between FTL and PTL?",
          answer:
            "FTL (Full Truck Load) means we dedicate an entire vehicle just for your cargo — best for large shipments that need direct, fast delivery. PTL (Part Truck Load) means your goods share space in a truck with other shipments — more economical for smaller loads but may take slightly longer.",
        },
        {
          question: "Can I track my shipment in real time?",
          answer:
            "Yes. Once your shipment is picked up, you receive a live tracking link and WhatsApp updates at key milestones. Your dedicated coordinator is also reachable directly throughout the transit.",
        },
        {
          question: "How is the price calculated for a home move?",
          answer:
            "Pricing depends on the volume of goods (number of rooms), distance, floor/lift access, packing requirements, and any special items. We provide a fixed quote after the survey — no surprise charges.",
        },
      ]}
    />
  );
}
