import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us — SS Logistics",
  description:
    "Get in touch with SS Logistics. Call, WhatsApp, or fill the form — we respond within 2 hours with a personalised quote.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
