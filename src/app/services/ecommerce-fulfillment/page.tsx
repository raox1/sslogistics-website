import type { Metadata } from "next";
import ServicePageShell from "@/components/service/ServicePageShell";
import {
  Package,
  ShoppingCart,
  RefreshCcw,
  BarChart3,
  Zap,
  Tag,
  Globe,
  Truck,
  PackageCheck,
  ClipboardList,
  Clock,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "E-commerce & 3PL Fulfillment — SS Logistics",
  description:
    "Complete order fulfillment for online sellers — pick, pack, ship, returns, and platform integrations. Focus on selling, we handle the rest.",
};

const ACCENT = "#f59e0b";

export default function EcommerceFulfillmentPage() {
  return (
    <ServicePageShell
      accentColor={ACCENT}
      hero={{
        tag: "E-commerce & 3PL",
        title: "You Sell.",
        subtitle: "We Ship It.",
        description:
          "Stop spending hours packing orders and running to courier pickup points. Hand your fulfillment to us — and watch your brand scale without the operational headache.",
        ctaLabel: "Start Fulfilling with Us",
        accentColor: ACCENT,
        bgGlow: "rgba(245,158,11,0.15)",
        icon: "📦",
        trustItems: [
          "Same-day dispatch for orders before 12 PM",
          "Integrates with Shopify, Amazon, Flipkart & more",
          "Branded packaging available",
          "Returns handled end to end",
          "Real-time order & inventory dashboard",
        ],
      }}
      targets={[
        {
          emoji: "👕",
          label: "D2C Brands",
          description:
            "Fashion, beauty, wellness, electronics — sell on your website and we handle every order.",
        },
        {
          emoji: "🛒",
          label: "Marketplace Sellers",
          description:
            "Amazon, Flipkart, Meesho, Myntra — we fulfill orders across all platforms from a single stock pool.",
        },
        {
          emoji: "🧴",
          label: "FMCG & Health Brands",
          description:
            "High-volume, repeat-order categories that need fast, reliable dispatch with batch tracking.",
        },
        {
          emoji: "📱",
          label: "Electronics & Gadgets",
          description:
            "Fragile goods packed with precision. Serial number tracking, IMEI logging, and quality checks.",
        },
        {
          emoji: "🌿",
          label: "Subscription Boxes",
          description:
            "Monthly subscription fulfilment with kitting, assembly, and scheduled dispatch on your billing cycle.",
        },
        {
          emoji: "🚀",
          label: "Scaling Startups",
          description:
            "No warehouse investment needed. Start with 50 orders a month and scale to 50,000.",
        },
      ]}
      sections={[
        {
          eyebrow: "Core Services",
          heading: "Everything between your customer's click and their doorstep",
          body: "We handle every step of the post-purchase journey — so your customer gets a great unboxing experience and you get to focus on growth.",
          layout: "grid-3",
          items: [
            {
              icon: <Package size={22} />,
              color: ACCENT,
              bg: "rgba(245,158,11,0.12)",
              title: "Pick, Pack & Ship",
              description:
                "When an order comes in, our warehouse team picks the right items, packs them professionally, and hands them to the courier — all within hours.",
            },
            {
              icon: <Tag size={22} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Branded Packaging",
              description:
                "Your brand, your boxes. Use your own packaging or let us procure custom-printed materials — tissue paper, stickers, inserts — for a premium unboxing.",
            },
            {
              icon: <RefreshCcw size={22} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Returns & Reverse Logistics",
              description:
                "Returns are processed at our facility — inspected, restocked if good, and reported to you. We handle the courier pickup from the customer too.",
            },
            {
              icon: <PackageCheck size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Kitting & Assembly",
              description:
                "Bundle multiple SKUs into a single product, assemble subscription boxes, or create gift sets — our team handles all pre-ship assembly.",
            },
            {
              icon: <Globe size={22} />,
              color: "#f472b6",
              bg: "rgba(244,114,182,0.12)",
              title: "Multi-Channel Fulfillment",
              description:
                "Sell everywhere — your own website, Amazon, Flipkart, Meesho, Nykaa — from a single inventory pool. We route each order to the right courier automatically.",
            },
            {
              icon: <Truck size={22} />,
              color: "#818cf8",
              bg: "rgba(129,140,248,0.12)",
              title: "Pan-India Delivery Network",
              description:
                "We work with all major couriers (Delhivery, DTDC, Xpressbees, Bluedart) and auto-select the fastest, cheapest option for each pincode.",
            },
          ],
        },
        {
          eyebrow: "Platform Integrations",
          heading: "Your stores connect. Orders flow automatically.",
          body: "No manual downloading of orders. No copy-pasting into spreadsheets. Our system syncs directly with your selling platforms.",
          layout: "grid-3",
          items: [
            {
              icon: <ShoppingCart size={22} />,
              color: ACCENT,
              bg: "rgba(245,158,11,0.12)",
              title: "Shopify & WooCommerce",
              description:
                "Direct API integration. Orders placed on your store appear in our system within seconds. Tracking numbers are pushed back automatically.",
            },
            {
              icon: <Globe size={22} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Amazon Seller Central",
              description:
                "FBM (Fulfilled by Merchant) integration — we receive Amazon orders and fulfill them within Amazon's SLA windows, keeping your metrics healthy.",
            },
            {
              icon: <Star size={22} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Flipkart, Meesho & Others",
              description:
                "We support all major Indian marketplaces. If you sell on multiple platforms, we consolidate everything into one dashboard.",
            },
            {
              icon: <Zap size={22} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Custom API / Webhooks",
              description:
                "Already have your own system? Our API supports custom integrations so your tech team can connect anything to our fulfillment engine.",
            },
            {
              icon: <BarChart3 size={22} />,
              color: "#f472b6",
              bg: "rgba(244,114,182,0.12)",
              title: "ERP & Accounting Tools",
              description:
                "Sync with Tally, Zoho, Unicommerce, and other tools so your fulfillment, inventory, and accounting stay in sync automatically.",
            },
            {
              icon: <ClipboardList size={22} />,
              color: "#818cf8",
              bg: "rgba(129,140,248,0.12)",
              title: "Unified Seller Dashboard",
              description:
                "One dashboard for all channels — orders, inventory, returns, NDRs, and analytics. See everything in one place regardless of where it was sold.",
            },
          ],
        },
        {
          eyebrow: "Returns Management",
          heading: "Returns don't have to be a nightmare.",
          body: "We take the entire returns process off your plate — from customer pickup to quality check to restocking.",
          layout: "list",
          items: [
            {
              icon: <RefreshCcw size={20} />,
              color: ACCENT,
              bg: "rgba(245,158,11,0.12)",
              title: "Courier Pickup from Customer",
              description:
                "We initiate the reverse pickup from the customer's location through our courier partners — no extra effort for you or your team.",
            },
            {
              icon: <PackageCheck size={20} />,
              color: "#34d399",
              bg: "rgba(52,211,153,0.12)",
              title: "Quality Inspection on Receipt",
              description:
                "Every returned item is inspected against a checklist — sealed, unsold, damaged, or wrong item. Graded and reported to you with photos.",
            },
            {
              icon: <Package size={20} />,
              color: "#60a5fa",
              bg: "rgba(96,165,250,0.12)",
              title: "Restocking Good Inventory",
              description:
                "Items that pass quality checks are immediately restocked and made available for the next order. No delay in getting saleable goods back.",
            },
            {
              icon: <Clock size={20} />,
              color: "#a78bfa",
              bg: "rgba(167,139,250,0.12)",
              title: "Refund & NDR Management",
              description:
                "We help you manage non-delivery reports (NDRs) and coordinate refunds, so your seller ratings on marketplaces stay strong.",
            },
          ],
        },
      ]}
      process={[
        {
          number: "1",
          title: "Onboard & Integrate",
          description:
            "We connect your stores to our system. Your existing inventory is moved into our fulfillment centre and mapped to your SKUs.",
          time: "Day 1–3",
          color: ACCENT,
          bg: "rgba(245,158,11,0.12)",
        },
        {
          number: "2",
          title: "Order Comes In",
          description:
            "A customer places an order on any of your channels. It appears in our system automatically within seconds.",
          time: "Real-time",
          color: "#60a5fa",
          bg: "rgba(96,165,250,0.12)",
        },
        {
          number: "3",
          title: "We Pick & Pack",
          description:
            "Our warehouse team picks the correct items, packs them using your chosen packaging, and applies shipping labels.",
          time: "Within hours",
          color: "#34d399",
          bg: "rgba(52,211,153,0.12)",
        },
        {
          number: "4",
          title: "Courier Handoff",
          description:
            "The packed order is handed to the right courier for the delivery pincode. Tracking information is generated and shared.",
          time: "Same day",
          color: "#a78bfa",
          bg: "rgba(167,139,250,0.12)",
        },
        {
          number: "5",
          title: "Customer Receives & You Review",
          description:
            "The customer gets their order. You see it all on the dashboard — orders shipped, in transit, delivered, and returned.",
          time: "1–5 days",
          color: "#f472b6",
          bg: "rgba(244,114,182,0.12)",
        },
      ]}
      faqs={[
        {
          question: "What is the minimum order volume to work with you?",
          answer:
            "We work with brands shipping as few as 50 orders per month. There's no minimum volume requirement — we charge per order fulfilled, so you only pay for what you use.",
        },
        {
          question: "How quickly do you dispatch orders?",
          answer:
            "Orders received before 12 PM are dispatched the same day. Orders after 12 PM go out the following morning. Express dispatch (within 2 hours) is available on request.",
        },
        {
          question: "Do you support cash on delivery (COD)?",
          answer:
            "Yes. We support COD across all our courier partners. COD remittances are settled directly with you on a weekly or bi-weekly cycle.",
        },
        {
          question: "Can I use my own packaging and branding?",
          answer:
            "Absolutely. You can send us your own boxes, pouches, and inserts. We can also procure custom-printed packaging on your behalf at wholesale rates.",
        },
        {
          question: "How do I know my inventory is accurate?",
          answer:
            "You have 24/7 access to a live dashboard showing exact stock counts per SKU, movement history, and ageing. We also conduct regular physical stock audits with reports sent to you.",
        },
        {
          question: "What courier companies do you use?",
          answer:
            "We work with Delhivery, Xpressbees, Bluedart, DTDC, Ekart, and others. Our system automatically selects the best courier for each pincode based on speed, cost, and delivery performance.",
        },
        {
          question: "How are returns handled if a customer wants a refund?",
          answer:
            "We initiate the reverse pickup, inspect the returned item, and restock it if saleable. You decide the refund policy — we just execute it and report back with photos and condition notes.",
        },
        {
          question: "What happens if an order is lost or damaged in transit?",
          answer:
            "All shipments are insured. For lost or damaged orders, we raise a claim with the courier, compensate you for the product value, and ensure you can fulfil a replacement order at no extra charge.",
        },
      ]}
    />
  );
}
